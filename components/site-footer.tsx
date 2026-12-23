"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

export function SiteFooter() {
  const { lang } = useLanguage();

  return (
    <footer className="border-t border-border/60 bg-surface/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:px-6">
        <p className="font-mono text-xs tracking-widest uppercase">
          Rebolu<span className="text-ember">Zyon</span>
        </p>
        <p className="text-center text-xs">
          {lang === "fil"
            ? "Kathang-isip lamang. Lahat ng tauhan, ahensya, at pangyayari ay likha para sa laro."
            : "Work of fiction. All characters, organizations, and events are entirely fictional."}
        </p>
        <nav className="flex items-center gap-5 text-xs">
          <Link href="/faq" className="transition-colors hover:text-ember">
            FAQ
          </Link>
          <Link href="/privacy" className="transition-colors hover:text-ember">
            {lang === "fil" ? "Mga Tuntunin & Privacy" : "Terms & Privacy"}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
