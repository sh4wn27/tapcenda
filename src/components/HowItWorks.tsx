import Reveal from "@/components/Reveal";

const STEPS = [
  {
    title: "We program your card",
    desc: "Tell us your Google Business review link at checkout. We program it directly onto your card before it ships.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
  {
    title: "Place it at your counter",
    desc: "Set the card on your checkout counter, front desk, or table — anywhere customers naturally pause.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 9.75h16.5M3.75 9.75v9a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5v-9M3.75 9.75l1.5-4.5h13.5l1.5 4.5"
      />
    ),
  },
  {
    title: "Customers tap & review",
    desc: "One tap with any modern smartphone opens your review page instantly — no app required, review left in seconds.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13.5 4.5L18 9m0 0l-4.5 4.5M18 9H4.5"
      />
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-paper-dim py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            How it works
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            From unboxing to your first new review — in three simple steps.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 130}>
              <div className="relative h-full rounded-2xl bg-paper p-8 shadow-sm ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue text-base font-semibold text-white">
                  {i + 1}
                </div>
                <svg
                  viewBox="0 0 24 24"
                  className="mt-6 h-7 w-7 text-blue"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  aria-hidden="true"
                >
                  {step.icon}
                </svg>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
