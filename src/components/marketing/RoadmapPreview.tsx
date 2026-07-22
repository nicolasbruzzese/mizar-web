import { Check, Circle, LockKeyhole, Map } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { SectionHeading } from "@/components/ui/SectionHeading";

const lessons = [
  { title: "Qué es el flujo de caja", state: "complete" },
  { title: "Ingresos vs. egresos", state: "complete" },
  { title: "Cómo leer tu flujo de caja", state: "current" },
  { title: "Proyectar tu próximo mes", state: "pending" },
] as const;

export function RoadmapPreview() {
  return (
    <section className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="container-landing grid items-center gap-10 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
        <Reveal>
          <div className="max-w-lg">
            <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
              <Map aria-hidden="true" size={24} />
            </div>
            <SectionHeading
              eyebrow="Tu hoja de ruta"
              title="Un camino que empieza donde estás"
              description="Mizar ordena el aprendizaje y las acciones según tu negocio. Ves lo que ya avanzaste, lo que sigue y los temas que se van a habilitar más adelante."
            />
          </div>
        </Reveal>

        <Reveal delay={80}>
          <Card className="overflow-hidden shadow-[0_20px_55px_rgba(6,21,46,0.1)]">
            <div className="border-b border-border bg-teal-50 p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <Badge variant="teal">Módulo activo</Badge>
                  <h3 className="mt-3 font-heading text-xl font-semibold text-navy-950 sm:text-2xl">
                    Finanzas y flujo de caja
                  </h3>
                </div>
                <span className="font-heading text-2xl font-semibold text-teal-700">43%</span>
              </div>
              <ProgressBar className="mt-5" value={43} />
              <p className="mt-3 text-sm text-teal-800">2 lecciones completadas · estás en el nivel 2</p>
            </div>
            <CardContent className="pt-5 sm:pt-6">
              <div className="divide-y divide-border">
                {lessons.map((lesson, index) => (
                  <div key={lesson.title} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                    <div
                      className={
                        lesson.state === "complete"
                          ? "flex size-8 shrink-0 items-center justify-center rounded-full bg-teal-600 text-white"
                          : lesson.state === "current"
                            ? "flex size-8 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white"
                            : "flex size-8 shrink-0 items-center justify-center rounded-full bg-background text-text-secondary ring-1 ring-inset ring-border"
                      }
                    >
                      {lesson.state === "complete" ? (
                        <Check aria-hidden="true" size={16} />
                      ) : lesson.state === "current" ? (
                        index + 1
                      ) : (
                        <Circle aria-hidden="true" size={12} />
                      )}
                    </div>
                    <p className={lesson.state === "pending" ? "text-sm text-text-secondary" : "text-sm font-semibold text-navy-900"}>
                      {lesson.title}
                    </p>
                    {lesson.state === "current" && <Badge className="ml-auto">Actual</Badge>}
                  </div>
                ))}
              </div>
              <div className="mt-6 grid gap-3 border-t border-border pt-5 sm:grid-cols-2">
                {['Tributario', 'Administración'].map((module) => (
                  <div key={module} className="flex items-center gap-3 rounded-xl border border-border bg-background p-3.5 text-text-secondary">
                    <LockKeyhole aria-hidden="true" size={17} />
                    <span className="text-sm font-semibold">{module}</span>
                    <Badge variant="proximamente" className="ml-auto">Próximamente</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
