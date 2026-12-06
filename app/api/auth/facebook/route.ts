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

export async function POST(req: NextRequest) {
  const headers = { "Cache-Control": "no-store" };
  const appId = process.env.FACEBOOK_APP_ID;
  const appSecret = process.env.FACEBOOK_APP_SECRET;
  const allowedRedirectUri =
    process.env.FACEBOOK_REDIRECT_URI || "https://reboluzyon.vercel.app/auth/facebook";

  if (!appId || !appSecret) {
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
  if (redirectUri !== allowedRedirectUri) {
    return NextResponse.json({ error: "invalid_redirect_uri" }, { status: 400, headers });
  }

  try {
    const form = new URLSearchParams({
      client_id: appId,
      client_secret: appSecret,
      redirect_uri: allowedRedirectUri,
      code,
      code_verifier: codeVerifier,
    });

    const fbRes = await fetch("https://graph.facebook.com/v21.0/oauth/access_token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form.toString(),
    });

    const data = (await fbRes.json().catch(() => ({}))) as {
      access_token?: string;
      token_type?: string;
      error?: { type?: string; message?: string };
    };

    if (!fbRes.ok || !data.access_token) {
      return NextResponse.json(
        {
          error: data?.error?.type || "token_exchange_failed",
          error_description: data?.error?.message || "Facebook rejected the authorization code.",
        },
        { status: 400, headers }
      );
    }

    return NextResponse.json(
      {
        access_token: data.access_token,
        token_type: data.token_type || "bearer",
      },
      { status: 200, headers }
    );
  } catch {
    return NextResponse.json({ error: "upstream_error" }, { status: 502, headers });
  }
}