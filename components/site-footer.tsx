import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-surface/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:px-6">
        <p className="font-mono text-xs tracking-widest uppercase">
          Rebolu<span className="text-ember">Zyon</span>
        </p>
        <p className="text-xs">Survive the fall. Outlast the living.</p>
        <nav className="flex items-center gap-5 text-xs">
          <Link href="/faq" className="transition-colors hover:text-ember">
            FAQ
          </Link>
          <Link href="/privacy" className="transition-colors hover:text-ember">
            Terms &amp; Privacy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
