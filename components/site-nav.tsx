"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links: { href: string; label: string; id?: string; types: string[] }[] = [
  { href: "/#story", label: "Story", id: "story", types: ["nav-back"] },
  { href: "/#modes", label: "Modes", id: "modes", types: ["nav-back"] },
  { href: "/#survivors", label: "Survivors", id: "survivors", types: ["nav-back"] },
  { href: "/#world", label: "The World", id: "world", types: ["nav-back"] },
  { href: "/#roadmap", label: "Roadmap", id: "roadmap", types: ["nav-back"] },
  { href: "/docs", label: "Docs", types: ["nav-forward"] },
];

// Every section on the homepage, in order — ids without a nav link
// (features, tech, download) still clear the highlight as you pass them.
const sectionIds = [
  "story",
  "modes",
  "features",
  "survivors",
  "mutants",
  "world",
  "tech",
  "roadmap",
  "download",
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const onScroll = () => {
      if (window.scrollY < 200) {
        setActiveSection(null);
        return;
      }
      const marker = window.scrollY + window.innerHeight * 0.4;
      let current: string | null = null;
      for (const el of sections) {
        if (el.getBoundingClientRect().top + window.scrollY <= marker) {
          current = el.id;
        }
      }
      setActiveSection(current);
    };

    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  const isActive = (l: (typeof links)[number]) =>
    l.id
      ? pathname === "/" && activeSection === l.id
      : pathname.startsWith("/docs");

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
              aria-current={isActive(l) ? (l.id ? "location" : "page") : undefined}
              className={`relative text-sm transition-colors hover:text-ember ${
                isActive(l) ? "text-ember" : "text-muted"
              }`}
            >
              {l.label}
              <span
                className={`absolute -bottom-2 left-0 h-0.5 w-full origin-center rounded-full bg-ember transition-transform duration-300 ease-out ${
                  isActive(l) ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </Link>
          ))}
          <Link
            href="/#download"
            transitionTypes={["nav-back"]}
            aria-current={
              pathname === "/" && activeSection === "download"
                ? "location"
                : undefined
            }
            className={`rounded-md px-4 py-2 text-sm font-semibold text-black transition-colors ${
              pathname === "/" && activeSection === "download"
                ? "bg-ember-dim ring-1 ring-ember/60"
                : "bg-ember hover:bg-ember-dim"
            }`}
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
                aria-current={
                  isActive(l) ? (l.id ? "location" : "page") : undefined
                }
                className={`rounded-md px-3 py-2.5 text-sm transition-colors ${
                  isActive(l)
                    ? "bg-surface-2 text-ember"
                    : "text-muted hover:bg-surface-2 hover:text-ember"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/#download"
              transitionTypes={["nav-back"]}
              onClick={() => setOpen(false)}
              aria-current={
                pathname === "/" && activeSection === "download"
                  ? "location"
                  : undefined
              }
              className={`mt-2 rounded-md px-3 py-2.5 text-center text-sm font-semibold text-black ${
                pathname === "/" && activeSection === "download"
                  ? "bg-ember-dim"
                  : "bg-ember"
              }`}
            >
              Download
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
