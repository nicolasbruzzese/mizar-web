import type { LucideIcon } from "lucide-react";
import { Lock } from "lucide-react";

import { Badge } from "@/components/ui/Badge";

interface LockedModuleCardProps {
  title: string;
  icon: LucideIcon;
}

export function LockedModuleCard({ title, icon: Icon }: LockedModuleCardProps) {
  return (
    <article
      className="flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-surface/70 p-4 text-text-secondary"
      aria-label={`${title}, próximamente`}
    >
      <span
        className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal-50/70 text-teal-700/55"
        aria-hidden="true"
      >
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="font-heading text-sm font-semibold text-navy-800/75">{title}</h3>
        <Badge variant="proximamente" className="mt-1.5">
          Próximamente
        </Badge>
      </div>
      <Lock className="size-4 shrink-0 text-teal-700/40" aria-hidden="true" />
    </article>
  );
}
