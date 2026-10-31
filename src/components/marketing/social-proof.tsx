import { Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Marina S.",
    role: "Clínica de estética · SP",
    quote:
      "Descobri que meu pacote Premium tinha 12% de margem. Reajustei e recuperei R$ 4k/mês em 60 dias.",
    initials: "MS",
  },
  {
    name: "Ricardo L.",
    role: "Agência digital · Curitiba",
    quote:
      "Finalmente sei qual canal pago vale a pena. Cortei Meta Ads negativo e dobrei indicações.",
    initials: "RL",
  },
  {
    name: "Fernanda O.",
    role: "Loja de produtos naturais",
    quote:
      "O simulador me convenceu a testar +8% no mix certo antes de aplicar na loja inteira.",
    initials: "FO",
  },
];

export function SocialProof() {
  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-sm font-medium text-primary">
            +2.400 decisões de lucro simuladas
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            Donos de negócio que pararam de adivinhar
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name} className="border-border/60">
              <CardContent className="pt-6">
                <div className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {t.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
