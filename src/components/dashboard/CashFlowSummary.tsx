import { ArrowUpRight, Landmark, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/Badge";

export function CashFlowSummary() {
  return (
    <section
      aria-labelledby="cash-flow-title"
      className="today-enter today-delay-1 relative overflow-hidden rounded-3xl bg-navy-900 p-5 text-white shadow-[0_16px_40px_rgba(6,21,46,0.16)] sm:p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-16 size-48 rounded-full bg-teal-600/15 blur-3xl"
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-500">
            <Landmark aria-hidden="true" size={20} />
          </span>
          <div className="min-w-0">
            <h2 id="cash-flow-title" className="text-sm font-semibold text-white/75">
              Flujo de caja · junio
            </h2>
            <p className="mt-0.5 text-xs text-white/50">Datos de demostración</p>
          </div>
        </div>
        <Badge variant="warning" className="shrink-0 gap-1.5">
          <span aria-hidden="true" className="size-2 rounded-full bg-warning-dark" />
          Riesgo medio
        </Badge>
      </div>

      <div className="relative z-10 mt-5 sm:flex sm:items-end sm:justify-between sm:gap-5">
        <div>
          <p className="font-heading text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
            $412.900
          </p>
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-teal-500">
            <ArrowUpRight aria-hidden="true" size={17} />
            +8,4% vs. mayo
          </p>
        </div>
        <div className="mt-4 flex items-center gap-2 text-sm font-medium text-white/75 sm:mt-0 sm:justify-end">
          <ShieldCheck aria-hidden="true" size={17} className="text-teal-500" />
          <span>Proyección positiva</span>
        </div>
      </div>

      <p className="relative z-10 mt-5 border-t border-white/10 pt-3 text-xs leading-5 text-white/50">
        Vista simulada para el prototipo. Mizar no está conectado a una cuenta bancaria.
      </p>
    </section>
  );
}
