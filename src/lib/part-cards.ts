// Catalogue card markup, shared by the server (first paint) and the browser filters.
// One builder = identical HTML on both sides, so nothing jumps when the filters start (no layout shift).
// Every value is escaped, so catalogue data from a database can never inject HTML.
import { BRAND_LOGO, optimizedSrc, srcSetFor, partImage, type SparePart } from "@/data/parts";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BUSINESS_CONFIG } from "@/config/business";
import { SITE_URL } from "@/lib/site";

export const PAGE_SIZE = 9;

export function esc(v: unknown): string {
  return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const inr = (n: number) => "\u20B9" + n.toLocaleString("en-IN");

export function stockBadgeClass(stock: string): string {
  if (stock === "In stock") return "bg-light-in-stock-container text-light-on-in-stock-container";
  if (stock === "Low stock") return "bg-light-low-stock-container text-light-on-low-stock-container";
  return "bg-light-error-container text-light-on-error-container";
}

// Card photo: small thumbnail (384px, 750px for sharp screens), lazy loaded, size reserved.
function cardImg(p: SparePart): string {
  const img = partImage(p);
  const set = srcSetFor(img, [384, 750]);
  return (
    '<img src="' + esc(optimizedSrc(img, 384)) + '"' +
    (set ? ' srcset="' + esc(set) + '" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"' : "") +
    ' alt="' + esc(p.title) + '" class="w-full h-full object-cover" width="400" height="300" loading="lazy" decoding="async">'
  );
}

export function desktopCardHtml(p: SparePart, phone: string, pageUrl: string): string {
  const msg = "Hi, I would like to enquire about this spare part:\nPart: " + p.title + (p.model ? "\nModel: " + p.model : "") + (p.sku ? "\nSKU: " + p.sku : "") + "\nPrice: " + inr(p.price) + "\nPage: " + pageUrl;
  const waUrl = buildWhatsAppUrl(phone, msg);
  const out = p.stock === "Out of stock";
  const cta = out
    ? "inline-flex items-center justify-center px-md py-sm min-h-[40px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low font-label text-label-lg transition-colors duration-state-change ease-state-change"
    : "inline-flex items-center justify-center px-md py-sm min-h-[40px] rounded-sm bg-light-primary text-light-on-primary hover:bg-light-secondary font-label text-label-lg transition-colors duration-state-change ease-state-change";
  return (
    '<article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="h-full flex flex-col justify-between rounded-DEFAULT bg-light-surface border border-light-outline-variant overflow-hidden hover:border-light-outline transition-colors duration-state-change ease-state-change">' +
    "<div>" +
    '<div class="relative aspect-[4/3] bg-light-surface-container-low border-b border-light-outline-variant overflow-hidden">' +
    cardImg(p) +
    (BRAND_LOGO[p.brand] ? '<span class="absolute top-sm left-sm w-8 h-8 rounded-sm bg-light-surface border border-light-outline-variant flex items-center justify-center"><img src="' + esc(BRAND_LOGO[p.brand] || "") + '" alt="' + esc(p.brand) + '" class="w-5 h-5"></span>' : "") +
    "</div>" +
    '<div class="p-md flex flex-col gap-sm">' +
    '<div class="flex items-center justify-between gap-xs">' +
    '<span data-design-text-token="label-md" class="px-sm py-xs rounded-xs bg-light-surface-container text-light-on-secondary-container font-label text-label-md">' + esc(p.quality) + "</span>" +
    '<span data-design-text-token="label-md" class="px-sm py-xs rounded-xs ' + stockBadgeClass(p.stock) + ' font-label text-label-md">' + esc(p.stock) + "</span>" +
    "</div>" +
    '<h3 data-design-text-token="title-md" class="font-title text-title-md text-light-on-surface"><a class="hover:underline" href="/spare-parts/' + esc(p.slug) + '">' + esc(p.title) + "</a></h3>" +
    ((p.fits || p.model) ? '<p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-variant">Fits: ' + esc(p.fits || p.model) + "</p>" : "") +
    (p.sku ? '<p data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-variant tabular-nums">SKU: ' + esc(p.sku) + "</p>" : "") +
    "</div></div>" +
    '<footer class="p-md pt-sm border-t border-light-surface-container flex items-center justify-between gap-sm">' +
    '<span data-design-text-token="title-lg" class="font-title text-title-lg text-light-on-surface tabular-nums">' + inr(p.price) + "</span>" +
    '<a href="' + esc(waUrl) + '" class="' + cta + '">' + (out ? "Check ETA" : "Enquire") + "</a>" +
    "</footer></article>"
  );
}

export function mobileCardHtml(p: SparePart): string {
  const cls = "inline-flex items-center justify-center px-md py-sm min-h-[40px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg";
  return (
    '<article class="rounded bg-light-surface border border-light-outline-variant overflow-hidden">' +
    '<div class="relative aspect-[4/3] bg-light-surface-container-low border-b border-light-outline-variant">' +
    cardImg(p) +
    (BRAND_LOGO[p.brand] ? '<span class="absolute top-sm left-sm w-8 h-8 rounded-sm bg-light-surface border border-light-outline-variant flex items-center justify-center"><img src="' + esc(BRAND_LOGO[p.brand] || "") + '" alt="' + esc(p.brand) + '" class="w-5 h-5" /></span>' : "") +
    "</div>" +
    '<div class="p-md flex flex-col gap-xs">' +
    '<div class="flex items-center justify-between">' +
    '<span class="px-sm py-xs rounded-xs bg-light-surface-container text-light-on-secondary-container font-label text-label-md">' + esc(p.quality) + "</span>" +
    '<span class="px-sm py-xs rounded-xs ' + stockBadgeClass(p.stock) + ' font-label text-label-md">' + esc(p.stock) + "</span>" +
    "</div>" +
    '<h2 class="font-title text-title-md text-light-on-surface">' + esc(p.title) + "</h2>" +
    ((p.fits || p.model) ? '<p class="font-body text-body-md text-light-on-surface-variant">Fits: ' + esc(p.fits || p.model) + "</p>" : "") +
    (p.sku ? '<p class="font-label text-label-sm text-light-on-surface-variant tabular-nums">SKU: ' + esc(p.sku) + "</p>" : "") +
    '<div class="pt-sm mt-xs border-t border-light-surface-container flex items-center justify-between">' +
    '<span class="font-title text-title-lg text-light-on-surface tabular-nums">' + inr(p.price) + "</span>" +
    '<a href="/spare-parts/' + esc(p.slug) + '" class="' + cls + '">View part</a>' +
    "</div></div></article>"
  );
}

// First paint (server): page 1 in the same order the browser draws it.
function firstPage(parts: SparePart[]): SparePart[] {
  return parts.slice(0, PAGE_SIZE);
}
export function initialDesktopCards(parts: SparePart[]): string {
  return firstPage(parts).map((p) => desktopCardHtml(p, BUSINESS_CONFIG.phoneE164, SITE_URL + "/spare-parts")).join("");
}
export function initialMobileCards(parts: SparePart[]): string {
  return firstPage(parts).map(mobileCardHtml).join("");
}
export function initialCountText(total: number): string {
  const n = Math.min(PAGE_SIZE, total);
  return total === 0 ? "Showing 0 of 0 spare parts" : "Showing 1-" + n + " of " + total + " spare parts";
}
