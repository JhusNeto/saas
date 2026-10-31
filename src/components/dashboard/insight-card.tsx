import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/link-button";
import type { Insight } from "@/types";
import { formatCurrency } from "@/lib/format";
import { ArrowRight, Lock } from "lucide-react";
import Link from "next/link";

interface InsightCardProps {
  insight: Insight;
  isLocked?: boolean;
}

const priorityColors = {
  high: "destructive",
  medium: "secondary",
  low: "outline",
} as const;

export function InsightCard({ insight, isLocked }: InsightCardProps) {
  return (
    <Card className={`border-border/60 ${isLocked ? "opacity-90" : ""}`}>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base leading-snug">{insight.title}</CardTitle>
          <Badge variant={priorityColors[insight.priority]}>
            {insight.priority === "high"
              ? "Urgente"
              : insight.priority === "medium"
                ? "Médio"
                : "Baixo"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div>
          <p className="text-xs font-medium text-muted-foreground">O que está acontecendo</p>
          <p className="mt-1">{insight.situation}</p>
        </div>
        <div>
          <p className="text-xs font-medium text-muted-foreground">Por que importa</p>
          <p className="mt-1 text-muted-foreground">{insight.whyItMatters}</p>
        </div>
        {!isLocked ? (
          <>
            <div>
              <p className="text-xs font-medium text-primary">Ação recomendada</p>
              <p className="mt-1 font-medium">{insight.action}</p>
            </div>
            <p className="text-xs text-muted-foreground">
              Decisão: {insight.decision}
            </p>
            <p className="text-sm font-semibold text-emerald-400">
              Impacto: {formatCurrency(insight.impactMonthly)}/mês
            </p>
          </>
        ) : (
          <div className="flex items-center gap-2 rounded-lg border border-dashed border-border p-3 text-muted-foreground">
            <Lock className="h-4 w-4" />
            <span className="text-xs">Disponível no plano Pro</span>
          </div>
        )}
        {isLocked ? (
          <LinkButton href="/billing" size="sm" variant="outline" className="w-full">
            Fazer upgrade
            <ArrowRight className="ml-2 h-3 w-3" />
          </LinkButton>
        ) : null}
      </CardContent>
    </Card>
  );
}
