import { BookOpenCheck, Building2, MapPin, Target } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { MentorRequestContext } from "@/types/mentor";

interface MentorContextPanelProps {
  context: MentorRequestContext;
  location: string;
}

export function MentorContextPanel({
  context,
  location,
}: MentorContextPanelProps) {
  const lessonCompleted = context.progress.completedLessons?.includes(
    "Cómo leer tu flujo de caja",
  );
  const completedLessonsCount = lessonCompleted ? 4 : 3;
  const totalLessonsCount = 7;

  return (
    <aside className="hidden min-h-0 xl:block" aria-labelledby="mentor-context-title">
      <Card className="p-5">
        <Badge variant="neutral">Contexto de tu negocio</Badge>
        <h2 id="mentor-context-title" className="mt-3 font-heading text-xl font-bold text-navy-950">
          Lo que Mizar tiene en cuenta
        </h2>
        <p className="mt-2 text-sm leading-6 text-text-secondary">
          Estas respuestas usan el perfil y el progreso de esta sesión, no
          datos bancarios reales.
        </p>

        <dl className="mt-5 space-y-4">
          <div className="flex gap-3">
            <Building2 className="mt-0.5 size-5 shrink-0 text-teal-700" aria-hidden="true" />
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-text-secondary">
                Negocio
              </dt>
              <dd className="mt-1 font-semibold text-navy-900">
                {context.profile.businessName ?? "Negocio pendiente"}
              </dd>
            </div>
          </div>
          <div className="flex gap-3">
            <MapPin className="mt-0.5 size-5 shrink-0 text-teal-700" aria-hidden="true" />
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-text-secondary">
                Ubicación
              </dt>
              <dd className="mt-1 font-semibold text-navy-900">{location}</dd>
            </div>
          </div>
          <div className="flex gap-3">
            <Target className="mt-0.5 size-5 shrink-0 text-teal-700" aria-hidden="true" />
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-text-secondary">
                Foco actual
              </dt>
              <dd className="mt-1 font-semibold text-navy-900">
                {context.profile.mainChallenges?.join(", ") ??
                  context.profile.mainChallenge ??
                  "Foco pendiente"}
              </dd>
            </div>
          </div>
          <div className="flex gap-3">
            <BookOpenCheck className="mt-0.5 size-5 shrink-0 text-teal-700" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-text-secondary">
                Recorrido
              </dt>
              <dd className="mt-1 font-semibold text-navy-900">
                {lessonCompleted ? "4 de 7 lecciones" : "3 de 7 lecciones"}
              </dd>
              <ProgressBar
                className="mt-2"
                size="thin"
                value={(completedLessonsCount / totalLessonsCount) * 100}
                ariaLabel={`Progreso del recorrido: ${completedLessonsCount} de ${totalLessonsCount} lecciones`}
              />
            </div>
          </div>
        </dl>
      </Card>
    </aside>
  );
}
