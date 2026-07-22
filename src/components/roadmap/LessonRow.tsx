import { ArrowRight, Check, Lock } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export type LessonStatus = "completed" | "current" | "locked";

export interface LessonRowProps {
  number: number;
  title: string;
  duration: string;
  status: LessonStatus;
  href?: string;
  actionLabel?: string;
}

const statusLabels: Record<LessonStatus, string> = {
  completed: "Completada",
  current: "Actual",
  locked: "Bloqueada",
};

export function LessonRow({
  number,
  title,
  duration,
  status,
  href,
  actionLabel = "Seguir",
}: LessonRowProps) {
  const isCompleted = status === "completed";
  const isCurrent = status === "current";
  const isLocked = status === "locked";

  return (
    <li
      className={cn(
        "flex min-w-0 items-center gap-3 px-4 py-4 sm:gap-4 sm:px-5",
        isCurrent && "bg-teal-50/70",
        isLocked && "bg-background/45 text-text-secondary",
      )}
      aria-label={`${title}, ${statusLabels[status]}`}
    >
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-full border text-sm font-bold",
          isCompleted && "border-teal-600 bg-teal-600 text-white",
          isCurrent && "border-navy-900 bg-navy-900 text-white",
          isLocked && "border-border bg-background text-text-secondary",
        )}
        aria-hidden="true"
      >
        {isCompleted ? (
          <Check className="size-4" strokeWidth={2.5} />
        ) : isLocked ? (
          <Lock className="size-4" />
        ) : (
          number
        )}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3
            className={cn(
              "font-heading text-sm font-semibold leading-snug text-navy-950 sm:text-base",
              isLocked && "text-text-secondary",
            )}
          >
            {title}
          </h3>
          {isCurrent && <Badge variant="teal">Actual</Badge>}
        </div>
        <p className="mt-1 text-xs font-medium text-text-secondary sm:text-sm">
          Lección · {duration}
          <span className="sr-only"> · {statusLabels[status]}</span>
        </p>
      </div>

      {isCompleted && (
        <span className="hidden shrink-0 text-xs font-semibold text-teal-700 sm:inline">
          Completada
        </span>
      )}

      {isCurrent && href && (
        <ButtonLink
          href={href}
          size="sm"
          className="min-w-0 px-3 sm:px-3.5"
          trailingIcon={<ArrowRight className="size-4" aria-hidden="true" />}
          aria-label={`${actionLabel}: ${title}`}
        >
          {actionLabel}
        </ButtonLink>
      )}
    </li>
  );
}
