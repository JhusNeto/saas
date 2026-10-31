import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const stripe = getStripe();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripe || !webhookSecret) {
    return NextResponse.json(
      { received: true, message: "Webhook stub — configure STRIPE_* em produção" },
      { status: 200 }
    );
  }

  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Assinatura ausente" }, { status: 400 });
  }

  try {
    const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    // TODO: atualizar Subscription no Prisma conforme event.type
    console.log("[stripe webhook]", event.type);
    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Webhook inválido" }, { status: 400 });
  }
}
