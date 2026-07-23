import { cn } from "@/lib/utils";

export interface ProgressBarProps {
  value: number;
  label?: string;
  ariaLabel?: string;
  showValue?: boolean;
  size?: "default" | "thin";
  className?: string;
}

export function ProgressBar({
  value,
  label,
  ariaLabel,
  showValue = false,
  size = "default",
  className,
}: ProgressBarProps) {
  const normalizedValue = Math.min(100, Math.max(0, value));

  return (
    <div className={cn("w-full", className)}>
      {(label || showValue) && (
        <div className="mb-2 flex items-center justify-between gap-4 text-sm">
          {label && <span className="font-medium text-navy-900">{label}</span>}
          {showValue && (
            <span className="ml-auto font-semibold tabular-nums text-teal-700">
              {Math.round(normalizedValue)}%
            </span>
          )}
        </div>
      )}
      <div
        className={cn(
          "overflow-hidden rounded-full bg-teal-100",
          size === "thin" ? "h-1" : "h-2.5",
        )}
        role="progressbar"
        aria-label={ariaLabel ?? label ?? "Progreso"}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(normalizedValue)}
      >
        <div
          className="h-full min-w-0 rounded-full bg-teal-700 transition-[width] duration-[450ms] ease-out motion-reduce:transition-none"
          style={{ width: `${normalizedValue}%` }}
        />
      </div>
    </div>
  );
}
