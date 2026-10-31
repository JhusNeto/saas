import type { PricingPlan } from "@/types";

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    price: 97,
    description: "Para MEI e negócios solo que precisam enxergar o lucro real.",
    features: [
      "Dashboard executivo",
      "Mapa de lucro (até 50 itens)",
      "Score de lucro básico",
      "3 alertas por semana",
      "Suporte por e-mail",
    ],
    stripePriceEnvKey: "STRIPE_PRICE_STARTER",
  },
  {
    id: "pro",
    name: "Pro",
    price: 197,
    description: "Para negócios em crescimento que querem decidir com dados.",
    features: [
      "Tudo do Starter",
      "Insights ilimitados",
      "Simulador de cenários",
      "Alertas em tempo real",
      "Exportação CSV",
      "Benchmarks por segmento",
    ],
    highlighted: true,
    stripePriceEnvKey: "STRIPE_PRICE_PRO",
  },
  {
    id: "business",
    name: "Business",
    price: 397,
    description: "Para multi-unidade e equipes que precisam de visão consolidada.",
    features: [
      "Tudo do Pro",
      "Até 5 unidades",
      "5 usuários inclusos",
      "Relatórios executivos",
      "API (em breve)",
      "Suporte prioritário",
    ],
    stripePriceEnvKey: "STRIPE_PRICE_BUSINESS",
  },
];
