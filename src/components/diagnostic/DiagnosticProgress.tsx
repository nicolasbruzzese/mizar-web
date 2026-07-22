import { ProgressBar } from "@/components/ui/ProgressBar";

interface DiagnosticProgressProps {
  currentStep: number;
  totalSteps: number;
}

export function DiagnosticProgress({ currentStep, totalSteps }: DiagnosticProgressProps) {
  const percentage = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className="w-full" aria-label={`Pregunta ${currentStep} de ${totalSteps}`}>
      <div className="mb-2 flex items-center justify-between gap-4 text-sm">
        <p className="font-semibold text-navy-900">
          Pregunta {currentStep} de {totalSteps}
        </p>
        <p className="font-semibold tabular-nums text-teal-700">{percentage}%</p>
      </div>
      <ProgressBar
        value={percentage}
        ariaLabel={`Progreso del diagnóstico de finanzas: ${percentage}%`}
      />
    </div>
  );
}
