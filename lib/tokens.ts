/**
 * The set of valid tokens, kept free of `server-only` and of any heavy imports
 * so that `proxy.ts` can consult it too. Proxy runs isolated from the app's
 * module graph, so this must stay a plain, dependency-free constant.
 */
export const PAYMENT_LINK_TOKENS = ["pl_123456", "pl_789012"] as const;

export type PaymentLinkToken = (typeof PAYMENT_LINK_TOKENS)[number];

export function isKnownToken(token: string): token is PaymentLinkToken {
  return (PAYMENT_LINK_TOKENS as readonly string[]).includes(token);
}
