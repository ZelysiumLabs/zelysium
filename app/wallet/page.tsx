import Link from "next/link";
import { site } from "@/lib/site";
export const metadata = {
  title: "A wallet for the privacy protocol.",
  alternates: { canonical: "/wallet/" },
};
export default function Page() {
  return (
    <main id="main" className="document">
      <p className="eyebrow">The Zelysium wallet</p>
      <h1>One way to use Zelysium.</h1>
      <p className="lead">
        The wallet gives people a direct way to shield, send and recover with the Zelysium privacy
        protocol on Elysium.
      </p>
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
        </div>
      )}
    </main>
  );
}
