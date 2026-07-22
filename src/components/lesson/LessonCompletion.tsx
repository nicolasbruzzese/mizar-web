import { ArrowRight, Check, Map, Sun } from "lucide-react";

import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface LessonCompletionProps {
  completed: boolean;
  justCompleted: boolean;
  onComplete: () => void;
}

export function LessonCompletion({
  completed,
  justCompleted,
  onComplete,
}: LessonCompletionProps) {
  if (completed) {
    return (
      <Card
        className={`border-teal-600/25 bg-teal-50 p-5 sm:p-6 ${
          justCompleted ? "lesson-success-enter" : ""
        }`}
        aria-labelledby="lesson-complete-title"
        role={justCompleted ? "status" : undefined}
        aria-live={justCompleted ? "polite" : undefined}
        aria-atomic={justCompleted ? "true" : undefined}
      >
        <div className="flex items-start gap-3">
          <span
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-teal-600 text-white"
            aria-hidden="true"
          >
            <Check className="size-6" strokeWidth={2.7} />
          </span>
          <div>
            <h2
              id="lesson-complete-title"
              tabIndex={-1}
              className="font-heading text-xl font-bold text-navy-950 outline-none"
            >
              ¡Lección completada!
            </h2>
            <p className="mt-1 text-sm leading-6 text-text-secondary sm:text-base">
              Tu progreso subió a 57% y desbloqueamos “Proyectar tu próximo mes”.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <ButtonLink
            href="/hoy"
            size="lg"
            leadingIcon={<Sun className="size-4" aria-hidden="true" />}
            trailingIcon={<ArrowRight className="size-4" aria-hidden="true" />}
            className="w-full"
          >
            Volver a Hoy
          </ButtonLink>
          <ButtonLink
            href="/plan"
            variant="outline"
            size="lg"
            leadingIcon={<Map className="size-4" aria-hidden="true" />}
            className="w-full"
          >
            Ver hoja de ruta
          </ButtonLink>
        </div>
      </Card>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-[0_8px_30px_rgba(6,21,46,0.06)] sm:p-6">
      <p className="text-sm leading-6 text-text-secondary">
        Cuando termines de leer, marcá la lección para actualizar tu recorrido.
      </p>
      <Button
        type="button"
        size="lg"
        onClick={onComplete}
        className="mt-4 w-full"
        leadingIcon={<Check className="size-5" aria-hidden="true" />}
      >
        Marcar como completada
      </Button>
    </div>
  );
}
