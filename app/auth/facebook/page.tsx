"use client";

import { useEffect } from "react";

// Facebook rejects localhost entries in "Valid OAuth Redirect URIs", so the
// game sends OAuth redirects here instead. The game packs its loopback port
// into `state` as "<port>.<nonce>" — we bounce code+state back to
// http://localhost:<port>/ where the game's listener completes the sign-in.
export default function FacebookAuthPage() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    const state = params.get("state") ?? "";
    const error = params.get("error_description") ?? params.get("error");
    const port = state.split(".")[0];
    const msg = document.getElementById("auth-msg");

    if (/^\d{2,5}$/.test(port)) {
      const dest = new URL(`http://localhost:${port}/`);
      if (code) dest.searchParams.set("code", code);
      dest.searchParams.set("state", state);
      if (error) dest.searchParams.set("error", error);
      if (msg) msg.textContent = "Signed in — returning to REBOLUZYON…";
      window.location.replace(dest.toString());
    } else if (msg) {
      msg.textContent = error ?? "Missing local login port — sign in from inside the game.";
    }
  }, []);

  return (
    <main className="grid-bg flex min-h-screen items-center justify-center bg-background px-6">
      <div className="card w-full max-w-md rounded-lg border border-border bg-surface p-10 text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-muted">
          REBOLUZYON
        </p>
        <h1 className="text-glow mb-4 text-2xl font-bold text-ember">
          Facebook Sign-In
        </h1>
        <p id="auth-msg" className="text-sm text-muted">
          Completing sign-in…
        </p>
      </div>
    </main>
  );
}
