import { Suspense } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { BillingClient } from "@/components/dashboard/billing-client";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata = { title: "Planos e billing" };

export default function BillingPage() {
  return (
    <div>
      <PageHeader
        title="Planos e billing"
        description="Gerencie sua assinatura e faça upgrade quando precisar."
      />
      <Suspense
        fallback={
          <div className="space-y-4">
            <Skeleton className="h-24 w-full max-w-md" />
            <Skeleton className="h-64 w-full" />
          </div>
        }
      >
        <BillingClient />
      </Suspense>
    </div>
  );
}
