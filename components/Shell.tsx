"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { navigation, site } from "@/lib/site";
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M16 10H48L54 20L26 44H48L42 54H10L4 44L32 20H10L16 10Z" fill="currentColor" />
      <path d="M49 29L59 21V44L49 52V29Z" fill="currentColor" opacity=".45" />
    </svg>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="wordmark" aria-label="Zelysium home">
          <Mark />
          <span>ZELYSIUM</span>
        </Link>
        <nav className={open ? "nav open" : "nav"} id="navigation" aria-label="Main navigation">
          {navigation.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              onClick={() => setOpen(false)}
              aria-current={path === n.href ? "page" : undefined}
            >
              {n.label}
            </Link>
          ))}
          <Link className="mobile-status" href="/status/">
            Launch status
          </Link>
        </nav>
        <Link href={site.wallet || "/wallet/"} className="header-cta">
          {site.wallet ? "Open wallet" : "Explore Zelysium"}
        </Link>
        <button
          className="menu-button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <Link href="/" className="wordmark">
            <Mark />
            <span>ZELYSIUM</span>
          </Link>
          <p>A private space on Elysium.</p>
        </div>
        <div className="footer-group">
          <span>Explore</span>
          <Link href="/wallet/">Wallet</Link>
          <Link href="/explorer/">Explorer</Link>
          <Link href="/status/">Launch status</Link>
        </div>
        <div className="footer-group">
          <span>Understand</span>
          <Link href="/docs/">Documentation</Link>
          <Link href="/docs/privacy/">Privacy model</Link>
          <Link href="/build/">For builders</Link>
        </div>
        <div className="footer-group">
          <span>Connect</span>
          <Link href="/brand/">Brand assets</Link>
          <Link href={site.github || "/build/#source"}>
            {site.github ? "GitHub" : "Source code"}
          </Link>
          <Link href={site.x || "/updates/"}>{site.x ? "X" : "Project updates"}</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Zelysium</p>
        <Link href="/privacy/">Website privacy</Link>
        <span>Designed for Elysium</span>
      </div>
    </footer>
  );
}
