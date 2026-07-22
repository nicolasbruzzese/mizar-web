import { ArrowRight, CheckCircle2, ClipboardCheck } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface DiagnosticPromptProps {
  completed: boolean;
  assignedLevel: number | null;
}

export function DiagnosticPrompt({ completed, assignedLevel }: DiagnosticPromptProps) {
  if (completed) {
    return (
      <Card className="p-5 sm:p-6" aria-labelledby="diagnostic-complete-title">
        <div className="flex items-start gap-3">
          <span
            className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700"
            aria-hidden="true"
          >
            <CheckCircle2 className="size-5" />
          </span>
          <div className="min-w-0">
            <Badge variant="success">Completado</Badge>
            <h2
              id="diagnostic-complete-title"
              className="mt-3 font-heading text-lg font-bold text-navy-950"
            >
              Diagnóstico de finanzas
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-text-secondary">
              Tu resultado ubica este recorrido en el nivel {assignedLevel ?? 2}.
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="border-teal-600/25 bg-teal-50/65 p-5 sm:p-6" aria-labelledby="diagnostic-title">
      <span
        className="flex size-10 items-center justify-center rounded-xl bg-surface text-teal-700 shadow-sm"
        aria-hidden="true"
      >
        <ClipboardCheck className="size-5" />
      </span>
      <h2 id="diagnostic-title" className="mt-4 font-heading text-lg font-bold text-navy-950">
        Afiná tu hoja de ruta
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
        Completá el diagnóstico para que Mizar ajuste el nivel y los próximos pasos.
      </p>
      <ButtonLink
        href="/diagnostico/finanzas"
        variant="secondary"
        className="mt-5 w-full"
        trailingIcon={<ArrowRight className="size-4" aria-hidden="true" />}
      >
        Hacer el diagnóstico
      </ButtonLink>
    </Card>
  );
}
