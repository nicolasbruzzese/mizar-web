"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { CommunicationToneSelector } from "@/components/communication/CommunicationToneSelector";
import { QuestionTransition } from "@/components/onboarding/QuestionTransition";
import {
  RegistrationDataFields,
  type RegistrationDataDraft,
} from "@/components/registration/RegistrationDataFields";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useDemo } from "@/context/DemoContext";
import { DEFAULT_COMMUNICATION_TONE } from "@/data/communicationTones";
import { cn } from "@/lib/utils";
import type {
  CommunicationTone,
  RegistrationData,
} from "@/types";
import type {
  TransitionDirection,
  TransitionPhase,
} from "@/components/onboarding/QuestionTransition";

type RegistrationStep = 1 | 2;

export function RegistrationForm() {
  const router = useRouter();
  const { registration, saveRegistration } = useDemo();
  const [step, setStep] = useState<RegistrationStep>(1);
  const [data, setData] = useState<RegistrationDataDraft>({
    fullName: registration?.fullName ?? "",
    email: registration?.email ?? "",
    acceptedTerms: registration?.acceptedTerms ?? false,
  });
  const [communicationTone, setCommunicationTone] =
    useState<CommunicationTone>(
      registration?.communicationTone ?? DEFAULT_COMMUNICATION_TONE,
    );
  const [direction, setDirection] =
    useState<TransitionDirection>("forward");
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [isLeaving, setIsLeaving] = useState(false);
  const transitionTimers = useRef<number[]>([]);
  const draftChanged = useRef(false);

  useEffect(() => {
    const timers = transitionTimers.current;
    router.prefetch("/onboarding");

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [router]);

  useEffect(() => {
    if (!registration || draftChanged.current) return;

    const syncTimer = window.setTimeout(() => {
      if (draftChanged.current) return;
      setData({
        fullName: registration.fullName,
        email: registration.email,
        acceptedTerms: registration.acceptedTerms,
      });
      setCommunicationTone(registration.communicationTone);
    }, 0);

    return () => window.clearTimeout(syncTimer);
  }, [registration]);

  function focusStepTitle() {
    window.requestAnimationFrame(() => {
      document.getElementById("registration-step-title")?.focus({
        preventScroll: true,
      });
    });
  }

  function goToStep(nextStep: RegistrationStep) {
    if (phase !== "idle") return;

    const nextDirection: TransitionDirection =
      nextStep > step ? "forward" : "backward";
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const duration = reducedMotion ? 0 : 180;

    setDirection(nextDirection);
    setPhase("exiting");
    const changeTimer = window.setTimeout(() => {
      setStep(nextStep);
      setPhase("entering");
      focusStepTitle();

      const settleTimer = window.setTimeout(
        () => setPhase("idle"),
        reducedMotion ? 0 : 230,
      );
      transitionTimers.current.push(settleTimer);
    }, duration);
    transitionTimers.current.push(changeTimer);
  }

  function handleComplete(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (phase !== "idle" || isLeaving) return;

    const nextRegistration: RegistrationData = {
      fullName: data.fullName.trim().replace(/\s+/g, " "),
      email: data.email.trim().toLocaleLowerCase("es"),
      acceptedTerms: data.acceptedTerms,
      communicationTone,
    };

    saveRegistration(nextRegistration);
    setIsLeaving(true);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const navigationTimer = window.setTimeout(
      () => router.push("/onboarding"),
      reducedMotion ? 0 : 190,
    );
    transitionTimers.current.push(navigationTimer);
  }

  const progress = step === 1 ? 50 : 100;

  return (
    <main className="relative flex min-h-svh flex-col overflow-x-hidden bg-background">
      <div
        className="pointer-events-none absolute -left-24 top-32 size-64 rounded-full bg-teal-100/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-16 size-72 rounded-full bg-navy-800/[0.04] blur-3xl"
        aria-hidden="true"
      />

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
            "container-form registration-enter",
            isLeaving && "registration-route-exit",
          )}
        >
          <div className="mb-5 flex items-center justify-between gap-4 px-1">
            <p className="text-sm font-semibold text-teal-700">
              Paso {step} de 2:{" "}
              {step === 1 ? "Tus datos" : "Cómo te acompaña Mizar"}
            </p>
            <span className="text-xs font-medium tabular-nums text-text-secondary">
              {progress}%
            </span>
          </div>
          <ProgressBar
            value={progress}
            className="mb-6 px-1"
            ariaLabel="Progreso del registro"
          />

          <Card className="overflow-hidden shadow-[0_20px_55px_rgba(6,21,46,0.09)]">
            <CardContent className="p-5 pt-5 sm:p-8 sm:pt-8 lg:p-10 lg:pt-10">
              <QuestionTransition
                direction={direction}
                phase={phase}
              >
                {step === 1 ? (
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                      Empecemos por vos
                    </p>
                    <h1
                      id="registration-step-title"
                      tabIndex={-1}
                      className="text-balance font-heading text-3xl font-semibold tracking-tight text-navy-950 outline-none sm:text-4xl"
                    >
                      Primero, conozcámonos.
                    </h1>
                    <p className="mt-3 text-base leading-7 text-text-secondary sm:text-lg">
                      Dejanos tus datos para empezar a personalizar la
                      experiencia de Mizar.
                    </p>
                    <RegistrationDataFields
                      value={data}
                      onChange={(nextData) => {
                        draftChanged.current = true;
                        setData(nextData);
                      }}
                      onContinue={() => goToStep(2)}
                      disabled={phase !== "idle"}
                    />
                  </div>
                ) : (
                  <form onSubmit={handleComplete}>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                      A tu manera
                    </p>
                    <h1
                      id="registration-step-title"
                      tabIndex={-1}
                      className="text-balance font-heading text-3xl font-semibold tracking-tight text-navy-950 outline-none sm:text-4xl"
                    >
                      ¿Cómo querés que Mizar te acompañe?
                    </h1>
                    <p className="mt-3 text-base leading-7 text-text-secondary sm:text-lg">
                      Elegí el estilo de respuesta que te resulte más útil. Vas
                      a poder cambiarlo después.
                    </p>

                    <CommunicationToneSelector
                      value={communicationTone}
                      onChange={(tone) => {
                        draftChanged.current = true;
                        setCommunicationTone(tone);
                      }}
                      disabled={isLeaving}
                      className="mt-7"
                    />

                    <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <Button
                        type="button"
                        variant="ghost"
                        size="lg"
                        onClick={() => goToStep(1)}
                        disabled={phase !== "idle" || isLeaving}
                        leadingIcon={<ArrowLeft aria-hidden="true" size={18} />}
                        className="w-full sm:w-auto"
                      >
                        Volver
                      </Button>
                      <Button
                        type="submit"
                        size="lg"
                        disabled={phase !== "idle" || isLeaving}
                        trailingIcon={
                          <ArrowRight aria-hidden="true" size={18} />
                        }
                        className="w-full sm:w-auto"
                      >
                        {isLeaving ? "Continuando…" : "Continuar"}
                      </Button>
                    </div>
                  </form>
                )}
              </QuestionTransition>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
