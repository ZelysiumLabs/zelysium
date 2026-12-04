import Link from "next/link";
import { site } from "@/lib/site";
export const metadata = { title: "A little clarity.", alternates: { canonical: "/docs/" } };
export default function Page() {
  return (
    <main id="main" className="document">
      <p className="eyebrow">Zelysium documentation</p>
      <h1>A little clarity.</h1>
      <p className="lead">The design and architecture of the privacy protocol on Elysium.</p>
      <div className="card-grid">
        <Link className="card-link" href="/docs/privacy/">
          <span className="card-label">PRIVACY</span>
          <h2>What stays yours</h2>
          <p>Explore how shielded balances and private transfers are designed.</p>
        </Link>
        <Link className="card-link" href="/docs/architecture/">
          <span className="card-label">ARCHITECTURE</span>
          <h2>Inside the design</h2>
          <p>Notes, proofs, spend markers and the Elysium execution boundary.</p>
        </Link>
        <Link className="card-link" href="/docs/faq/">
          <span className="card-label">QUESTIONS</span>
          <h2>A few useful answers</h2>
          <p>Networks, privacy, gas and source code.</p>
        </Link>
      </div>
      <h2>The starting point</h2>
      <p>
        Zelysium is the privacy protocol on Elysium. Its design brings shielded balances, private
        transfers and selective sharing to assets and applications across the ecosystem.
      </p>
      <p>
        The repository includes payment validation primitives, encrypted wallet seed tooling, an
        Elysium client, and the website.
      </p>
      <div className="doc-actions">
        <Link className="button light" href="/docs/architecture/">
          Read the architecture
        </Link>
      </div>
    </main>
  );
}
