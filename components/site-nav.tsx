"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/#story", label: "Story", types: ["nav-back"] },
  { href: "/#modes", label: "Modes", types: ["nav-back"] },
  { href: "/#survivors", label: "Survivors", types: ["nav-back"] },
  { href: "/#world", label: "The World", types: ["nav-back"] },
  { href: "/#roadmap", label: "Roadmap", types: ["nav-back"] },
  { href: "/docs", label: "Docs", types: ["nav-forward"] },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md"
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" transitionTypes={["nav-back"]} className="flex items-center gap-2.5">
          <Image
            src="/reboluzyon-logo.png"
            alt="Reboluzyon logo"
            width={36}
            height={36}
            className="rounded-md"
            priority
          />
          <span className="font-mono text-sm font-semibold tracking-widest uppercase">
            Rebolu<span className="text-ember">Zyon</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              transitionTypes={l.types}
              className="text-sm text-muted transition-colors hover:text-ember"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#download"
            transitionTypes={["nav-back"]}
            className="rounded-md bg-ember px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-ember-dim"
          >
            Download
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-md border border-border md:hidden"
        >
          <span
            className={`h-0.5 w-5 bg-foreground transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span className={`h-0.5 w-5 bg-foreground ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-0.5 w-5 bg-foreground transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                transitionTypes={l.types}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm text-muted hover:bg-surface-2 hover:text-ember"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/#download"
              transitionTypes={["nav-back"]}
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md bg-ember px-3 py-2.5 text-center text-sm font-semibold text-black"
            >
              Download
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
