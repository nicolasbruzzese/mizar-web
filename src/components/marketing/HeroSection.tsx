import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";

import { ProductPreview } from "@/components/marketing/ProductPreview";
import { ButtonLink } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-surface py-10 sm:py-16 lg:py-14 xl:py-16">
      <div
        className="absolute -right-40 top-10 -z-0 size-[420px] rounded-full bg-teal-50 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-landing relative z-10 grid min-w-0 items-center gap-10 px-5 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:px-8 xl:gap-16">
        <div className="min-w-0 max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-500/25 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-700">
            <Sparkles aria-hidden="true" size={15} /> Tu negocio. Tu guía. Tu próximo paso.
          </div>
          <h1 className="text-balance font-heading text-[2.4rem] font-semibold leading-[1.08] tracking-[-0.035em] text-navy-950 sm:text-5xl lg:text-[3.45rem]">
            Dejá de apagar incendios. Empezá a decidir con claridad.
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-8 text-text-secondary sm:mt-6 sm:text-xl">
            Mizar conoce tu negocio y te marca un próximo paso claro cada día: qué aprender, qué hacer y qué riesgo atender.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <ButtonLink
              href="/registro"
              size="lg"
              className="w-full sm:w-auto"
              trailingIcon={<ArrowRight aria-hidden="true" size={18} />}
            >
              Empezar con Mizar
            </ButtonLink>
            <ButtonLink
              href="#como-funciona"
              size="lg"
              variant="outline"
              className="w-full sm:w-auto"
              trailingIcon={<ArrowDown aria-hidden="true" size={18} />}
            >
              Ver cómo funciona
            </ButtonLink>
          </div>
          <p className="mt-4 text-sm text-text-secondary sm:mt-5">Empezá con tu negocio tal como está hoy.</p>
        </div>
        <ProductPreview />
      </div>
    </section>
  );
}
