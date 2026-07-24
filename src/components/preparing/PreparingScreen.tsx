"use client";

import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { useEffect, useState } from "react";

import { ButtonLink } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useDemo } from "@/context/DemoContext";
import { demoBusinessProfile } from "@/data/demoProfile";
import { businessChallengeLabel } from "@/data/registration";
import { getFirstName } from "@/lib/identity";
import { cn } from "@/lib/utils";

const preparationMessages = [
  "Analizando la etapa de tu negocio…",
  "Identificando tus principales desafíos…",
  "Preparando tu primer plan del día…",
] as const;

export function PreparingScreen() {
  const { registration, businessProfile, profileSource } = useDemo();
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const userName =
    getFirstName(registration?.fullName, profileSource) || "vos";
  const businessName =
    businessProfile.businessName.trim() ||
    (profileSource === "demo"
      ? demoBusinessProfile.businessName
      : "tu negocio");
  const mainChallenges =
    businessProfile.mainChallenges.length > 0
      ? businessProfile.mainChallenges
      : profileSource === "demo"
        ? demoBusinessProfile.mainChallenges
        : [];
  const challengeSummary =
    mainChallenges.map(businessChallengeLabel).join(" y ").toLocaleLowerCase("es") ||
    "tu principal desafío";

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      const readyTimer = window.setTimeout(() => {
        setMessageIndex(preparationMessages.length - 1);
        setProgress(100);
        setIsReady(true);
      }, 0);

      return () => window.clearTimeout(readyTimer);
    }

    const timers = [
      window.setTimeout(() => setProgress(24), 80),
      window.setTimeout(() => {
        setMessageIndex(1);
        setProgress(56);
      }, 650),
      window.setTimeout(() => {
        setMessageIndex(2);
        setProgress(82);
      }, 1300),
      window.setTimeout(() => {
        setProgress(100);
        setIsReady(true);
      }, 2200),
    ];

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  return (
    <main className="relative flex min-h-svh flex-col overflow-hidden bg-navy-950 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-1/4 size-72 rounded-full bg-teal-600/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-10 size-80 rounded-full bg-navy-800/80 blur-3xl"
      />

      <header className="relative z-10 flex items-center px-5 py-4 sm:px-8 lg:px-10">
        <Image
          src="/brand/mizar-logo-white.png.png"
          alt="Mizar"
          width={1583}
          height={489}
          priority
          className="h-auto w-[118px] sm:w-[132px]"
        />
      </header>

      <div className="relative z-10 flex flex-1 items-center justify-center px-5 py-4 sm:px-8 sm:py-5 lg:py-2">
        <section
          aria-labelledby="preparing-title"
          className="preparing-card-enter w-full max-w-[660px] rounded-[28px] border border-white/10 bg-surface px-5 py-7 text-navy-950 shadow-[0_24px_70px_rgba(0,0,0,0.24)] sm:px-10 sm:py-8 lg:px-14"
        >
          <div className="mx-auto flex max-w-[540px] flex-col items-center text-center">
            <div className="relative flex size-28 items-center justify-center sm:size-32">
              {!isReady ? (
                <>
                  <span
                    aria-hidden="true"
                    style={{ animationDelay: "500ms" }}
                    className="preparing-pulse absolute -inset-2 rounded-full border border-teal-500/15 sm:-inset-3"
                  />
                  <span
                    aria-hidden="true"
                    className="preparing-pulse absolute inset-1 rounded-full border border-teal-500/30 bg-teal-50"
                  />
                  <Image
                    src="/brand/mizar-mark.png.png"
                    alt=""
                    aria-hidden="true"
                    width={500}
                    height={500}
                    priority
                    className="relative z-10 size-20 object-contain sm:size-24"
                  />
                </>
              ) : (
                <>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 m-auto size-24 rounded-full bg-teal-100/60 blur-xl sm:size-28"
                  />
                  <div className="preparing-check-enter relative flex size-24 items-center justify-center rounded-full border border-teal-600/25 bg-teal-50 text-teal-700 sm:size-28">
                    <Check aria-hidden="true" size={48} strokeWidth={2.5} />
                  </div>
                </>
              )}
            </div>

            <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
              {isReady ? `Listo para ${userName}` : `Personalizando para ${userName}`}
            </p>

            <h1
              id="preparing-title"
              className={cn(
                "mt-3 text-balance font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl",
                isReady && "preparing-check-enter",
              )}
            >
              {isReady
                ? "Tu hoja de ruta está lista."
                : "Estamos armando tu hoja de ruta."}
            </h1>

            <p className="mt-3 max-w-md text-base leading-7 text-text-secondary">
              {isReady
                ? `Preparamos un primer recorrido para ${businessName}, empezando por ${challengeSummary}.`
                : `Estamos usando lo que nos contaste sobre ${businessName} para ordenar tus próximos pasos.`}
            </p>

            <div className="relative mt-6 h-14 w-full max-w-md" aria-hidden="true">
              {preparationMessages.map((message, index) => (
                <p
                  key={message}
                  className={cn(
                    "absolute inset-0 flex items-center justify-center text-sm font-semibold leading-6 text-navy-900 transition-[opacity,transform] duration-300 ease-in-out motion-reduce:transition-none",
                    !isReady && index === messageIndex
                      ? "translate-y-0 opacity-100"
                      : "translate-y-1 opacity-0",
                  )}
                >
                  {message}
                </p>
              ))}
              {isReady ? (
                <p className="preparing-check-enter absolute inset-0 flex items-center justify-center text-sm font-semibold leading-6 text-teal-700">
                  Tu primer plan ya está preparado.
                </p>
              ) : null}
            </div>

            <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
              {isReady ? "Tu hoja de ruta está lista." : preparationMessages[messageIndex]}
            </p>

            <ProgressBar
              value={progress}
              label={isReady ? "Preparación completa" : "Preparando tu experiencia"}
              showValue
              ariaLabel="Progreso de preparación de la hoja de ruta"
              className="mt-1 max-w-md text-left"
            />

            <div className="mt-7 min-h-13 w-full max-w-md px-0.5 py-0.5">
              {isReady ? (
                <div className="preparing-check-enter">
                  <ButtonLink
                    href="/hoy"
                    size="lg"
                    className="w-full"
                    trailingIcon={<ArrowRight aria-hidden="true" size={18} />}
                  >
                    Ver mi primer paso
                  </ButtonLink>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      </div>

      <footer className="relative z-10 px-5 py-3 text-center text-xs text-white/55 sm:px-8">
        Mizar está preparando una experiencia personalizada para tu negocio.
      </footer>
    </main>
  );
}
