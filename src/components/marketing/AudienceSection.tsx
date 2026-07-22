import { BriefcaseBusiness, Store, UsersRound } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { Card, CardContent } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

const profiles = [
  { icon: Store, title: "Comercios pequeños", description: "Para ordenar el día a día sin perder de vista la caja." },
  { icon: BriefcaseBusiness, title: "Emprendedores de servicios", description: "Para convertir pendientes dispersos en decisiones concretas." },
  { icon: UsersRound, title: "Negocios familiares", description: "Para compartir prioridades y construir una rutina más clara." },
] as const;

export function AudienceSection() {
  return (
    <section id="para-quien" className="scroll-mt-20 bg-background py-16 sm:py-20 lg:py-24">
      <div className="container-landing px-5 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Para quién es"
            title="Emprender no debería significar hacerlo todo en soledad"
            description="Para personas que tienen un pequeño negocio o están por comenzarlo, manejan muchas responsabilidades y necesitan orientación sencilla."
          />
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {profiles.map((profile, index) => {
            const Icon = profile.icon;
            return (
              <Reveal key={profile.title} delay={index * 80} className="h-full">
                <Card className="h-full">
                  <CardContent className="pt-5 sm:pt-6">
                    <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                      <Icon aria-hidden="true" size={21} />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-navy-950">{profile.title}</h3>
                    <p className="mt-2 leading-7 text-text-secondary">{profile.description}</p>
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
