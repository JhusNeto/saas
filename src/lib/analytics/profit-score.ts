import type { ProfitEntity } from "@/types";

interface ScoreWeights {
  margin: number;
  recurring: number;
  cacLtv: number;
  trend: number;
}

const defaultWeights: ScoreWeights = {
  margin: 0.45,
  recurring: 0.2,
  cacLtv: 0.25,
  trend: 0.1,
};

export function calculateProfitScore(
  entity: Pick<
    ProfitEntity,
    "marginPercent" | "recurring" | "cac" | "ltv" | "trend"
  >,
  weights: ScoreWeights = defaultWeights
): number {
  const marginScore = Math.min(100, Math.max(0, entity.marginPercent * 2));

  const recurringScore = entity.recurring ? 90 : 50;

  let cacLtvScore = 70;
  if (entity.cac != null && entity.ltv != null && entity.cac > 0) {
    const ratio = entity.ltv / entity.cac;
    cacLtvScore = Math.min(100, Math.max(0, ratio * 25));
  }

  const trendScore =
    entity.trend === "up" ? 85 : entity.trend === "down" ? 35 : 60;

  const raw =
    marginScore * weights.margin +
    recurringScore * weights.recurring +
    cacLtvScore * weights.cacLtv +
    trendScore * weights.trend;

  return Math.round(Math.min(100, Math.max(0, raw)));
}

export function rankEntities(entities: ProfitEntity[]): ProfitEntity[] {
  return [...entities].sort((a, b) => b.profitScore - a.profitScore);
}
