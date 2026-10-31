import { alerts } from "@/data/mock-profit";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { formatCurrency } from "@/lib/format";
import { AlertTriangle, Info, XCircle } from "lucide-react";

const icons = {
  critical: XCircle,
  warning: AlertTriangle,
  info: Info,
};

export function AlertsList() {
  return (
    <div className="space-y-3" aria-live="polite">
      {alerts.map((a) => {
        const Icon = icons[a.severity];
        return (
          <Alert
            key={a.id}
            variant={a.severity === "critical" ? "destructive" : "default"}
          >
            <Icon className="h-4 w-4" />
            <AlertTitle className="text-sm font-medium">{a.message}</AlertTitle>
            {a.impact > 0 && (
              <AlertDescription className="text-xs">
                Impacto estimado: {formatCurrency(a.impact)}/mês
              </AlertDescription>
            )}
          </Alert>
        );
      })}
    </div>
  );
}
