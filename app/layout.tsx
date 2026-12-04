import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header, Footer } from "@/components/Shell";
import { site } from "@/lib/site";
import "./globals.css";
const dmSans = localFont({
  src: "../public/fonts/dm-sans.ttf",
  display: "swap",
  variable: "--font-sans",
  weight: "100 1000",
});
export const metadata: Metadata = {
  title: { default: "Zelysium | Privacy Protocol on Elysium", template: "%s | Zelysium" },
  description: site.description,
  ...(site.url ? { metadataBase: new URL(site.url), alternates: { canonical: "/" } } : {}),
  openGraph: {
    title: "Zelysium | Privacy Protocol on Elysium",
    description: site.description,
    type: "website",
    siteName: "Zelysium",
    ...(site.url
      ? {
          images: [
            {
              url: "/brand/social-card.png",
              width: 1200,
              height: 630,
              alt: "Zelysium, the privacy protocol on Elysium.",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "Zelysium | Privacy Protocol on Elysium",
    description: site.description,
    ...(site.url ? { images: ["/brand/social-card.png"] } : {}),
  },
  robots: site.url ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: "/brand/mark.svg", apple: "/brand/apple-touch-icon.png" },
};
export const viewport: Viewport = { themeColor: "#04181c" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={dmSans.variable}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
