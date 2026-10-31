export type ProfitEntityType = "customer" | "product" | "channel";

export interface ProfitEntity {
  id: string;
  name: string;
  type: ProfitEntityType;
  revenue: number;
  cost: number;
  margin: number;
  marginPercent: number;
  profitScore: number;
  trend: "up" | "down" | "stable";
  recurring?: boolean;
  cac?: number;
  ltv?: number;
  supportHours?: number;
  tag?: string;
}

export interface Insight {
  id: string;
  title: string;
  situation: string;
  whyItMatters: string;
  action: string;
  decision: string;
  impactMonthly: number;
  priority: "high" | "medium" | "low";
  category: "channel" | "product" | "customer" | "cost";
  isPremium?: boolean;
}

export interface Alert {
  id: string;
  message: string;
  severity: "critical" | "warning" | "info";
  impact: number;
}

export interface MarginTrendPoint {
  month: string;
  margin: number;
  revenue: number;
}

export interface RevenueMixPoint {
  name: string;
  value: number;
  fill?: string;
}

export interface SimulatorInput {
  priceChangePercent: number;
  costReductionPercent: number;
  channelBudgetShiftPercent: number;
  mixShiftToHighMarginPercent: number;
}

export interface SimulatorResult {
  currentMonthlyProfit: number;
  projectedMonthlyProfit: number;
  deltaMonthly: number;
  deltaAnnual: number;
  marginDeltaPoints: number;
  recommendation: string;
}

export type PlanId = "starter" | "pro" | "business";

export interface PricingPlan {
  id: PlanId;
  name: string;
  price: number;
  description: string;
  features: string[];
  highlighted?: boolean;
  stripePriceEnvKey?: string;
}
