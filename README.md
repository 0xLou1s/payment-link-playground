# Payment Link Playground

A server-rendered payment link checkout built with the Next.js 16 App Router.
The point of this project is to make the Server/Client Component split visible
and verifiable, not to be a real payment processor.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

Demo links:

| URL | What it shows |
| --- | --- |
| `/` | Index of available links |
| `/pay/pl_123456` | Nike Store, single line item |
| `/pay/pl_789012` | Aperture Coffee, three line items, four payment methods |
| `/pay/pl_missing` | Unknown token — returns a real HTTP 404 |

---

## Architecture

### Server Components (no JavaScript shipped)

| Component | File |
| --- | --- |
| `MerchantInfo` | [components/merchant-info.tsx](components/merchant-info.tsx) |
| `OrderSummary` | [components/order-summary.tsx](components/order-summary.tsx) |
| `PriceSummary` | [components/price-summary.tsx](components/price-summary.tsx) |

These have no `"use client"` directive. They run only on the server, render to
HTML, and add nothing to the client bundle. `PriceSummary` computes tax and the
total server-side, so the pricing rules never reach the browser.

### Client Components (interactive only)

| Component | File | Why it needs the client |
| --- | --- | --- |
| `CheckoutForm` | [components/checkout-form.tsx](components/checkout-form.tsx) | Holds the state shared by the selector and button |
| `PaymentMethodSelector` | [components/payment-method-selector.tsx](components/payment-method-selector.tsx) | `onClick` handlers |
| `PaymentButton` | [components/payment-button.tsx](components/payment-button.tsx) | Pending/success presentation |
| `SuccessPanel` | [components/success-panel.tsx](components/success-panel.tsx) | Rendered after a client-side state change |

`CheckoutForm` is the single client island. Everything above it in the tree —
the card shell, merchant header, order list and totals — stays on the server.

### Data layer

[lib/payment-links.ts](lib/payment-links.ts) is the fake database. It imports
`server-only`, so importing it from a Client Component is a **build error**
rather than a silent leak. Each read sleeps 300ms to simulate network latency:

```ts
await new Promise((resolve) => setTimeout(resolve, 300));
```

---

## Verifying SSR

### 1. Read the initial HTML

The merchant and order details are in the HTML response itself, before any
JavaScript runs:

```bash
curl -s http://localhost:3000/pay/pl_123456 | grep -oF -e "Nike Store" -e "Air Max 2026" -e '$140.39'
```

In a browser, use **View Source** (`Cmd+U` / `Ctrl+U`) — not DevTools' Elements
panel. Elements shows the *live DOM* after hydration; View Source shows the raw
bytes the server sent. Searching that source for `Air Max 2026` finds it.

### 2. Disable JavaScript

Chrome DevTools → `Cmd+Shift+P` → **Disable JavaScript** → reload.

The merchant name, description, product list, subtotal, tax, total, and the
payment method list all still render. What stops working is only the
interactivity: selecting a different method and the Pay button.

To confirm without a browser, strip every `<script>` tag and see what remains:

```bash
curl -s http://localhost:3000/pay/pl_123456 \
  | python3 -c "import re,sys; h=sys.stdin.read(); \
h=re.sub(r'<script.*?</script>','',h,flags=re.S); \
print(re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',h)).strip())"
```

Actual output from this app:

```
Loading payment details Pay $140.39 to Nike Store · Payment Link Playground
Nike Store Premium footwear Secure Order order_001 1 × Air Max 2026
$129.99 each $129.99 Price summary Subtotal $129.99 Tax · 8% $10.40
Total USD $140.39 Pay with VISA Visa ✓ MC Mastercard PAY Apple Pay
Pay $140.39 · Visa Encrypted payment · USD Payment Link Playground
```

Note the leading `Loading payment details` — that is the `loading.tsx`
skeleton's screen-reader label, which is part of the streamed response and is
replaced once the content arrives. Only one `✓` appears, on the default
selected method.

### 3. Confirm the server data never reaches the browser

No merchant record or pricing rule appears in any client chunk:

```bash
pnpm build
grep -r "Aperture Coffee\|PAYMENT_LINKS" .next/static/chunks/   # no matches
```

### 4. Observe streaming

`loading.tsx` flushes an HTML skeleton immediately while the 300ms fetch is
still running:

```bash
curl -s -o /dev/null -w "TTFB %{time_starttransfer}s | total %{time_total}s\n" \
  http://localhost:3000/pay/pl_123456
```

Measured against a production build:

```
TTFB 0.006s | total 0.310s
```

First bytes at 6ms, full content at ~310ms. The gap is the artificial delay,
and the user is looking at the skeleton for its duration rather than a blank
page.

---

## Fake payment flow

`Pay Now` calls the `processPayment` Server Action in
[lib/actions.ts](lib/actions.ts): the button enters a pending state via
`useTransition`, the server sleeps 1.4s, then the success panel replaces the
form.

The action re-reads the link from the database and **recomputes the amount
server-side** rather than trusting anything from the client, and rejects methods
the order does not accept. Server Actions are reachable by direct POST, so these
checks are not redundant:

```bash
# A method this order does not accept is refused
# => {"status":"failed","message":"Google Pay is not accepted for this order."}
```

---

## Design notes

Corner radius is `0` for the whole UI, set once as tokens in
[app/globals.css](app/globals.css) — change it there, not per component. The
design uses no shadows; depth comes from hairline borders and surface contrast.
Both light and dark palettes are defined as custom properties and follow
`prefers-color-scheme`. Animations are CSS-only (`@keyframes` exposed through
Tailwind v4's `@theme`) and collapse under `prefers-reduced-motion`.

---

## Why unknown tokens still return 404

`notFound()` inside the page **cannot** set a 404 status here. Rendering the
page awaits the data fetch, which suspends and begins streaming, committing the
`200` response headers before the page learns the token is bad. Next.js marks
such pages `noindex` so search engines are handled, but a payment link should
answer 404 for analytics and API clients too.

[proxy.ts](proxy.ts) therefore checks the token *before* rendering starts, where
the status is still open, and rewrites unknown tokens to a real 404 route.
(`middleware` is deprecated in Next.js 16 and renamed to `proxy`.) Because proxy
runs isolated from the app's module graph, the token list lives in
[lib/tokens.ts](lib/tokens.ts), free of `server-only` and of heavy imports;
`PAYMENT_LINKS` is typed by that union so the two cannot drift apart.
