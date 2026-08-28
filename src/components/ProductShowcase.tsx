import PlaceholderImage from "@/components/PlaceholderImage";
import Reveal from "@/components/Reveal";

const IMAGES = [
  {
    src: "/images/products/card-front.png",
    alt: "Straight-on front view of the Tapcenda NFC review card",
    label: "Front",
  },
  {
    src: "/images/products/card-left-three-quarter.png",
    alt: "Three-quarter angle of the Tapcenda card from the left",
    label: "Left Angle",
  },
  {
    src: "/images/products/card-right-three-quarter.png",
    alt: "Three-quarter angle of the Tapcenda card from the right",
    label: "Right Angle",
  },
  {
    src: "/images/products/card-low-angle.png",
    alt: "Dramatic low-angle shot of the Tapcenda card",
    label: "Low Angle",
  },
];

const FEATURES = [
  {
    title: "Built to last",
    desc: "Weatherproof, scratch-resistant card that looks great on any counter, front desk, or table.",
  },
  {
    title: "Zero setup for customers",
    desc: "No app, no login, no typing a business name into search. Just tap and review.",
  },
  {
    title: "Works everywhere",
    desc: "Compatible with virtually every NFC-enabled iPhone and Android device made in the last decade.",
  },
];

export default function ProductShowcase() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            One card. Every review, one tap away.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            A durable, pocket-sized NFC card pre-programmed with your Google
            Business review link. Any modern smartphone opens it instantly —
            no app to download, no QR code to fumble with.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {IMAGES.map((img, i) => (
            <Reveal key={img.src} delay={i * 110}>
              <PlaceholderImage
                src={img.src}
                alt={img.alt}
                label={img.label}
                className="aspect-square w-full transition-transform duration-300 hover:-translate-y-1.5"
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 110}>
              <Feature title={f.title} desc={f.desc} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="group rounded-2xl bg-paper-dim p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-blue-light sm:text-left">
      <span className="mx-auto flex h-2 w-2 rounded-full bg-blue sm:mx-0" />
      <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{desc}</p>
    </div>
  );
}
