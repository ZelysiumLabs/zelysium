import Link from "next/link";
export const metadata = {
  title: "A private space. A clear identity.",
  alternates: { canonical: "/brand/" },
};
export default function Page() {
  return (
    <main id="main" className="document">
      <p className="eyebrow">Zelysium brand</p>
      <h1>A private space. A clear identity.</h1>
      <p className="lead">
        The Zelysium identity uses deep teal, ice blue and warm white, with a precise, cut-through
        emblem.
      </p>
      <div className="brand-preview">
        <img src="/brand/wordmark.svg" alt="Zelysium wordmark" width="600" height="100" />
      </div>
      <h2>Core palette</h2>
      <div className="swatches">
        {[
          { name: "Deep teal", hex: "#04181C" },
          { name: "Midnight", hex: "#071317" },
          { name: "Ice blue", hex: "#93D9EE" },
          { name: "Signal blue", hex: "#34B7DD" },
          { name: "Warm white", hex: "#F8F7F4" },
        ].map((c) => (
          <div className="swatch" key={c.hex}>
            <div style={{ background: c.hex }} />
            <p>
              {c.name}
              <br />
              {c.hex}
            </p>
          </div>
        ))}
      </div>
      <h2>Typography</h2>
      <p>
        DM Sans sets the tone for headlines and reading. Monospace labels create a quiet technical
        layer. Use generous space and direct language.
      </p>
      <h2>Asset library</h2>
      <div className="asset-grid">
        <div>
          <img
            src="/brand/profile.png"
            width="1000"
            height="1000"
            alt="Zelysium profile mark on deep teal"
          />
          <a href="/brand/profile.png" download>
            Download profile image
          </a>
        </div>
        <div>
          <img src="/brand/x-banner.png" width="1500" height="500" alt="Zelysium X header" />
          <a href="/brand/x-banner.png" download>
            Download X header
          </a>
          <p>
            <a href="/brand/mark.svg" download>
              Logo SVG
            </a>{" "}
            ·{" "}
            <a href="/brand/wordmark.svg" download>
              Wordmark SVG
            </a>{" "}
            ·{" "}
            <a href="/brand/social-card.png" download>
              Social card
            </a>
          </p>
        </div>
      </div>
      <h2>Keep it consistent</h2>
      <p>
        Keep the mark’s proportions. Give it at least half a mark’s width of clear space. Use the
        light mark on a dark field. Keep public copy specific to Zelysium and its actual release
        state.
      </p>
    </main>
  );
}
