# Tapcenda

A storefront for the Tapcenda NFC Google Reviews card — a physical card businesses place at their counter so customers can tap their phone and get sent straight to the business's Google review page.

**Live site:** https://www.tapcenda.com

## What it sells

One product, two tiers, Stripe Checkout for payment:

- **1 card** — $30
- **2-pack** — $50 (save $10)

## Stack

| Layer     | Tech                                          |
| --------- | ---------------------------------------------- |
| Framework | Next.js 16 (App Router) + TypeScript           |
| Styling   | Tailwind CSS v4                                |
| Fonts     | Source Serif 4 (display) + Source Sans 3 (body)|
| Payments  | Stripe Checkout (hosted, inline `price_data`)  |
| Hosting   | Vercel                                         |

There's no database — Stripe is the system of record for orders.

## Getting started

```bash
npm install
# create .env.local with your own Stripe keys (see below), then:
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Set these in `.env.local` for local development (never committed — `.env*` is gitignored):

| Variable | Where to get it | Notes |
| --- | --- | --- |
| `STRIPE_SECRET_KEY` | Stripe Dashboard → Developers → API keys | Server-side only. Test keys start with `sk_test_`, live keys with `sk_live_`. **Use a test key for local development** — a live key will charge real cards. |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe Dashboard → Developers → API keys | Safe to expose client-side. Test keys start with `pk_test_`, live keys with `pk_live_`. |

For production, set the same variables in the Vercel project's environment variables (Project → Settings → Environment Variables) — local `.env.local` is never deployed.

## Project structure

```
src/app/
  page.tsx              — storefront (Header → Hero → Product → How It Works → Pricing → FAQ → Footer)
  api/checkout/route.ts — creates a Stripe Checkout Session; price is computed server-side, never trusted from the client
  success/, cancel/     — post-checkout pages
  privacy/, terms/      — legal pages
  robots.ts, sitemap.ts — SEO metadata routes
  icon.png, apple-icon.png — favicon / touch icon (Next.js file convention)
src/components/          — storefront UI components
src/lib/stripe.ts         — lazily-initialized Stripe client
public/images/            — product photos and logo mark used by the site
```

## Deployment

Connected to GitHub — pushing to `main` triggers a production deploy on Vercel automatically. Preview deployments are created for other branches.

```bash
vercel deploy         # preview
vercel deploy --prod  # production (or just push to main)
```
