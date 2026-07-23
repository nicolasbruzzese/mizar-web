import Link from "next/link";
import type { ReactNode } from "react";
import {
  BellRing,
  Check,
  ChevronDown,
  ClipboardList,
  GraduationCap,
} from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

type DailyTaskKind = "learn" | "action" | "attention";

interface DailyTaskCardProps {
  kind: DailyTaskKind;
  title: string;
  detail: string;
  completed?: boolean;
  href?: string;
  hrefLabel?: string;
  onComplete?: () => void;
  completionLabel?: string;
  expanded?: boolean;
  onToggleDetail?: () => void;
  detailId?: string;
  children?: ReactNode;
  className?: string;
  highlighted?: boolean;
}

const kindStyles = {
  learn: {
    label: "Aprendé",
    badge: "teal" as const,
    icon: GraduationCap,
    iconClass: "bg-teal-50 text-teal-700 ring-teal-600/15",
  },
  action: {
    label: "Hacé",
    badge: "neutral" as const,
    icon: ClipboardList,
    iconClass: "bg-navy-800/[0.06] text-navy-800 ring-navy-800/10",
  },
  attention: {
    label: "Atención",
    badge: "warning" as const,
    icon: BellRing,
    iconClass: "bg-warning-soft text-warning-dark ring-warning/20",
  },
};

export function DailyTaskCard({
  kind,
  title,
  detail,
  completed = false,
  href,
  hrefLabel = "Empezar",
  onComplete,
  completionLabel = "Completada",
  expanded = false,
  onToggleDetail,
  detailId,
  children,
  className,
  highlighted = false,
}: DailyTaskCardProps) {
  const style = kindStyles[kind];
  const Icon = style.icon;

  return (
    <Card
      className={cn(
        "today-enter relative overflow-hidden transition-[border-color,background-color,box-shadow] duration-[240ms]",
        highlighted &&
          !completed &&
          "border-teal-600/45 shadow-[0_12px_32px_rgba(0,158,155,0.12)]",
        completed && "border-teal-600/35 bg-teal-50/65 shadow-[0_8px_24px_rgba(0,158,155,0.08)]",
        className,
      )}
    >
      {highlighted && !completed ? (
        <span
          aria-hidden="true"
          className="absolute inset-y-5 left-0 w-1 rounded-r-full bg-teal-600"
        />
      ) : null}
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3.5">
          <span
            aria-hidden="true"
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-2xl ring-1 ring-inset",
              style.iconClass,
            )}
          >
            {completed ? (
              <Check className="today-check-enter text-teal-700" size={21} strokeWidth={2.6} />
            ) : (
              <Icon size={21} />
            )}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant={completed ? "success" : style.badge}>
                {completed ? completionLabel : style.label}
              </Badge>
            </div>
            <h3
              className={cn(
                "mt-2 font-heading text-base font-semibold leading-6 text-navy-950 sm:text-lg",
                completed && "text-teal-800",
              )}
            >
              {title}
            </h3>
            <p className="mt-1 text-sm text-text-secondary">{detail}</p>
          </div>
        </div>

        <div
          className={cn(
            "mt-4 flex min-h-11 flex-wrap items-center justify-end gap-2 border-t border-border/80 pt-4",
            onToggleDetail && "grid grid-cols-1 sm:flex",
          )}
        >
          {href ? (
            <Link
              href={href}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(0,127,124,0.22)] transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-teal-800 hover:shadow-[0_8px_20px_rgba(0,127,124,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transform-none"
            >
              {hrefLabel}
            </Link>
          ) : null}

          {onToggleDetail ? (
            <Button
              type="button"
              variant="ghost"
              onClick={onToggleDetail}
              aria-expanded={expanded}
              aria-controls={detailId}
              className="min-h-11 w-full sm:w-auto"
              trailingIcon={
                <ChevronDown
                  aria-hidden="true"
                  size={17}
                  className={cn("transition-transform duration-200", expanded && "rotate-180")}
                />
              }
            >
              {expanded ? "Ocultar detalle" : "Ver detalle"}
            </Button>
          ) : null}

          {onComplete ? (
            <Button
              type="button"
              variant={completed ? "secondary" : "outline"}
              onClick={onComplete}
              disabled={completed}
              aria-label={completed ? `${title}: ${completionLabel}` : `Marcar como ${completionLabel.toLowerCase()}: ${title}`}
              leadingIcon={completed ? <Check aria-hidden="true" size={17} /> : undefined}
              className={cn("min-h-11", onToggleDetail && "w-full sm:w-auto")}
            >
              {completed ? completionLabel : kind === "attention" ? "Marcar revisada" : "Marcar lista"}
            </Button>
          ) : null}
        </div>
      </div>

      {onToggleDetail && detailId ? (
        <div
          id={detailId}
          aria-hidden={!expanded}
          className={cn(
            "grid border-t border-border/80 bg-background/70 transition-[grid-template-rows] duration-[240ms] ease-out",
            expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="overflow-hidden">
            <div className="p-4 sm:px-5">{children}</div>
          </div>
        </div>
      ) : null}
    </Card>
  );
}
