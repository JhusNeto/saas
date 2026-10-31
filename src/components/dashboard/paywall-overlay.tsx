"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";

interface PaywallOverlayProps {
  children: React.ReactNode;
  locked?: boolean;
  feature?: string;
}

export function PaywallOverlay({
  children,
  locked = false,
  feature = "Simulador avançado",
}: PaywallOverlayProps) {
  if (!locked) return <>{children}</>;

  return (
    <div className="relative">
      <div className="pointer-events-none select-none blur-[2px] opacity-60">
        {children}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-lg bg-background/60 p-6 backdrop-blur-sm">
        <Lock className="h-8 w-8 text-primary" />
        <p className="text-center text-sm font-medium">
          {feature} — plano Pro
        </p>
        <LinkButton href="/billing" size="sm">
          Fazer upgrade
        </LinkButton>
      </div>
    </div>
  );
}
