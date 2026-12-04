import Link from "next/link";
export const metadata = {
  title: "Privacy, by design.",
  alternates: { canonical: "/docs/privacy/" },
};
export default function Page() {
  return (
    <main id="main" className="document">
      <p className="eyebrow">The privacy model</p>
      <h1>Privacy, by design.</h1>
      <p className="lead">
        A closer look at the information held by the wallet and the data used for public
        verification.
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
      <h2>Selective disclosure</h2>
      <p>
        Sharing a receipt or viewing capability is designed to be intentional and scoped to the
        information you choose.
      </p>
      <Link href="/docs/architecture/" className="button outline">
        Explore the architecture
      </Link>
    </main>
  );
}
