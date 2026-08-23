import type { Currency } from "./types";

/**
 * Formatting runs on the server for the SSR pass and again on the client during
 * hydration, so it must be locale-stable to avoid a hydration mismatch.
 */
export function formatMoney(amount: number, currency: Currency): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}
