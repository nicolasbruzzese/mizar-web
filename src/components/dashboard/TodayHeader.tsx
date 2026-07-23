import { StreakBadge } from "@/components/dashboard/StreakBadge";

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

      <StreakBadge />
    </header>
  );
}
