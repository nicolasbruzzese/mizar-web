import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

import { LessonRow, type LessonRowProps } from "./LessonRow";

interface RoadmapModuleProps {
  lessons: LessonRowProps[];
}

export function RoadmapModule({ lessons }: RoadmapModuleProps) {
  return (
    <Card className="overflow-hidden" aria-labelledby="finance-module-title">
      <div className="border-b border-teal-100 bg-teal-50 px-5 py-5 sm:px-6 sm:py-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
              Módulo en curso
            </p>
            <h2
              id="finance-module-title"
              className="mt-2 font-heading text-xl font-bold tracking-[-0.02em] text-navy-950 sm:text-2xl"
            >
              Finanzas y flujo de caja
            </h2>
          </div>
          <Badge variant="neutral">Nivel 2</Badge>
        </div>
      </div>

      <ol className="divide-y divide-border">
        {lessons.map((lesson) => (
          <LessonRow key={lesson.number} {...lesson} />
        ))}
      </ol>
    </Card>
  );
}
