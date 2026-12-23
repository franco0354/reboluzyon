import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "FAQ | REBOLUZYON",
  description:
    "Frequently asked questions about REBOLUZYON — downloads, requirements, accounts, saves, and support.",
};

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "Where can I download REBOLUZYON?",
    a: (
      <>
        From the <Link href="/#download" className="text-ember hover:underline">Download section</Link>{" "}
        on this site — grab the Windows installer (ReboluZyonSetup.exe, ~231 MB)
        or the portable zip straight from our{" "}
        <a
          href="https://franco0354.itch.io/reboluzyon"
          target="_blank"
          rel="noopener noreferrer"
          className="text-ember hover:underline"
        >
          itch.io page
        </a>
        . Once installed, the built-in signed in-game auto-updater keeps your
        build up to date automatically.
      </>
    ),
  },
  {
    q: "Is the game free?",
    a: "Yes — REBOLUZYON is completely free for Windows. No purchases, no subscriptions, no ads.",
  },
  {
    q: "What are the minimum requirements?",
    a: "Windows 10 64-bit (21H2+), Intel Core i5-8400 / Ryzen 5 2600, 8 GB RAM, GTX 1060 6GB / RX 580, DirectX 12, and 5 GB free space. That gets you 1080p on Low settings.",
  },
  {
    q: "What game modes are there?",
    a: "Four modes across two maps (Lungsod ng Silangan and Flooded Village): Wave Survival against escalating hordes & Blood Moon nights, offline AI Battle Royale, Online Multiplayer (Solo, Duo, and Alliance Mode up to 8 players with Vivox voice chat), and Practice Range. Check the Docs for the full field manual.",
  },
  {
    q: "Do I need an account to play?",
    a: "You can create an in-game account with a username and password, or sign in with Facebook or Google. Your account is what syncs your progress.",
  },
  {
    q: "Where is my progress saved?",
    a: "Your profile — coins, operative & skin unlocks, weapon upgrades, 50-tier Battle Pass progress, rank, match history, and settings — is cloud-saved through Unity Gaming Services and Supabase, so it follows you across devices.",
  },
  {
    q: "How do I delete my account and data?",
    a: (
      <>
        In-game via Settings &gt; Account &gt; Delete Account, or by email. Full
        steps are in the{" "}
        <Link href="/privacy#data-deletion" className="text-ember hover:underline">
          User Data Deletion
        </Link>{" "}
        section of our Terms &amp; Privacy page.
      </>
    ),
  },
  {
    q: "I found a bug or want to give feedback.",
    a: (
      <>
        Drop a comment or rating on the{" "}
        <a
          href="https://franco0354.itch.io/reboluzyon"
          target="_blank"
          rel="noopener noreferrer"
          className="text-ember hover:underline"
        >
          itch.io page
        </a>
        , or email{" "}
        <a
          href="mailto:francogregorio2004@gmail.com"
          className="text-ember hover:underline"
        >
          francogregorio2004@gmail.com
        </a>
        .
      </>
    ),
  },
];

export default function FaqPage() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto w-full max-w-3xl px-6 pt-28 pb-20">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">
          REBOLUZYON
        </p>
        <h1 className="text-glow mt-2 mb-2 text-4xl font-bold text-ember">
          FAQ
        </h1>
        <p className="mb-10 text-sm text-muted">
          Quick answers about downloads, requirements, accounts, and support.
        </p>

        <div className="space-y-4">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="card group rounded-lg border border-border bg-surface"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-sm font-semibold transition-colors hover:text-ember [&::-webkit-details-marker]:hidden">
                {f.q}
                <svg
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 fill-current text-ember transition-transform duration-300 group-open:rotate-180"
                >
                  <path d="M6 8.5 1.5 4h9z" />
                </svg>
              </summary>
              <p className="border-t border-border/60 px-5 py-4 text-sm text-muted">
                {f.a}
              </p>
            </details>
          ))}
        </div>

        <p className="mt-10 text-sm text-muted">
          Still stuck? Email{" "}
          <a
            href="mailto:francogregorio2004@gmail.com"
            className="text-ember hover:underline"
          >
            francogregorio2004@gmail.com
          </a>
          {" · "}
          <Link href="/" className="text-ember hover:underline">
            Back to site
          </Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
