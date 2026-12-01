import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="document">
      <p className="eyebrow">404</p>
      <h1>A quiet corner.</h1>
      <p>This page isn’t here. Let’s get you back to Zelysium.</p>
      <Link className="button light" href="/">
        Return home
      </Link>
    </main>
  );
}
