import { MessageCircle, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/Badge";

interface MentorHeaderProps {
  businessName: string;
  location: string;
}

export function MentorHeader({ businessName, location }: MentorHeaderProps) {
  return (
    <header className="border-b border-border bg-surface px-4 py-4 sm:px-5">
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-teal-500"
            aria-hidden="true"
          >
            <Sparkles className="size-5" />
          </span>
          <div className="min-w-0">
            <h1 className="truncate font-heading text-xl font-bold text-navy-950">
              Mentor Mizar
            </h1>
            <p className="truncate text-xs text-text-secondary sm:text-sm">
              {businessName} · {location}
            </p>
          </div>
        </div>

        <Badge variant="teal" className="shrink-0 gap-1.5">
          <span className="size-2 rounded-full bg-teal-600" aria-hidden="true" />
          Disponible
        </Badge>
      </div>

      <div className="mt-3 hidden items-start gap-2 rounded-xl bg-teal-50 px-3 py-2 text-xs leading-5 text-teal-800 sm:flex sm:text-sm">
        <MessageCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <p>Conoce tu recorrido de Finanzas y el contexto de esta demostración.</p>
      </div>
    </header>
  );
}
