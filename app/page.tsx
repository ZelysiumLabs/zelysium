import Link from "next/link";
import PrivacyStory from "@/components/PrivacyStory";
import { Mark } from "@/components/Shell";
export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-art">
          <img
            src="/brand/sculpture.svg"
            width="1000"
            height="1000"
            alt="The Zelysium emblem, formed from translucent ice-blue glass"
            fetchPriority="high"
          />
        </div>
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">PRIVACY FOR ELYSIUM</p>
          <h1>
            Your world.
            <br />
            <span>Kept yours.</span>
          </h1>
          <p className="hero-description">
            A private space for your assets on Elysium.
            <br className="desktop-break" /> Built around what you choose to share.
          </p>
          <div className="hero-actions">
            <a className="button light" href="#privacy">
              Explore privacy
            </a>
            <Link className="button ghost" href="/docs/">
              Read the docs
            </Link>
          </div>
        </div>
        <div className="hero-base">
          <span className="mini-mark">
            <Mark /> A new space for onchain privacy
          </span>
          <Link href="/status/" className="status-label">
            In development
          </Link>
          <a className="scroll-label" href="#privacy">
            SCROLL TO EXPLORE <span className="scroll-line" />
          </a>
        </div>
      </section>
      <section className="manifesto section-pad" id="privacy">
        <div className="manifesto-top">
          <p className="eyebrow">The right to a private life</p>
          <span className="small-wordmark">ZELYSIUM</span>
        </div>
        <h2>
          Your wallet shouldn’t
          <br />
          tell your <em>whole story.</em>
        </h2>
        <div className="manifesto-bottom">
          <p>A payment can say too much. Your balance. Who you know. What you do next.</p>
          <p>
            Zelysium is being built to give Elysium users a private space for their assets, with
            proofs that verify activity while keeping the details out of view.
          </p>
        </div>
      </section>
      <PrivacyStory />
      <section className="boundary section-pad">
        <div>
          <p className="eyebrow">Know the boundary</p>
          <h2>
            Private by design.
            <br />
            <span>Clear about the details.</span>
          </h2>
          <p>
            Useful privacy starts with knowing what it protects. We make the model part of the
            product.
          </p>
          <Link className="button outline" href="/docs/privacy/">
            Understand the privacy model
          </Link>
        </div>
        <div className="boundary-table">
          <div className="boundary-row">
            <span>Shielded balances</span>
            <strong>Private</strong>
          </div>
          <div className="boundary-row">
            <span>Private transfer amounts</span>
            <strong>Private</strong>
          </div>
          <div className="boundary-row">
            <span>Entry and exit transactions</span>
            <span>Public</span>
          </div>
          <div className="boundary-row">
            <span>Transaction timing & fees</span>
            <span>Public</span>
          </div>
          <p>Target properties of the protocol design.</p>
        </div>
      </section>
      <section className="elysium-section section-pad">
        <div className="elysium-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
          <Mark />
        </div>
        <div>
          <p className="eyebrow">At home in the ecosystem</p>
          <h2>
            A private side
            <br />
            of Elysium.
          </h2>
          <p>
            Elysium brings EVM execution to the Hyperliquid ecosystem. Zelysium is designed to bring
            a private space to the assets and applications that live there.
          </p>
          <div className="ecosystem-tags">
            <span>EVM architecture</span>
            <span>HYPE gas</span>
            <span>HyperEVM settlement</span>
          </div>
          <a
            className="text-link"
            href="https://elysium.kinetiq.xyz/docs/what-is-elysium"
            target="_blank"
            rel="noreferrer"
          >
            Explore Elysium
          </a>
        </div>
      </section>
      <section className="build-strip section-pad">
        <p className="eyebrow">Built to be understood</p>
        <div>
          <h2>Go beyond the surface.</h2>
          <p>Read the design, explore the privacy model, and follow what comes next.</p>
        </div>
        <Link href="/build/" className="button light">
          For builders
        </Link>
      </section>
      <section className="closing section-pad">
        <Mark />
        <p className="eyebrow">ZELYSIUM</p>
        <h2>
          A little more freedom.
          <br />
          <span>A lot more yours.</span>
        </h2>
        <Link className="button light" href="/docs/">
          Get to know Zelysium
        </Link>
      </section>
    </main>
  );
}
