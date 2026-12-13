// Indian rupee formatting with lakh/crore grouping, e.g. 1234567 -> "₹12,34,567".
export function formatInr(amount: number): string {
  return "\u20B9" + Math.round(amount).toLocaleString("en-IN");
}
