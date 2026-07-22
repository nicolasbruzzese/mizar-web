import { CircleAlert } from "lucide-react";

import { cn } from "@/lib/utils";

interface DiagnosticOpenQuestionProps {
  value: string;
  error?: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}

export function DiagnosticOpenQuestion({
  value,
  error,
  disabled = false,
  onChange,
}: DiagnosticOpenQuestionProps) {
  const errorId = "cash-concern-error";

  return (
    <div>
      <label htmlFor="cash-concern" className="sr-only">
        Qué es lo que más te preocupa hoy de tu caja
      </label>
      <textarea
        id="cash-concern"
        name="cashConcern"
        rows={5}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Por ejemplo, llegar a cubrir los pagos de proveedores de este mes."
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : "cash-concern-helper"}
        className={cn(
          "min-h-36 w-full resize-y rounded-2xl border bg-surface px-4 py-4 text-base leading-7 text-navy-950 shadow-[0_3px_12px_rgba(6,21,46,0.035)] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-text-secondary/65 focus:border-teal-600 focus:ring-3 focus:ring-teal-600/15 disabled:cursor-not-allowed disabled:opacity-65",
          error && "border-danger focus:border-danger focus:ring-danger/15",
        )}
      />
      <div className="mt-2 flex min-h-7 items-start gap-2 text-sm">
        {error ? (
          <p
            id={errorId}
            role="alert"
            className="form-error flex items-start gap-1.5 font-medium text-danger-dark"
          >
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {error}
          </p>
        ) : (
          <p id="cash-concern-helper" className="text-text-secondary">
            Una frase breve alcanza. Esta respuesta no modifica tu puntaje.
          </p>
        )}
      </div>
    </div>
  );
}
