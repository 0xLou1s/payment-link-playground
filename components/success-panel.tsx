"use client";

import { formatMoney } from "@/lib/format";
import type { PaymentMethod, PaymentResult } from "@/lib/types";

interface Props {
  result: Extract<PaymentResult, { status: "succeeded" }>;
  method: PaymentMethod;
}

export default function SuccessPanel({ result, method }: Props) {
  return (
    <div role="status" className="animate-rise-in">
      <div className="flex items-center gap-3 border-b border-[var(--line)] pb-4">
        <span className="animate-pop flex size-8 shrink-0 items-center justify-center bg-[var(--accent)]">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="size-4 text-[var(--surface)]"
          >
            <path
              d="m5 12.5 4.5 4.5L19 7.5"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-draw-check"
              pathLength={1}
              strokeDasharray={1}
            />
          </svg>
        </span>

        <div className="min-w-0">
          <h2 className="text-[15px] font-semibold tracking-tight text-[var(--ink)]">
            Payment successful
          </h2>
          <p className="mt-0.5 text-[13px] text-[var(--ink-muted)]">
            Paid with {method}
          </p>
        </div>
      </div>

      <dl className="divide-y divide-[var(--line)] border-b border-[var(--line)]">
        <Row label="Amount" value={formatMoney(result.amount, result.currency)} mono />
        <Row label="Reference" value={result.reference} mono />
      </dl>

      <p className="mt-4 text-[12px] text-[var(--ink-faint)]">
        A receipt has been sent to your email.
      </p>
    </div>
  );
}

function Row({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-3">
      <dt className="text-[13px] text-[var(--ink-muted)]">{label}</dt>
      <dd
        className={`truncate text-[13px] text-[var(--ink)] ${
          mono ? "font-mono tabular-nums" : ""
        }`}
      >
        {value}
      </dd>
    </div>
  );
}
