import { ChoiceCard } from "@/components/onboarding/ChoiceCard";
import type { FinancialDiagnosticOption } from "@/data/financialDiagnostic";

interface DiagnosticChoiceQuestionProps {
  id: string;
  options: readonly FinancialDiagnosticOption[];
  value: string;
  error?: string;
  disabled?: boolean;
  onSelect: (value: string) => void;
}

export function DiagnosticChoiceQuestion({
  id,
  options,
  value,
  error,
  disabled = false,
  onSelect,
}: DiagnosticChoiceQuestionProps) {
  const errorId = `${id}-error`;

  return (
    <fieldset
      id={id}
      tabIndex={-1}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? errorId : undefined}
      className="rounded-2xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-teal-600/25"
    >
      <legend className="sr-only">Elegí una opción</legend>
      <div className="grid gap-2 sm:gap-2.5">
        {options.map((option, index) => (
          <ChoiceCard
            key={option.value}
            label={option.label}
            value={option.value}
            number={index + 1}
            selected={value === option.value}
            disabled={disabled}
            onSelect={onSelect}
          />
        ))}
      </div>
      <div className="min-h-7 pt-2">
        {error ? (
          <p id={errorId} role="alert" className="form-error text-sm font-medium text-danger-dark">
            {error}
          </p>
        ) : null}
      </div>
    </fieldset>
  );
}
