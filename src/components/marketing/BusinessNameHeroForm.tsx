"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { useStartRegistration } from "@/hooks/useStartRegistration";

const BUSINESS_NAME_MAX_LENGTH = 80;
const ERROR_ID = "business-name-error";

function normalizeBusinessName(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

export function BusinessNameHeroForm() {
  const startRegistration = useStartRegistration();
  const [businessName, setBusinessName] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const normalizedName = normalizeBusinessName(businessName);
    if (!normalizedName) {
      setError("Escribí el nombre de tu negocio para empezar.");
      inputRef.current?.focus();
      return;
    }

    if (normalizedName.length < 2) {
      setError("El nombre debe tener al menos 2 caracteres.");
      inputRef.current?.focus();
      return;
    }

    setError("");
    setBusinessName(normalizedName);
    setIsSubmitting(true);
    startRegistration({
      source: "hero-business-name",
      businessName: normalizedName,
    });
  }

  return (
    <form
      id="business-name-start"
      className="mx-auto mt-7 w-full max-w-[680px] scroll-mt-28 sm:mt-8"
      onSubmit={handleSubmit}
      noValidate
    >
      <label
        htmlFor="business-name-input"
        className="mb-2.5 block font-heading text-base font-semibold tracking-tight text-navy-950 sm:text-lg"
      >
        ¿Cómo se llama tu negocio?
      </label>
      <div className="flex flex-col gap-2.5 rounded-2xl border border-border bg-surface/90 p-2.5 text-left shadow-[0_14px_36px_rgba(6,21,46,0.1)] backdrop-blur-md transition-[border-color,box-shadow] duration-200 focus-within:border-teal-600 focus-within:shadow-[0_6px_20px_rgba(0,158,155,0.11)] focus-within:ring-3 focus-within:ring-teal-600/15 sm:flex-row">
        <input
          ref={inputRef}
          id="business-name-input"
          name="businessName"
          type="text"
          value={businessName}
          maxLength={BUSINESS_NAME_MAX_LENGTH}
          autoComplete="organization"
          enterKeyHint="go"
          placeholder="Nombre de tu negocio"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? ERROR_ID : undefined}
          onChange={(event) => {
            setBusinessName(event.target.value);
            if (error) setError("");
          }}
          className="h-12 min-w-0 flex-1 rounded-xl bg-transparent px-3 text-base text-navy-950 outline-none placeholder:text-text-secondary/65"
        />
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:min-w-32 sm:w-auto"
          trailingIcon={<ArrowRight aria-hidden="true" size={18} />}
        >
          {isSubmitting ? "Empezando…" : "Empezar"}
        </Button>
      </div>
      <div className="min-h-6 pt-1.5" aria-live="polite">
        {error ? (
          <p
            id={ERROR_ID}
            role="alert"
            className="form-error text-sm font-medium text-danger-dark"
          >
            {error}
          </p>
        ) : null}
      </div>
    </form>
  );
}
