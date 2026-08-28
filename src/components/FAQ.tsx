import Reveal from "@/components/Reveal";

const FAQS = [
  {
    q: "Does it need an app?",
    a: "No. Tapcenda uses standard NFC technology built into modern smartphones. Customers just tap and their browser opens your review page automatically.",
  },
  {
    q: "Does it work on all phones?",
    a: "It works with virtually every NFC-enabled iPhone (XS and newer) and Android phone made in the last decade. If a phone doesn't support NFC, we include a backup QR code on the card.",
  },
  {
    q: "How long does shipping take?",
    a: "Cards ship within 3-5 business days of your order once we've confirmed your Google Business review link.",
  },
  {
    q: "Can I reprogram the link later?",
    a: "Yes. If your Google Business listing changes, contact us and we'll help you get a reprogrammed or replacement card.",
  },
  {
    q: "What if my phone doesn't support NFC?",
    a: "Every Tapcenda card includes a printed QR code as a fallback, so any smartphone camera can open the review page too.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="bg-paper-dim py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Frequently asked questions
          </h2>
        </Reveal>

        <div className="mt-14 divide-y divide-line rounded-2xl bg-paper ring-1 ring-line">
          {FAQS.map((item, i) => (
            <Reveal key={item.q} delay={i * 70}>
              <details className="group px-6 py-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-ink">
                  {item.q}
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 flex-none text-ink-soft transition-all duration-300 group-open:rotate-45 group-open:text-blue-dark"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
