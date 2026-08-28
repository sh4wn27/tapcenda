import Link from "next/link";
import { getStripe } from "@/lib/stripe";

type SearchParams = { session_id?: string };

async function getOrderDetails(sessionId: string | undefined) {
  if (!sessionId) {
    return null;
  }

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["line_items"],
    });

    return {
      isPaid: session.payment_status === "paid",
      email: session.customer_details?.email ?? null,
      itemName: session.line_items?.data[0]?.description ?? null,
    };
  } catch (error) {
    console.error("Failed to retrieve checkout session:", error);
    return null;
  }
}

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const { session_id: sessionId } = await searchParams;
  const order = await getOrderDetails(sessionId);

  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-line bg-paper p-10 text-center shadow-lg shadow-ink/5">
        <div className="mx-auto mb-8 flex h-12 w-12 items-center justify-center rounded-full bg-blue">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>

        <h1 className="font-display text-2xl font-semibold text-ink">Order confirmed</h1>
        <p className="mt-3 text-sm text-ink-soft">
          Thank you for your purchase{order?.email ? `, we&apos;ll send updates to ${order.email}` : ""}.
        </p>

        {order?.itemName && (
          <div className="mt-8 rounded-xl bg-blue-light px-4 py-3 text-sm text-blue-dark">
            {order.itemName}
          </div>
        )}

        <p className="mt-8 text-sm text-ink-soft">
          Ships within 3-5 business days.
        </p>

        <Link
          href="/"
          className="mt-10 inline-block rounded-full bg-blue px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:scale-[1.02] hover:bg-blue-dark active:scale-[0.98]"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
