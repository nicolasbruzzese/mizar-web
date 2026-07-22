import { ArrowDownLeft, ArrowUpRight, Equal } from "lucide-react";

import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

import { formatPesoAmount } from "./currency";

interface CashFlowExampleProps {
  income: number;
  expenses: number;
  balance: number;
}

const rows = [
  {
    key: "income",
    label: "Ingresos",
    icon: ArrowDownLeft,
    iconClassName: "bg-teal-100 text-teal-700",
  },
  {
    key: "expenses",
    label: "Egresos",
    icon: ArrowUpRight,
    iconClassName: "bg-navy-800/8 text-navy-800",
  },
] as const;

export function CashFlowExample({ income, expenses, balance }: CashFlowExampleProps) {
  const values = { income, expenses };

  return (
    <Card className="overflow-hidden" aria-label="Ejemplo de flujo de caja semanal">
      <dl>
        {rows.map(({ key, label, icon: Icon, iconClassName }) => (
          <div
            key={key}
            className="flex items-center gap-3 border-b border-border px-4 py-4 sm:px-5"
          >
            <span
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-xl",
                iconClassName,
              )}
              aria-hidden="true"
            >
              <Icon className="size-5" />
            </span>
            <dt className="min-w-0 flex-1 font-semibold text-navy-900">{label}</dt>
            <dd className="shrink-0 font-heading text-lg font-bold tabular-nums text-navy-950">
              {formatPesoAmount(values[key])}
            </dd>
          </div>
        ))}
        <div className="flex items-center gap-3 bg-teal-50 px-4 py-5 sm:px-5">
          <span
            className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white"
            aria-hidden="true"
          >
            <Equal className="size-5" />
          </span>
          <dt className="min-w-0 flex-1 font-bold text-navy-950">Saldo</dt>
          <dd className="shrink-0 font-heading text-xl font-bold tabular-nums text-teal-700 sm:text-2xl">
            {formatPesoAmount(balance)}
          </dd>
        </div>
      </dl>
    </Card>
  );
}
