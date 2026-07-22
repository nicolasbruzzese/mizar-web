import { Clock3, FileQuestion, Siren } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { Card, CardContent } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

const problems = [
  {
    icon: FileQuestion,
    title: "Los números no están claros",
    description: "No sabés con claridad cuánto dinero entra y sale.",
  },
  {
    icon: Clock3,
    title: "Lo importante queda para después",
    description: "Las tareas administrativas siempre quedan para después.",
  },
  {
    icon: Siren,
    title: "Todo se vuelve urgente",
    description: "Tomás decisiones cuando el problema ya se volvió urgente.",
  },
] as const;

export function ProblemSection() {
  return (
    <section className="scroll-mt-24 bg-background py-16 sm:py-20 lg:py-24">
      <div className="container-landing px-5 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="El desafío"
            title="Gestionar el negocio no debería sentirse como apagar incendios."
            description="Cuando todo depende de reaccionar a tiempo, es difícil ordenar prioridades y mirar un poco más adelante."
          />
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <Reveal key={problem.title} delay={index * 80} className="h-full">
                <Card className="h-full shadow-[0_8px_24px_rgba(6,21,46,0.045)]">
                  <CardContent className="pt-5 sm:pt-6">
                    <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-navy-800/8 text-navy-800">
                      <Icon aria-hidden="true" size={21} />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-navy-950">{problem.title}</h3>
                    <p className="mt-2 leading-7 text-text-secondary">{problem.description}</p>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
