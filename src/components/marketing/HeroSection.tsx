import Link from "next/link";
import { ArrowDown, Sparkles } from "lucide-react";

import { BusinessNameHeroForm } from "@/components/marketing/BusinessNameHeroForm";
import { HeroBackground } from "@/components/marketing/HeroBackground";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-surface">
      <HeroBackground />
      <div className="container-landing relative z-10 flex min-w-0 items-center justify-center px-5 py-12 sm:px-6 sm:py-16 lg:min-h-[calc(100svh-72px)] lg:px-8 lg:py-14">
        <div className="w-full max-w-[940px] min-w-0 text-center">
          <div className="mb-5 inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-teal-500/25 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-700 sm:text-sm">
            <Sparkles aria-hidden="true" size={15} /> Tu negocio. Tu guía. Tu próximo paso.
          </div>
          <h1 className="mx-auto max-w-[820px] text-balance font-heading text-[2.4rem] font-semibold leading-[1.08] tracking-[-0.035em] text-navy-950 sm:text-5xl lg:text-[3.65rem]">
            Haz crecer tu negocio,
            <br className="hidden sm:block" /> un paso a la vez.
          </h1>

          <BusinessNameHeroForm />

          <p className="mx-auto mt-1 max-w-xl text-sm leading-6 text-text-secondary">
            No necesitás tener todo resuelto. Empezá con tu negocio tal como está hoy.
          </p>
          <Link
            href="#como-funciona"
            className="group mx-auto mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-navy-900 transition-colors duration-200 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Ver cómo funciona
            <ArrowDown
              aria-hidden="true"
              size={17}
              className="transition-transform duration-200 ease-out group-hover:translate-y-[3px] motion-reduce:transform-none"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
