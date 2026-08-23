import { formatMoney } from "@/lib/format";
import type { Order } from "@/lib/types";

/** Server Component — the product list is present in the initial HTML. */
export default function OrderSummary({ order }: { order: Order }) {
  return (
    <section
      aria-labelledby="order-summary-heading"
      className="animate-rise-in [animation-delay:80ms]"
    >
      <div className="flex items-baseline justify-between">
        <h2
          id="order-summary-heading"
          className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-faint)]"
        >
          Order
        </h2>
        <span className="font-mono text-[11px] text-[var(--ink-faint)]">
          {order.id}
        </span>
      </div>

      <ul className="mt-3 divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {order.items.map((item) => (
          <li key={item.name} className="flex items-baseline gap-4 py-3">
            <span className="w-6 shrink-0 font-mono text-[12px] text-[var(--ink-faint)]">
              {item.quantity}&times;
            </span>

            <span className="min-w-0 flex-1">
              <span className="block truncate text-[14px] leading-snug text-[var(--ink)]">
                {item.name}
              </span>
              <span className="mt-0.5 block text-[12px] leading-snug text-[var(--ink-faint)]">
                {formatMoney(item.price, order.currency)} each
              </span>
            </span>

            <span className="shrink-0 text-[14px] font-medium tabular-nums text-[var(--ink)]">
              {formatMoney(item.price * item.quantity, order.currency)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
