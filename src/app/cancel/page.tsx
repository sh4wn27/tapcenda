import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-line bg-paper p-10 text-center shadow-lg shadow-ink/5">
        <div className="mx-auto mb-8 flex h-12 w-12 items-center justify-center rounded-full bg-paper-dim">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6 text-ink"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </div>

        <h1 className="font-display text-2xl font-semibold text-ink">Checkout cancelled</h1>
        <p className="mt-3 text-sm text-ink-soft">
          No charge was made. You can return to pricing whenever you&apos;re ready.
        </p>

        <Link
          href="/#pricing"
          className="mt-10 inline-block rounded-full bg-blue px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:scale-[1.02] hover:bg-blue-dark active:scale-[0.98]"
        >
          Back to pricing
        </Link>
      </div>
    </main>
  );
}
