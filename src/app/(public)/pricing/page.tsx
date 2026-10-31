import { PricingTable } from "@/components/marketing/pricing-table";

export const metadata = {
  title: "Planos e preços",
};

export default function PricingPage() {
  return (
    <div className="px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight">Planos LucroClaro</h1>
          <p className="mt-4 text-muted-foreground">
            Escolha o plano ideal para o estágio do seu negócio. Todos incluem
            período de teste.
          </p>
        </div>
        <div className="mt-14">
          <PricingTable />
        </div>
      </div>
    </div>
  );
}
