# QA report (run before handing over)

Run in a sandbox without internet. Pages were server-rendered, then opened in a real Chromium browser at
1440, 820, 390 and 360 px wide, with the behaviour scripts running. Product photos from Google were blocked (grey boxes).

## Results
| Check | Result |
|---|---|
| 18 pages (11 screens, 8 part pages, 404) x 4 widths: no horizontal scroll, one h1, no duplicate ids, images have alt, fields and buttons have names, no script errors, no broken internal links, WhatsApp/tel links use +91 number, no leftover placeholders | **PASS** 1017 checks, 0 failed |
| Phone menu opens and closes on every phone screen; WhatsApp buttons carry the number and a prefilled message | **PASS** |
| Admin mockup: add part, search, price/stock edit, HTML typed in a field is escaped | **PASS** |
| Part pages: own title, model numbers, WhatsApp message names the exact part, warranty stays PENDING | **PASS** (7 pages) |
| Filters: brand, model, category, quality, stock, price, search, sort, reset, empty state, `?brand=`/`?category=` links | **PASS** desktop and phone |
| Brand-wise categories: pick a brand and only its categories are listed; counts shown; switching brand resets an invalid category | **PASS** desktop and phone (91 interaction checks, 0 failed) |
| Brand first, then category: brand tiles with logos, then that brand's category buttons, "All brands" to go back, stays in sync with the dropdowns | **PASS** desktop and phone |
| Unit tests (`npm test`): WhatsApp URL, INR format, stock rule | **PASS** 4/4 |
| robots, sitemap (no admin URLs), admin gate (404 unless flag), metadata (18 unique titles) | **PASS** |
| Colour contrast of design tokens (WCAG AA 4.5:1) | **PASS** after fix |
| Secrets, eval, browser storage scan | **PASS** none found |

## Problems found by QA and fixed
1. Spare-parts filters were empty on desktop (a script was dropped in conversion).
2. Category list did not follow the chosen brand; phone had no category filter. Now brand-wise.
3. Every phone card opened the same iPhone page (wrong compatibility). Every part now has its own page.
4. Five search/filter fields had no label (screen readers); admin row inputs too.
5. Small grey text failed contrast on tinted backgrounds.
6. Admin table inserted typed text as raw HTML. Now escaped.
7. WhatsApp links had no country code.

## NOT run (could not be run here)
`npm install`, `npm run typecheck`, `npm run lint`, `npm run build`, Playwright (`npm run e2e`), Lighthouse,
axe, real phone and WhatsApp test, database (Postgres/RLS) tests, dependency audit.

## Known gaps
- Home tiles for Xiaomi, Motorola, Back Glass, Audio & Flex have no parts in the catalogue yet (demo content).
- Only the iPhone 14 Pro part has the long Stitch page; other part pages show data fields only (no invented specs).
- All catalogue data, prices and stock are DEMO DATA.


---

## QA round 2 (Dec 10): run with internet, real tools, then fixed

### Tools run (all PASS)
| Check | Result |
|---|---|
| `npm install` | PASS |
| `npm run typecheck` | PASS, 0 errors |
| `npm run lint` | PASS, 0 warnings |
| `npm test` | PASS 4/4 |
| `npm run build` | PASS, 23 pages, no network needed (font is self-hosted now) |
| Build guard: `ALLOW_INDEXING=true` without a real `NEXT_PUBLIC_SITE_URL` | build FAILS on purpose |
| Browser audit: 13 pages x 4 widths (1440, 820, 390, 360) | PASS, 0 high / 0 medium findings, no script errors, no horizontal scroll |
| Catalogue: brand, model, category, quality, stock, price, search (name, model number, SKU), sort, reset, deep links, brand tiles | PASS desktop and phone (29 checks) |
| Pagination tested with 20 parts (9 / 9 / 2, resets on search) | PASS desktop and phone |
| Phone menu on 9 page types x 2 widths: opens, Escape closes, focus goes in and returns | PASS |
| Admin gate with flag off: `/admin`, `/admin/login` | 404 |
| Database: migration, seed, RLS, constraints, audit trigger, storage policy (real Postgres engine, Supabase stubs) | PASS 32/32 |
| Lighthouse mobile, home / catalogue / part pages | Performance 100 / 100 / 100, Accessibility 100, Best Practices 96, SEO 69 |

The two remaining Lighthouse items are expected here: "page blocked from indexing" (intentional until launch) and
console errors from the temporary Google-hosted product photos (blocked in the sandbox).

### Bugs found and fixed
1. `next build` needed Google Fonts (failed offline). Inter is now self-hosted (`src/app/fonts`, `next/font/local`).
2. Catalogue jumped on phone (CLS 0.173, performance 86): only 3 cards in the server HTML, rest drawn by script, and the brand tiles were inserted late. Now page 1 is rendered on the server with the same builder the filters use (`src/lib/part-cards.ts`) and the brand-tile box reserves its height. CLS 0.
3. `/legal` on tablet width: menu button had no drawer. Added.
4. Phone catalogue and phone part page had no menu. Added. The 7 generic part pages got a small menu (`SimpleMenu`).
5. Escape did not close the menu; focus did not move. Fixed for every screen (`components/Variant.tsx`).
6. Phone catalogue cards drew the brand badge twice and the server-rendered Pixel card linked to the iPhone page. Fixed.
7. Catalogue cards built HTML without escaping. Now every value is escaped (needed before Supabase data is connected).
8. Opening hours were written 3 different ways in 10 screens. Now one value in `BUSINESS_CONFIG.hours`.
9. Admin mockup had 6 parts, catalogue 8. Admin now reads `src/data/parts.ts`.
10. `NEXT_PUBLIC_SITE_URL` forgotten: sitemap and canonical pointed to localhost. Falls back to the Vercel URL, and the build fails if indexing is on with a localhost URL.

### Still open (not fixed here)
- `npm audit`: postcss (high) inside Next 15. The automatic fix jumps to Next 16, so upgrade and test separately.
- Product photos are temporary Google links and the same photo is used for different parts. Upload real photos.
- Every page still ships both the desktop and the phone layout (home HTML about 168 KB). Merging them is a bigger refactor.
- No skip-to-content link (two layouts per page make the target ambiguous). Do it together with the layout merge.
- Phone catalogue has fewer filters than desktop (no model, quality, price, sort).
- Public database users can read exact `stock_quantity`. Expose a status-only view if that matters.
- Admin login is a link (mockup). Real Supabase Auth is not built.
- `@ts-nocheck` on the behaviour files.
- Playwright `npm run e2e` (the repo spec) and a real phone/WhatsApp test were not run. The browser checks above used a separate script.


---

## Photos added (Dec 10)
Six photos placed on the site (files in `public/images/photos`, settings in `src/data/photos.ts`, component `src/components/Photo.tsx`):

| Photo | Where it shows |
|---|---|
| Hero | Home page hero (desktop and phone) |
| Workshop | About page, under the intro |
| Screen replacement | Repair Services card, and the Screen & Glass detail page |
| Battery replacement | Repair Services card |
| Charging port repair | Repair Services card |
| Doorstep repair | Doorstep Repair page |

- Each photo is exported as webp in 640 / 1000 / 1600 px; the browser downloads only the size it needs (a phone loads the 23 KB hero).
- Fixed-ratio boxes and width/height are set, so the images cause no layout shift (CLS 0 on all pages).
- **Other companies' names were removed** from two photos for the web versions: the "iREPAIR LOGO" wall sign and the "MOBILE REPAIR PRO" shirt logo (hero), and the "Spot Repair" shirt text (doorstep). Your original files are not changed.
- These are illustrative photos, not pictures of the real shop. Before launch, check you have the right to use them, and replace them with real shop photos when you have them (same file names, or edit `src/data/photos.ts`). Alt text only describes what is visible.
- Lighthouse after the photos: Performance 96-100 (mobile, small variation run to run), Accessibility 100, CLS 0.

## Home page "Quick part finder" on phone (Dec 10)
Bug: it worked on laptop but not on phone. The phone version was only a picture of dropdowns (no script): brand did not change the model list, there was no part choice, no OnePlus, and "View matching parts" opened the catalogue without filters.
Fix: phone finder now has the same brand / model / part lists as the laptop (`src/data/finder.ts`, `src/behaviors/finder.ts`). Brand changes the model list, "View parts" opens `/spare-parts?brand=...&category=...` already filtered, and "Ask on WhatsApp" sends the chosen part, brand and model. Tested at 390 and 360 px: 4 brands x models, links, WhatsApp text, filtered catalogue.
