import Link from "next/link";
export const metadata = {
  title: "Inside the private space.",
  alternates: { canonical: "/docs/architecture/" },
};
export default function Page() {
  return (
    <main id="main" className="document">
      <p className="eyebrow">Protocol architecture</p>
      <h1>Inside the private space.</h1>
      <p className="lead">
        A concrete division between payment validation, wallet secrets, and Elysium execution.
      </p>
      <h2>Four responsibilities</h2>
      <div className="card-grid">
        <div className="info-card">
          <h2>Payment core</h2>
          <p>
            Bounded Orchard v2 proof and authorization validation, commitments, anchors, nullifiers,
            and payment framing.
          </p>
        </div>
        <div className="info-card">
          <h2>Wallet secrets</h2>
          <p>
            Password-based encrypted seed storage, authenticated encryption and explicit recovery
            formats.
          </p>
        </div>
        <div className="info-card">
          <h2>Elysium client</h2>
          <p>
            Chain-aware EVM RPC reads, checked network identity, integer amounts and transaction
            observation.
          </p>
        </div>
        <div className="info-card">
          <h2>Settlement adapter</h2>
          <p>
            The remaining execution work: verifier support, asset custody, atomic state updates and
            withdrawals on Elysium.
          </p>
        </div>
      </div>
      <h2>A payment, step by step</h2>
      <ol>
        <li>The wallet constructs notes and a proof using its private keys.</li>
        <li>
          The authorization context binds the payment to a network, expiry and public effects.
        </li>
        <li>
          The execution layer authenticates current state, checks the proof, and rejects spent
          nullifiers.
        </li>
        <li>The execution layer applies value movement and commitment updates atomically.</li>
        <li>The recipient recovers their notes from authenticated history.</li>
      </ol>
      <h2>The EVM boundary</h2>
      <p>
        Elysium uses EVM execution. The included Rust verifier is an offchain component, not an EVM
        smart contract. A relayer accepting a proof cannot substitute for verification enforced by
        settlement.
      </p>
      <p>
        The deployment design must select and validate an EVM-compatible proof verifier or a
        reviewed proof-aggregation boundary. No contract address is asserted until that work has
        been implemented and tested.
      </p>
      <h2>Amounts and asset identity</h2>
      <p>
        EVM assets commonly use 18 decimal places, while the payment core has bounded integer
        values. The integration must define asset domains, note units, exact conversion and overflow
        rules. It must never round a deposit silently or treat a native gas token and another asset
        as interchangeable.
      </p>
      <h2>Replay protection</h2>
      <p>
        Each deployment needs a fresh domain binding chain ID, pool address, asset identity and
        protocol version. A payment prepared for one pool must fail on another. The core uses
        independent framing and anchor domains.
      </p>
      <h2>Source layout</h2>
      <pre>
        <code>{`app/                     Website and documentation
components/              Shared interface and privacy story
protocol/payments/       Payment validation and state primitives
clients/wallet-seed/     Encrypted seed storage
packages/elysium/        EVM network client and integer units
docs/                    Engineering and release specifications
content/                 Published website article
public/brand/            Original website identity`}</code>
      </pre>
      <Link href="/build/" className="button light">
        Build with Zelysium
      </Link>
    </main>
  );
}
