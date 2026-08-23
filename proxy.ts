import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { isKnownToken } from "@/lib/tokens";

/**
 * Returns a real 404 for unknown payment links.
 *
 * `notFound()` inside the page cannot set the status: rendering the page awaits
 * the data fetch, which suspends and starts streaming, committing the 200
 * headers before the page learns the token is bad. Next.js marks such pages
 * `noindex` so search engines are handled, but a payment link should still
 * answer 404 for analytics, monitoring, and API clients.
 *
 * Proxy runs before rendering, so the status is still open here.
 */
export function proxy(request: NextRequest) {
  const token = request.nextUrl.pathname.split("/")[2];

  if (token && !isKnownToken(token)) {
    // Rewrite rather than redirect so the URL the user shared is preserved.
    return NextResponse.rewrite(new URL("/pay/not-found", request.url), {
      status: 404,
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/pay/:token",
};
