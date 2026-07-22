import { TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface RoadmapProgressProps {
  percentage: number;
  currentLesson: number;
  assignedLevel: number | null;
}

export function RoadmapProgress({
  percentage,
  currentLesson,
  assignedLevel,
}: RoadmapProgressProps) {
  return (
    <Card className="p-5 sm:p-6" aria-labelledby="roadmap-progress-title">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
            Tu progreso
          </p>
          <h2
            id="roadmap-progress-title"
            className="mt-1 font-heading text-lg font-bold text-navy-950"
          >
            Nivel {assignedLevel ?? 2} en curso
          </h2>
        </div>
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700"
          aria-hidden="true"
        >
          <TrendingUp className="size-5" />
        </span>
      </div>

      <div className="mt-5">
        <ProgressBar
          value={percentage}
          label={`${currentLesson} de 7 lecciones`}
          ariaLabel="Progreso de Finanzas y flujo de caja"
          showValue
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
        <span className="text-sm text-text-secondary">Finanzas básicas</span>
        <Badge variant="teal">{percentage}%</Badge>
      </div>
    </Card>
  );
}
