import { site } from "@/lib/site";
export const metadata = { title: "Good questions.", alternates: { canonical: "/docs/faq/" } };
export default function Page() {
  return (
    <main id="main" className="document">
      <p className="eyebrow">Frequently asked</p>
      <h1>Good questions.</h1>
      <p className="lead">The essentials, without the guesswork.</p>
      <div className="faq">
        <details open>
          <summary>What is Zelysium?</summary>
          <p>
            Zelysium is the privacy protocol on Elysium, designed around shielded balances, private
            transfers and selective disclosure. The wallet is one way to use it.
          </p>
        </details>
        <details>
          <summary>Is Elysium itself a privacy network?</summary>
          <p>
            Elysium is an EVM execution layer for the Hyperliquid ecosystem. Zelysium brings the
            privacy protocol for assets and applications built there.
          </p>
        </details>
        <details>
          <summary>What does a private transfer hide?</summary>
          <p>
            The intended model protects the shielded amount and private recipient. Entry and exit
            transactions, transaction timing, fees and some network metadata remain observable.
          </p>
        </details>
        <details>
          <summary>What pays for gas on Elysium?</summary>
          <p>HYPE is Elysium’s native gas token.</p>
        </details>
        <details>
          <summary>Can I inspect the code?</summary>
          <p>
            Yes. Explore the source and developer documentation at{" "}
            <a
              href={site.github || "https://github.com/ZelysiumLabs/zelysium"}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            .
          </p>
        </details>
      </div>
    </main>
  );
}
