import { Check, Circle } from "lucide-react";

import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

interface DemoStatusProps {
  registrationName: string;
  registrationCompleted: boolean;
  onboardingCompleted: boolean;
  diagnosticCompleted: boolean;
  assignedLevel: number;
  lessonCompleted: boolean;
  completedDailyCards: number;
  mentorMessageCount: number;
}

interface StatusItem {
  label: string;
  detail: string;
  completed: boolean;
}

export function DemoStatus({
  registrationName,
  registrationCompleted,
  onboardingCompleted,
  diagnosticCompleted,
  assignedLevel,
  lessonCompleted,
  completedDailyCards,
  mentorMessageCount,
}: DemoStatusProps) {
  const items: StatusItem[] = [
    {
      label: "Registro",
      detail: registrationCompleted
        ? registrationName
        : "Lucía precargada · sin registro simulado",
      completed: registrationCompleted,
    },
    {
      label: "Onboarding",
      detail: onboardingCompleted ? "Perfil actualizado" : "Datos de demostración disponibles",
      completed: onboardingCompleted,
    },
    {
      label: "Diagnóstico",
      detail: diagnosticCompleted
        ? `Completado · nivel ${assignedLevel}`
        : `Pendiente · nivel inicial ${assignedLevel}`,
      completed: diagnosticCompleted,
    },
    {
      label: "Lección principal",
      detail: lessonCompleted ? "Completada" : "Lista para comenzar",
      completed: lessonCompleted,
    },
    {
      label: "Plan del día",
      detail: `${completedDailyCards} de 2 tarjetas de acción completadas`,
      completed: completedDailyCards === 2,
    },
    {
      label: "Mentor",
      detail: `${mentorMessageCount} ${mentorMessageCount === 1 ? "mensaje" : "mensajes"} en la sesión`,
      completed: mentorMessageCount > 1,
    },
  ];

  return (
    <Card className="min-w-0 p-5 sm:p-6" aria-labelledby="demo-status-title">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
        Estado de la sesión
      </p>
      <h2 id="demo-status-title" className="mt-1.5 font-heading text-xl font-bold text-navy-950">
        Qué cambió durante el recorrido
      </h2>

      <ul className="mt-5 divide-y divide-border">
        {items.map((item) => (
          <li key={item.label} className="flex min-w-0 items-start gap-3 py-3 first:pt-0 last:pb-0">
            <span
              className={cn(
                "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full",
                item.completed
                  ? "bg-teal-600 text-white"
                  : "bg-background text-text-secondary ring-1 ring-inset ring-border",
              )}
              aria-hidden="true"
            >
              {item.completed ? <Check size={14} strokeWidth={2.7} /> : <Circle size={10} />}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-navy-950">{item.label}</p>
              <p className="mt-0.5 text-sm leading-5 tabular-nums text-text-secondary">{item.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
