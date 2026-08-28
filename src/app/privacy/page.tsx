import Link from "next/link";

export const metadata = {
  title: "Privacy Policy — Tapcenda",
};

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-ink-soft/70">Last updated: {updated}</p>

        <div className="mt-14 space-y-14 text-[15px] leading-7 text-ink-soft">
          <section>
            <p>
              Tapcenda (&quot;Tapcenda,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
              sells physical NFC review cards that businesses place at their
              counter so customers can tap their phone and be taken straight
              to the business&apos;s Google review page. This policy explains
              what information we collect when you buy from us, how we use
              it, and the choices you have.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">1. Information we collect</h2>
            <p className="mt-3">
              We collect information directly from you when you place an
              order, and a small amount of information automatically when
              you use our site.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <span className="font-medium text-ink">Order information:</span>{" "}
                name, email address, phone number, and shipping address,
                collected through our checkout (hosted by Stripe) so we can
                fulfill and ship your order.
              </li>
              <li>
                <span className="font-medium text-ink">Business review link:</span>{" "}
                the Google Business review link you provide us so we can
                program your card correctly.
              </li>
              <li>
                <span className="font-medium text-ink">Payment information:</span>{" "}
                your payment card details are entered directly into Stripe&apos;s
                secure checkout. We never see or store your full card number.
              </li>
              <li>
                <span className="font-medium text-ink">Site usage:</span>{" "}
                basic technical data (such as browser type and pages viewed)
                that our hosting provider may log for security and reliability
                purposes.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">2. How we use your information</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Process payment and fulfill your order.</li>
              <li>Program your NFC card with the correct review link.</li>
              <li>Ship your order and send order/shipping confirmations.</li>
              <li>Respond to customer support requests.</li>
              <li>Comply with tax, accounting, and legal obligations.</li>
            </ul>
            <p className="mt-3">
              We do not sell your personal information, and we do not use
              your data for advertising or marketing profiling.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">3. Who we share it with</h2>
            <p className="mt-3">
              We share information only with the service providers we need to
              run the business:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <span className="font-medium text-ink">Stripe</span>, our
                payment processor, handles your payment details and shipping
                address collection. Stripe&apos;s use of your data is governed
                by{" "}
                <a
                  href="https://stripe.com/privacy"
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-ink"
                >
                  Stripe&apos;s Privacy Policy
                </a>
                .
              </li>
              <li>Our shipping carrier, solely to deliver your order.</li>
            </ul>
            <p className="mt-3">
              We may also disclose information if required by law, or to
              protect the rights, safety, and property of Tapcenda or others.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">4. Cookies</h2>
            <p className="mt-3">
              Our site itself does not use advertising or tracking cookies.
              Stripe&apos;s checkout may set cookies that are strictly
              necessary to process your payment securely.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">5. Data retention</h2>
            <p className="mt-3">
              We keep order information for as long as needed to fulfill your
              order, provide support, and meet our legal and tax record-keeping
              obligations.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">6. Your rights</h2>
            <p className="mt-3">
              You can ask us to access, correct, or delete the personal
              information we hold about you by emailing{" "}
              <a href="mailto:tapcenda@gmail.com" className="underline hover:text-ink">
                tapcenda@gmail.com
              </a>
              . We&apos;ll respond as quickly as we can.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">7. Children&apos;s privacy</h2>
            <p className="mt-3">
              Our products and site are intended for businesses and adults.
              We do not knowingly collect information from children under 13.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">8. Changes to this policy</h2>
            <p className="mt-3">
              We may update this policy from time to time. If we make
              material changes, we&apos;ll update the &quot;Last updated&quot;
              date above.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-ink">9. Contact us</h2>
            <p className="mt-3">
              Questions about this policy? Email{" "}
              <a href="mailto:tapcenda@gmail.com" className="underline hover:text-ink">
                tapcenda@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
