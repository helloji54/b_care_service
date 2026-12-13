// Public site settings read from environment variables (names only in .env.example).
const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const RAW_URL = process.env.NEXT_PUBLIC_SITE_URL ?? (fromVercel ? `https://${fromVercel}` : "http://localhost:3000");
export const SITE_URL = RAW_URL.replace(/\/$/, "");

// Search engines are blocked until the owner confirms all content (no demo data, no placeholders).
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

// Guard: never publish a sitemap/canonical that points at localhost while indexing is switched on.
if (ALLOW_INDEXING && process.env.NODE_ENV === "production" && /localhost|127\.0\.0\.1/.test(SITE_URL)) {
  throw new Error("NEXT_PUBLIC_ALLOW_INDEXING=true but NEXT_PUBLIC_SITE_URL is missing or points at localhost. Set the real domain.");
}
