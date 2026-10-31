import { PageHeader } from "@/components/layout/page-header";
import { InsightCard } from "@/components/dashboard/insight-card";
import { getInsights } from "@/lib/analytics/insights-engine";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/link-button";

export const metadata = { title: "Insights" };

export default function InsightsPage() {
  const insights = getInsights({ includePremium: true });
  const isStarter = true;

  return (
    <div>
      <PageHeader
        title="Insights e recomendações"
        description="Cada insight responde: o que acontece, por que importa e o que fazer agora."
        action={
          isStarter ? (
            <LinkButton href="/billing" variant="outline" size="sm">
              Desbloquear todos (Pro)
            </LinkButton>
          ) : undefined
        }
      />
      <div className="mb-6 flex flex-wrap gap-2">
        <Badge variant="secondary">5 insights ativos</Badge>
        <Badge variant="outline">Impacto total: R$ 17,2k/mês</Badge>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {insights.map((insight, i) => (
          <InsightCard
            key={insight.id}
            insight={insight}
            isLocked={isStarter && !!insight.isPremium}
          />
        ))}
      </div>
    </div>
  );
}
