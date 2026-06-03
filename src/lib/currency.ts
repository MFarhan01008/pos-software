/**
 * Format amounts in Pakistani Rupees (PKR).
 * Uses en-PK locale for familiar number grouping.
 */
export function formatPKR(amount: number): string {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Default sales tax rate (5% GST — adjust per shop) */
export const DEFAULT_TAX_RATE = 0.05;
