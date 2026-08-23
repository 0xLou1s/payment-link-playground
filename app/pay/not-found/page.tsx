import type { Metadata } from "next";

import LinkNotFound from "@/components/link-not-found";

export const metadata: Metadata = {
  title: "Payment link not found",
  robots: { index: false, follow: false },
};

/**
 * Target of the proxy rewrite for unknown tokens. Having a real route (rather
 * than only `not-found.tsx`) is what lets the response carry a 404 status.
 */
export default function PayNotFoundPage() {
  return <LinkNotFound />;
}
