/**
 * Streamed instantly while the page's server data fetch is in flight.
 * Rendered on the server too — it is HTML, not a client-side spinner.
 * Mirrors the real layout's boxes so the swap-in does not shift.
 */
export default function Loading() {
  return (
    <main className="flex min-h-dvh items-start justify-center px-4 py-8 sm:items-center sm:py-16">
      <div className="w-full max-w-[420px]">
        <div className="border border-[var(--line)] bg-[var(--surface)]">
          <div className="flex items-center gap-4 border-b border-[var(--line)] px-6 py-5 sm:px-8">
            <Shimmer className="size-11 shrink-0" />
            <div className="flex-1 space-y-2">
              <Shimmer className="h-3.5 w-28" />
              <Shimmer className="h-3 w-36" />
            </div>
          </div>

          <div className="space-y-6 px-6 py-6 sm:px-8">
            <div>
              <Shimmer className="h-2.5 w-14" />
              <div className="mt-3 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {[0, 1].map((i) => (
                  <div key={i} className="flex items-baseline gap-4 py-3">
                    <Shimmer className="h-3 w-5 shrink-0" />
                    <div className="flex-1 space-y-2">
                      <Shimmer className="h-3.5 w-2/3" />
                      <Shimmer className="h-3 w-1/3" />
                    </div>
                    <Shimmer className="h-3.5 w-14 shrink-0" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Shimmer className="h-3 w-16" />
                  <Shimmer className="h-3 w-14" />
                </div>
                <div className="flex justify-between">
                  <Shimmer className="h-3 w-14" />
                  <Shimmer className="h-3 w-12" />
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between border-t-2 border-[var(--line-strong)] pt-4">
                <Shimmer className="h-3.5 w-12" />
                <Shimmer className="h-7 w-32" />
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--line)] px-6 py-6 sm:px-8">
            <Shimmer className="h-2.5 w-14" />
            <div className="mt-3 divide-y divide-[var(--line)] border border-[var(--line)]">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3">
                  <Shimmer className="h-7 w-11 shrink-0" />
                  <Shimmer className="h-3.5 w-24" />
                </div>
              ))}
            </div>
            <Shimmer className="mt-5 h-[50px] w-full" />
          </div>
        </div>
      </div>

      <span className="sr-only" role="status">
        Loading payment details
      </span>
    </main>
  );
}

function Shimmer({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-shimmer bg-[var(--line)] ${className}`}
    />
  );
}
