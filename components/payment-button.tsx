"use client";

import type { PaymentMethod } from "@/lib/types";

export type PaymentStatus = "idle" | "processing" | "succeeded" | "failed";

interface Props {
  status: PaymentStatus;
  amountLabel: string;
  method: PaymentMethod;
  onPay: () => void;
}

/** Client Component — owns the button's interactive + pending presentation. */
export default function PaymentButton({
  status,
  amountLabel,
  method,
  onPay,
}: Props) {
  const isProcessing = status === "processing";
  const isDone = status === "succeeded";

  return (
    <button
      type="button"
      onClick={onPay}
      disabled={isProcessing || isDone}
      aria-busy={isProcessing}
      className="relative flex w-full items-center justify-center gap-2 overflow-hidden
        bg-[var(--accent)] px-5 py-3.5 text-[14px] font-semibold tracking-tight
        text-[var(--surface)] transition-opacity duration-150
        hover:opacity-90 active:opacity-80
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--line-strong)]
        disabled:cursor-not-allowed disabled:opacity-60"
    >
      {/* Indeterminate progress rule while the server action is in flight. */}
      {isProcessing && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-current/25"
        >
          <span className="animate-progress-slide block h-full w-1/3 bg-current" />
        </span>
      )}

      {isProcessing ? (
        <>
          <Spinner />
          Processing
        </>
      ) : isDone ? (
        <>
          <CheckIcon />
          Paid
        </>
      ) : (
        <>
          <LockIcon />
          Pay {amountLabel} &middot; {method}
        </>
      )}
    </button>
  );
}

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="is-round size-3.5 animate-spin border-2 border-current border-t-transparent"
    />
  );
}

function LockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-3.5">
      <path
        d="M4.5 7V5a3.5 3.5 0 1 1 7 0v2M3.5 7h9v6.5h-9V7Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-3.5">
      <path
        d="m3.5 8.5 3 3 6-7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
