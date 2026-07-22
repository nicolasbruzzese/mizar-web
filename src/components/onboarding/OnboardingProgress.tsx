import { ProgressBar } from "@/components/ui/ProgressBar";

interface OnboardingProgressProps {
  currentStep: number;
  totalSteps: number;
}

export function OnboardingProgress({
  currentStep,
  totalSteps,
}: OnboardingProgressProps) {
  const percentage = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className="w-full" aria-label={`Paso ${currentStep} de ${totalSteps}`}>
      <div className="mb-2 flex items-center justify-between gap-4 text-sm">
        <p className="font-semibold text-navy-900">
          Paso {currentStep} de {totalSteps}
        </p>
        <p className="font-semibold tabular-nums text-teal-700">{percentage}%</p>
      </div>
      <ProgressBar
        value={percentage}
        ariaLabel={`Progreso del onboarding: ${percentage}%`}
      />
    </div>
  );
}
