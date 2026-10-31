import { PageHeader } from "@/components/layout/page-header";
import { SimulatorPanel } from "@/components/dashboard/simulator-panel";

export const metadata = { title: "Simulador" };

export default function SimuladorPage() {
  return (
    <div>
      <PageHeader
        title="Simulador de cenários"
        description="Teste reajustes de preço, custos e mix antes de tomar a decisão."
      />
      <SimulatorPanel />
    </div>
  );
}
