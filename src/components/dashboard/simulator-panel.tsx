"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { calculateScenario, defaultSimulatorInput } from "@/lib/analytics/simulator";
import { formatCurrency } from "@/lib/format";
import type { SimulatorInput } from "@/types";
import { PaywallOverlay } from "./paywall-overlay";
import { useUserStore } from "@/store/user-store";

export function SimulatorPanel() {
  const plan = useUserStore((s) => s.plan);
  const isLocked = plan === "starter";

  const [input, setInput] = useState<SimulatorInput>(defaultSimulatorInput);

  const result = useMemo(() => calculateScenario(input), [input]);

  const update = (key: keyof SimulatorInput, value: number[]) => {
    setInput((prev) => ({ ...prev, [key]: value[0] }));
  };

  const sliders = [
    {
      key: "priceChangePercent" as const,
      label: "Reajuste de preço (%)",
      min: -10,
      max: 25,
    },
    {
      key: "costReductionPercent" as const,
      label: "Redução de custos (%)",
      min: 0,
      max: 20,
    },
    {
      key: "channelBudgetShiftPercent" as const,
      label: "Realocar budget de mídia paga (%)",
      min: -50,
      max: 50,
    },
    {
      key: "mixShiftToHighMarginPercent" as const,
      label: "Migrar mix para itens de alta margem (%)",
      min: 0,
      max: 30,
    },
  ];

  const content = (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="border-border/60">
        <CardHeader>
          <CardTitle className="text-base">Parâmetros do cenário</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          {sliders.map((s) => (
            <div key={s.key} className="space-y-3">
              <div className="flex justify-between text-sm">
                <Label>{s.label}</Label>
                <span className="font-mono text-muted-foreground">
                  {input[s.key] > 0 ? "+" : ""}
                  {input[s.key]}%
                </span>
              </div>
              <Slider
                value={[input[s.key]]}
                min={s.min}
                max={s.max}
                step={1}
                onValueChange={(v) => update(s.key, Array.isArray(v) ? v : [v])}
                disabled={isLocked}
              />
            </div>
          ))}
        </CardContent>
      </Card>
      <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-card">
        <CardHeader>
          <CardTitle className="text-base">Impacto projetado</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Lucro mensal atual</p>
            <p className="text-2xl font-bold">
              {formatCurrency(result.currentMonthlyProfit)}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Lucro projetado</p>
            <p className="text-3xl font-bold text-primary">
              {formatCurrency(result.projectedMonthlyProfit)}
            </p>
          </div>
          <div className="rounded-lg bg-muted/30 p-4">
            <p
              className={`text-lg font-semibold ${
                result.deltaMonthly >= 0 ? "text-emerald-400" : "text-amber-400"
              }`}
            >
              {result.deltaMonthly >= 0 ? "+" : ""}
              {formatCurrency(result.deltaMonthly)}/mês
            </p>
            <p className="text-sm text-muted-foreground">
              {result.deltaMonthly >= 0 ? "+" : ""}
              {formatCurrency(result.deltaAnnual)}/ano · margem{" "}
              {result.marginDeltaPoints >= 0 ? "+" : ""}
              {result.marginDeltaPoints} pts
            </p>
          </div>
          <p className="text-sm text-muted-foreground">{result.recommendation}</p>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <PaywallOverlay locked={isLocked} feature="Simulador de cenários">
      {content}
    </PaywallOverlay>
  );
}
