import { PageHeader } from "@/components/layout/page-header";
import { ProfitTable } from "@/components/dashboard/profit-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllEntities } from "@/data/mock-profit";
import { rankEntities } from "@/lib/analytics/profit-score";

export const metadata = { title: "Mapa de lucro" };

export default function MapaLucroPage() {
  const ranked = rankEntities(getAllEntities());
  const top = ranked[0];
  const worst = ranked[ranked.length - 1];

  return (
    <div>
      <PageHeader
        title="Mapa de lucro"
        description="Ranking de clientes, produtos e canais por margem e score de lucro."
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <Card className="border-emerald-500/20 bg-emerald-500/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-emerald-400">Maior lucro</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-semibold">{top?.name}</p>
            <p className="text-sm text-muted-foreground">
              Score {top?.profitScore} · {top?.marginPercent}% margem
            </p>
          </CardContent>
        </Card>
        <Card className="border-amber-500/20 bg-amber-500/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-amber-400">Atenção urgente</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-semibold">{worst?.name}</p>
            <p className="text-sm text-muted-foreground">
              Score {worst?.profitScore} · {worst?.marginPercent}% margem
            </p>
          </CardContent>
        </Card>
      </div>
      <ProfitTable />
    </div>
  );
}
