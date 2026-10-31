import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Preciso de contador ou ERP?",
    a: "Não para começar. Use dados demo ou importe um CSV simples. Integrações com ERPs virão em breve.",
  },
  {
    q: "Funciona para qual tipo de negócio?",
    a: "Clínicas, varejo, serviços, food e qualquer negócio com clientes, produtos e canais de venda distintos.",
  },
  {
    q: "Os dados são seguros?",
    a: "Sim. Seguimos boas práticas de segurança, variáveis em ambiente e separação por usuário no banco.",
  },
  {
    q: "Posso cancelar quando quiser?",
    a: "Sim, sem multa. Seu acesso continua até o fim do período pago.",
  },
  {
    q: "O que inclui o plano Starter?",
    a: "Dashboard, mapa de lucro básico e até 50 itens. Upgrade para Pro libera simulador e insights ilimitados.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-center text-3xl font-bold tracking-tight">
          Perguntas frequentes
        </h2>
        <p className="mt-4 text-center text-muted-foreground">
          Tudo o que você precisa saber antes de começar.
        </p>
        <div className="mt-10 space-y-2">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              className="group rounded-lg border border-border/60 bg-card/50 px-4"
            >
              <summary className="cursor-pointer py-4 font-medium marker:content-none list-none flex justify-between items-center">
                {f.q}
                <span className="text-muted-foreground group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="pb-4 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
