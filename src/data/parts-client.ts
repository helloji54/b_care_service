import type { SparePart } from "@/data/parts";

// The server writes the catalogue into the page once; the browser filters read it from there.
export function readParts(): SparePart[] {
  try {
    return JSON.parse(document.getElementById("parts-data")?.textContent || "[]") as SparePart[];
  } catch {
    return [];
  }
}

const BASE_CATEGORIES = ["Displays", "Batteries", "Charging Ports", "Cameras"];

// Default four first, then any category the owner added in the admin (alphabetical).
export function orderCategories(parts: SparePart[]): string[] {
  const present = Array.from(new Set(parts.map((p) => p.category).filter(Boolean)));
  return [...BASE_CATEGORIES.filter((c) => present.includes(c)), ...present.filter((c) => !BASE_CATEGORIES.includes(c)).sort()];
}
