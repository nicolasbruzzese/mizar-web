import type { ReactNode } from "react";

import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface PrivatePagePlaceholderProps {
  eyebrow: string;
  title: string;
  description: string;
  icon: ReactNode;
  immersive?: boolean;
  children?: ReactNode;
}

export function PrivatePagePlaceholder({
  eyebrow,
  title,
  description,
  icon,
  immersive = false,
  children,
}: PrivatePagePlaceholderProps) {
  return (
    <section
      aria-labelledby="private-page-title"
      className={cn(
        "rounded-3xl border border-border bg-surface p-6 shadow-[0_12px_36px_rgba(6,21,46,0.06)] sm:p-8 lg:p-10",
        immersive &&
          "min-h-[calc(100svh-9.25rem)] rounded-none border-x-0 sm:rounded-3xl sm:border-x md:min-h-0 lg:min-h-[calc(100svh-5rem)]",
      )}
    >
      <div className="max-w-2xl">
        <div className="mb-6 flex size-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/15">
          {icon}
        </div>
        <Badge variant="teal">{eyebrow}</Badge>
        <h1
          id="private-page-title"
          className="mt-4 text-balance font-heading text-3xl font-semibold tracking-tight text-navy-950 sm:text-4xl"
        >
          {title}
        </h1>
        <p className="mt-3 text-base leading-7 text-text-secondary sm:text-lg">
          {description}
        </p>
        <div className="mt-8 rounded-2xl border border-dashed border-teal-600/30 bg-teal-50/70 p-5 text-sm leading-6 text-teal-800">
          Esta vista está preparada para recibir su contenido en la próxima etapa.
        </div>
        {children}
      </div>
    </section>
  );
}
