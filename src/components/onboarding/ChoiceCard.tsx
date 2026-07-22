import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

interface ChoiceCardProps {
  label: string;
  value: string;
  number?: number;
  description?: string;
  selected: boolean;
  onSelect: (value: string) => void;
  disabled?: boolean;
}

export function ChoiceCard({
  label,
  value,
  number,
  description,
  selected,
  onSelect,
  disabled = false,
}: ChoiceCardProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      onClick={() => onSelect(value)}
      className={cn(
        "group flex min-h-14 w-full items-center gap-3 rounded-2xl border bg-surface px-4 py-3.5 text-left shadow-[0_3px_12px_rgba(6,21,46,0.035)] transition-[border-color,background-color,box-shadow,transform] duration-[220ms] ease-out hover:-translate-y-0.5 hover:border-teal-600/55 hover:shadow-[0_8px_24px_rgba(6,21,46,0.08)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-teal-600/25 focus-visible:ring-offset-2 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:translate-y-0 motion-reduce:transform-none",
        selected &&
          "border-teal-600 bg-teal-50 shadow-[0_6px_20px_rgba(0,158,155,0.11)]",
      )}
    >
      {number ? (
        <span
          aria-hidden="true"
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-xs font-bold text-text-secondary transition-colors",
            selected && "border-teal-700 bg-teal-700 text-white",
          )}
        >
          {number}
        </span>
      ) : null}

      <span className="min-w-0 flex-1">
        <span className="block text-base font-semibold leading-6 text-navy-900">
          {label}
        </span>
        {description ? (
          <span className="mt-0.5 block text-sm leading-5 text-text-secondary">
            {description}
          </span>
        ) : null}
      </span>

      <span
        aria-hidden="true"
        className={cn(
          "flex size-6 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-transparent transition-[border-color,background-color,color,transform] duration-200",
          selected && "scale-100 border-teal-600 bg-teal-600 text-white",
        )}
      >
        <Check size={14} strokeWidth={3} />
      </span>
    </button>
  );
}
