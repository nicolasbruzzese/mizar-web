import type { ReactNode } from "react";

interface ProfileFieldProps {
  id: string;
  label: string;
  children: ReactNode;
  error?: string;
  helper?: string;
  className?: string;
}

export const profileControlClasses =
  "min-h-12 min-w-0 max-w-full w-full rounded-xl border border-border bg-surface px-3.5 text-base text-navy-950 outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-text-secondary/70 focus:border-teal-600 focus:ring-3 focus:ring-teal-600/15 disabled:cursor-not-allowed disabled:bg-background disabled:text-text-secondary";

export function ProfileField({
  id,
  label,
  children,
  error,
  helper,
  className,
}: ProfileFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-navy-900">
        {label}
      </label>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="form-error mt-1.5 text-sm font-medium text-danger-dark"
        >
          {error}
        </p>
      ) : helper ? (
        <p id={`${id}-helper`} className="mt-1.5 text-sm leading-5 text-text-secondary">
          {helper}
        </p>
      ) : null}
    </div>
  );
}
