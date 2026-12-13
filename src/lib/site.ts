// Public site settings read from environment variables (names only in .env.example).
const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const RAW_URL = process.env.NEXT_PUBLIC_SITE_URL ?? (fromVercel ? `https://${fromVercel}` : "http://localhost:3000");
// The live Vercel deployment always uses the real domain and is indexable.
const LIVE = process.env.VERCEL_ENV === "production";

export const SITE_URL = LIVE ? "https://bcares.xyz" : (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

// Search engines are blocked until the owner confirms all content (no demo data, no placeholders).
export const ALLOW_INDEXING = LIVE || process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

// Guard: never publish a sitemap/canonical that points at localhost while indexing is switched on.
if (ALLOW_INDEXING && process.env.NODE_ENV === "production" && /localhost|127\.0\.0\.1/.test(SITE_URL)) {
  throw new Error("NEXT_PUBLIC_ALLOW_INDEXING=true but NEXT_PUBLIC_SITE_URL is missing or points at localhost. Set the real domain.");
}
