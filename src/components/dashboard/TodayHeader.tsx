import { Flame } from "lucide-react";

interface TodayHeaderProps {
  name: string;
}

export function TodayHeader({ name }: TodayHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-medium text-text-secondary">
          {name ? `Buen día, ${name} 👋` : "Buen día 👋"}
        </p>
        <h1 className="mt-1 font-heading text-3xl font-semibold tracking-tight text-navy-950 sm:text-4xl">
          Tu rumbo de hoy
        </h1>
      </div>

      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-warning/25 bg-warning-soft px-3.5 py-2 text-sm font-semibold text-warning-dark">
        <Flame aria-hidden="true" size={17} />
        <span>Racha de 5 días</span>
      </div>
    </header>
  );
}
