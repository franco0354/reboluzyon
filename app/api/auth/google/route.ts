import { NextRequest, NextResponse } from "next/server";

async function parseParams(req: NextRequest): Promise<Record<string, string>> {
  const contentType = req.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    try {
      const json = (await req.json()) as Record<string, unknown>;
      const out: Record<string, string> = {};
      for (const [k, v] of Object.entries(json || {})) {
        if (typeof v === "string") out[k] = v;
      }
      return out;
    } catch {
      return {};
    }
  }
  try {
    const text = await req.text();
    return Object.fromEntries(new URLSearchParams(text).entries());
  } catch {
    return {};
  }
}

function isAllowedLoopbackRedirect(uri: string): boolean {
  return /^http:\/\/127\.0\.0\.1:\d{1,5}$/.test(uri);
}

export async function POST(req: NextRequest) {
  const headers = { "Cache-Control": "no-store" };
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return NextResponse.json({ error: "server_not_configured" }, { status: 500, headers });
  }

  const params = await parseParams(req);
  const code = (params.code || "").trim();
  const codeVerifier = (params.code_verifier || "").trim();
  const redirectUri = (params.redirect_uri || "").trim();

  if (!code || code.length > 2048) {
    return NextResponse.json({ error: "invalid_code" }, { status: 400, headers });
  }
  if (!codeVerifier || codeVerifier.length < 43 || codeVerifier.length > 128) {
    return NextResponse.json({ error: "invalid_code_verifier" }, { status: 400, headers });
  }
  if (!isAllowedLoopbackRedirect(redirectUri)) {
    return NextResponse.json({ error: "invalid_redirect_uri" }, { status: 400, headers });
  }

  try {
    const form = new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      code,
      code_verifier: codeVerifier,
      grant_type: "authorization_code",
    });

    const gRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form.toString(),
    });

    const data = (await gRes.json().catch(() => ({}))) as {
      id_token?: string;
      token_type?: string;
      error?: string;
      error_description?: string;
    };

    if (!gRes.ok || !data.id_token) {
      return NextResponse.json(
        {
          error: data?.error || "token_exchange_failed",
          error_description: data?.error_description || "Google rejected the authorization code.",
        },
        { status: 400, headers }
      );
    }

    return NextResponse.json(
      {
        id_token: data.id_token,
        token_type: data.token_type || "Bearer",
      },
      { status: 200, headers }
    );
  } catch {
    return NextResponse.json({ error: "upstream_error" }, { status: 502, headers });
  }
}