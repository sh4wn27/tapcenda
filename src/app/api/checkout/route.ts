import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

const PRICING: Record<
  number,
  { unitAmount: number; name: string; description: string }
> = {
  1: {
    unitAmount: 3000,
    name: "Google Reviews NFC Card — Single",
    description: "1 pre-programmed NFC card, custom-linked to your Google Business review page.",
  },
  2: {
    unitAmount: 5000,
    name: "Google Reviews NFC Card — 2-Pack (Save $10)",
    description: "2 pre-programmed NFC cards, custom-linked to your Google Business review page.",
  },
};

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON." },
      { status: 400 }
    );
  }

  const quantity = (body as { quantity?: unknown } | null)?.quantity;

  if (quantity !== 1 && quantity !== 2) {
    return NextResponse.json(
      { error: "Quantity must be 1 or 2." },
      { status: 400 }
    );
  }

  const tier = PRICING[quantity];
  const origin = request.nextUrl.origin;

  try {
    const stripe = getStripe();

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: tier.name,
              description: tier.description,
              images: [`${origin}/images/products/card-front.png`],
            },
            unit_amount: tier.unitAmount,
          },
          quantity: 1,
          adjustable_quantity: { enabled: true, minimum: 1, maximum: 5 },
        },
      ],
      shipping_address_collection: { allowed_countries: ["US", "CA"] },
      phone_number_collection: { enabled: true },
      custom_fields: [
        {
          key: "google_review_link",
          label: {
            type: "custom",
            custom: "Your Google Business review link",
          },
          type: "text",
          text: { minimum_length: 10, maximum_length: 500 },
          optional: false,
        },
      ],
      custom_text: {
        submit: {
          message:
            "We'll program your card with this link before shipping. You can find it in Google Maps under your business → Share → Get review link.",
        },
      },
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cancel`,
      metadata: { quantity: String(quantity) },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    if (error instanceof Error && error.message.includes("STRIPE_SECRET_KEY")) {
      return NextResponse.json(
        { error: "Payments are not yet configured. Please contact the site owner." },
        { status: 500 }
      );
    }

    console.error("Stripe checkout session creation failed:", error);
    return NextResponse.json(
      { error: "Something went wrong creating your checkout session. Please try again." },
      { status: 500 }
    );
  }
}
