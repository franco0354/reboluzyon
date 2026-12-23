"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLanguage, type Lang } from "@/components/language-provider";
import navLogo from "@/public/reboluzyon-logo.png";

type SubItem = { href: string; label: Record<Lang, string> };

type NavItem = {
  href: string;
  label: Record<Lang, string>;
  id?: string;
  types: string[];
  children?: SubItem[];
};

const links: NavItem[] = [
  {
    href: "/#story",
    label: { fil: "Dossier", en: "Dossier" },
    id: "story",
    types: ["nav-back"],
  },
  {
    href: "/#modes",
    label: { fil: "Modes", en: "Modes" },
    id: "modes",
    types: ["nav-back"],
  },
  {
    href: "/#survivors",
    label: { fil: "Survivors", en: "Survivors" },
    id: "survivors",
    types: ["nav-back"],
  },
  {
    href: "/#world",
    label: { fil: "Mundo", en: "The World" },
    id: "world",
    types: ["nav-back"],
  },
  {
    href: "/#roadmap",
    label: { fil: "Roadmap", en: "Roadmap" },
    id: "roadmap",
    types: ["nav-back"],
  },
  {
    href: "/story",
    label: { fil: "Kwento", en: "Story" },
    types: ["nav-forward"],
    children: [
      { href: "/story#characters", label: { fil: "Mga Tauhan", en: "Key Figures" } },
      { href: "/story#deal", label: { fil: "Ang Kontrata", en: "The Contract" } },
      { href: "/story#whistleblower", label: { fil: "Si Lira & Kael", en: "Lira & Kael" } },
      { href: "/story#corruption", label: { fil: "Ang Direktorado & Ayuda", en: "The Directorate & Aid" } },
      { href: "/story#proyekto-bigas", label: { fil: "Proyektong Bigas", en: "Project Rice" } },
      { href: "/story#outbreak", label: { fil: "Ang Outbreak", en: "The Outbreak" } },
      { href: "/story#timeline", label: { fil: "Day 0 – Day 7", en: "Day 0 – Day 7" } },
      { href: "/story#mutants", label: { fil: "Pinagmulan ng Mutants", en: "Mutant Origins" } },
      { href: "/story#factions", label: { fil: "Mga Grupo & Lihim", en: "Factions & Secrets" } },
    ],
  },
  {
    href: "/docs",
    label: { fil: "Docs", en: "Docs" },
    types: ["nav-forward"],
    children: [
      { href: "/docs#controls", label: { fil: "Controls", en: "Controls" } },
      { href: "/docs#vitals", label: { fil: "Health, Armor & Helmet", en: "Health, Armor & Helmet" } },
      { href: "/docs#weapons", label: { fil: "Mga Armas", en: "Weapons" } },
      { href: "/docs#scopes", label: { fil: "Mga Scope", en: "Scopes" } },
      { href: "/docs#backpacks", label: { fil: "Mga Backpack", en: "Backpacks" } },
      { href: "/docs#consumables", label: { fil: "Consumables", en: "Consumables" } },
      { href: "/docs#economy", label: { fil: "Pera & Supply Machine", en: "Cash & Supply Machine" } },
      { href: "/docs#bloodmoon", label: { fil: "Day/Night & Blood Moon", en: "Day/Night & Blood Moon" } },
      { href: "/docs#rounds", label: { fil: "Zombie Rounds", en: "Zombie Rounds" } },
      { href: "/docs#mutants", label: { fil: "Mga Mutant", en: "Mutants" } },
      { href: "/docs#battleroyale", label: { fil: "BR, Safe Zone & Alliance", en: "BR, Safe Zone & Alliance" } },
    ],
  },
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
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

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

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isActive = (l: NavItem) =>
    l.id
      ? pathname === "/" && activeSection === l.id
      : pathname.startsWith(l.href);

  const overviewText = lang === "fil" ? "Buod" : "Overview";
  const downloadText = lang === "fil" ? "I-download" : "Download";

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md"
    >
      <nav
        ref={navRef}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <Link
          href="/"
          transitionTypes={["nav-back"]}
          className="flex shrink-0 items-center gap-2.5"
        >
          <Image
            src={navLogo}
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

        <div className="hidden items-center gap-5 lg:flex xl:gap-6">
          {links.map((l) =>
            l.children ? (
              <div
                key={l.href}
                className="relative"
                onMouseEnter={() => setOpenDropdown(l.href)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="flex items-center gap-1">
                  <Link
                    href={l.href}
                    transitionTypes={l.types}
                    onClick={() => setOpenDropdown(null)}
                    aria-current={isActive(l) ? "page" : undefined}
                    className={`relative text-sm transition-colors hover:text-ember ${
                      isActive(l) ? "text-ember" : "text-muted"
                    }`}
                  >
                    {l.label[lang]}
                    <span
                      className={`absolute -bottom-2 left-0 h-0.5 w-full origin-center rounded-full bg-ember transition-transform duration-300 ease-out ${
                        isActive(l) ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                  <button
                    type="button"
                    aria-label={`Toggle ${l.label[lang]} sections`}
                    aria-expanded={openDropdown === l.href}
                    aria-haspopup="true"
                    onClick={() =>
                      setOpenDropdown((prev) =>
                        prev === l.href ? null : l.href
                      )
                    }
                    className={`p-0.5 transition-colors hover:text-ember ${
                      isActive(l) ? "text-ember" : "text-muted"
                    }`}
                  >
                    <svg
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        openDropdown === l.href ? "rotate-180" : ""
                      }`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>

                {openDropdown === l.href && (
                  <div className="absolute right-0 top-full pt-3">
                    <div className="w-56 rounded-xl border border-border bg-surface/95 p-1.5 shadow-2xl backdrop-blur-md">
                      <Link
                        href={l.href}
                        transitionTypes={l.types}
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-lg px-3 py-2 font-mono text-[11px] font-semibold tracking-widest text-ember uppercase transition-colors hover:bg-surface-2"
                      >
                        {l.label[lang]} {overviewText}
                      </Link>
                      <div className="my-1 border-t border-border/60" />
                      {l.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          transitionTypes={l.types}
                          onClick={() => setOpenDropdown(null)}
                          className="block rounded-lg px-3 py-1.5 text-xs text-muted transition-colors hover:bg-surface-2 hover:text-ember"
                        >
                          {sub.label[lang]}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={l.href}
                href={l.href}
                transitionTypes={l.types}
                aria-current={
                  isActive(l) ? (l.id ? "location" : "page") : undefined
                }
                className={`relative whitespace-nowrap text-sm transition-colors hover:text-ember ${
                  isActive(l) ? "text-ember" : "text-muted"
                }`}
              >
                {l.label[lang]}
                <span
                  className={`absolute -bottom-2 left-0 h-0.5 w-full origin-center rounded-full bg-ember transition-transform duration-300 ease-out ${
                    isActive(l) ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            )
          )}

          <div className="flex items-center gap-2.5">
            <Link
              href="/#download"
              transitionTypes={["nav-back"]}
              aria-current={
                pathname === "/" && activeSection === "download"
                  ? "location"
                  : undefined
              }
              className={`whitespace-nowrap rounded-md px-4 py-2 text-sm font-semibold text-black transition-colors ${
                pathname === "/" && activeSection === "download"
                  ? "bg-ember-dim ring-1 ring-ember/60"
                  : "bg-ember hover:bg-ember-dim"
              }`}
            >
              {downloadText}
            </Link>

            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center rounded-md border border-border bg-surface p-0.5 font-mono text-[11px]"
            >
              <button
                type="button"
                onClick={() => setLang("fil")}
                aria-pressed={lang === "fil"}
                className={`rounded px-2 py-1 font-semibold transition-colors ${
                  lang === "fil"
                    ? "bg-ember text-black"
                    : "text-muted hover:text-foreground"
                }`}
              >
                FIL
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`rounded px-2 py-1 font-semibold transition-colors ${
                  lang === "en"
                    ? "bg-ember text-black"
                    : "text-muted hover:text-foreground"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-md border border-border lg:hidden"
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
        <div className="max-h-[80vh] overflow-y-auto border-t border-border bg-background px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) =>
              l.children ? (
                <div key={l.href} className="flex flex-col">
                  <div className="flex items-center justify-between">
                    <Link
                      href={l.href}
                      transitionTypes={l.types}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(l) ? "page" : undefined}
                      className={`flex-1 rounded-md px-3 py-2.5 text-sm transition-colors ${
                        isActive(l)
                          ? "bg-surface-2 text-ember"
                          : "text-muted hover:bg-surface-2 hover:text-ember"
                      }`}
                    >
                      {l.label[lang]}
                    </Link>
                    <button
                      type="button"
                      aria-label={`Toggle ${l.label[lang]} sections`}
                      aria-expanded={mobileExpanded === l.href}
                      onClick={() =>
                        setMobileExpanded((prev) =>
                          prev === l.href ? null : l.href
                        )
                      }
                      className="rounded-md px-3 py-2.5 text-muted hover:text-ember"
                    >
                      <svg
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileExpanded === l.href ? "rotate-180" : ""
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  </div>
                  {mobileExpanded === l.href && (
                    <div className="ml-3 flex flex-col gap-0.5 border-l border-border/60 py-1 pl-3">
                      {l.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          transitionTypes={l.types}
                          onClick={() => setOpen(false)}
                          className="rounded-md px-2.5 py-1.5 text-xs text-muted transition-colors hover:bg-surface-2 hover:text-ember"
                        >
                          {sub.label[lang]}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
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
                  {l.label[lang]}
                </Link>
              )
            )}
            <div className="mt-2 flex items-center gap-2">
              <Link
                href="/#download"
                transitionTypes={["nav-back"]}
                onClick={() => setOpen(false)}
                aria-current={
                  pathname === "/" && activeSection === "download"
                    ? "location"
                    : undefined
                }
                className={`flex-1 rounded-md px-3 py-2.5 text-center text-sm font-semibold text-black ${
                  pathname === "/" && activeSection === "download"
                    ? "bg-ember-dim"
                    : "bg-ember"
                }`}
              >
                {downloadText}
              </Link>
              <div
                role="group"
                aria-label="Language"
                className="inline-flex items-center rounded-md border border-border bg-surface p-1 font-mono text-xs"
              >
                <button
                  type="button"
                  onClick={() => setLang("fil")}
                  aria-pressed={lang === "fil"}
                  className={`rounded px-2.5 py-1.5 font-semibold transition-colors ${
                    lang === "fil"
                      ? "bg-ember text-black"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  FIL
                </button>
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  aria-pressed={lang === "en"}
                  className={`rounded px-2.5 py-1.5 font-semibold transition-colors ${
                    lang === "en"
                      ? "bg-ember text-black"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
