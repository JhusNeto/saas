"use client";

import { useState } from "react";
import { PricingTable } from "@/components/marketing/pricing-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/store/user-store";
import type { PlanId } from "@/types";
import { Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";

export function BillingClient() {
  const plan = useUserStore((s) => s.plan);
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState<PlanId | null>(null);
  const mockUpgrade = searchParams.get("mock") === "true";

  const handleUpgrade = async (targetPlan: PlanId) => {
    setLoading(targetPlan);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: targetPlan }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="space-y-8">
      {mockUpgrade && (
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="pt-6 text-sm">
            Modo demonstração: Stripe não configurado. Em produção, o checkout
            redirecionaria para pagamento seguro.
          </CardContent>
        </Card>
      )}
      <Card className="border-border/60 max-w-md">
        <CardHeader>
          <CardTitle className="text-base">Plano atual</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <Badge className="capitalize text-sm px-3 py-1">{plan}</Badge>
          <p className="text-sm text-muted-foreground">Trial ativo · 14 dias restantes</p>
        </CardContent>
      </Card>
      <div>
        <h2 className="mb-6 text-xl font-semibold">Fazer upgrade</h2>
        <PricingTable showCta={false} />
        <div className="mt-6 flex flex-wrap gap-3">
          {(["pro", "business"] as PlanId[]).map((p) => (
            <Button
              key={p}
              onClick={() => handleUpgrade(p)}
              disabled={loading !== null || plan === p}
            >
              {loading === p && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Upgrade para {p}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
