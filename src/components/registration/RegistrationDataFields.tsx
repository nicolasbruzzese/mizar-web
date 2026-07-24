"use client";

import { Check, Info } from "lucide-react";

import { cn } from "@/lib/utils";

export interface RegistrationDataDraft {
  fullName: string;
  email: string;
  acceptedTerms: boolean;
}

export type RegistrationDataErrors = Partial<
  Record<keyof RegistrationDataDraft, string>
>;

interface RegistrationDataFieldsProps {
  value: RegistrationDataDraft;
  errors?: RegistrationDataErrors;
  onChange: (value: RegistrationDataDraft) => void;
  disabled?: boolean;
}

export const registrationEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RegistrationDataFields({
  value,
  errors = {},
  onChange,
  disabled = false,
}: RegistrationDataFieldsProps) {
  function updateField<K extends keyof RegistrationDataDraft>(
    field: K,
    nextValue: RegistrationDataDraft[K],
  ) {
    onChange({ ...value, [field]: nextValue });
  }

  return (
    <div className="mt-7 space-y-4 sm:mt-8">
      <div>
        <label
          htmlFor="fullName"
          className="mb-2 block text-sm font-semibold text-navy-900"
        >
          Nombre completo
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          value={value.fullName}
          disabled={disabled}
          onChange={(event) => updateField("fullName", event.target.value)}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
          className={cn(
            "h-14 w-full rounded-2xl border bg-surface px-4 text-base text-navy-950 shadow-[0_3px_12px_rgba(6,21,46,0.035)] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-text-secondary/70 focus:border-teal-600 focus:ring-3 focus:ring-teal-600/15 disabled:cursor-not-allowed disabled:opacity-65",
            errors.fullName &&
              "border-danger focus:border-danger focus:ring-danger/15",
          )}
          placeholder="¿Cómo te llamás?"
        />
        <div
          className={cn(
            "grid transition-[grid-template-rows] duration-200 ease-out",
            errors.fullName ? "grid-rows-[1fr] pt-1" : "grid-rows-[0fr]",
          )}
        >
          {errors.fullName ? (
            <p
              id="fullName-error"
              role="alert"
              className="form-error overflow-hidden text-sm font-medium text-danger-dark"
            >
              {errors.fullName}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-semibold text-navy-900"
        >
          Correo electrónico
        </label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={value.email}
          disabled={disabled}
          onChange={(event) => updateField("email", event.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={cn(
            "h-14 w-full rounded-2xl border bg-surface px-4 text-base text-navy-950 shadow-[0_3px_12px_rgba(6,21,46,0.035)] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-text-secondary/70 focus:border-teal-600 focus:ring-3 focus:ring-teal-600/15 disabled:cursor-not-allowed disabled:opacity-65",
            errors.email &&
              "border-danger focus:border-danger focus:ring-danger/15",
          )}
          placeholder="nombre@correo.com"
        />
        <div
          className={cn(
            "grid transition-[grid-template-rows] duration-200 ease-out",
            errors.email ? "grid-rows-[1fr] pt-1" : "grid-rows-[0fr]",
          )}
        >
          {errors.email ? (
            <p
              id="email-error"
              role="alert"
              className="form-error overflow-hidden text-sm font-medium text-danger-dark"
            >
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          className={cn(
            "flex cursor-pointer items-start gap-3 rounded-2xl border bg-surface p-4 transition-[border-color,background-color,box-shadow] duration-200 hover:border-teal-600/45 focus-within:border-teal-600 focus-within:ring-3 focus-within:ring-teal-600/15",
            value.acceptedTerms && "border-teal-600/70 bg-teal-50/60",
            errors.acceptedTerms && "border-danger",
            disabled && "cursor-not-allowed opacity-65",
          )}
        >
          <input
            id="acceptedTerms"
            type="checkbox"
            name="acceptedTerms"
            checked={value.acceptedTerms}
            disabled={disabled}
            onChange={(event) =>
              updateField("acceptedTerms", event.target.checked)
            }
            aria-invalid={Boolean(errors.acceptedTerms)}
            aria-describedby={
              errors.acceptedTerms
                ? "acceptance-help acceptance-error"
                : "acceptance-help"
            }
            className="sr-only"
          />
          <span
            aria-hidden="true"
            className={cn(
              "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-transparent transition-[border-color,background-color,color] duration-200",
              value.acceptedTerms && "border-teal-600 bg-teal-600 text-white",
            )}
          >
            <Check size={13} strokeWidth={3} />
          </span>
          <span
            id="acceptance-help"
            className="text-sm leading-6 text-navy-900"
          >
            Acepto el uso de mis datos para personalizar la experiencia de
            Mizar.
          </span>
        </label>
        <div
          className={cn(
            "grid transition-[grid-template-rows] duration-200 ease-out",
            errors.acceptedTerms ? "grid-rows-[1fr] pt-1" : "grid-rows-[0fr]",
          )}
        >
          {errors.acceptedTerms ? (
            <p
              id="acceptance-error"
              role="alert"
              className="form-error overflow-hidden text-sm font-medium text-danger-dark"
            >
              {errors.acceptedTerms}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex items-start gap-2 rounded-xl bg-teal-50 px-3.5 py-3 text-sm leading-5 text-teal-800">
        <Info aria-hidden="true" className="mt-0.5 shrink-0" size={16} />
        <p>
          Este registro es simulado. No crearemos una contraseña ni enviaremos
          tus datos.
        </p>
      </div>
    </div>
  );
}
