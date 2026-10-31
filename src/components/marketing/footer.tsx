import Link from "next/link";
import { TrendingUp } from "lucide-react";

export function MarketingFooter() {
  return (
    <footer className="border-t border-border/40 bg-card/30">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div>
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <TrendingUp className="h-4 w-4" />
              </span>
              LucroClaro
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Inteligência de lucro real para pequenos negócios que querem decidir com clareza.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
            <div>
              <p className="font-medium">Produto</p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li><Link href="#beneficios">Benefícios</Link></li>
                <li><Link href="#planos">Planos</Link></li>
                <li><Link href="/login">Entrar</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-medium">Empresa</p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li><Link href="#">Sobre</Link></li>
                <li><Link href="#">Contato</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-medium">Legal</p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li><Link href="#">Privacidade</Link></li>
                <li><Link href="#">Termos</Link></li>
              </ul>
            </div>
          </div>
          </div>
        <p className="mt-10 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} LucroClaro. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
