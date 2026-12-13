import type { MetadataRoute } from "next";
import { fetchParts } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site";

// Only canonical, public pages. Admin pages are never listed.
const PATHS = [
  "/",
  "/repair-services",
  "/repair-services/screen-glass-replacement",
  "/doorstep-repair",
  "/spare-parts",
  "/about",
  "/legal",
];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const parts = await fetchParts();
  return [...PATHS, ...parts.map((p) => `/spare-parts/${p.slug}`)].map((p) => ({ url: `${SITE_URL}${p}` }));
}
