import { NextRequest, NextResponse } from "next/server";

const GAME_URL = "https://franco0354.itch.io/reboluzyon";
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const UPLOADS = {
  exe: "21121171",
  zip: "21117042",
} as const;

export async function GET(request: NextRequest) {
  const file = request.nextUrl.searchParams.get("file");
  const uploadId = file === "zip" ? UPLOADS.zip : UPLOADS.exe;

  try {
    const page = await fetch(GAME_URL, {
      headers: { "user-agent": USER_AGENT },
      cache: "no-store",
    });
    const html = await page.text();
    const csrf = /name="csrf_token" value="([^"]+)"/.exec(html)?.[1];
    if (!csrf) throw new Error("missing csrf token");

    const res = await fetch(`${GAME_URL}/file/${uploadId}`, {
      method: "POST",
      headers: {
        "user-agent": USER_AGENT,
        "content-type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ csrf_token: csrf }),
      cache: "no-store",
    });
    const data: unknown = await res.json();
    const url =
      typeof data === "object" && data !== null && "url" in data
        ? data.url
        : null;
    if (typeof url !== "string" || !url.startsWith("https://")) {
      throw new Error("missing download url");
    }
    return NextResponse.redirect(url, 307);
  } catch {
    return NextResponse.redirect(GAME_URL, 302);
  }
}
