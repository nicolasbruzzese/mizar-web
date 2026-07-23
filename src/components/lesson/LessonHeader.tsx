import Link from "next/link";
import { ArrowLeft, BriefcaseBusiness, Clock3 } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { LessonData } from "@/data/lessons";

interface LessonHeaderProps {
  lesson: LessonData;
  completed: boolean;
  adaptation?: string;
}

export function LessonHeader({
  lesson,
  completed,
  adaptation = lesson.adaptation,
}: LessonHeaderProps) {
  const progressPosition = completed ? lesson.position + 1 : lesson.position;
  const progress = Math.round((progressPosition / lesson.totalLessons) * 100);

  return (
    <header>
      <Link
        href="/plan"
        className="group -ml-2 inline-flex min-h-11 items-center gap-2 rounded-xl px-2 text-sm font-semibold text-text-secondary transition-colors duration-200 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
      >
        <ArrowLeft
          className="size-4 transition-transform duration-200 group-hover:-translate-x-[3px] motion-reduce:transform-none"
          aria-hidden="true"
        />
        Volver a la hoja de ruta
      </Link>

      <div className="mt-4 rounded-2xl border border-border bg-surface p-4 shadow-[0_6px_24px_rgba(6,21,46,0.05)] sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-semibold text-navy-900">
            Lección {lesson.position} de {lesson.totalLessons}
          </p>
          <Badge variant={completed ? "success" : "teal"}>
            {completed ? "Completada" : `${progress}% del recorrido`}
          </Badge>
        </div>
        <ProgressBar
          value={progress}
          className="mt-3"
          ariaLabel={`Progreso de Finanzas y flujo de caja: ${progress}%`}
        />
        <p className="mt-2 text-xs font-medium text-text-secondary" aria-live="polite">
          {completed
            ? `${progressPosition} de ${lesson.totalLessons} lecciones · Próxima lección desbloqueada`
            : `${lesson.position} de ${lesson.totalLessons} lecciones`}
        </p>
      </div>

      <div className="mt-7 sm:mt-9">
        <Badge variant="teal" className="gap-1.5">
          <BriefcaseBusiness className="size-3.5" aria-hidden="true" />
          {adaptation}
        </Badge>
        <h1 className="mt-4 text-balance font-heading text-3xl font-bold leading-[1.12] tracking-[-0.035em] text-navy-950 sm:text-4xl">
          {lesson.title}
        </h1>
        <p className="mt-3 flex flex-wrap items-center gap-2 text-sm font-medium text-text-secondary sm:text-base">
          <Clock3 className="size-4 text-teal-700" aria-hidden="true" />
          {lesson.duration} <span aria-hidden="true">·</span> {lesson.module}
        </p>
      </div>
    </header>
  );
}
