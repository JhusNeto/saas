import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/link-button";
import { nextBestAction } from "@/data/mock-profit";
import { Zap } from "lucide-react";

export function NextActionCard() {
  return (
    <Card className="border-primary/30 bg-gradient-to-br from-primary/10 to-card">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2 text-primary">
          <Zap className="h-4 w-4" />
          <CardTitle className="text-base">Próxima melhor ação</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="font-semibold">{nextBestAction.title}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {nextBestAction.description}
        </p>
        <LinkButton href={nextBestAction.href} className="mt-4" size="sm">
          {nextBestAction.cta}
        </LinkButton>
      </CardContent>
    </Card>
  );
}
