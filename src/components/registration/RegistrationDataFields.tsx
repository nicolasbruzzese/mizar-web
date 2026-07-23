"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Info } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export interface RegistrationDataDraft {
  fullName: string;
  email: string;
  acceptedTerms: boolean;
}

interface RegistrationDataFieldsProps {
  value: RegistrationDataDraft;
  onChange: (value: RegistrationDataDraft) => void;
  onContinue: () => void;
  disabled?: boolean;
}

type FormErrors = Partial<Record<keyof RegistrationDataDraft, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RegistrationDataFields({
  value,
  onChange,
  onContinue,
  disabled = false,
}: RegistrationDataFieldsProps) {
  const [errors, setErrors] = useState<FormErrors>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const acceptanceRef = useRef<HTMLInputElement>(null);

  function updateField<K extends keyof RegistrationDataDraft>(
    field: K,
    nextValue: RegistrationDataDraft[K],
  ) {
    onChange({ ...value, [field]: nextValue });
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  function validate() {
    const nextErrors: FormErrors = {};
    if (value.fullName.trim().length < 2) {
      nextErrors.fullName =
        "Ingresá tu nombre completo para que podamos acompañarte.";
    }
    if (!emailPattern.test(value.email.trim())) {
      nextErrors.email =
        "Ingresá un correo válido, por ejemplo nombre@correo.com.";
    }
    if (!value.acceptedTerms) {
      nextErrors.acceptedTerms =
        "Necesitamos tu aceptación para personalizar la experiencia.";
    }
    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const target = nextErrors.fullName
        ? nameRef.current
        : nextErrors.email
          ? emailRef.current
          : acceptanceRef.current;
      window.requestAnimationFrame(() => target?.focus());
      return;
    }

    onContinue();
  }

  return (
    <form className="mt-7 space-y-4 sm:mt-8" onSubmit={handleSubmit} noValidate>
      <div>
        <label
          htmlFor="fullName"
          className="mb-2 block text-sm font-semibold text-navy-900"
        >
          Nombre completo
        </label>
        <input
          ref={nameRef}
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          value={value.fullName}
          onChange={(event) => updateField("fullName", event.target.value)}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
          className={cn(
            "h-13 w-full rounded-xl border bg-surface px-4 text-base text-navy-950 outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-text-secondary/70 focus:border-teal-600 focus:ring-3 focus:ring-teal-600/15",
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
          ref={emailRef}
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={value.email}
          onChange={(event) => updateField("email", event.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={cn(
            "h-13 w-full rounded-xl border bg-surface px-4 text-base text-navy-950 outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-text-secondary/70 focus:border-teal-600 focus:ring-3 focus:ring-teal-600/15",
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
            "flex cursor-pointer items-start gap-3 rounded-xl border bg-background p-4 transition-[border-color,background-color,box-shadow] duration-200 hover:border-teal-600/45 focus-within:border-teal-600 focus-within:ring-3 focus-within:ring-teal-600/15",
            errors.acceptedTerms && "border-danger",
          )}
        >
          <input
            ref={acceptanceRef}
            type="checkbox"
            name="acceptedTerms"
            checked={value.acceptedTerms}
            onChange={(event) =>
              updateField("acceptedTerms", event.target.checked)
            }
            aria-invalid={Boolean(errors.acceptedTerms)}
            aria-describedby={
              errors.acceptedTerms
                ? "acceptance-help acceptance-error"
                : "acceptance-help"
            }
            className="mt-0.5 size-5 shrink-0 accent-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
          />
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

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={disabled}
        trailingIcon={<ArrowRight aria-hidden="true" size={18} />}
      >
        Continuar
      </Button>

      <div className="flex items-start gap-2 rounded-xl bg-teal-50 px-3.5 py-3 text-sm leading-5 text-teal-800">
        <Info aria-hidden="true" className="mt-0.5 shrink-0" size={16} />
        <p>
          Este registro es simulado. No crearemos una contraseña ni enviaremos
          tus datos.
        </p>
      </div>
    </form>
  );
}
