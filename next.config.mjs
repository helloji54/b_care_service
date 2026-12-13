/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV !== "production";
// Real HTTPS deployment (Vercel). HTTPS-only rules must NOT be sent on a plain http test server
// (for example a phone opening http://192.168.x.x:3000), or the browser refuses to load the page's scripts and styles.
const isHttpsDeploy = Boolean(process.env.VERCEL);

// Site loads only its own scripts, fonts and images. wa.me / tel: are plain links (navigation), not subresources.
// Next.js injects small inline scripts for hydration, so 'unsafe-inline' is needed for script-src until nonces are added.
let supabaseOrigin = "";
try {
  supabaseOrigin = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).origin : "";
} catch {}

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${supabaseOrigin}`,
  "font-src 'self'",
  "frame-src https://challenges.cloudflare.com https://www.google.com",
  `connect-src 'self' ${supabaseOrigin}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isHttpsDeploy ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ...(isHttpsDeploy ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }] : []),
  { key: "Content-Security-Policy", value: csp },
];

// Supabase photos are resized per screen by Next's image optimizer (WebP, cached on the CDN).
const remotePatterns = [];
try {
  if (supabaseOrigin) {
    const u = new URL(supabaseOrigin);
    remotePatterns.push({
      protocol: u.protocol.replace(":", ""),
      hostname: u.hostname,
      ...(u.port ? { port: u.port } : {}),
      pathname: "/storage/v1/object/public/product-images/**",
    });
  }
} catch {}

const nextConfig = {
  images: { remotePatterns, formats: ["image/webp"], minimumCacheTTL: 2592000 },
  // Lets a phone on the same Wi-Fi load the dev server (otherwise scripts are blocked and menus do not respond).
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"],
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
