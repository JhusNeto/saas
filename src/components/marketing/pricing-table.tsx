"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { pricingPlans } from "@/data/pricing";
import { LinkButton } from "@/components/ui/link-button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PricingTableProps {
  showCta?: boolean;
  compact?: boolean;
}

export function PricingTable({ showCta = true, compact = false }: PricingTableProps) {
  return (
    <div className={cn("grid gap-6", compact ? "md:grid-cols-3" : "lg:grid-cols-3")}>
      {pricingPlans.map((plan) => (
        <Card
          key={plan.id}
          className={cn(
            "relative flex flex-col border-border/60",
            plan.highlighted && "border-primary/50 shadow-lg shadow-primary/5"
          )}
        >
          {plan.highlighted && (
            <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
              Mais popular
            </Badge>
          )}
          <CardHeader>
            <CardTitle>{plan.name}</CardTitle>
            <CardDescription>{plan.description}</CardDescription>
            <p className="pt-2">
              <span className="text-3xl font-bold tracking-tight">
                R$ {plan.price}
              </span>
              <span className="text-muted-foreground">/mês</span>
            </p>
          </CardHeader>
          <CardContent className="flex-1">
            <ul className="space-y-3 text-sm">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
          {showCta && (
            <CardFooter>
              <LinkButton
                href={`/signup?plan=${plan.id}`}
                className="w-full"
                variant={plan.highlighted ? "default" : "outline"}
              >
                {plan.highlighted ? "Começar com Pro" : `Escolher ${plan.name}`}
              </LinkButton>
            </CardFooter>
          )}
        </Card>
      ))}
    </div>
  );
}
