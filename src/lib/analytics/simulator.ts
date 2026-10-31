import { dashboardKpis } from "@/data/mock-profit";
import type { SimulatorInput, SimulatorResult } from "@/types";

const BASE_MONTHLY_PROFIT = dashboardKpis.monthlyProfit;
const BASE_MARGIN = dashboardKpis.marginPercent;

export function calculateScenario(input: SimulatorInput): SimulatorResult {
  const priceEffect = (input.priceChangePercent / 100) * BASE_MONTHLY_PROFIT * 0.85;
  const costEffect =
    (input.costReductionPercent / 100) * BASE_MONTHLY_PROFIT * 0.4;
  const channelEffect =
    (input.channelBudgetShiftPercent / 100) * 3200 * 0.7;
  const mixEffect =
    (input.mixShiftToHighMarginPercent / 100) * BASE_MONTHLY_PROFIT * 0.25;

  const deltaMonthly = priceEffect + costEffect + channelEffect + mixEffect;
  const projectedMonthlyProfit = BASE_MONTHLY_PROFIT + deltaMonthly;
  const marginDeltaPoints =
    (deltaMonthly / dashboardKpis.monthlyRevenue) * 100;

  let recommendation =
    "Ajuste os parâmetros para ver o impacto projetado no lucro mensal.";
  if (deltaMonthly > 5000) {
    recommendation =
      "Cenário forte: priorize implementação nas próximas 2 semanas para capturar o ganho.";
  } else if (deltaMonthly > 1500) {
    recommendation =
      "Cenário positivo: valide com uma semana de teste antes de escalar.";
  } else if (deltaMonthly < 0) {
    recommendation =
      "Cenário negativo: evite esta combinação — revise premissas de custo e preço.";
  }

  return {
    currentMonthlyProfit: BASE_MONTHLY_PROFIT,
    projectedMonthlyProfit: Math.round(projectedMonthlyProfit),
    deltaMonthly: Math.round(deltaMonthly),
    deltaAnnual: Math.round(deltaMonthly * 12),
    marginDeltaPoints: Math.round(marginDeltaPoints * 10) / 10,
    recommendation,
  };
}

export const defaultSimulatorInput: SimulatorInput = {
  priceChangePercent: 0,
  costReductionPercent: 0,
  channelBudgetShiftPercent: 0,
  mixShiftToHighMarginPercent: 0,
};
