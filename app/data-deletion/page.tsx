import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "Data Deletion | REBOLUZYON",
  description:
    "How to permanently delete your REBOLUZYON account and all associated data.",
};

const steps = [
  "Open REBOLUZYON and sign in to your account.",
  "Go to Settings > Account.",
  "Press DELETE ACCOUNT and confirm.",
  "Your cloud profile, stats, rank, coins, unlocks, match history, and friends are permanently removed.",
];

export default function DataDeletionPage() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto w-full max-w-3xl px-6 pt-28 pb-20">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">
          REBOLUZYON
        </p>
        <h1 className="text-glow mt-2 mb-2 text-4xl font-bold text-ember">
          User Data Deletion
        </h1>
        <p className="mb-10 text-sm text-muted">
          How to permanently erase your account and everything tied to it.
        </p>

        <section className="card rounded-lg border border-border bg-surface p-6">
          <h2 className="mb-3 text-lg font-semibold">In-game (recommended)</h2>
          <ol className="list-decimal space-y-2 pl-5 text-sm text-muted">
            {steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>

        <section className="card mt-8 rounded-lg border border-border bg-surface p-6">
          <h2 className="mb-3 text-lg font-semibold">By email</h2>
          <p className="text-sm text-muted">
            Can&apos;t reach the game? Email{" "}
            <a
              href="mailto:francogregorio2004@gmail.com?subject=REBOLUZYON%20data%20deletion"
              className="text-ember hover:underline"
            >
              francogregorio2004@gmail.com
            </a>{" "}
            from the address linked to your account (or include your Player ID)
            with the subject &quot;REBOLUZYON data deletion&quot; and we&apos;ll
            remove everything within 30 days.
          </p>
        </section>

        <section className="card mt-8 rounded-lg border border-border bg-surface p-6">
          <h2 className="mb-3 text-lg font-semibold">What gets deleted</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted">
            <li>Your Unity Authentication account and linked sign-in identities (Facebook, Google).</li>
            <li>Cloud-saved profile: display name, coins, weapon and character unlocks, rank points.</li>
            <li>Match history, leaderboard entries, and friend relationships.</li>
            <li>Local save data on your device (removed on next launch).</li>
          </ul>
        </section>

        <p className="mt-10 text-sm text-muted">
          <Link href="/" className="text-ember hover:underline">
            Back to site
          </Link>
        </p>
      </main>
    </>
  );
}
