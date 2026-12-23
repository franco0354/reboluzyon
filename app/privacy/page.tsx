import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "Terms & Privacy | REBOLUZYON",
  description:
    "The rules for playing REBOLUZYON, how we collect and protect your data, and how to delete your account.",
};

const termsSections = [
  {
    title: "The game & your license",
    items: [
      "REBOLUZYON is a free third-person zombie survival game for Windows, distributed via itch.io.",
      "We grant you a personal, non-exclusive, non-transferable license to download and play the game for non-commercial use.",
      "You may not redistribute, resell, repackage, or re-upload the game or its assets without permission.",
    ],
  },
  {
    title: "Your account",
    items: [
      "Accounts are provided through Unity Authentication, with optional Facebook or Google sign-in.",
      "You are responsible for your credentials and for activity on your account.",
      "One account per player. Don't share, sell, or trade accounts.",
      "You can delete your account at any time — see the User Data Deletion section below.",
    ],
  },
  {
    title: "Coins, unlocks & virtual items",
    items: [
      "Coins, weapon unlocks, rank points, and other in-game items have no real-world monetary value.",
      "They cannot be bought with real money, cashed out, refunded, or transferred between accounts.",
      "We may rebalance, add, or remove items and features as the game evolves.",
    ],
  },
  {
    title: "Fair play",
    items: [
      "No cheats, aimbots, trainers, memory editing, or exploiting bugs for advantage.",
      "No harassment, hate speech, or abusive behavior toward other players.",
      "No interfering with the game's servers, leaderboards, or other players' sessions.",
      "Violations may result in a reset of your stats or a permanent account ban.",
    ],
  },
  {
    title: "Content & ownership",
    items: [
      "The game, its code, art, audio, story, and branding are owned by the developer.",
      "You're welcome to stream, record, and share gameplay footage and screenshots.",
      "Fan content is fine as long as it doesn't imply official endorsement or use our assets commercially.",
    ],
  },
  {
    title: "Third-party services",
    items: [
      "Unity Gaming Services powers sign-in, cloud saves, and leaderboards.",
      "itch.io hosts and delivers the game files.",
      "Facebook and Google sign-in are governed by those providers' own terms.",
    ],
  },
  {
    title: "Fictional work & non-affiliation",
    items: [
      "REBOLUZYON is entirely a work of fiction created for entertainment.",
      "All characters, corporations, agencies, nations (including the Republic of Luzania and Lungsod ng Silangan), and events depicted in the game and on this website are fictional.",
      "Any resemblance to real persons (living or dead), real governments, public officials, or actual events is purely coincidental and unintended.",
    ],
  },
  {
    title: "Disclaimers & changes",
    items: [
      "The game is provided as-is — it's a work in progress and may contain bugs or change at any time.",
      "We may suspend or discontinue online features, and progress may reset during development.",
      "We may update these terms; continued play after an update means you accept the new terms.",
    ],
  },
];

const privacySections = [
  {
    title: "What we collect",
    items: [
      "Account credentials — username and password when you register in-game.",
      "Social sign-in identity — your public Facebook or Google profile (name and email) when you choose to sign in with those providers.",
      "Gameplay profile — display name, coins, unlocks, rank points, match history, and settings, stored in Unity Cloud Save.",
      "Player ID — an anonymous Unity Authentication identifier used to sync your progress.",
    ],
  },
  {
    title: "How we use it",
    items: [
      "Signing you in and restoring your session.",
      "Cloud-saving your profile, unlocks, rank, and match history across devices.",
      "Leaderboards, friends, and lobby invites.",
    ],
  },
  {
    title: "What we never do",
    items: [
      "We do not sell, rent, or share your personal data with third parties.",
      "We do not read your Facebook friends list, posts, or messages.",
      "We do not serve ads or run cross-app tracking.",
    ],
  },
  {
    title: "Data storage & deletion",
    items: [
      "Data is stored by Unity Gaming Services on our behalf.",
      "You can delete your entire account — stats, cloud save, and friends — in-game via Settings > Delete Account.",
      "See the User Data Deletion section below for step-by-step instructions.",
    ],
  },
];

const deletionSteps = [
  "Open REBOLUZYON and sign in to your account.",
  "Go to Settings > Account.",
  "Press DELETE ACCOUNT and confirm.",
  "Your cloud profile, stats, rank, coins, unlocks, match history, and friends are permanently removed.",
];

const deletionScope = [
  "Your Unity Authentication account and linked sign-in identities (Facebook, Google).",
  "Cloud-saved profile: display name, coins, weapon and character unlocks, rank points.",
  "Match history, leaderboard entries, and friend relationships.",
  "Local save data on your device (removed on next launch).",
];

export default function TermsAndPrivacyPage() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto w-full max-w-3xl px-6 pt-28 pb-20">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">
          REBOLUZYON
        </p>
        <h1 className="text-glow mt-2 mb-2 text-4xl font-bold text-ember">
          Terms &amp; Privacy
        </h1>
        <p className="mb-10 text-sm text-muted">Last updated: December 2026</p>

        <p className="mb-10 text-sm text-muted">
          By downloading, installing, or playing REBOLUZYON you agree to these
          terms. If you don&apos;t agree, don&apos;t play.
        </p>

        <section id="terms" className="scroll-mt-24">
          <h2 className="mb-6 text-2xl font-bold">Terms of Service</h2>
          <div className="space-y-4">
            {termsSections.map((s) => (
              <details
                key={s.title}
                className="card group rounded-lg border border-border bg-surface"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-lg font-semibold transition-colors hover:text-ember [&::-webkit-details-marker]:hidden">
                  {s.title}
                  <svg
                    viewBox="0 0 12 12"
                    aria-hidden="true"
                    className="h-3 w-3 shrink-0 fill-current text-ember transition-transform duration-300 group-open:rotate-180"
                  >
                    <path d="M6 8.5 1.5 4h9z" />
                  </svg>
                </summary>
                <ul className="list-disc space-y-2 border-t border-border/60 px-5 py-4 pl-9 text-sm text-muted">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </section>

        <section id="privacy" className="mt-16 scroll-mt-24">
          <h2 className="mb-6 text-2xl font-bold">Privacy Policy</h2>
          <div className="space-y-4">
            {privacySections.map((s) => (
              <details
                key={s.title}
                className="card group rounded-lg border border-border bg-surface"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-lg font-semibold transition-colors hover:text-ember [&::-webkit-details-marker]:hidden">
                  {s.title}
                  <svg
                    viewBox="0 0 12 12"
                    aria-hidden="true"
                    className="h-3 w-3 shrink-0 fill-current text-ember transition-transform duration-300 group-open:rotate-180"
                  >
                    <path d="M6 8.5 1.5 4h9z" />
                  </svg>
                </summary>
                <ul className="list-disc space-y-2 border-t border-border/60 px-5 py-4 pl-9 text-sm text-muted">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </section>

        <section id="data-deletion" className="mt-16 scroll-mt-24">
          <h2 className="mb-2 text-2xl font-bold">User Data Deletion</h2>
          <p className="mb-6 text-sm text-muted">
            How to permanently erase your account and everything tied to it.
          </p>
          <div className="space-y-4">
            <details className="card group rounded-lg border border-border bg-surface">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-lg font-semibold transition-colors hover:text-ember [&::-webkit-details-marker]:hidden">
                In-game (recommended)
                <svg
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 fill-current text-ember transition-transform duration-300 group-open:rotate-180"
                >
                  <path d="M6 8.5 1.5 4h9z" />
                </svg>
              </summary>
              <ol className="list-decimal space-y-2 border-t border-border/60 px-5 py-4 pl-9 text-sm text-muted">
                {deletionSteps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </details>

            <details className="card group rounded-lg border border-border bg-surface">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-lg font-semibold transition-colors hover:text-ember [&::-webkit-details-marker]:hidden">
                By email
                <svg
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 fill-current text-ember transition-transform duration-300 group-open:rotate-180"
                >
                  <path d="M6 8.5 1.5 4h9z" />
                </svg>
              </summary>
              <p className="border-t border-border/60 px-5 py-4 text-sm text-muted">
                Can&apos;t reach the game? Email{" "}
                <a
                  href="mailto:francogregorio2004@gmail.com?subject=REBOLUZYON%20data%20deletion"
                  className="text-ember hover:underline"
                >
                  francogregorio2004@gmail.com
                </a>{" "}
                from the address linked to your account (or include your Player
                ID) with the subject &quot;REBOLUZYON data deletion&quot; and
                we&apos;ll remove everything within 30 days.
              </p>
            </details>

            <details className="card group rounded-lg border border-border bg-surface">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-lg font-semibold transition-colors hover:text-ember [&::-webkit-details-marker]:hidden">
                What gets deleted
                <svg
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 fill-current text-ember transition-transform duration-300 group-open:rotate-180"
                >
                  <path d="M6 8.5 1.5 4h9z" />
                </svg>
              </summary>
              <ul className="list-disc space-y-2 border-t border-border/60 px-5 py-4 pl-9 text-sm text-muted">
                {deletionScope.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </details>
          </div>
        </section>

        <p className="mt-10 text-sm text-muted">
          Questions? Contact us at{" "}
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
