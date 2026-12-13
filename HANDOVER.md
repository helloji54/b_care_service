# B Care Service website: status and handover

Honest status. PASS = actually run here. NOT RUN = written but could not be run here (no internet, no Postgres, no browser for npm tooling).

## Master prompt steps
| Step | What | Status |
|---|---|---|
| 0 Discovery | Name, address, phone, email, city confirmed | Done. Postcode, hours, warranty, service areas still pending |
| 1 Research, sitemap | Not done. Sitemap file exists (8 public URLs) | Needs owner approval |
| 2 Design | Stitch design reused as is (22 screens) | Owner approved ("UI same") |
| 3 Project setup | Next.js 15 + TypeScript + Tailwind 3 | Files written. `npm install`, typecheck, lint, build: **NOT RUN** |
| 4-8 Public pages | 11 screens, desktop + phone, catalogue filters, brand logos | Server render of all 11 routes: **PASS**. Filters in a real browser: **PASS** (desktop + phone) |
| 9 Database | `supabase/migrations/*_init.sql`, `seed.sql`, ER diagram | Written for review. **NOT RUN, NOT APPLIED** |
| 10 Auth, RLS, storage | Policies in the same SQL file | **NOT RUN** |
| 11 Admin dashboard | Static mockup only. Returns 404 unless `ENABLE_ADMIN_MOCK=true` | Admin gate logic: **PASS**. Real CRUD not built |
| 12 WhatsApp, Call | `wa.me/918910400530`, `tel:+918910400530`, prefilled messages | Unit tests: **PASS** (4/4). Phone/WhatsApp Web device check: **NOT RUN** |
| 13 Legal | Screens exist with placeholders | Needs owner and legal review (not legal advice) |
| 14 SEO | Titles, descriptions, sitemap, robots, LocalBusiness JSON-LD | robots, sitemap, JSON-LD: **PASS**. Search Console: not done |
| 15-16 Performance, accessibility | Not measured | **NOT RUN** (Lighthouse, axe) |
| 17 Security | Security headers, admin gate, indexing guard | OWASP review, dependency audit: **NOT RUN** |
| 18 QA | See `QA_REPORT.md`: 1017 layout checks + 91 interaction checks + unit tests | **PASS** in sandbox. `npm run e2e` (Playwright), Lighthouse, axe: **NOT RUN** |
| 19-20 Hosting, launch | See below | Not done |

## Things that must be true before launch
- No demo data: catalogue, prices (INR values are invented), stock, "DEMO DATA" badges, the 4 Google-hosted product photos.
- Pending placeholders filled: postcode, hours, warranty days, legal entity, service areas.
- Real product photos uploaded (the Google image links are temporary and will break).
- `NEXT_PUBLIC_ALLOW_INDEXING=true` only after the two points above. Until then robots blocks everything.
- Admin mockup stays off (404) in production until real Supabase Auth is built and tested.
- Privacy/Terms/Cookie text reviewed by the owner or a legal professional (check current Indian DPDP rules).

## Run locally
    npm install
    cp .env.example .env.local
    npm run typecheck && npm run lint && npm test && npm run build
    npm run dev
    npx playwright install && npm run e2e

## Deploy (Vercel + Supabase), after the checks above
1. Push to a private Git repo (`.env*` is ignored by git).
2. Import the repo in Vercel. Set env vars: `NEXT_PUBLIC_SITE_URL` (the real domain), `NEXT_PUBLIC_ALLOW_INDEXING=false`.
3. Test the preview URL on a phone. Then add the domain, check HTTPS, choose www or non-www.
4. Supabase: follow `supabase/README.md`. Check current pricing and backup options before choosing a plan.
5. Launch smoke test, then set `NEXT_PUBLIC_ALLOW_INDEXING=true`, submit the sitemap in Search Console.

## Known limitations
- Screens are ported from the Stitch HTML: every screen has a desktop and a phone layout, and behaviour scripts are loose ports (`@ts-nocheck`). A later cleanup should merge them into shared components.
- Data is hard-coded in the screens; the Supabase data layer is not connected yet.
- Package versions were written from memory (offline). Run `npm outdated` and check for deprecations.
- No Content-Security-Policy yet (needs testing with the real scripts).
- Only one part (iPhone 14 Pro OLED) has a product detail page, and its specs are demo content. The other parts open a WhatsApp enquiry instead, so no wrong compatibility is shown. Real detail pages need the owner's real product data (compatibility, grade, warranty, photos).
- Brands: only brands the shop really stocks should be listed. Xiaomi and Motorola appear on the home page with demo counts but have no catalogue parts yet.

## Update (Dec 9)
- Phone display image converted PNG (1.1 MB) to WebP (13 KB). References updated.
- Favicon added (src/app/icon.svg, navy with white B).
- Canonical link added in root layout metadata.
- NOT RUN: npm install, typecheck, lint, build (no internet in sandbox).
- Spare parts catalogue pagination: 9 parts per page, numbered buttons (Prev, 1, 2, 3, Next) below the list, desktop and phone. Hidden when 9 or fewer parts. Page resets to 1 when a filter changes. Shared code: src/behaviors/pager.ts.
- Desktop catalogue now reads parts from src/data/parts.ts (was a hardcoded copy).
- Fixed typecheck error (alt on a button) and 2 lint errors. Typecheck, lint, unit tests PASS. next build fails only in a sandbox without internet (Google Fonts); run it on your computer.

## Update (Dec 10, QA round 2)
- npm install, typecheck, lint, tests, build: now **PASS** (see QA_REPORT.md, "QA round 2").
- Self-hosted Inter font, server-rendered catalogue page 1, phone menus everywhere, Escape/focus handling, hours from one config value, admin mockup uses catalogue data, build guard for the site URL.
- Remaining risks are listed under "Still open" in QA_REPORT.md.

## Photos (Dec 10)
See "Photos added" in QA_REPORT.md. Replace with real shop photos and confirm usage rights before launch.

## Update (Dec 10)
- Spare part image empty hone par category ka placeholder (battery/charging/camera/display) automatic aata hai (`partImage()` in src/data/parts.ts). Catalogue cards aur part detail dono me.
- PASS (run here): npm install, typecheck, lint, unit tests 4/4, `next build`.
- Admin gate check: `ENABLE_ADMIN_MOCK=true` par /admin aur /admin/login = 200; bina flag ke = 404 (production me yahi chahiye).
- Admin abhi sirf static mockup hai: asli login, image upload aur "category choose karo, image khali chhodo" wala form tab chalega jab Supabase Auth + CRUD bane. Uske liye Supabase keys chahiye.

## Update (Dec 10, security)
- Added HSTS and Content-Security-Policy in next.config.mjs (self-only scripts/fonts/images; 'unsafe-inline' for scripts and styles because Next hydration needs it; frame-ancestors none).
- Header check with curl on production build: PASS.
- NOT RUN: CSP in a real browser (Playwright browser could not be downloaded here). After Vercel preview deploy, open every page with DevTools Console and check for "Content Security Policy" errors.
- npm audit: PostCSS (inside Next) 1 high + 1 moderate, fix = Next 16 upgrade (breaking). Build-time only, do before launch with testing.

## Update (Dec 10, Next 16)
- Upgraded to Next 16.5.1. npm audit: 0 vulnerabilities (PostCSS warning gone).
- `next lint` was removed in Next 16: now `npm run lint` = `eslint .` with eslint.config.mjs (flat config). `middleware.ts` renamed to `proxy.ts` (same admin 404 gate).
- PASS: typecheck, eslint, unit tests 4/4, production build, all pages 200, /admin 404 without ENABLE_ADMIN_MOCK, CSP + HSTS headers present.

## Update (Dec 11, warranty / hours / radius)
- Global warranty removed from every page (home, repair detail, part detail, legal). Warranty is now per product: `SparePart.warranty?: { value, unit: "month" | "year" }`. Part detail page shows "Warranty: 6 months" only when set.
- Admin add-product form (desktop + mobile): checkbox "This product has warranty" -> duration + Month/Year. Still static mockup; with Supabase add a nullable `warranty_value` + `warranty_unit` column.
- Hours: "Opens 10:00 AM" (closing time and weekly off NOT given yet). Doorstep radius: 30 km from shop (`BUSINESS_CONFIG.serviceRadiusKm`); zone/fee placeholders removed.
- Admin price label changed from $ to INR.
- PASS: typecheck, eslint, tests 6/6, production build.
