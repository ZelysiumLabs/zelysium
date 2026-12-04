import Link from "next/link";
export const metadata = {
  title: "Evidence you can inspect.",
  alternates: { canonical: "/explorer/" },
};
export default function Page() {
  return (
    <main id="main" className="document">
      <p className="eyebrow">Explorer</p>
      <h1>Evidence you can inspect.</h1>
      <p className="lead">
        A clear view of public verification data, with private payment details kept outside it.
      </p>
      <h2>Designed for a clear view</h2>
      <p>
        Pool deployments, commitment roots, spent nullifiers and confirmed public transactions.
        Private note values and receiving addresses do not belong in the public view.
      </p>
      <div className="doc-actions">
        <a
          className="button light"
          href="https://elysium.kinetiq.xyz/explorer"
          target="_blank"
          rel="noreferrer"
        >
          Open Elysium explorer
        </a>
        <Link className="button outline" href="/docs/privacy/">
          Read the privacy model
        </Link>
      </div>
    </main>
  );
}
