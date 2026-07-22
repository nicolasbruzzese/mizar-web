import { cn } from "@/lib/utils";

interface TextQuestionProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  autoComplete?: string;
  autoFocus?: boolean;
}

export function TextQuestion({
  id,
  label,
  value,
  onChange,
  placeholder,
  error,
  autoComplete = "off",
  autoFocus = false,
}: TextQuestionProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-navy-900">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        autoFocus={autoFocus}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "h-14 w-full rounded-2xl border bg-surface px-4 text-base text-navy-950 shadow-[0_3px_12px_rgba(6,21,46,0.035)] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-text-secondary/65 focus:border-teal-600 focus:ring-3 focus:ring-teal-600/15",
          error && "border-danger focus:border-danger focus:ring-danger/15",
        )}
      />
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-200 ease-out",
          error ? "grid-rows-[1fr] pt-1.5" : "grid-rows-[0fr]",
        )}
      >
        {error ? (
          <p
            id={errorId}
            role="alert"
            className="form-error overflow-hidden text-sm font-medium text-danger-dark"
          >
            {error}
          </p>
        ) : null}
      </div>
    </div>
  );
}
