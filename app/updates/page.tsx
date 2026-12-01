import Link from "next/link";
import { site } from "@/lib/site";
export const metadata = {
  title: "The work, as it happens.",
  alternates: { canonical: "/updates/" },
};
export default function Page() {
  return (
    <main id="main" className="document">
      <p className="eyebrow">Project updates</p>
      <h1>The work, as it happens.</h1>
      <p className="lead">A place for concrete progress, release notes and what comes next.</p>
      <div className="card-grid">
        <Link className="card-link" href="/updates/privacy-and-enforcement/">
          <span className="card-label">DESIGN NOTES</span>
          <h2>A Valid Proof Can Still Leave Your Wallet Exposed</h2>
          <p>What payment privacy needs beyond the proof.</p>
        </Link>
      </div>
      <article>
        <p className="eyebrow">1 December 2026</p>
        <h2>Meet Zelysium.</h2>
        <p>
          We’re building a private space for assets on Elysium. The starting point is
          straightforward: a payment shouldn’t require someone to expose the rest of their wallet.
        </p>
        <p>
          The first preparation brings together the identity, website, documentation, payment
          primitives, encrypted seed storage and Elysium client. The next engineering milestone is
          the settlement integration.
        </p>
        <p>
          Follow @ZelysiumLabs for project updates, privacy design notes and progress on the Elysium
          integration.
        </p>
        {site.x && (
          <a className="button light" href={site.x} target="_blank" rel="noreferrer">
            Follow on X
          </a>
        )}
      </article>
    </main>
  );
}
