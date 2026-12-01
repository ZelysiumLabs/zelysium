import Link from "next/link";
import { site } from "@/lib/site";
import blocks from "@/content/campaign/article.json";
export const metadata = {
  title: "A Valid Proof Can Still Leave Your Wallet Exposed",
  description:
    "Proof verification, gas, metadata and settlement: the boundaries of a private payment on Elysium.",
  alternates: { canonical: "/updates/privacy-and-enforcement/" },
  ...(site.url
    ? {
        openGraph: {
          images: [{ url: site.url + "/campaign/article/cover.png", width: 2000, height: 800 }],
        },
      }
    : {}),
};
function Inline({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(\*\*[^*]+\*\*)/g)
        .map((s, i) => (s.startsWith("**") ? <strong key={i}>{s.slice(2, -2)}</strong> : s))}
    </>
  );
}
function Reference({ text }: { text: string }) {
  const m = text.match(/^\[([^\]]+)\]\((https:\/\/[^)]+)\)$/);
  return m ? (
    <a href={m[2]} target="_blank" rel="noreferrer">
      {m[1]}
    </a>
  ) : (
    <>{text}</>
  );
}
export default function Page() {
  return (
    <main id="main" className="document longread">
      <p className="eyebrow">Zelysium / Design notes</p>
      <h1>A Valid Proof Can Still Leave Your Wallet Exposed</h1>
      <p className="article-meta">1 December 2026 · 6 minute read</p>
      <img
        className="article-cover"
        src="/campaign/article/cover.png"
        width="2000"
        height="800"
        alt="Private payment details sit inside a boundary, while the gas payer, RPC metadata and public entry remain observable."
      />
      <article className="article-body">
        {blocks.map((b, i) =>
          b.type === "heading" ? (
            <h2 key={i}>{b.text}</h2>
          ) : b.type === "figure" ? (
            <figure key={i}>
              <a href={`/campaign/article/${b.image}.png`} target="_blank" rel="noreferrer">
                <img
                  src={`/campaign/article/${b.image}.png`}
                  width="1920"
                  height="1080"
                  loading="lazy"
                  alt={b.text}
                />
              </a>
              <figcaption>{b.text}</figcaption>
            </figure>
          ) : b.type === "references" ? (
            <ul key={i}>
              {b.text.split("\n").map((s, j) => (
                <li key={j}>
                  <Reference text={s.slice(2)} />
                </li>
              ))}
            </ul>
          ) : (
            <p key={i}>
              <Inline text={b.text} />
            </p>
          ),
        )}
      </article>
      <div className="doc-actions">
        <a className="button outline" href="/campaign/article/article.txt" download>
          Download article text
        </a>
        <Link className="button outline" href={"/updates/"}>
          {"More project updates"}
        </Link>
      </div>
    </main>
  );
}
