"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="gradient-hero relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Badge variant="secondary" className="mb-6 gap-1">
            <Sparkles className="h-3 w-3" />
            Inteligência de lucro para PMEs
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Descubra onde está o seu{" "}
            <span className="text-gradient">lucro real</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Em 5 minutos, veja quais clientes, produtos e canais geram margem — e
            qual ação tomar hoje para ganhar mais, sem virar contador.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <LinkButton href="/signup" size="lg">
              Começar demonstração grátis
              <ArrowRight className="ml-2 h-4 w-4" />
            </LinkButton>
            <LinkButton href="#como-funciona" size="lg" variant="outline">
              Ver como funciona
            </LinkButton>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Sem cartão · Dados demo incluídos · Cancele quando quiser
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mx-auto mt-16 max-w-3xl rounded-xl border border-border/50 glass p-1 shadow-2xl"
        >
          <div className="rounded-lg bg-card p-4 sm:p-6">
            <div className="grid grid-cols-3 gap-4 text-left sm:gap-6">
              <div>
                <p className="text-xs text-muted-foreground">Margem real</p>
                <p className="text-2xl font-bold text-primary">22,6%</p>
                <p className="text-xs text-emerald-400">+2,4 pts</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Lucro mensal</p>
                <p className="text-2xl font-bold">R$ 42k</p>
                <p className="text-xs text-muted-foreground">projetado</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Ação prioritária</p>
                <p className="text-sm font-medium">Pausar Meta Ads</p>
                <p className="text-xs text-emerald-400">+R$ 3,2k/mês</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
