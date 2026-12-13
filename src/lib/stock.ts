export type StockStatus = "In stock" | "Low stock" | "Out of stock";

// Same rule as the generated column in supabase/migrations (stock_status).
export function getStockStatus(quantity: number, lowStockThreshold: number): StockStatus {
  if (quantity < 0) throw new RangeError("stock quantity cannot be negative");
  if (quantity === 0) return "Out of stock";
  if (quantity <= lowStockThreshold) return "Low stock";
  return "In stock";
}
