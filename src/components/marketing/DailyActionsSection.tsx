import { AlertTriangle, BookOpen, CheckSquare } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { Card, CardContent } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

const actions = [
  {
    icon: BookOpen,
    label: "Aprendé",
    description: "Una microlección adaptada a tu negocio.",
    accent: "border-teal-500/35 bg-teal-50",
    iconStyle: "bg-teal-600 text-white",
  },
  {
    icon: CheckSquare,
    label: "Hacé",
    description: "Una acción concreta para aplicar lo que aprendiste.",
    accent: "border-navy-800/20 bg-navy-800/[0.04]",
    iconStyle: "bg-navy-900 text-white",
  },
  {
    icon: AlertTriangle,
    label: "Atención",
    description: "Un riesgo o tarea que conviene revisar antes de que sea urgente.",
    accent: "border-warning/35 bg-warning-soft/70",
    iconStyle: "bg-warning text-navy-950",
  },
] as const;

export function DailyActionsSection() {
  return (
    <section id="que-te-ofrece" className="scroll-mt-20 bg-navy-950 py-16 text-white sm:py-20 lg:py-24">
      <div className="container-landing px-5 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Un paso por día"
            title="Aprendé, Hacé y Atención"
            description="Tres focos claros para avanzar sin sumar otra lista interminable de pendientes."
            className="[&_h2]:text-white [&_p]:text-teal-100"
          />
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Reveal key={action.label} delay={index * 80} className="h-full">
                <Card className={`h-full border ${action.accent}`}>
                  <CardContent className="pt-5 sm:pt-6">
                    <div className={`mb-5 flex size-11 items-center justify-center rounded-xl ${action.iconStyle}`}>
                      <Icon aria-hidden="true" size={21} />
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-navy-950">{action.label}</h3>
                    <p className="mt-2 leading-7 text-text-secondary">{action.description}</p>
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
