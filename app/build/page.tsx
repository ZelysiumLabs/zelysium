import Link from "next/link";
import { site } from "@/lib/site";
export const metadata = { title: "Build the private side.", alternates: { canonical: "/build/" } };
export default function Page() {
  return (
    <main id="main" className="document">
      <p className="eyebrow">For developers</p>
      <h1>Build the private side.</h1>
      <p className="lead">
        Payment primitives, clear interfaces and an Elysium integration designed to be inspected.
      </p>
      <div className="card-grid">
        <Link className="card-link" href="/docs/architecture/">
          <span className="card-label">DESIGN</span>
          <h2>Architecture</h2>
          <p>Read the separation between proof validation and asset settlement.</p>
        </Link>
        <Link className="card-link" href="/docs/privacy/">
          <span className="card-label">BOUNDARIES</span>
          <h2>Privacy model</h2>
          <p>Understand what a shielded environment protects, and what it exposes.</p>
        </Link>
      </div>
      <h2 id="source">Source, with context.</h2>
      <p>
        The Zelysium repository contains the website, standalone payment validation and encrypted
        seed modules, an Elysium RPC client, tests, and integration specifications.
      </p>
      {site.github ? (
        <a className="button light" href={site.github} target="_blank" rel="noreferrer">
          Open GitHub
        </a>
      ) : (
        <p>
          The official GitHub destination will appear here when the project account is connected.
        </p>
      )}
      <h2>Local development</h2>
      <pre>
        <code>{`npm ci
npm run dev

# Website and Elysium client checks
npm run typecheck
npm test
npm run build

# Payment and encrypted seed libraries
cargo test --workspace --lib`}</code>
      </pre>
      <h2>Integration work</h2>
      <p>
        The repository’s Elysium specification defines required verifier behavior, chain and asset
        domains, decimal conversion, nullifier updates and withdrawal authorization. The RPC client
        makes read-only network observations. It does not submit a shielded transfer.
      </p>
      <h2>Contributing</h2>
      <p>
        Engineering issues should identify the affected boundary, expected invariant and a
        reproducible test. Never include a seed, spending key, recovery file or service credential.
      </p>
      <Link href="/docs/roadmap/" className="text-link">
        Explore the development path
      </Link>
    </main>
  );
}
