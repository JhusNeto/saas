import { Hero } from "@/components/marketing/hero";
import { Benefits } from "@/components/marketing/benefits";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { SocialProof } from "@/components/marketing/social-proof";
import { PricingTable } from "@/components/marketing/pricing-table";
import { FAQ } from "@/components/marketing/faq";
import { FinalCTA } from "@/components/marketing/final-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Benefits />
      <HowItWorks />
      <SocialProof />
      <section id="planos" className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Planos que se pagam com uma decisão
            </h2>
            <p className="mt-4 text-muted-foreground">
              Comece no Starter e faça upgrade quando precisar de simulador e
              insights avançados.
            </p>
          </div>
          <div className="mt-14">
            <PricingTable />
          </div>
        </div>
      </section>
      <FAQ />
      <FinalCTA />
    </>
  );
}
