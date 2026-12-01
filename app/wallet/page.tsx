import Link from "next/link";
import { site } from "@/lib/site";
export const metadata = {
  title: "A wallet with room for privacy.",
  alternates: { canonical: "/wallet/" },
};
export default function Page() {
  return (
    <main id="main" className="document">
      <p className="eyebrow">The Zelysium wallet</p>
      <h1>A wallet with room for privacy.</h1>
      <p className="lead">
        Shield, send and recover. A simpler experience for the private side of Elysium.
      </p>
      <div className="notice">
        <p>
          Public wallet access is in development. The wallet opens here when its verified Elysium
          deployment is ready.
        </p>
      </div>
      <div className="card-grid">
        <div className="info-card">
          <h2>Your keys, close by</h2>
          <p>Encrypted seed storage and local key ownership are part of the foundation.</p>
        </div>
        <div className="info-card">
          <h2>A complete recovery path</h2>
          <p>
            Recovery must restore both key access and the authenticated history needed to find
            funds.
          </p>
        </div>
      </div>
      {site.wallet ? (
        <a className="button light" href={site.wallet} rel="noreferrer">
          Open wallet
        </a>
      ) : (
        <div className="doc-actions">
          <Link className="button light" href="/docs/privacy/">
            Understand the model
          </Link>
          <Link className="button outline" href="/status/">
            View launch status
          </Link>
        </div>
      )}
    </main>
  );
}
