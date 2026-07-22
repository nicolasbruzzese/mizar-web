import Link from "next/link";
import { ArrowRight, BookOpenCheck } from "lucide-react";

import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface JourneyProgressProps {
  lessonCompleted?: boolean;
}

export function JourneyProgress({ lessonCompleted = false }: JourneyProgressProps) {
  const progress = lessonCompleted ? 57 : 43;
  const lessonPosition = lessonCompleted ? 4 : 3;

  return (
    <Card className="today-enter today-delay-4 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
            Tu recorrido
          </p>
          <h2 className="mt-2 font-heading text-xl font-semibold text-navy-950">
            Finanzas básicas
          </h2>
        </div>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/15">
          <BookOpenCheck aria-hidden="true" size={20} />
        </span>
      </div>

      <div className="mt-5 rounded-2xl bg-teal-50 p-4">
        <ProgressBar
          value={progress}
          label={`${lessonPosition} de 7 lecciones`}
          showValue
          ariaLabel={`Progreso en Finanzas básicas: ${progress}%`}
        />
      </div>

      <Link
        href="/plan"
        className="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl px-1 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
      >
        Ver hoja de ruta
        <ArrowRight
          aria-hidden="true"
          size={17}
          className="transition-transform duration-200 group-hover:translate-x-[3px] motion-reduce:transform-none"
        />
      </Link>
    </Card>
  );
}
