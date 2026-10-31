import Link from "next/link";
import { LinkButton } from "@/components/ui/link-button";
import { TrendingUp } from "lucide-react";

export function MarketingNavbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <TrendingUp className="h-4 w-4" />
          </span>
          LucroClaro
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <Link href="#beneficios" className="transition-colors hover:text-foreground">
            Benefícios
          </Link>
          <Link href="#como-funciona" className="transition-colors hover:text-foreground">
            Como funciona
          </Link>
          <Link href="#planos" className="transition-colors hover:text-foreground">
            Planos
          </Link>
          <Link href="#faq" className="transition-colors hover:text-foreground">
            FAQ
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <LinkButton href="/login" variant="ghost" size="sm">
            Entrar
          </LinkButton>
          <LinkButton href="/signup" size="sm">
            Começar grátis
          </LinkButton>
        </div>
      </div>
    </header>
  );
}
