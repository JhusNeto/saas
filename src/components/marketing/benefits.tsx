import { BarChart3, Target, Zap, Shield, LineChart, Brain } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const benefits = [
  {
    icon: Target,
    title: "Saiba onde está o lucro",
    description:
      "Ranking claro por cliente, produto e canal — com score de lucro de 0 a 100.",
  },
  {
    icon: Zap,
    title: "Ação imediata",
    description:
      "Próxima melhor ação com impacto em R$, não relatórios que ninguém lê.",
  },
  {
    icon: LineChart,
    title: "Simule antes de decidir",
    description:
      "Teste reajustes de preço, mix e budget de mídia antes de arriscar.",
  },
  {
    icon: Brain,
    title: "Insights em português claro",
    description: "O que acontece, por que importa e o que fazer agora.",
  },
  {
    icon: BarChart3,
    title: "Dashboard executivo",
    description: "3 KPIs que importam + evolução de margem em um só lugar.",
  },
  {
    icon: Shield,
    title: "Sem planilha complexa",
    description: "Onboarding em 5 minutos com dados demo realistas incluídos.",
  },
];

export function Benefits() {
  return (
    <section id="beneficios" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Pare de decidir no escuro
          </h2>
          <p className="mt-4 text-muted-foreground">
            LucroClaro traduz seus números em decisões que aumentam margem e
            reduzem desperdício.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <Card key={b.title} className="border-border/60 bg-card/50">
              <CardHeader>
                <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <b.icon className="h-5 w-5" />
                </span>
                <CardTitle className="text-lg">{b.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{b.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
