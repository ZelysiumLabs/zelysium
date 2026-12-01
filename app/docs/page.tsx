import Link from "next/link";
import { site } from "@/lib/site";
export const metadata = { title: "A little clarity.", alternates: { canonical: "/docs/" } };
export default function Page() {
  return (
    <main id="main" className="document">
      <p className="eyebrow">Zelysium documentation</p>
      <h1>A little clarity.</h1>
      <p className="lead">
        The ideas, architecture and boundaries behind a private space for your assets on Elysium.
      </p>
      <div className="card-grid">
        <Link className="card-link" href="/docs/privacy/">
          <span className="card-label">PRIVACY</span>
          <h2>What stays yours</h2>
          <p>
            Understand the information the protocol is designed to protect, and what remains
            visible.
          </p>
        </Link>
        <Link className="card-link" href="/docs/architecture/">
          <span className="card-label">ARCHITECTURE</span>
          <h2>Inside the design</h2>
          <p>Notes, proofs, spend markers and the Elysium execution boundary.</p>
        </Link>
        <Link className="card-link" href="/docs/roadmap/">
          <span className="card-label">DEVELOPMENT</span>
          <h2>What comes next</h2>
          <p>The path from payment primitives to a verified Elysium integration.</p>
        </Link>
        <Link className="card-link" href="/docs/faq/">
          <span className="card-label">QUESTIONS</span>
          <h2>A few useful answers</h2>
          <p>Networks, wallet availability, native gas and project status.</p>
        </Link>
      </div>
      <h2>The starting point</h2>
      <p>
        Public ledgers make balances and transaction relationships easy to inspect. Zelysium
        explores a different experience for Elysium: a shielded space where a user can hold assets
        and send payments without publishing each private payment’s amount or recipient.
      </p>
      <p>
        The repository includes payment validation primitives, encrypted wallet seed tooling, an
        Elysium client, and the website. The EVM settlement integration is a distinct engineering
        milestone.
      </p>
      <div className="doc-actions">
        <Link className="button light" href="/docs/architecture/">
          Read the architecture
        </Link>
        <Link className="button outline" href="/status/">
          Current status
        </Link>
      </div>
    </main>
  );
}
