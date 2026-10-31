"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useOnboardingStore } from "@/store/onboarding-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, Upload } from "lucide-react";

const segments = [
  { value: "estetica", label: "Clínica / Estética" },
  { value: "varejo", label: "Varejo" },
  { value: "servicos", label: "Serviços" },
  { value: "food", label: "Food & Bebidas" },
  { value: "outro", label: "Outro" },
];

const revenueBands = [
  { value: "under-50k", label: "Até R$ 50 mil/mês" },
  { value: "50k-100k", label: "R$ 50 mil – R$ 100 mil" },
  { value: "100k-200k", label: "R$ 100 mil – R$ 200 mil" },
  { value: "200k-500k", label: "R$ 200 mil – R$ 500 mil" },
  { value: "500k+", label: "Acima de R$ 500 mil" },
];

const goals = [
  { value: "margin", label: "Aumentar margem de lucro" },
  { value: "waste", label: "Cortar desperdício e custos" },
  { value: "customers", label: "Priorizar melhores clientes" },
  { value: "channels", label: "Otimizar canais de venda" },
];

const STEPS = 4;

export function OnboardingWizard() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const store = useOnboardingStore();

  const progress = ((store.step + 1) / STEPS) * 100;

  const saveAndNext = async () => {
    if (store.step < STEPS - 1) {
      store.setStep(store.step + 1);
      return;
    }

    setLoading(true);
    try {
      await fetch("/api/business", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName: store.businessName || "Meu negócio",
          segment: store.segment,
          revenueBand: store.revenueBand,
          goal: store.goal,
          useDemoData: store.useDemoData,
          onboardingDone: true,
        }),
      });
      router.push("/dashboard");
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  const canProceed = () => {
    switch (store.step) {
      case 0:
        return !!store.segment;
      case 1:
        return !!store.revenueBand;
      case 2:
        return !!store.goal;
      case 3:
        return true;
      default:
        return false;
    }
  };

  return (
    <Card className="mx-auto w-full max-w-lg border-border/60">
      <CardHeader>
        <Progress value={progress} className="mb-4 h-1" />
        <CardTitle>
          {store.step === 0 && "Qual é o seu segmento?"}
          {store.step === 1 && "Qual o faturamento mensal?"}
          {store.step === 2 && "Qual seu objetivo principal?"}
          {store.step === 3 && "Como quer começar?"}
        </CardTitle>
        <CardDescription>
          Passo {store.step + 1} de {STEPS} — personalizamos benchmarks e insights para você.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {store.step === 0 && (
          <div className="space-y-2">
            <Label>Segmento do negócio</Label>
            <Select value={store.segment} onValueChange={store.setSegment}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent>
                {segments.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {store.step === 1 && (
          <div className="space-y-2">
            <Label>Faturamento mensal aproximado</Label>
            <Select value={store.revenueBand} onValueChange={store.setRevenueBand}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione a faixa..." />
              </SelectTrigger>
              <SelectContent>
                {revenueBands.map((b) => (
                  <SelectItem key={b.value} value={b.value}>
                    {b.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {store.step === 2 && (
          <div className="space-y-2">
            <Label>Objetivo principal</Label>
            <Select value={store.goal} onValueChange={store.setGoal}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent>
                {goals.map((g) => (
                  <SelectItem key={g.value} value={g.value}>
                    {g.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {store.step === 3 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="businessName">Nome do negócio (opcional)</Label>
              <Input
                id="businessName"
                placeholder="Ex: Clínica Bella"
                value={store.businessName}
                onChange={(e) => store.setBusinessName(e.target.value)}
              />
            </div>
            <div className="flex items-start gap-3 rounded-lg border border-border/60 p-4">
              <Checkbox
                id="demo"
                checked={store.useDemoData}
                onCheckedChange={(c) => store.setUseDemoData(!!c)}
              />
              <div>
                <Label htmlFor="demo" className="cursor-pointer font-medium">
                  Usar dados de demonstração
                </Label>
                <p className="text-xs text-muted-foreground mt-1">
                  Recomendado para ver o produto em ação imediatamente.
                </p>
              </div>
            </div>
            <div className="rounded-lg border border-dashed border-border/60 p-4 text-center text-sm text-muted-foreground">
              <Upload className="mx-auto mb-2 h-5 w-5 opacity-50" />
              Importar CSV — em breve
            </div>
          </div>
        )}

        <div className="flex gap-2">
          {store.step > 0 && (
            <Button
              variant="outline"
              onClick={() => store.setStep(store.step - 1)}
              disabled={loading}
            >
              Voltar
            </Button>
          )}
          <Button
            className="flex-1"
            onClick={saveAndNext}
            disabled={!canProceed() || loading}
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {store.step === STEPS - 1 ? "Ir para o dashboard" : "Continuar"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
