import Link from "next/link";
import { site } from "@/lib/site";
export const metadata = { title: "Where things stand.", alternates: { canonical: "/status/" } };
export default function Page() {
  return (
    <main id="main" className="document">
      <p className="eyebrow">Project status</p>
      <h1>Where things stand.</h1>
      <p className="lead">
        Zelysium is in development. This page separates the prepared launch materials from the
        network features that still need implementation.
      </p>
      <div className="status-stack">
        <div className="status-item">
          <strong>Website and documentation</strong>
          <span className="badge">Prepared</span>
        </div>
        <div className="status-item">
          <strong>Brand and launch assets</strong>
          <span className="badge">Prepared</span>
        </div>
        <div className="status-item">
          <strong>Payment core and key storage</strong>
          <span className="badge">Prepared</span>
        </div>
        <div className="status-item">
          <strong>Elysium pool deployment</strong>
          <span className="badge">Not deployed</span>
        </div>
        <div className="status-item">
          <strong>Public wallet</strong>
          <span className="badge">In development</span>
        </div>
        <div className="status-item">
          <strong>Independent security review</strong>
          <span className="badge">Not completed</span>
        </div>
      </div>
      <h2>Official destinations</h2>
      <p>
        Visit <a href="https://zelysium.xyz/">zelysium.xyz</a>, inspect the{" "}
        <a href={site.github}>GitHub repository</a>, or follow <a href={site.x}>@ZelysiumLabs</a>.
        There is no announced pool address or token address.
      </p>
      <h2>Latest preparation update</h2>
      <p>
        <time dateTime="2026-12-01">1 December 2026</time>. Website and engineering repository
        published. Payment primitives, encrypted seed storage and the read-only Elysium client are
        available for inspection. Settlement integration remains in development.
      </p>
      <Link className="button outline" href="/docs/roadmap/">
        View the development path
      </Link>
    </main>
  );
}
