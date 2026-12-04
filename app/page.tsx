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
          <p className="eyebrow hero-eyebrow">THE PRIVACY PROTOCOL ON ELYSIUM</p>
          <h1>
            Your world.
            <br />
            <span>Kept yours.</span>
          </h1>
          <p className="hero-description">
            Shielded balances, private transfers and selective sharing.
            <br className="desktop-break" /> Built for assets and applications on Elysium.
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
            <Mark /> Zelysium is the privacy protocol on Elysium
          </span>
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
          Privacy should belong
          <br />
          to <em>every transaction.</em>
        </h2>
        <div className="manifesto-bottom">
          <p>Move value with the details in your hands.</p>
          <p>
            Zelysium is building a shielded payment protocol for Elysium. Proofs are designed to
            validate transfers while amounts and recipients stay private. A wallet is one way to use
            it.
          </p>
        </div>
      </section>
      <PrivacyStory />
      <section className="boundary section-pad">
        <div>
          <p className="eyebrow">Inside the protocol</p>
          <h2>
            One shared foundation.
            <br />
            <span>Many ways to use it.</span>
          </h2>
          <p>
            Shielded notes, payment proofs and selective disclosure form the core. Wallets and
            applications can build different experiences around the same rules.
          </p>
          <Link className="button outline" href="/docs/privacy/">
            Explore the protocol
          </Link>
        </div>
        <div className="boundary-table">
          <div className="boundary-row">
            <span>Shielded balances</span>
            <strong>Encrypted notes</strong>
          </div>
          <div className="boundary-row">
            <span>Private transfers</span>
            <strong>Payment proofs</strong>
          </div>
          <div className="boundary-row">
            <span>Selective sharing</span>
            <strong>Chosen receipts</strong>
          </div>
          <div className="boundary-row">
            <span>Elysium integration</span>
            <strong>Protocol design</strong>
          </div>
          <p>One protocol, with room for wallets and applications to build on it.</p>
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
            The private side
            <br />
            of Elysium.
          </h2>
          <p>
            Elysium brings EVM execution to the Hyperliquid ecosystem. Zelysium is building a
            privacy protocol for moving assets there with more control over what people reveal.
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
