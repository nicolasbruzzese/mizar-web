import { ArrowRight, Check, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { diagnosticResultCopy } from "@/data/financialDiagnostic";
import { cn } from "@/lib/utils";

interface DiagnosticResultProps {
  level: number;
}

const RESULT_LEVEL_COUNT = Object.keys(diagnosticResultCopy).length;

export function DiagnosticResult({ level }: DiagnosticResultProps) {
  return (
    <Card className="mx-auto max-w-[680px] overflow-hidden" aria-labelledby="diagnostic-result-title">
      <div className="border-b border-teal-100 bg-teal-50 px-5 py-6 sm:px-8 sm:py-8">
        <div
          className="flex size-14 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-[0_8px_24px_rgba(0,158,155,0.22)]"
          aria-hidden="true"
        >
          <Check className="size-7" strokeWidth={2.5} />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <Badge variant="teal">Orientación inicial completada</Badge>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: RESULT_LEVEL_COUNT }).map((_, index) => (
              <span
                key={index}
                className={cn(
                  "h-1.5 w-6 rounded-full bg-white/70 sm:w-7",
                  index < level && "bg-teal-700",
                )}
              />
            ))}
          </div>
        </div>

        <h1
          id="diagnostic-result-title"
          tabIndex={-1}
          className="mt-3 text-balance font-heading text-2xl font-bold leading-tight tracking-[-0.025em] text-navy-950 outline-none sm:text-3xl"
        >
          Nivel {level} de Finanzas y flujo de caja.
        </h1>
      </div>

      <div className="px-5 py-6 sm:px-8 sm:py-8">
        <p className="text-base leading-7 text-text-secondary sm:text-lg">
          {diagnosticResultCopy[level] ?? diagnosticResultCopy[2]}
        </p>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-background p-4">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-teal-700" aria-hidden="true" />
          <p className="text-sm leading-6 text-text-secondary">
            Este resultado es una orientación educativa inicial. No reemplaza un diagnóstico
            financiero profesional.
          </p>
        </div>

        <div className="mt-6 border-t border-border pt-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
            Próximo paso
          </p>
          <ButtonLink
            href="/plan"
            size="lg"
            className="mt-3 w-full sm:w-auto"
            trailingIcon={<ArrowRight className="size-4" aria-hidden="true" />}
          >
            Ver mi hoja de ruta
          </ButtonLink>
        </div>
      </div>
    </Card>
  );
}
