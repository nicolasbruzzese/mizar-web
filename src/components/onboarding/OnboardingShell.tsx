import Image from "next/image";
import type { ReactNode } from "react";
import { Compass, ShieldCheck } from "lucide-react";

import { OnboardingProgress } from "@/components/onboarding/OnboardingProgress";
import type { OnboardingStepMeta } from "@/data/onboarding";

interface OnboardingShellProps {
  currentStep: number;
  totalSteps: number;
  context: OnboardingStepMeta;
  children: ReactNode;
  controls: ReactNode;
}

export function OnboardingShell({
  currentStep,
  totalSteps,
  context,
  children,
  controls,
}: OnboardingShellProps) {
  return (
    <main className="onboarding-route-enter min-h-svh overflow-x-clip bg-background lg:grid lg:grid-cols-[minmax(300px,0.78fr)_minmax(0,1.45fr)] xl:grid-cols-[minmax(340px,0.85fr)_minmax(0,1.6fr)]">
      <aside className="relative hidden h-svh overflow-hidden bg-navy-950 p-10 text-white lg:sticky lg:top-0 lg:flex lg:flex-col xl:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 bottom-12 size-80 rounded-full bg-teal-600/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-24 size-72 rounded-full bg-navy-800/80 blur-3xl"
        />

        <div className="relative z-10 inline-flex w-fit rounded-xl bg-white px-3 py-2 shadow-sm">
          <Image
            src="/brand/mizar-logo.png.png"
            alt="Mizar"
            width={1583}
            height={489}
            priority
            className="h-auto w-[124px]"
          />
        </div>

        <div className="relative z-10 my-auto max-w-sm py-12">
          <div className="mb-6 flex size-12 items-center justify-center rounded-2xl border border-teal-500/35 bg-teal-500/15 text-teal-500">
            <Compass aria-hidden="true" size={24} />
          </div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-500">
            {context.eyebrow}
          </p>
          <p className="mt-3 font-heading text-3xl font-semibold leading-tight text-white">
            {context.contextTitle}
          </p>
          <p className="mt-4 text-base leading-7 text-white/70">
            {context.contextDescription}
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-2.5 text-sm text-white/65">
          <ShieldCheck aria-hidden="true" size={18} className="text-teal-500" />
          <span>Tus respuestas quedan solo en esta demostración.</span>
        </div>
      </aside>

      <section className="flex min-h-svh min-w-0 flex-col">
        <header className="sticky top-0 z-30 border-b border-border/80 bg-background/95 px-5 py-4 backdrop-blur-md sm:px-8 lg:px-10 lg:py-5 xl:px-14">
          <div className="mx-auto flex w-full max-w-[760px] flex-col gap-4">
            <div className="flex items-center justify-between lg:hidden">
              <Image
                src="/brand/mizar-logo.png.png"
                alt="Mizar"
                width={1583}
                height={489}
                priority
                className="h-auto w-[112px]"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary">
                Configuración inicial
              </span>
            </div>
            <OnboardingProgress currentStep={currentStep} totalSteps={totalSteps} />
          </div>
        </header>

        <div className="flex flex-1 justify-center px-5 py-7 sm:px-8 sm:py-10 lg:items-center lg:px-10 lg:py-8 xl:px-14">
          <div className="w-full max-w-[760px]">{children}</div>
        </div>

        <footer className="sticky bottom-0 z-30 border-t border-border/80 bg-background/95 px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md sm:px-8 sm:pb-[max(1rem,env(safe-area-inset-bottom))] sm:pt-4 lg:px-10 xl:px-14">
          <div className="mx-auto flex w-full max-w-[760px] items-center justify-between gap-4">
            {controls}
            <p className="hidden text-xs font-medium text-text-secondary md:block">
              Enter para continuar
            </p>
          </div>
        </footer>
      </section>
    </main>
  );
}
