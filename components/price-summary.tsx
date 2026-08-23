import { formatMoney } from "@/lib/format";
import type { Order } from "@/lib/types";

const TAX_RATE = 0.08;

/**
 * Server Component — totals are computed on the server so the client never
 * needs the pricing rules, and the final amount is in the first paint.
 */
export default function PriceSummary({ order }: { order: Order }) {
  const tax = Math.round(order.subtotal * TAX_RATE * 100) / 100;
  const total = Math.round((order.subtotal + tax) * 100) / 100;

  return (
    <section
      aria-labelledby="price-summary-heading"
      className="animate-rise-in [animation-delay:120ms]"
    >
      <h2 id="price-summary-heading" className="sr-only">
        Price summary
      </h2>

      <div className="space-y-2">
        <Row label="Subtotal" value={formatMoney(order.subtotal, order.currency)} />
        <Row
          label={`Tax · ${(TAX_RATE * 100).toFixed(0)}%`}
          value={formatMoney(tax, order.currency)}
        />
      </div>

      <div className="mt-4 flex items-baseline justify-between border-t-2 border-[var(--line-strong)] pt-4">
        <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--ink)]">
          Total
        </span>
        <span className="flex items-baseline gap-1.5">
          <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--ink-faint)]">
            {order.currency}
          </span>
          <span className="text-[28px] font-semibold leading-none tabular-nums tracking-tight text-[var(--ink)]">
            {formatMoney(total, order.currency)}
          </span>
        </span>
      </div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 text-[13px]">
      <span className="text-[var(--ink-muted)]">{label}</span>
      <span className="tabular-nums text-[var(--ink)]">{value}</span>
    </div>
  );
}
