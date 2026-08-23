import { notFound } from "next/navigation";
import type { Metadata } from "next";

import CheckoutForm from "@/components/checkout-form";
import MerchantInfo from "@/components/merchant-info";
import OrderSummary from "@/components/order-summary";
import PriceSummary from "@/components/price-summary";
import { formatMoney } from "@/lib/format";
import { getPaymentLink } from "@/lib/payment-links";

const TAX_RATE = 0.08;

export async function generateMetadata({
  params,
}: PageProps<"/pay/[token]">): Promise<Metadata> {
  const { token } = await params;
  const link = await getPaymentLink(token);

  if (!link) {
    return { title: "Payment link not found" };
  }

  const total = link.order.subtotal * (1 + TAX_RATE);
  const amount = formatMoney(total, link.order.currency);

  return {
    title: `Pay ${amount} to ${link.merchant.name}`,
    description: `Secure checkout for order ${link.order.id} from ${link.merchant.name}.`,
    robots: { index: false, follow: false },
    openGraph: {
      title: `Pay ${amount} to ${link.merchant.name}`,
      description: link.merchant.description,
      type: "website",
    },
  };
}

/**
 * Server Component. `params` is awaited, the data is fetched on the server, and
 * the merchant + order markup is in the initial HTML response — no client
 * fetch, no loading spinner on first paint.
 */
export default async function PayPage({ params }: PageProps<"/pay/[token]">) {
  const { token } = await params;
  const link = await getPaymentLink(token);

  if (!link) {
    notFound();
  }

  const { merchant, order, paymentMethods } = link;
  const total = Math.round(order.subtotal * (1 + TAX_RATE) * 100) / 100;

  return (
    <main className="flex min-h-dvh items-start justify-center px-4 py-8 sm:items-center sm:py-16">
      <div className="w-full max-w-[420px]">
        <div className="animate-card-in border border-[var(--line)] bg-[var(--surface)]">
          <MerchantInfo merchant={merchant} />

          <div className="space-y-6 px-6 py-6 sm:px-8">
            <OrderSummary order={order} />
            <PriceSummary order={order} />
          </div>

          {/* Only this subtree is a Client Component. */}
          <div className="border-t border-[var(--line)] px-6 py-6 sm:px-8">
            <CheckoutForm
              token={token}
              methods={paymentMethods}
              amountLabel={formatMoney(total, order.currency)}
              currency={order.currency}
            />
          </div>
        </div>

        <p className="animate-rise-in mt-4 text-center text-[11px] uppercase tracking-[0.1em] text-[var(--ink-faint)] [animation-delay:260ms]">
          Payment Link Playground
        </p>
      </div>
    </main>
  );
}
