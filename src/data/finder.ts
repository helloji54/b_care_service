import type { SparePart } from "@/data/parts";
import { orderCategories } from "@/data/parts-client";

// Quick part finder options, built from the real catalogue (brands, models and categories that have parts).
export interface FinderData {
  brands: string[];
  models: Record<string, string[]>;
  categories: string[];
}

export function finderData(parts: SparePart[]): FinderData {
  const brands = Array.from(new Set(parts.map((p) => p.brand).filter(Boolean)));
  const models: Record<string, string[]> = {};
  for (const b of brands) {
    models[b] = Array.from(new Set(parts.filter((p) => p.brand === b && p.model).map((p) => p.model)));
  }
  return { brands, models, categories: orderCategories(parts) };
}

export function finderPartsHref(brand: string, category: string): string {
  const q = new URLSearchParams();
  if (brand) q.set("brand", brand);
  if (category) q.set("category", category);
  const s = q.toString();
  return "/spare-parts" + (s ? "?" + s : "");
}

export interface CategoryCard {
  name: string;
  parts: number;
}

// Real categories that have parts, with their part counts (home page "Part categories").
export function categoryCards(parts: SparePart[]): CategoryCard[] {
  return orderCategories(parts).map((name) => ({ name, parts: parts.filter((p) => p.category === name).length }));
}
