"use server";

import { getPaymentLink } from "./payment-links";
import type { PaymentMethod, PaymentResult } from "./types";

const TAX_RATE = 0.08;

/**
 * Server Action — the "payment processor". Runs only on the server, so the
 * amount is recomputed from the database rather than trusted from the client.
 * Server Actions are reachable by direct POST, so every input is re-validated.
 */
export async function processPayment(
  token: string,
  method: PaymentMethod,
): Promise<PaymentResult> {
  const link = await getPaymentLink(token);

  if (!link) {
    return { status: "failed", message: "This payment link is no longer valid." };
  }

  if (!link.paymentMethods.includes(method)) {
    return { status: "failed", message: `${method} is not accepted for this order.` };
  }

  // Simulate talking to an upstream acquirer.
  await new Promise((resolve) => setTimeout(resolve, 1400));

  const { subtotal, currency } = link.order;
  const total = Math.round(subtotal * (1 + TAX_RATE) * 100) / 100;

  return {
    status: "succeeded",
    reference: `ch_${Math.random().toString(36).slice(2, 12)}`,
    amount: total,
    currency,
  };
}
