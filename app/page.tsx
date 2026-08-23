import Image from "next/image";
import Link from "next/link";

import { formatMoney } from "@/lib/format";
import { listPaymentLinks } from "@/lib/payment-links";

export default async function Home() {
  const links = await listPaymentLinks();

  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-[420px]">
        <div className="animate-card-in border border-[var(--line)] bg-[var(--surface)]">
          <div className="border-b border-[var(--line)] px-6 py-5 sm:px-8">
            <h1 className="text-[15px] font-semibold tracking-tight text-[var(--ink)]">
              Payment Link Playground
            </h1>
            <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-muted)]">
              Server-rendered checkout. Open one and view source &mdash; the
              merchant and order details are already in the HTML.
            </p>
          </div>

          <ul className="divide-y divide-[var(--line)]">
            {links.map((link) => (
              <li key={link.id}>
                <Link
                  href={`/pay/${link.id}`}
                  className="flex items-center gap-3 px-6 py-4 transition-colors duration-150 hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--line-strong)] sm:px-8"
                >
                  <Image
                    src={link.merchant.logo}
                    alt=""
                    width={36}
                    height={36}
                    className="size-9 shrink-0 border border-[var(--line)]"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] text-[var(--ink)]">
                      {link.merchant.name}
                    </span>
                    <span className="block truncate font-mono text-[11px] text-[var(--ink-faint)]">
                      /pay/{link.id}
                    </span>
                  </span>
                  <span className="shrink-0 text-[14px] font-medium tabular-nums text-[var(--ink)]">
                    {formatMoney(link.order.subtotal, link.order.currency)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="border-t border-[var(--line)] px-6 py-4 sm:px-8">
            <p className="text-[12px] text-[var(--ink-faint)]">
              Unknown tokens such as{" "}
              <Link
                href="/pay/pl_missing"
                className="font-mono text-[var(--ink-muted)] underline underline-offset-2 hover:text-[var(--ink)]"
              >
                /pay/pl_missing
              </Link>{" "}
              return a real 404.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
