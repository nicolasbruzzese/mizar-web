import { CalendarCheck, Map, MessagesSquare } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    icon: MessagesSquare,
    title: "Contanos sobre tu negocio",
    description: "Respondé preguntas simples para que Mizar entienda tu situación y tus desafíos.",
  },
  {
    icon: Map,
    title: "Recibí una hoja de ruta",
    description: "Mizar ordena lo importante y te muestra por dónde conviene empezar.",
  },
  {
    icon: CalendarCheck,
    title: "Avanzá un paso por día",
    description: "Aprendé algo breve, aplicalo en tu negocio y anticipá lo que necesita atención.",
  },
] as const;

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="scroll-mt-20 bg-surface py-16 sm:py-20 lg:py-24">
      <div className="container-landing px-5 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Cómo funciona"
            title="De tu realidad a un próximo paso claro"
            description="Sin planes imposibles ni información de más. Mizar te acompaña con una secuencia simple."
          />
        </Reveal>
        <div className="relative mt-10 grid gap-5 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-8 hidden border-t border-dashed border-teal-500/35 md:block" aria-hidden="true" />
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={index * 90} className="relative h-full">
                <div className="h-full rounded-2xl border border-border bg-surface p-6 text-center shadow-[0_8px_30px_rgba(6,21,46,0.06)]">
                  <div className="relative mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl border border-teal-500/25 bg-teal-50 text-teal-700">
                    <Icon aria-hidden="true" size={26} />
                    <span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-navy-950">{step.title}</h3>
                  <p className="mt-2 leading-7 text-text-secondary">{step.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
