export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <div className="flex items-center justify-center gap-2.5 sm:justify-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-mark.png" alt="Tapcenda logo" className="h-6 w-6" />
            <p className="font-display text-lg font-semibold tracking-tight text-ink">Tapcenda</p>
          </div>
          <p className="mt-2 text-sm text-ink-soft">
            One tap. One review. Every time.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 text-sm text-ink-soft sm:items-end">
          <div className="flex gap-6">
            <a href="/privacy" className="transition-colors hover:text-blue">Privacy</a>
            <a href="/terms" className="transition-colors hover:text-blue">Terms</a>
            <a href="mailto:hello@tapcenda.com" className="transition-colors hover:text-blue">Contact</a>
          </div>
          <p>Ships within 3-5 business days · hello@tapcenda.com</p>
        </div>
      </div>

      <p className="mt-12 text-center text-xs text-ink-soft/70">
        © {new Date().getFullYear()} Tapcenda. All rights reserved.
      </p>
    </footer>
  );
}
