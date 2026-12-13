// Server-side catalogue loader. Reads published parts from Supabase (public read, protected by RLS).
import type { SparePart, StockStatus } from "@/data/parts";
import { publicImageUrl } from "@/lib/supabase";

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

const STOCK: Record<string, StockStatus> = {
  in_stock: "In stock",
  low_stock: "Low stock",
  out_of_stock: "Out of stock",
};

type Named = { name: string } | { name: string }[] | null;
type Row = {
  id: string;
  slug: string;
  title: string;
  sku: string | null;
  model_name: string | null;
  fits_text: string | null;
  quality_grade: string;
  price_inr: number | string;
  stock_status: string;
  warranty_value: number | null;
  warranty_unit: "month" | "year" | null;
  brand: Named;
  category: Named;
  product_images: { storage_path: string; sort_order: number }[] | null;
};

const nameOf = (n: Named) => (Array.isArray(n) ? n[0]?.name : n?.name) ?? "";

export function mapRow(r: Row): SparePart {
  const sorted = [...(r.product_images ?? [])].sort((a, b) => a.sort_order - b.sort_order);
  const img = sorted[0];
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    brand: nameOf(r.brand),
    model: r.model_name ?? "",
    fits: r.fits_text ?? "",
    category: nameOf(r.category),
    quality: r.quality_grade,
    stock: STOCK[r.stock_status] ?? "In stock",
    price: Number(r.price_inr),
    sku: r.sku ?? "",
    image: img ? publicImageUrl(img.storage_path) : "",
    images: sorted.map((i) => publicImageUrl(i.storage_path)),
    warranty: r.warranty_value && r.warranty_unit ? { value: r.warranty_value, unit: r.warranty_unit } : undefined,
  };
}

// Returns [] when the database cannot be reached, so the site still renders.
export async function fetchParts(): Promise<SparePart[]> {
  if (!URL_ || !KEY) return [];
  const select =
    "id,slug,title,sku,model_name,fits_text,quality_grade,price_inr,stock_status,warranty_value,warranty_unit," +
    "brand:brands(name),category:categories(name),product_images(storage_path,sort_order)";
  try {
    const res = await fetch(
      `${URL_}/rest/v1/products?select=${encodeURIComponent(select)}&is_published=eq.true&order=created_at.asc`,
      { headers: { apikey: KEY }, next: { revalidate: 60 }, signal: AbortSignal.timeout(4000) }
    );
    if (!res.ok) return [];
    return ((await res.json()) as Row[]).map(mapRow);
  } catch {
    return [];
  }
}
