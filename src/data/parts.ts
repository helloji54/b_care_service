// Types and helpers for catalogue parts. The data itself comes from Supabase (src/lib/catalog.ts).
export type StockStatus = "In stock" | "Low stock" | "Out of stock";

export interface SparePart {
  id: string;
  slug: string;
  title: string;
  brand: string;
  model: string;
  fits: string;
  category: string;
  quality: string;
  stock: StockStatus;
  price: number;
  sku: string;
  image: string;
  // All photos of the part (first one is the main photo). Optional.
  images?: string[];
  // Optional. Set from the admin panel per product; nothing is shown when empty.
  warranty?: { value: number; unit: "month" | "year" };
}

export const BRAND_LOGO: Record<string, string> = {
  Apple: "/images/brands/apple.svg",
  Samsung: "/images/brands/samsung.svg",
  "Google Pixel": "/images/brands/google-pixel.svg",
  OnePlus: "/images/brands/oneplus.svg",
  Xiaomi: "/images/brands/xiaomi.svg",
  Motorola: "/images/brands/motorola.svg",
};

// Used when a part has no photo: picks a plain drawing by category.
const CATEGORY_PLACEHOLDER: Record<string, string> = {
  Displays: "/images/parts/display.svg",
  Batteries: "/images/parts/battery.svg",
  "Charging Ports": "/images/parts/charging-port.svg",
  Cameras: "/images/parts/camera.svg",
};
export function partImage(p: { image?: string | null; category: string }): string {
  if (p.image && p.image.trim()) return p.image;
  return CATEGORY_PLACEHOLDER[p.category] || "/images/parts/generic.svg";
}

// "6 months", "1 year". Returns "" when the product has no warranty.
export function warrantyLabel(w: SparePart["warranty"]): string {
  if (!w || !(w.value > 0)) return "";
  return w.value + " " + w.unit + (w.value === 1 ? "" : "s");
}

// Remote photos go through Next's image optimizer (right size per screen, WebP, cached).
// Local placeholders are small SVGs and stay as they are. Widths must be Next's default sizes.
export function optimizedSrc(src: string, width: number): string {
  if (!/^https?:\/\//.test(src)) return src;
  return "/_next/image?url=" + encodeURIComponent(src) + "&w=" + width + "&q=75";
}
export function srcSetFor(src: string, widths: number[]): string {
  if (!/^https?:\/\//.test(src)) return "";
  return widths.map((w) => optimizedSrc(src, w) + " " + w + "w").join(", ");
}

export interface BrandCard {
  name: string;
  parts: number;
  models: number;
  logo?: string;
}

// Real counts for the home page brand cards (only brands that have parts).
export function brandCards(parts: SparePart[]): BrandCard[] {
  const names = Array.from(new Set(parts.map((p) => p.brand).filter(Boolean)));
  return names.map((name) => {
    const own = parts.filter((p) => p.brand === name);
    return {
      name,
      parts: own.length,
      models: new Set(own.map((p) => p.model).filter(Boolean)).size,
      logo: BRAND_LOGO[name],
    };
  });
}
