import { ArrowRight, Sparkles } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section className="bg-background px-5 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
      <Reveal className="container-landing">
        <div className="relative overflow-hidden rounded-[28px] bg-navy-950 px-6 py-12 text-center text-white sm:px-10 sm:py-16">
          <div className="absolute -right-20 -top-24 size-64 rounded-full bg-teal-600/15 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl">
            <Sparkles aria-hidden="true" className="mx-auto mb-5 text-teal-500" size={28} />
            <h2 className="font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Tu negocio no necesita más información. Necesita un próximo paso claro.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-teal-100">
              Contanos dónde estás y empezá a construir una rutina más simple para decidir mejor.
            </p>
            <ButtonLink
              href="/registro"
              size="lg"
              className="mt-8 w-full sm:w-auto"
              trailingIcon={<ArrowRight aria-hidden="true" size={18} />}
            >
              Empezar con Mizar
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
