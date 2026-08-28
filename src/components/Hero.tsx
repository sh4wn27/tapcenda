import PlaceholderImage from "@/components/PlaceholderImage";
import Reveal from "@/components/Reveal";
import StarRow from "@/components/StarRow";
import TapPulse from "@/components/TapPulse";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_40%_at_50%_0%,var(--color-blue-light)_0%,transparent_65%)]"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-20 px-6 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue/30 bg-blue-light px-4 py-1.5 text-xs font-semibold tracking-wide text-blue-dark">
              NFC-powered review collection
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              The <em className="text-blue italic">simplest</em> way to collect Google reviews.
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft lg:mx-0">
              Place a Tapcenda card at your counter. Customers tap their phone,
              and they&apos;re instantly sent to your Google Business review
              page — no app, no typing, no friction.
            </p>
          </Reveal>

          <Reveal delay={270}>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href="#pricing"
                className="w-full rounded-full bg-blue px-8 py-4 text-center text-base font-semibold text-white shadow-lg shadow-blue/20 transition-all duration-200 hover:scale-[1.02] hover:bg-blue-dark active:scale-[0.98] sm:w-auto"
              >
                Get Your Card
              </a>
              <a
                href="#how-it-works"
                className="w-full rounded-full border border-line px-8 py-4 text-center text-base font-semibold text-ink-soft transition-colors hover:border-ink/30 hover:bg-paper-dim sm:w-auto"
              >
                See How It Works
              </a>
            </div>
          </Reveal>

          <Reveal delay={360}>
            <div className="mt-8 flex items-center justify-center gap-2 lg:justify-start">
              <StarRow />
              <span className="text-sm text-ink-soft">
                Built for businesses that live and die by their Google rating.
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="mx-auto w-full max-w-md">
          <div className="relative">
            <PlaceholderImage
              src="/images/hero/hero-card.png"
              alt="Tapcenda NFC review card, front view"
              label="Hero — Card Front"
              className="aspect-square w-full"
            />
            <TapPulse className="absolute -right-5 -top-5 sm:-right-7 sm:-top-7" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
