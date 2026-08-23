"use client";

import type { PaymentMethod } from "@/lib/types";

const BRAND: Record<PaymentMethod, string> = {
  Visa: "VISA",
  Mastercard: "MC",
  "Apple Pay": "PAY",
  "Google Pay": "GPAY",
};

interface Props {
  methods: PaymentMethod[];
  selected: PaymentMethod;
  onSelect: (method: PaymentMethod) => void;
  disabled?: boolean;
}

/** Client Component — needs click handlers, so it opts into the client bundle. */
export default function PaymentMethodSelector({
  methods,
  selected,
  onSelect,
  disabled = false,
}: Props) {
  return (
    <fieldset disabled={disabled} className="animate-rise-in [animation-delay:160ms]">
      <legend className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-faint)]">
        Pay with
      </legend>

      <div
        role="radiogroup"
        aria-label="Payment method"
        className="mt-3 divide-y divide-[var(--line)] border border-[var(--line)]"
      >
        {methods.map((method) => {
          const isSelected = method === selected;

          return (
            <button
              key={method}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelect(method)}
              className={`group relative flex w-full items-center gap-3 px-4 py-3 text-left transition-colors duration-150
                focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--line-strong)]
                disabled:cursor-not-allowed disabled:opacity-50
                ${
                  isSelected
                    ? "bg-[var(--surface-muted)]"
                    : "bg-[var(--surface)] hover:bg-[var(--surface-muted)]"
                }`}
            >
              {/* Selection marker: a solid rule, since corners are square. */}
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-[3px] bg-[var(--line-strong)] transition-transform duration-200 ease-out ${
                  isSelected ? "scale-y-100" : "scale-y-0"
                }`}
              />

              <span
                aria-hidden="true"
                className="flex h-7 w-11 shrink-0 items-center justify-center border border-[var(--line)] bg-[var(--surface)] text-[10px] font-bold tracking-tight text-[var(--ink)]"
              >
                {BRAND[method]}
              </span>

              <span className="flex-1 text-[14px] text-[var(--ink)]">
                {method}
              </span>

              {/* Rendered only when selected: an always-present, merely
                  transparent mark would still be read out by screen readers
                  and would appear in the no-JS HTML for every method. */}
              {isSelected && (
                <span aria-hidden="true" className="text-[13px] font-medium text-[var(--ink)]">
                  &#10003;
                </span>
              )}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
