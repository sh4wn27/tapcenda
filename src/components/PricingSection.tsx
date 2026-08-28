"use client";

import BuyButton from "@/components/BuyButton";
import Reveal from "@/components/Reveal";

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Simple, one-time pricing
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            No subscriptions, no monthly fees. Pay once, collect reviews for
            years.
          </p>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-10 sm:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col rounded-3xl border border-line p-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/5">
              <h3 className="font-display text-lg font-semibold text-ink">1 Card</h3>
              <p className="mt-1 text-sm text-ink-soft">
                Perfect for a single counter or checkout.
              </p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-4xl font-semibold tracking-tight text-ink">
                  $30
                </span>
                <span className="text-sm text-ink-soft">one-time</span>
              </div>

              <ul className="mt-6 flex flex-1 flex-col gap-3 text-sm text-ink-soft">
                <PricingItem>1 pre-programmed NFC card</PricingItem>
                <PricingItem>Custom-linked to your Google reviews</PricingItem>
                <PricingItem>Ships in 3-5 business days</PricingItem>
              </ul>

              <BuyButton
                quantity={1}
                label="Buy Now — $30"
                className="mt-8 w-full rounded-full border border-line px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-paper-dim"
              />
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="relative flex h-full flex-col rounded-3xl border-2 border-blue bg-paper p-10 shadow-xl shadow-blue/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue/20">
              <span className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-blue px-4 py-1 text-xs font-semibold text-white shadow-sm">
                <svg viewBox="0 0 20 20" className="h-3 w-3 fill-white">
                  <path d="M10 1.5l2.59 5.25 5.79.84-4.19 4.09.99 5.77L10 14.77l-5.18 2.68.99-5.77L1.62 7.6l5.79-.84L10 1.5z" />
                </svg>
                Best Value · Save $10
              </span>

              <h3 className="font-display text-lg font-semibold text-ink">2 Cards</h3>
              <p className="mt-1 text-sm text-ink-soft">
                One for the counter, one as a backup or second location.
              </p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-4xl font-semibold tracking-tight text-ink">
                  $50
                </span>
                <span className="text-sm text-ink-soft">one-time</span>
              </div>

              <ul className="mt-6 flex flex-1 flex-col gap-3 text-sm text-ink-soft">
                <PricingItem>2 pre-programmed NFC cards</PricingItem>
                <PricingItem>Custom-linked to your Google reviews</PricingItem>
                <PricingItem>Ships in 3-5 business days</PricingItem>
                <PricingItem>$10 savings vs. buying separately</PricingItem>
              </ul>

              <BuyButton
                quantity={2}
                label="Buy Now — $50"
                className="mt-8 w-full rounded-full bg-blue px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.015] hover:bg-blue-dark active:scale-[0.98]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PricingItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <svg
        viewBox="0 0 24 24"
        className="mt-0.5 h-4 w-4 flex-none text-blue"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
      </svg>
      <span>{children}</span>
    </li>
  );
}
