"use client";

import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function ConfiguracoesPage() {
  const [marginGoal, setMarginGoal] = useState("25");
  const [alertsEmail, setAlertsEmail] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(true);

  return (
    <div>
      <PageHeader
        title="Configurações"
        description="Metas, alertas e preferências do seu painel."
      />
      <div className="grid gap-6 max-w-2xl">
        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="text-base">Metas</CardTitle>
            <CardDescription>Defina objetivos para acompanhar no dashboard.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="margin">Meta de margem (%)</Label>
              <Input
                id="margin"
                type="number"
                value={marginGoal}
                onChange={(e) => setMarginGoal(e.target.value)}
              />
            </div>
            <Button>Salvar metas</Button>
          </CardContent>
        </Card>
        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="text-base">Alertas</CardTitle>
            <CardDescription>Como quer ser notificado sobre riscos de lucro.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="email-alerts">Alertas por e-mail</Label>
              <Switch
                id="email-alerts"
                checked={alertsEmail}
                onCheckedChange={setAlertsEmail}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="digest">Resumo semanal</Label>
              <Switch
                id="digest"
                checked={weeklyDigest}
                onCheckedChange={setWeeklyDigest}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
