import Link from "next/link";
export const metadata = {
  title: "Privacy has a boundary.",
  alternates: { canonical: "/docs/privacy/" },
};
export default function Page() {
  return (
    <main id="main" className="document">
      <p className="eyebrow">The privacy model</p>
      <h1>Privacy has a boundary.</h1>
      <p className="lead">
        Knowing what stays private matters just as much as knowing what remains visible.
      </p>
      <h2>The intended shielded space</h2>
      <p>
        A note represents value controlled by a spending key. The public state records a commitment
        to that note. A valid payment proves the necessary conditions without exposing the private
        amount or receiving address. A nullifier, or spend marker, makes repeat spending detectable.
      </p>
      <table className="doc-table">
        <thead>
          <tr>
            <th>Information</th>
            <th>Intended visibility</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Shielded note values and private recipients</td>
            <td>Known to the relevant key holders</td>
          </tr>
          <tr>
            <td>Spending and viewing keys</td>
            <td>Held on the user’s device</td>
          </tr>
          <tr>
            <td>Public deposits and withdrawals</td>
            <td>Visible onchain, including public accounts and amounts</td>
          </tr>
          <tr>
            <td>Commitments and spent nullifiers</td>
            <td>Public verification state</td>
          </tr>
          <tr>
            <td>Block timing, gas and fee payments</td>
            <td>Visible onchain</td>
          </tr>
          <tr>
            <td>IP addresses and request timing</td>
            <td>May be visible to network and RPC providers</td>
          </tr>
        </tbody>
      </table>
      <h2>Where links can form</h2>
      <p>
        Distinctive entry or exit amounts, close timing, public funding relationships, and reuse of
        public accounts can reveal correlations. A private balance does not hide the network
        connection used to reach an RPC service.
      </p>
      <h2>Keys and recovery</h2>
      <p>
        The encrypted seed module provides a device-local storage primitive. A finished wallet must
        also provide clear backup, restore, viewing-key and lost-device flows. Browser storage alone
        is not a backup.
      </p>
      <h2>Selective disclosure</h2>
      <p>
        Sharing a receipt or viewing capability should be intentional and scoped. The website
        describes that product direction; a production disclosure flow is not yet available.
      </p>
      <h2>Verification before release</h2>
      <p>
        The live Elysium verifier, pool accounting, withdrawal binding and recovery behavior must be
        validated together. The existence of a proof library does not establish privacy for an
        unimplemented integration.
      </p>
      <Link href="/docs/architecture/" className="button outline">
        Explore the architecture
      </Link>
    </main>
  );
}
