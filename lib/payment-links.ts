import "server-only";

import type { PaymentLink } from "./types";
import { isKnownToken, type PaymentLinkToken } from "./tokens";

/**
 * Stand-in for a real database. Lives behind `server-only`, so importing it
 * from a Client Component is a build error and none of it ships to the browser.
 */
const PAYMENT_LINKS: Record<PaymentLinkToken, PaymentLink> = {
  pl_123456: {
    id: "pl_123456",
    merchant: {
      name: "Nike Store",
      logo: "/merchants/nike.svg",
      description: "Premium footwear",
    },
    order: {
      id: "order_001",
      items: [{ name: "Air Max 2026", quantity: 1, price: 129.99 }],
      subtotal: 129.99,
      currency: "USD",
    },
    paymentMethods: ["Visa", "Mastercard", "Apple Pay"],
  },
  pl_789012: {
    id: "pl_789012",
    merchant: {
      name: "Aperture Coffee",
      logo: "/merchants/aperture.svg",
      description: "Single-origin roasters",
    },
    order: {
      id: "order_002",
      items: [
        { name: "Ethiopia Guji · 250g", quantity: 2, price: 18.5 },
        { name: "Ceramic V60 Dripper", quantity: 1, price: 32.0 },
        { name: "Paper Filters (100ct)", quantity: 3, price: 6.25 },
      ],
      subtotal: 87.75,
      currency: "USD",
    },
    paymentMethods: ["Visa", "Mastercard", "Apple Pay", "Google Pay"],
  },
};

/** Artificial latency so the streaming/loading behaviour is observable. */
function simulateNetwork(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getPaymentLink(token: string): Promise<PaymentLink | null> {
  await simulateNetwork(300);
  return isKnownToken(token) ? PAYMENT_LINKS[token] : null;
}

export async function listPaymentLinks(): Promise<PaymentLink[]> {
  await simulateNetwork(100);
  return Object.values(PAYMENT_LINKS);
}
