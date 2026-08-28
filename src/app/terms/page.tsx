import Link from "next/link";

export const metadata = {
  title: "Terms of Service — Tapcenda",
};

export default function TermsPage() {
  const updated = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="min-h-screen bg-paper px-6 py-24 text-ink-soft">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm font-medium text-ink-soft/70 hover:text-ink-soft">
          ← Back to home
        </Link>

        <h1 className="mt-8 font-display text-3xl font-semibold tracking-tight text-ink">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-ink-soft/70">Last updated: {updated}</p>

        <div className="mt-14 space-y-14 text-[15px] leading-7 text-ink-soft">
          <section>
            <p>
              These Terms of Service (&quot;Terms&quot;) govern your purchase
              and use of products sold by Tapcenda (&quot;Tapcenda,&quot;
              &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). By placing
              an order with us, you agree to these Terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">1. What we sell</h2>
            <p className="mt-3">
              We sell physical NFC cards pre-programmed with a link you
              provide (typically your Google Business review page), so that
              customers can tap the card with their phone and be taken
              directly to that page. Cards also include a printed QR code as
              a fallback.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">2. Orders &amp; payment</h2>
            <p className="mt-3">
              All prices are listed in US dollars. Payment is processed
              securely by Stripe at the time of order. Your order is
              confirmed once payment is successfully authorized; you&apos;ll
              receive an email confirmation with your order details.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">3. Shipping</h2>
            <p className="mt-3">
              Orders currently ship to addresses in the United States and
              Canada and typically leave our facility within 3-5 business
              days of purchase. Delivery times after shipment depend on the
              carrier and your location. Risk of loss passes to you once your
              order is handed to the shipping carrier.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">4. Returns &amp; refunds</h2>
            <p className="mt-3">
              Because each card is custom-programmed with your specific
              review link before it ships, we&apos;re unable to accept
              returns for change of mind. If your card arrives damaged,
              defective, or programmed incorrectly, contact us at{" "}
              <a href="mailto:hello@tapcenda.com" className="underline hover:text-ink">
                hello@tapcenda.com
              </a>{" "}
              within 30 days of delivery and we&apos;ll replace it at no
              charge.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">5. Acceptable use</h2>
            <p className="mt-3">
              Tapcenda cards are a tool to make it easier for genuine
              customers to leave a review — they are not a way to manipulate
              or manufacture reviews. When using your card, you agree not to:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                Offer money, discounts, or other incentives in exchange for a
                positive review, or condition any incentive on a review being
                positive.
              </li>
              <li>
                Selectively invite only customers you expect to leave
                positive reviews while discouraging or filtering out others.
              </li>
              <li>
                Use the card in any way that violates Google&apos;s review
                policies, applicable advertising/endorsement laws (such as
                FTC guidance in the US), or any other applicable law.
              </li>
            </ul>
            <p className="mt-3">
              You are solely responsible for how you use your card and for
              complying with Google&apos;s policies for your Business Profile.
              Tapcenda is not responsible for, and is not liable for, any
              suspension, removal, or other action taken against your Google
              Business Profile or reviews.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">6. Intellectual property</h2>
            <p className="mt-3">
              The Tapcenda name, logo, and site content are owned by
              Tapcenda. Purchasing a card does not grant you any rights to
              our branding beyond using the physical product as intended.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">7. Limitation of liability</h2>
            <p className="mt-3">
              To the fullest extent permitted by law, Tapcenda&apos;s total
              liability for any claim relating to your order is limited to
              the amount you paid for that order. We are not liable for
              indirect, incidental, or consequential damages, including lost
              business or lost reviews.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">8. Changes to these terms</h2>
            <p className="mt-3">
              We may update these Terms from time to time. Continued use of
              our site or products after an update means you accept the
              revised Terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">9. Contact us</h2>
            <p className="mt-3">
              Questions about these Terms? Email{" "}
              <a href="mailto:hello@tapcenda.com" className="underline hover:text-ink">
                hello@tapcenda.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
