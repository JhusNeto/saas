import Stripe from "stripe";
import type { PlanId } from "@/types";

export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  return new Stripe(key);
}

const planToEnvKey: Record<PlanId, string> = {
  starter: "STRIPE_PRICE_STARTER",
  pro: "STRIPE_PRICE_PRO",
  business: "STRIPE_PRICE_BUSINESS",
};

export function getPriceIdForPlan(plan: PlanId): string | null {
  const envKey = planToEnvKey[plan];
  return process.env[envKey] ?? null;
}
