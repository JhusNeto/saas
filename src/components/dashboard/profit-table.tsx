"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ProfitEntity } from "@/types";
import { formatCurrency, formatPercent } from "@/lib/format";
import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import { rankEntities } from "@/lib/analytics/profit-score";
import { customers, products, channels } from "@/data/mock-profit";

const trendIcon = {
  up: ArrowUp,
  down: ArrowDown,
  stable: Minus,
};

export function ProfitTable() {
  const [tab, setTab] = useState<"customer" | "product" | "channel">("customer");

  const dataMap = {
    customer: customers,
    product: products,
    channel: channels,
  };

  const entities = rankEntities(dataMap[tab]);

  return (
    <div className="space-y-4">
      <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)}>
        <TabsList>
          <TabsTrigger value="customer">Clientes</TabsTrigger>
          <TabsTrigger value="product">Produtos</TabsTrigger>
          <TabsTrigger value="channel">Canais</TabsTrigger>
        </TabsList>
      </Tabs>
      <div className="rounded-lg border border-border/60 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead className="text-right">Receita</TableHead>
              <TableHead className="text-right">Margem</TableHead>
              <TableHead className="text-right">Score</TableHead>
              <TableHead>Tendência</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {entities.map((entity) => (
              <ProfitRow key={entity.id} entity={entity} />
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function ProfitRow({ entity }: { entity: ProfitEntity }) {
  const TrendIcon = trendIcon[entity.trend];
  return (
    <TableRow>
      <TableCell>
        <div>
          <p className="font-medium">{entity.name}</p>
          {entity.tag && (
            <Badge variant="outline" className="mt-1 text-xs">
              {entity.tag}
            </Badge>
          )}
        </div>
      </TableCell>
      <TableCell className="text-right">{formatCurrency(entity.revenue)}</TableCell>
      <TableCell className="text-right">
        <span
          className={
            entity.marginPercent < 15
              ? "text-amber-400"
              : entity.marginPercent > 40
                ? "text-emerald-400"
                : ""
          }
        >
          {formatPercent(entity.marginPercent)}
        </span>
      </TableCell>
      <TableCell className="text-right font-medium">{entity.profitScore}</TableCell>
      <TableCell>
        <TrendIcon
          className={`h-4 w-4 ${
            entity.trend === "up"
              ? "text-emerald-400"
              : entity.trend === "down"
                ? "text-amber-400"
                : "text-muted-foreground"
          }`}
        />
      </TableCell>
    </TableRow>
  );
}
