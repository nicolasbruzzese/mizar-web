"use client";

import { Calculator, Megaphone, ReceiptText } from "lucide-react";

import { PageContainer } from "@/components/layout/PageContainer";
import { useDemo } from "@/context/DemoContext";

import { DiagnosticPrompt } from "./DiagnosticPrompt";
import type { LessonRowProps } from "./LessonRow";
import { LockedModuleCard } from "./LockedModuleCard";
import { RoadmapModule } from "./RoadmapModule";
import { RoadmapProgress } from "./RoadmapProgress";

const initialLessons: LessonRowProps[] = [
  {
    number: 1,
    title: "Qué es el flujo de caja",
    duration: "5 min",
    status: "completed",
  },
  {
    number: 2,
    title: "Ingresos vs. egresos",
    duration: "4 min",
    status: "completed",
  },
];

export function RoadmapPage() {
  const { completedLessonIds, diagnosticCompleted, assignedLevel } = useDemo();
  const cashFlowLessonCompleted = completedLessonIds.includes("flujo-de-caja");
  const currentLesson = cashFlowLessonCompleted ? 4 : 3;
  const percentage = currentLesson === 4 ? 57 : 43;

  const lessons: LessonRowProps[] = [
    ...initialLessons,
    {
      number: 3,
      title: "Cómo leer tu flujo de caja",
      duration: "6 min",
      status: cashFlowLessonCompleted ? "completed" : "current",
      href: cashFlowLessonCompleted ? undefined : "/leccion/flujo-de-caja",
      actionLabel: "Seguir",
    },
    {
      number: 4,
      title: "Proyectar tu próximo mes",
      duration: "7 min",
      status: cashFlowLessonCompleted ? "current" : "locked",
    },
    {
      number: 5,
      title: "Cuándo pedir financiamiento",
      duration: "8 min",
      status: "locked",
    },
  ];

  return (
    <PageContainer className="space-y-6 sm:space-y-8">
      <header className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
          Plan personalizado
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-[-0.035em] text-navy-950 sm:text-4xl">
          Tu hoja de ruta
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
          Mizar la armó según lo que más te cuesta: tu flujo de caja.
        </p>
      </header>

      <div className="grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_330px] xl:items-start">
        <div className="order-1 xl:order-2 xl:col-start-2">
          <RoadmapProgress
            percentage={percentage}
            currentLesson={currentLesson}
            assignedLevel={assignedLevel}
          />
        </div>

        <section className="order-2 min-w-0 xl:order-1 xl:col-start-1 xl:row-span-2 xl:row-start-1">
          <RoadmapModule lessons={lessons} />
        </section>

        <aside className="order-3 min-w-0 space-y-6 xl:col-start-2 xl:row-start-2">
          <DiagnosticPrompt
            completed={diagnosticCompleted}
            assignedLevel={assignedLevel}
          />

          <section aria-labelledby="upcoming-modules-title">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2
                id="upcoming-modules-title"
                className="font-heading text-lg font-bold text-navy-950"
              >
                Próximos módulos
              </h2>
              <span className="text-xs font-semibold text-text-secondary">Se habilitan más adelante</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
              <LockedModuleCard title="Tributario" icon={ReceiptText} />
              <LockedModuleCard title="Administración" icon={Calculator} />
              <LockedModuleCard title="Marketing" icon={Megaphone} />
            </div>
          </section>
        </aside>
      </div>
    </PageContainer>
  );
}
