export function httpsUrl(value?: string): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password
      ? url.href.replace(/\/$/, "")
      : undefined;
  } catch {
    return undefined;
  }
}
export const site = {
  name: "Zelysium",
  description:
    "A private space for your assets on Elysium. Explore the design for shielded balances, private transfers and disclosure on your terms.",
  url: httpsUrl(process.env.NEXT_PUBLIC_SITE_URL || "https://zelysium.xyz"),
  github: httpsUrl(
    process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/ZelysiumLabs/zelysium",
  ),
  x: httpsUrl(process.env.NEXT_PUBLIC_X_URL || "https://x.com/ZelysiumLabs"),
  wallet: httpsUrl(process.env.NEXT_PUBLIC_WALLET_URL),
};
export const navigation = [
  { href: "/#privacy", label: "Privacy" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/build/", label: "Build" },
  { href: "/docs/", label: "Docs" },
];
