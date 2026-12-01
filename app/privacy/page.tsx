import Link from "next/link";
import { site } from "@/lib/site";
export const metadata = { title: "Website privacy.", alternates: { canonical: "/privacy/" } };
export default function Page() {
  return (
    <main id="main" className="document">
      <p className="eyebrow">This website</p>
      <h1>Website privacy.</h1>
      <p className="lead">A small website with a small data footprint.</p>
      <h2>No wallet connection required</h2>
      <p>
        This website does not ask for a seed phrase, connect to a wallet, or submit transactions.
        Its interactive privacy flow runs in your browser.
      </p>
      <h2>No analytics or advertising scripts</h2>
      <p>
        The source includes no analytics, advertising trackers or third-party font requests. Fonts
        and brand assets are served with the site. The hosting provider may process ordinary HTTP
        access logs.
      </p>
      <h2>External destinations</h2>
      <p>
        Following an external link takes you to that provider’s website, with its own privacy
        practices. External links on this site use a no-referrer relationship.
      </p>
      <h2>Protocol privacy</h2>
      <p>
        Website privacy and financial privacy are different. Read the protocol privacy model to
        understand the intended shielding boundary and remaining metadata.
      </p>
      <Link className="button outline" href="/docs/privacy/">
        Protocol privacy model
      </Link>
    </main>
  );
}
