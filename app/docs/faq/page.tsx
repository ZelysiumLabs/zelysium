import Link from "next/link";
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
            Zelysium is a privacy project for the Elysium ecosystem, designed around shielded
            balances, private transfers and intentional disclosure.
          </p>
        </details>
        <details>
          <summary>Is Zelysium live?</summary>
          <p>
            The website, documentation and initial code packages are prepared. The Elysium
            settlement integration and a public wallet are still in development. Check the status
            page for the current state.
          </p>
        </details>
        <details>
          <summary>Is Elysium itself a privacy network?</summary>
          <p>
            Elysium is an EVM execution layer for the Hyperliquid ecosystem. Zelysium is a separate
            project proposing a shielded environment on that infrastructure.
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
          <p>
            HYPE is Elysium’s native gas token. Zelysium’s final fee and relaying model must be
            validated with the settlement implementation.
          </p>
        </details>
        <details>
          <summary>Is there a token or contract address?</summary>
          <p>
            No Zelysium token contract or pool contract is announced on this site. Official
            addresses will be published alongside their deployment and verification records.
          </p>
        </details>
        <details>
          <summary>Can I inspect the code?</summary>
          <p>
            The repository is being prepared for the project’s official GitHub account. The
            developer page describes the packages and current integration boundary.
          </p>
        </details>
      </div>
    </main>
  );
}
