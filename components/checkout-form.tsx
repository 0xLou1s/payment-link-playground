"use client";

import { useState, useTransition } from "react";

import { processPayment } from "@/lib/actions";
import type { Currency, PaymentMethod, PaymentResult } from "@/lib/types";
import PaymentButton, { type PaymentStatus } from "./payment-button";
import PaymentMethodSelector from "./payment-method-selector";
import SuccessPanel from "./success-panel";

interface Props {
  token: string;
  methods: PaymentMethod[];
  amountLabel: string;
  currency: Currency;
}

/**
 * The single client island on this page. It holds the state shared by the
 * selector and the button; everything above it stays a Server Component.
 */
export default function CheckoutForm({
  token,
  methods,
  amountLabel,
  currency,
}: Props) {
  const [selected, setSelected] = useState<PaymentMethod>(methods[0]);
  const [result, setResult] = useState<PaymentResult | null>(null);
  const [isPending, startTransition] = useTransition();

  const status: PaymentStatus = isPending
    ? "processing"
    : result?.status === "succeeded"
      ? "succeeded"
      : result?.status === "failed"
        ? "failed"
        : "idle";

  function handlePay() {
    setResult(null);
    startTransition(async () => {
      setResult(await processPayment(token, selected));
    });
  }

  if (result?.status === "succeeded") {
    return <SuccessPanel result={result} method={selected} />;
  }

  return (
    <div className="space-y-5">
      <PaymentMethodSelector
        methods={methods}
        selected={selected}
        onSelect={setSelected}
        disabled={isPending}
      />

      <div className="animate-rise-in space-y-3 [animation-delay:200ms]">
        {result?.status === "failed" && (
          <p
            role="alert"
            className="animate-rise-in border-l-[3px] border-[var(--ink)] bg-[var(--surface-muted)] px-3 py-2.5 text-[13px] text-[var(--ink)]"
          >
            {result.message}
          </p>
        )}

        <PaymentButton
          status={status}
          amountLabel={amountLabel}
          method={selected}
          onPay={handlePay}
        />

        <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[var(--ink-faint)]">
          <ShieldIcon />
          Encrypted payment &middot; {currency}
        </p>
      </div>
    </div>
  );
}

function ShieldIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-3">
      <path
        d="M8 1.5 13 3.5v4C13 11 10.9 13.5 8 14.5 5.1 13.5 3 11 3 7.5v-4L8 1.5Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
