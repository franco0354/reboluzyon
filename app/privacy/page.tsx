import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "Privacy Policy | REBOLUZYON",
  description:
    "How REBOLUZYON collects, uses, and protects your data — accounts, sign-in providers, cloud saves, and analytics.",
};

const sections = [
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
      "See /data-deletion for step-by-step deletion instructions.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto w-full max-w-3xl px-6 pt-28 pb-20">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">
          REBOLUZYON
        </p>
        <h1 className="text-glow mt-2 mb-2 text-4xl font-bold text-ember">
          Privacy Policy
        </h1>
        <p className="mb-10 text-sm text-muted">Last updated: December 2026</p>

        <div className="space-y-8">
          {sections.map((s) => (
            <section
              key={s.title}
              className="card rounded-lg border border-border bg-surface p-6"
            >
              <h2 className="mb-3 text-lg font-semibold">{s.title}</h2>
              <ul className="list-disc space-y-2 pl-5 text-sm text-muted">
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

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
    </>
  );
}
