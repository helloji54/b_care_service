# B Care Service website (frontend)

Next.js App Router + TypeScript + Tailwind CSS 3. Static frontend, 11 screens, each with a
desktop layout (>= 768px) and a mobile layout (< 768px) ported from the Stitch export.

## Run
    npm install
    npm run dev          # http://localhost:3000
    npm run typecheck && npm run lint && npm run build

## Routes
/ , /repair-services , /repair-services/screen-glass-replacement , /doorstep-repair ,
/spare-parts , /spare-parts/iphone-14-pro-oled-screen , /about , /legal , /admin/login , /admin , 404

## Notes
- Shop details live in `src/config/business.ts` (postcode, hours, warranty still pending).
- Catalogue, prices and admin table are DEMO DATA (prices shown in INR). Admin sign in is a static mockup.
- Behaviour scripts in `src/behaviors/` are ported from the Stitch HTML and run per layout.
- Catalogue filters (brand, model, category, grade, stock, price, search, sort) work on desktop; phone has search, brand and stock filters. Home brand and category tiles open the catalogue pre-filtered (?brand=, ?category=).
- Not yet built: Supabase data layer, real auth, real product photos.
- Brand logos: public/images/brands/*.svg (monochrome navy, from the Simple Icons set). Replace a file with the same name to change a logo. Google Pixel uses the Google G; Xiaomi & Redmi uses the Xiaomi mark.
