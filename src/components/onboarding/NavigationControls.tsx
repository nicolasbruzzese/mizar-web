import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/Button";

interface NavigationControlsProps {
  onBack: () => void;
  onContinue: () => void;
  continueLabel?: string;
  disabled?: boolean;
  autoAdvancePending?: boolean;
}

export function NavigationControls({
  onBack,
  onContinue,
  continueLabel = "Continuar",
  disabled = false,
  autoAdvancePending = false,
}: NavigationControlsProps) {
  return (
    <div className="flex w-full items-center gap-3">
      <Button
        type="button"
        variant="ghost"
        size="lg"
        onClick={onBack}
        disabled={disabled}
        leadingIcon={<ArrowLeft aria-hidden="true" size={18} />}
        className="px-3.5 sm:px-5"
      >
        Volver
      </Button>
      <Button
        type="button"
        size="lg"
        onClick={onContinue}
        disabled={disabled}
        trailingIcon={<ArrowRight aria-hidden="true" size={18} />}
        className="min-w-0 flex-1 sm:flex-none sm:px-8"
      >
        {autoAdvancePending ? "Avanzando…" : continueLabel}
      </Button>
    </div>
  );
}
