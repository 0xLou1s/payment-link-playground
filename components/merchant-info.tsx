import Image from "next/image";

import type { Merchant } from "@/lib/types";

/**
 * Server Component — no "use client", so this renders to HTML on the server
 * and contributes zero JavaScript to the client bundle.
 */
export default function MerchantInfo({ merchant }: { merchant: Merchant }) {
  return (
    <header className="animate-rise-in flex items-center gap-4 border-b border-[var(--line)] px-6 py-5 sm:px-8">
      <Image
        src={merchant.logo}
        alt={`${merchant.name} logo`}
        width={44}
        height={44}
        priority
        className="size-11 shrink-0 border border-[var(--line)]"
      />

      <div className="min-w-0 flex-1">
        <h1 className="truncate text-[15px] font-semibold leading-tight tracking-tight text-[var(--ink)]">
          {merchant.name}
        </h1>
        <p className="mt-0.5 truncate text-[13px] leading-tight text-[var(--ink-muted)]">
          {merchant.description}
        </p>
      </div>

      <span className="shrink-0 border border-[var(--line)] px-2 py-1 text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--ink-muted)]">
        Secure
      </span>
    </header>
  );
}
