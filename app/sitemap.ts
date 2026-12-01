import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const routes = [
  "/",
  "/brand/",
  "/build/",
  "/docs/",
  "/docs/architecture/",
  "/docs/faq/",
  "/docs/privacy/",
  "/docs/roadmap/",
  "/explorer/",
  "/privacy/",
  "/status/",
  "/updates/",
  "/updates/privacy-and-enforcement/",
  "/wallet/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `${site.url}${route}` }));
}
