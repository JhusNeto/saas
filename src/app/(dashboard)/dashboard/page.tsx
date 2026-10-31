import { PageHeader } from "@/components/layout/page-header";
import { MetricCard } from "@/components/dashboard/metric-card";
import { MarginTrendChart } from "@/components/charts/margin-trend-chart";
import { RevenueMixChart } from "@/components/charts/revenue-mix-chart";
import { NextActionCard } from "@/components/dashboard/next-action-card";
import { AlertsList } from "@/components/dashboard/alerts-list";
import { ProfitTable } from "@/components/dashboard/profit-table";
import { dashboardKpis } from "@/data/mock-profit";
import { formatCurrency, formatPercent } from "@/lib/format";
import { DollarSign, Percent, Target, AlertCircle } from "lucide-react";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Sparkles } from "lucide-react";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const session = await auth();
  const profile = session?.user?.id
    ? await prisma.businessProfile.findUnique({
        where: { userId: session.user.id },
      })
    : null;

  return (
    <div>
      <PageHeader
        title="Painel executivo"
        description="Visão consolidada do lucro do seu negócio — atualizado com dados demo."
      />
      {profile?.onboardingDone && (
        <Alert className="mb-6 border-primary/30 bg-primary/5">
          <Sparkles className="h-4 w-4 text-primary" />
          <AlertDescription>
            Personalizado para{" "}
            <strong>{profile.businessName ?? "seu negócio"}</strong> · segmento{" "}
            {profile.segment}
          </AlertDescription>
        </Alert>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Receita mensal"
          value={formatCurrency(dashboardKpis.monthlyRevenue)}
          icon={DollarSign}
        />
        <MetricCard
          title="Lucro mensal"
          value={formatCurrency(dashboardKpis.monthlyProfit)}
          trend={`+${formatPercent(dashboardKpis.marginChange)} margem`}
          trendPositive
          icon={Target}
        />
        <MetricCard
          title="Margem real"
          value={formatPercent(dashboardKpis.marginPercent)}
          subtitle="Meta: 25%"
          icon={Percent}
        />
        <MetricCard
          title="Lucro em risco"
          value={formatCurrency(dashboardKpis.profitAtRisk)}
          subtitle="3 itens críticos"
          icon={AlertCircle}
        />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <MarginTrendChart />
          <div>
            <h2 className="mb-4 text-lg font-semibold">Ranking rápido</h2>
            <ProfitTable />
          </div>
        </div>
        <div className="space-y-6">
          <NextActionCard />
          <RevenueMixChart />
          <div>
            <h2 className="mb-3 text-sm font-medium text-muted-foreground">
              Alertas
            </h2>
            <AlertsList />
          </div>
        </div>
      </div>
    </div>
  );
}
