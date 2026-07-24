import { ArrowUpRight, Landmark, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface CashFlowSummaryProps {
  variant?: "wide" | "compact" | "light";
}

export function CashFlowSummary({
  variant = "wide",
}: CashFlowSummaryProps) {
  const compact = variant !== "wide";
  const light = variant === "light";

  return (
    <section
      aria-labelledby="cash-flow-title"
      className={cn(
        "today-enter relative overflow-hidden p-5",
        light
          ? "rounded-2xl border border-border bg-surface text-navy-950 shadow-[0_8px_30px_rgba(6,21,46,0.06)] [animation-delay:390ms]"
          : "today-delay-1 rounded-3xl bg-navy-900 text-white shadow-[0_16px_40px_rgba(6,21,46,0.16)]",
        !compact && "sm:p-6",
      )}
    >
      {!light ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-16 size-48 rounded-full bg-teal-600/15 blur-3xl"
        />
      ) : null}

      <div
        className={cn(
          "relative z-10 flex items-start justify-between gap-4",
          compact && "flex-wrap gap-3",
        )}
      >
        <div
          className={cn(
            "flex min-w-0 items-center gap-3",
            compact && "min-w-[150px] flex-1",
          )}
        >
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-xl",
              light
                ? "bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/15"
                : "bg-white/10 text-teal-500",
            )}
          >
            <Landmark aria-hidden="true" size={20} />
          </span>
          <div className="min-w-0">
            <h2
              id="cash-flow-title"
              className={cn(
                "text-sm font-semibold",
                light ? "text-navy-900" : "text-white/75",
              )}
            >
              Flujo de caja · junio
            </h2>
            <p
              className={cn(
                "mt-0.5 text-xs",
                light ? "text-text-secondary" : "text-white/50",
              )}
            >
              Datos de demostración
            </p>
          </div>
        </div>
        <Badge variant="warning" className="shrink-0 gap-1.5">
          <span aria-hidden="true" className="size-2 rounded-full bg-warning-dark" />
          Riesgo medio
        </Badge>
      </div>

      <div
        className={cn(
          "relative z-10 mt-5",
          !compact && "sm:flex sm:items-end sm:justify-between sm:gap-5",
        )}
      >
        <div>
          <p
            className={cn(
              "font-heading text-3xl font-semibold tracking-tight tabular-nums",
              !compact && "sm:text-4xl",
            )}
          >
            $412.900
          </p>
          <p
            className={cn(
              "mt-2 inline-flex items-center gap-1.5 text-sm font-medium",
              light ? "text-teal-700" : "text-teal-500",
            )}
          >
            <ArrowUpRight aria-hidden="true" size={17} />
            +8,4% vs. mayo
          </p>
        </div>
        <div
          className={cn(
            "mt-4 flex items-center gap-2 text-sm font-medium",
            light ? "text-navy-900" : "text-white/75",
            !compact && "sm:mt-0 sm:justify-end",
          )}
        >
          <ShieldCheck
            aria-hidden="true"
            size={17}
            className={light ? "text-teal-700" : "text-teal-500"}
          />
          <span>Proyección positiva</span>
        </div>
      </div>

      <p
        className={cn(
          "relative z-10 mt-5 border-t pt-3 text-xs leading-5",
          light
            ? "border-border text-text-secondary"
            : "border-white/10 text-white/50",
        )}
      >
        Vista simulada para el prototipo. Mizar no está conectado a una cuenta bancaria.
      </p>
    </section>
  );
}
