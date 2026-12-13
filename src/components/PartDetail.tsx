import Link from "next/link";
import SimpleMenu from "@/components/SimpleMenu";
import { BUSINESS_CONFIG } from "@/config/business";
import { BRAND_LOGO, optimizedSrc, srcSetFor, partImage, warrantyLabel, type SparePart } from "@/data/parts";
import { formatInr } from "@/lib/format";
import { SITE_URL } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { jsonLd } from "@/lib/seo";

const STOCK_BADGE: Record<string, string> = {
  "In stock": "bg-light-in-stock-container text-light-on-in-stock-container",
  "Low stock": "bg-light-low-stock-container text-light-on-low-stock-container",
  "Out of stock": "bg-light-error-container text-light-on-error-container",
};

const BTN_PRIMARY =
  "inline-flex items-center justify-center px-md py-sm min-h-[44px] rounded-sm bg-light-primary text-light-on-primary hover:bg-light-secondary font-label text-label-lg";
const BTN_SECONDARY =
  "inline-flex items-center justify-center px-md py-sm min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low font-label text-label-lg";

// Detail page built only from the catalogue data: no invented specs or descriptions.
export default function PartDetail({ part, all }: { part: SparePart; all: SparePart[] }) {
  const url = `${SITE_URL}/spare-parts/${part.slug}`;
  const message = [
    "Hi, I would like to enquire about this spare part:",
    `Part: ${part.title}`,
    part.model || part.fits ? `Model: ${[part.model, part.fits].filter(Boolean).join(" / ")}` : "",
    `Quality: ${part.quality}`,
    `Price: ${formatInr(part.price)}`,
    `Page: ${url}`,
  ].filter(Boolean).join("\n");
  const wa = buildWhatsAppUrl(BUSINESS_CONFIG.phoneE164, message);
  const tel = `tel:+${BUSINESS_CONFIG.phoneE164}`;
  const codes = part.fits.split(",").filter(Boolean).map((c) => c.trim());
  const related = all.filter((p) => p.id !== part.id && (p.brand === part.brand || p.category === part.category)).slice(0, 3);
  const ctaLabel = part.stock === "Out of stock" ? "Check ETA on WhatsApp" : "Enquire on WhatsApp";

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: part.title,
    brand: part.brand ? { "@type": "Brand", name: part.brand } : undefined,
    category: part.category,
    offers: {
      "@type": "Offer",
      url,
      price: part.price,
      priceCurrency: "INR",
      availability: `https://schema.org/${part.stock === "Out of stock" ? "OutOfStock" : "InStock"}`,
      seller: { "@id": `${SITE_URL}/#business` },
    },
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ["Spare Parts", "/spare-parts"], [part.title, `/spare-parts/${part.slug}`]].map(
      ([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` }),
    ),
  };

  return (
    <div className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col pb-2xl md:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(productSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(crumbs)} />
      <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant px-md h-[64px] md:h-[72px] flex items-center justify-between gap-sm">
        <Link href="/" className="flex items-center gap-sm">
          <span className="w-8 h-8 rounded-sm bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
              <line x1="12" y1="18" x2="12.01" y2="18" />
            </svg>
          </span>
          <span className="font-title text-title-md text-light-on-surface">{BUSINESS_CONFIG.shopName}</span>
        </Link>
        <nav aria-label="Primary" className="hidden md:flex items-center gap-lg font-label text-label-lg text-light-on-surface-variant">
          <Link href="/repair-services" className="hover:text-light-primary">Repair Services</Link>
          <Link href="/doorstep-repair" className="hover:text-light-primary">Doorstep Repair</Link>
          <Link href="/spare-parts" className="text-light-primary">Spare Parts</Link>
          <Link href="/about" className="hover:text-light-primary">Contact</Link>
        </nav>
        <div className="flex items-center gap-sm">
          <a href={tel} className={BTN_SECONDARY + " hidden md:inline-flex"}>Call shop</a>
          <SimpleMenu active="/spare-parts" />
        </div>
      </header>

      <main className="flex-1 bg-light-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-md md:px-lg py-md md:py-xl flex flex-col gap-md md:gap-lg">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-xs font-label text-label-md text-light-on-surface-variant">
            <Link href="/" className="hover:text-light-primary">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/spare-parts" className="hover:text-light-primary">Spare Parts</Link>
            <span aria-hidden="true">/</span>
            <span className="text-light-on-surface" aria-current="page">{part.title}</span>
          </nav>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-md md:gap-xl">
            <div className="relative aspect-[4/3] bg-light-surface border border-light-outline-variant rounded overflow-hidden">
              <img
                src={optimizedSrc(partImage(part), 828)}
                srcSet={srcSetFor(partImage(part), [828, 1200]) || undefined}
                sizes="(min-width: 768px) 50vw, 100vw"
                alt={part.title}
                width={800}
                height={600}
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
              {BRAND_LOGO[part.brand] && (
                <span className="absolute top-sm left-sm w-8 h-8 rounded-sm bg-light-surface border border-light-outline-variant flex items-center justify-center">
                  <img src={BRAND_LOGO[part.brand]} alt={part.brand} className="w-5 h-5" />
                </span>
              )}
            </div>
            {part.images && part.images.length > 1 && (
              <ul className="flex gap-sm md:col-start-1">
                {part.images.map((u, i) => (
                  <li key={u}>
                    <a href={optimizedSrc(u, 1200)} target="_blank" rel="noopener noreferrer" className="block w-20 h-20 rounded-sm overflow-hidden border border-light-outline-variant">
                      <img src={optimizedSrc(u, 128)} alt={`${part.title} photo ${i + 1}`} width={80} height={80} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <div className="bg-light-surface border border-light-outline-variant rounded p-md md:p-lg flex flex-col gap-md">
              <div className="flex flex-wrap items-center gap-sm">
                <span className="px-sm py-xs rounded-xs bg-light-surface-container text-light-on-secondary-container font-label text-label-md">{part.quality}</span>
                <span className={`px-sm py-xs rounded-xs font-label text-label-md ${STOCK_BADGE[part.stock]}`}>{part.stock}</span>
              </div>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">{part.title}</h1>
              <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                {part.sku ? `SKU: ${part.sku} | ` : ""}Category: {part.category} | Brand: {part.brand}
              </p>
              <div className="pt-sm border-t border-light-surface-container flex flex-col gap-xs">
                <p className="font-title text-title-lg text-light-on-surface tabular-nums">{formatInr(part.price)}</p>
                <p className="font-body text-body-md text-light-on-surface-variant">Part price only. Optional fitting quoted on WhatsApp.</p>
                {warrantyLabel(part.warranty) && (
                  <p className="font-body text-body-md text-light-on-surface-variant">Warranty: {warrantyLabel(part.warranty)}</p>
                )}
              </div>
              <div className="flex flex-col sm:flex-row gap-sm">
                <a href={wa} className={BTN_PRIMARY}>{ctaLabel}</a>
                <a href={tel} className={BTN_SECONDARY}>Call {BUSINESS_CONFIG.phoneDisplay}</a>
              </div>
            </div>
          </div>

          <section aria-labelledby="compat" className="bg-light-surface border border-light-outline-variant rounded p-md md:p-lg flex flex-col gap-sm">
            <h2 id="compat" className="font-title text-title-lg text-light-on-surface">Compatibility</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">Check the model number before you order. This part is listed for:</p>
            <p className="font-body text-body-md text-light-on-surface">{part.model}</p>
            <ul className="flex flex-wrap gap-sm">
              {codes.map((c) => (
                <li key={c} className="px-sm py-xs rounded-xs bg-light-surface-container text-light-on-secondary-container font-label text-label-md tabular-nums">{c}</li>
              ))}
            </ul>
          </section>

          {related.length > 0 && (
            <section aria-labelledby="related" className="flex flex-col gap-sm">
              <h2 id="related" className="font-title text-title-lg text-light-on-surface">Related parts</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-md">
                {related.map((r) => (
                  <Link key={r.id} href={`/spare-parts/${r.slug}`} className="bg-light-surface border border-light-outline-variant rounded p-md flex flex-col gap-xs hover:border-light-primary">
                    <span className="font-title text-title-md text-light-on-surface">{r.title}</span>
                    <span className="font-label text-label-sm text-light-on-surface-variant">{r.quality} | {r.stock}</span>
                    <span className="font-title text-title-md tabular-nums">{formatInr(r.price)}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <footer className="bg-light-surface border-t border-light-outline-variant px-md md:px-lg py-lg">
        <div className="max-w-[1200px] mx-auto font-body text-body-md text-light-on-surface-variant flex flex-col gap-xs">
          <p className="font-title text-title-md text-light-on-surface">{BUSINESS_CONFIG.shopName}</p>
          <p>{BUSINESS_CONFIG.streetAddress}, {BUSINESS_CONFIG.city}, {BUSINESS_CONFIG.postcode}</p>
        </div>
      </footer>

      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-light-surface border-t border-light-outline-variant px-md py-sm grid grid-cols-2 gap-sm">
        <a href={tel} className={BTN_SECONDARY}>Call</a>
        <a href={wa} className={BTN_PRIMARY}>WhatsApp</a>
      </div>
    </div>
  );
}
