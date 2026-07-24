import { Calculator, CircleDollarSign, Minus, Plus } from "lucide-react";
import { useId, useState } from "react";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

import { formatPesoAmount, parsePesoAmount } from "./currency";

interface CashFlowExerciseProps {
  title: string;
  description: string;
}

interface AmountFieldProps {
  id: string;
  label: string;
  value: string;
  icon: typeof Plus;
  onChange: (value: string) => void;
}

function AmountField({ id, label, value, icon: Icon, onChange }: AmountFieldProps) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={id} className="font-semibold text-navy-900">
          {label}
        </label>
        <Badge variant="neutral">Opcional</Badge>
      </div>
      <div className="relative">
        <Icon
          className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-teal-700"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute left-10 top-1/2 -translate-y-1/2 font-semibold text-text-secondary"
          aria-hidden="true"
        >
          $
        </span>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value.replace(/[^\d.,]/g, ""))}
          placeholder="0"
          className="h-14 w-full rounded-2xl border border-border bg-surface pl-14 pr-4 text-base font-semibold tabular-nums text-navy-950 shadow-[0_3px_12px_rgba(6,21,46,0.035)] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-text-secondary/60 focus:border-teal-600 focus:ring-3 focus:ring-teal-600/15"
        />
      </div>
    </div>
  );
}

export function CashFlowExercise({ title, description }: CashFlowExerciseProps) {
  const incomeId = useId();
  const expensesId = useId();
  const [income, setIncome] = useState("");
  const [expenses, setExpenses] = useState("");

  const balance = parsePesoAmount(income) - parsePesoAmount(expenses);
  const hasAmounts = Boolean(income || expenses);

  return (
    <section aria-labelledby="cash-flow-exercise-title">
      <div className="flex items-start gap-3">
        <span
          className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-teal-100 text-teal-700"
          aria-hidden="true"
        >
          <Calculator className="size-5" />
        </span>
        <h2
          id="cash-flow-exercise-title"
          className="pt-1 font-heading text-2xl font-bold tracking-[-0.025em] text-navy-950"
        >
          {title}
        </h2>
      </div>
      <p className="mt-3 text-base leading-7 text-text-secondary">{description}</p>

      <Card className="mt-5 p-5 sm:p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <AmountField
            id={incomeId}
            label="Ingresos"
            value={income}
            icon={Plus}
            onChange={setIncome}
          />
          <AmountField
            id={expensesId}
            label="Egresos"
            value={expenses}
            icon={Minus}
            onChange={setExpenses}
          />
        </div>

        <div
          className={cn(
            "mt-6 rounded-2xl border px-4 py-4 transition-[border-color,background-color] duration-200",
            hasAmounts
              ? balance >= 0
                ? "border-teal-600/25 bg-teal-50"
                : "border-danger/25 bg-danger-soft"
              : "border-border bg-background",
          )}
        >
          <div className="flex items-center gap-3">
            <CircleDollarSign
              className={cn("size-5 shrink-0", balance < 0 ? "text-danger-dark" : "text-teal-700")}
              aria-hidden="true"
            />
            <span className="min-w-0 flex-1 font-semibold text-navy-900">Saldo estimado</span>
            <output
              key={balance}
              className={cn(
                "lesson-balance-update shrink-0 font-heading text-xl font-bold tabular-nums",
                balance < 0 ? "text-danger-dark" : "text-teal-700",
              )}
              aria-live="polite"
              aria-label={`Saldo estimado: ${formatPesoAmount(balance)}`}
            >
              {formatPesoAmount(balance)}
            </output>
          </div>
        </div>
      </Card>
    </section>
  );
}
