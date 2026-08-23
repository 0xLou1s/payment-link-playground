import Link from "next/link";

/** Shared by the proxy-rewritten 404 route and the segment's not-found.tsx. */
export default function LinkNotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-10">
      <div className="animate-card-in w-full max-w-[420px] border border-[var(--line)] bg-[var(--surface)]">
        <div className="border-b border-[var(--line)] px-6 py-5 sm:px-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-faint)]">
            404
          </span>
        </div>

        <div className="px-6 py-8 sm:px-8">
          <h1 className="text-[17px] font-semibold tracking-tight text-[var(--ink)]">
            Payment link not found
          </h1>
          <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-muted)]">
            This link may have expired, been paid already, or never existed.
            Check the URL, or ask the merchant for a new link.
          </p>

          <Link
            href="/"
            className="mt-6 inline-flex w-full items-center justify-center bg-[var(--accent)] px-5 py-3 text-[14px] font-semibold tracking-tight text-[var(--surface)] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--line-strong)]"
          >
            Back to demo links
          </Link>
        </div>
      </div>
    </main>
  );
}
