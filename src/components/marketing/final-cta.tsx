import Link from "next/link";
import { LinkButton } from "@/components/ui/link-button";
import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-4xl rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-10 text-center sm:p-14">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Pronto para ver onde está o seu lucro?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Junte-se a donos de negócio que decidem com clareza. Demonstração
          gratuita com dados realistas em minutos.
        </p>
        <LinkButton href="/signup" size="lg" className="mt-8">
          Criar conta gratuita
          <ArrowRight className="ml-2 h-4 w-4" />
        </LinkButton>
      </div>
    </section>
  );
}
