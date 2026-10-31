import { insights } from "@/data/mock-profit";
import type { Insight } from "@/types";

export function getInsights(options?: {
  includePremium?: boolean;
  limit?: number;
}): Insight[] {
  const { includePremium = true, limit } = options ?? {};
  let filtered = includePremium
    ? insights
    : insights.filter((i) => !i.isPremium);
  filtered = [...filtered].sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });
  if (limit) filtered = filtered.slice(0, limit);
  return filtered;
}

export function getInsightById(id: string): Insight | undefined {
  return insights.find((i) => i.id === id);
}
