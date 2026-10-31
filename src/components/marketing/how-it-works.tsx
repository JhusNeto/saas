const steps = [
  {
    step: "01",
    title: "Conecte ou use dados demo",
    description: "Onboarding em 4 passos. Comece com dados realistas da sua vertical.",
  },
  {
    step: "02",
    title: "Veja o mapa de lucro",
    description: "Clientes, produtos e canais ranqueados por margem e score.",
  },
  {
    step: "03",
    title: "Receba insights acionáveis",
    description: "Alertas e recomendações com impacto financeiro estimado.",
  },
  {
    step: "04",
    title: "Simule e execute",
    description: "Teste cenários antes de mudar preço, mix ou investimento em mídia.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="border-y border-border/40 bg-card/20 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Como funciona
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
          Do cadastro à primeira decisão em menos de 10 minutos.
        </p>
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.step} className="relative">
              <span className="text-4xl font-bold text-primary/30">{s.step}</span>
              <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
