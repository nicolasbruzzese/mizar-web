import { AlertTriangle, ArrowUpRight, BookOpen, CheckSquare, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";

const dailyItems = [
  {
    label: "Aprendé",
    title: "Cómo leer tu flujo de caja",
    detail: "Lección · 6 min",
    icon: BookOpen,
    color: "bg-teal-50 text-teal-700",
  },
  {
    label: "Hacé",
    title: "Registrá los gastos de la semana",
    detail: "Tarea · 4 min",
    icon: CheckSquare,
    color: "bg-navy-800/8 text-navy-800",
  },
  {
    label: "Atención",
    title: "Revisá dos pagos por vencer",
    detail: "Conviene verlo hoy",
    icon: AlertTriangle,
    color: "bg-warning-soft text-warning-dark",
  },
] as const;

export function ProductPreview() {
  return (
    <div className="relative mx-auto w-full min-w-0 max-w-[560px] lg:mx-0">
      <div className="absolute -inset-4 -z-10 rounded-[36px] bg-teal-100/50 blur-2xl" aria-hidden="true" />
      <div className="w-full min-w-0 overflow-hidden rounded-[26px] border border-navy-900/10 bg-background shadow-[0_26px_70px_rgba(6,21,46,0.16)]">
        <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3 sm:px-6 sm:py-4">
          <div>
            <p className="text-xs text-text-secondary">Buen día 👋</p>
            <p className="font-heading text-lg font-semibold text-navy-950">Tu rumbo de hoy</p>
          </div>
          <div className="flex size-9 items-center justify-center rounded-full border border-teal-500 bg-teal-50 text-sm font-bold text-navy-900 sm:size-10">
            <Sparkles aria-hidden="true" size={16} />
          </div>
        </div>

        <div className="grid gap-2.5 p-3 sm:gap-3 sm:p-5">
          <div className="rounded-2xl bg-navy-900 p-3.5 text-white sm:p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-teal-100">Tu recorrido</p>
                <p className="mt-1 font-heading text-base font-semibold sm:text-lg">Finanzas y flujo de caja</p>
              </div>
              <Badge className="bg-white/10 text-white ring-1 ring-inset ring-white/15">Nivel 2</Badge>
            </div>
            <ProgressBar className="mt-4" value={43} />
          </div>

          <div className="rounded-2xl border border-border bg-surface p-3.5 sm:p-5">
            <div className="mb-2 flex items-center justify-between">
              <p className="font-heading text-base font-semibold text-navy-950">Plan de hoy</p>
              <span className="text-xs font-semibold text-text-secondary">1 de 3</span>
            </div>
            <div className="divide-y divide-border">
              {dailyItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={index === 2 ? "hidden items-center gap-3 py-3 sm:flex" : "flex items-center gap-3 py-2.5 sm:py-3"}
                  >
                    <div className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                      <Icon aria-hidden="true" size={17} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold text-teal-700">{item.label}</p>
                      <p className="truncate text-sm font-semibold text-navy-900">{item.title}</p>
                      <p className="text-xs text-text-secondary">{item.detail}</p>
                    </div>
                    <ArrowUpRight aria-hidden="true" className="shrink-0 text-text-secondary" size={16} />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-teal-500/25 bg-teal-50 p-3.5 sm:p-4">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white">
              <Sparkles aria-hidden="true" size={17} />
            </div>
            <div>
              <p className="text-xs font-bold text-teal-700">Sugerencia de Mizar</p>
              <p className="mt-1 text-sm leading-5 text-navy-900">
                Empezá por registrar lo que vence esta semana.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
