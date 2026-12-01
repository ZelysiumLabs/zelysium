import Link from "next/link";
export const metadata = {
  title: "From design to daily use.",
  alternates: { canonical: "/docs/roadmap/" },
};
export default function Page() {
  return (
    <main id="main" className="document">
      <p className="eyebrow">Development path</p>
      <h1>From design to daily use.</h1>
      <p className="lead">Milestones are tied to working behavior. Dates follow evidence.</p>
      <div className="status-stack">
        <div className="status-item">
          <div>
            <strong>Brand, website and documentation</strong>
            <p>The independent identity and developer entry point.</p>
          </div>
          <span className="badge">Prepared</span>
        </div>
        <div className="status-item">
          <div>
            <strong>Payment and key primitives</strong>
            <p>Standalone libraries with their own tests.</p>
          </div>
          <span className="badge">Prepared</span>
        </div>
        <div className="status-item">
          <div>
            <strong>Elysium settlement integration</strong>
            <p>Verifier, asset accounting and atomic pool state.</p>
          </div>
          <span className="badge">Engineering</span>
        </div>
        <div className="status-item">
          <div>
            <strong>Wallet and explorer integration</strong>
            <p>End-to-end payment, discovery, recovery and receipts.</p>
          </div>
          <span className="badge">Planned</span>
        </div>
        <div className="status-item">
          <div>
            <strong>Independent review and release</strong>
            <p>Security review and verified production behavior.</p>
          </div>
          <span className="badge">Planned</span>
        </div>
      </div>
      <h2>What unlocks a public wallet</h2>
      <p>
        A verified settlement path, complete key recovery, replay protection, tested deposit and
        withdrawal accounting, and clear operational ownership. The website will link to the wallet
        when a real deployment is available.
      </p>
      <h2>Official launch channels</h2>
      <p>
        The final domain and official GitHub and X destinations are configured separately from the
        product. No token contract, ticker or launch date has been announced here.
      </p>
    </main>
  );
}
