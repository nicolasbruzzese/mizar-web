"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useDemo } from "@/context/DemoContext";
import { cn } from "@/lib/utils";

interface FormErrors {
  name?: string;
  email?: string;
  acceptedPersonalization?: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RegistrationForm() {
  const router = useRouter();
  const { registration, saveRegistration } = useDemo();
  const [name, setName] = useState(registration?.name ?? "");
  const [email, setEmail] = useState(registration?.email ?? "");
  const [acceptedPersonalization, setAcceptedPersonalization] = useState(
    registration?.acceptedPersonalization ?? false,
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLeaving, setIsLeaving] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const acceptanceRef = useRef<HTMLInputElement>(null);

  function validate() {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Ingresá tu nombre para que podamos acompañarte.";
    }
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = "Ingresá un correo válido, por ejemplo nombre@correo.com.";
    }
    if (!acceptedPersonalization) {
      nextErrors.acceptedPersonalization = "Necesitamos tu aceptación para personalizar la experiencia.";
    }
    return nextErrors;
  }

  function focusFirstInvalid(nextErrors: FormErrors) {
    const target = nextErrors.name
      ? nameRef.current
      : nextErrors.email
        ? emailRef.current
        : acceptanceRef.current;
    requestAnimationFrame(() => target?.focus());
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalid(nextErrors);
      return;
    }

    saveRegistration({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      acceptedPersonalization,
    });
    setIsLeaving(true);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => router.push("/onboarding"), reducedMotion ? 0 : 180);
  }

  return (
    <main className="relative flex min-h-svh flex-col overflow-hidden bg-background">
      <div className="pointer-events-none absolute -left-24 top-32 size-64 rounded-full bg-teal-100/70 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 bottom-16 size-72 rounded-full bg-navy-800/[0.04] blur-3xl" aria-hidden="true" />

      <header className="relative z-10 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
        <Link
          href="/"
          aria-label="Mizar, volver al inicio"
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-4"
        >
          <Image
            src="/brand/mizar-logo.png.png"
            alt="Mizar"
            width={1583}
            height={489}
            priority
            className="h-auto w-[118px] sm:w-[132px]"
          />
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-text-secondary transition-colors hover:bg-surface hover:text-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
        >
          <ArrowLeft aria-hidden="true" size={17} />
          <span className="hidden sm:inline">Volver al inicio</span>
          <span className="sm:hidden">Volver</span>
        </Link>
      </header>

      <div className="relative z-10 flex flex-1 items-center px-5 py-6 sm:px-8 sm:py-10">
        <div
          className={cn(
            "container-form registration-enter transition-[opacity,transform] duration-200 ease-in",
            isLeaving && "translate-y-2 scale-[0.99] opacity-0 motion-reduce:transform-none",
          )}
        >
          <div className="mb-5 flex items-center justify-between gap-4 px-1">
            <p className="text-sm font-semibold text-teal-700">Paso 1 de 2: Tus datos</p>
            <span className="text-xs font-medium text-text-secondary">50%</span>
          </div>
          <ProgressBar value={50} className="mb-6 px-1" ariaLabel="Progreso del registro" />

          <Card className="shadow-[0_20px_55px_rgba(6,21,46,0.09)]">
            <CardContent className="p-5 pt-5 sm:p-8 sm:pt-8 lg:p-10 lg:pt-10">
              <div className="max-w-xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                  Empecemos por vos
                </p>
                <h1 className="text-balance font-heading text-3xl font-semibold tracking-tight text-navy-950 sm:text-4xl">
                  Primero, conozcámonos.
                </h1>
                <p className="mt-3 text-base leading-7 text-text-secondary sm:text-lg">
                  Dejanos tus datos para empezar a personalizar la experiencia de Mizar.
                </p>
              </div>

              <form className="mt-7 space-y-4 sm:mt-8" onSubmit={handleSubmit} noValidate>
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold text-navy-900">
                    Nombre
                  </label>
                  <input
                    ref={nameRef}
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (errors.name) setErrors((current) => ({ ...current, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={cn(
                      "h-13 w-full rounded-xl border bg-surface px-4 text-base text-navy-950 outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-text-secondary/70 focus:border-teal-600 focus:ring-3 focus:ring-teal-600/15",
                      errors.name && "border-danger focus:border-danger focus:ring-danger/15",
                    )}
                    placeholder="¿Cómo te llamás?"
                  />
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-200 ease-out",
                      errors.name ? "grid-rows-[1fr] pt-1" : "grid-rows-[0fr]",
                    )}
                  >
                    {errors.name && (
                      <p id="name-error" role="alert" className="form-error overflow-hidden text-sm font-medium text-danger-dark">
                        {errors.name}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-navy-900">
                    Correo electrónico
                  </label>
                  <input
                    ref={emailRef}
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (errors.email) setErrors((current) => ({ ...current, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={cn(
                      "h-13 w-full rounded-xl border bg-surface px-4 text-base text-navy-950 outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-text-secondary/70 focus:border-teal-600 focus:ring-3 focus:ring-teal-600/15",
                      errors.email && "border-danger focus:border-danger focus:ring-danger/15",
                    )}
                    placeholder="nombre@correo.com"
                  />
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-200 ease-out",
                      errors.email ? "grid-rows-[1fr] pt-1" : "grid-rows-[0fr]",
                    )}
                  >
                    {errors.email && (
                      <p id="email-error" role="alert" className="form-error overflow-hidden text-sm font-medium text-danger-dark">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    className={cn(
                      "flex cursor-pointer items-start gap-3 rounded-xl border bg-background p-4 transition-[border-color,background-color,box-shadow] duration-200 hover:border-teal-600/45 focus-within:border-teal-600 focus-within:ring-3 focus-within:ring-teal-600/15",
                      errors.acceptedPersonalization && "border-danger",
                    )}
                  >
                    <input
                      ref={acceptanceRef}
                      type="checkbox"
                      name="acceptedPersonalization"
                      checked={acceptedPersonalization}
                      onChange={(event) => {
                        setAcceptedPersonalization(event.target.checked);
                        if (errors.acceptedPersonalization) {
                          setErrors((current) => ({ ...current, acceptedPersonalization: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.acceptedPersonalization)}
                      aria-describedby={
                        errors.acceptedPersonalization ? "acceptance-help acceptance-error" : "acceptance-help"
                      }
                      className="mt-0.5 size-5 shrink-0 accent-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                    />
                    <span id="acceptance-help" className="text-sm leading-6 text-navy-900">
                      Acepto el uso de mis datos para personalizar la experiencia de Mizar.
                    </span>
                  </label>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-200 ease-out",
                      errors.acceptedPersonalization ? "grid-rows-[1fr] pt-1" : "grid-rows-[0fr]",
                    )}
                  >
                    {errors.acceptedPersonalization && (
                      <p id="acceptance-error" role="alert" className="form-error overflow-hidden text-sm font-medium text-danger-dark">
                        {errors.acceptedPersonalization}
                      </p>
                    )}
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={isLeaving}
                  trailingIcon={<ArrowRight aria-hidden="true" size={18} />}
                >
                  {isLeaving ? "Continuando…" : "Continuar"}
                </Button>

                <div className="flex items-start gap-2 rounded-xl bg-teal-50 px-3.5 py-3 text-sm leading-5 text-teal-800">
                  <Info aria-hidden="true" className="mt-0.5 shrink-0" size={16} />
                  <p>Este registro es simulado. No crearemos una contraseña ni enviaremos tus datos.</p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
