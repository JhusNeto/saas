import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { getPriceIdForPlan, getStripe } from "@/lib/stripe";
import type { PlanId } from "@/types";

const checkoutSchema = z.object({
  plan: z.enum(["starter", "pro", "business"]),
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Plano inválido" }, { status: 400 });
  }

  const plan = parsed.data.plan as PlanId;
  const stripe = getStripe();
  const priceId = getPriceIdForPlan(plan);

  if (!stripe || !priceId) {
    return NextResponse.json({
      url: `/billing?upgrade=${plan}&mock=true`,
      mock: true,
      message:
        "Stripe não configurado. Redirecionando para página de billing em modo demonstração.",
    });
  }

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.AUTH_URL}/billing?success=true`,
    cancel_url: `${process.env.AUTH_URL}/billing?canceled=true`,
    customer_email: session.user.email ?? undefined,
    metadata: { userId: session.user.id, plan },
  });

  return NextResponse.json({ url: checkoutSession.url });
}
