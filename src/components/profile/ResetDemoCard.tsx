"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

import { ResetConfirmation } from "@/components/demo/ResetConfirmation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useDemo } from "@/context/DemoContext";
import { cn } from "@/lib/utils";

export function ResetDemoCard({ className }: { className?: string }) {
  const router = useRouter();
  const { resetDemo } = useDemo();
  const [confirming, setConfirming] = useState(false);
  const cancelReset = useCallback(() => setConfirming(false), []);

  function handleReset() {
    resetDemo();
    router.replace("/");
  }

  return (
    <Card
      className={cn(
        "min-w-0 border-danger/25 bg-danger-soft shadow-none p-5 sm:p-6",
        className,
      )}
    >
      <section aria-labelledby="reset-demo-title">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-danger-dark">
              Zona de riesgo
            </p>
            <h2
              id="reset-demo-title"
              className="mt-1.5 font-heading text-lg font-bold text-navy-950"
            >
              Reiniciar la experiencia
            </h2>
          </div>
          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-surface text-danger-dark ring-1 ring-inset ring-danger/25"
          >
            <AlertTriangle size={21} />
          </span>
        </div>
        <p
          id="reset-demo-description"
          className="mt-2 max-w-md text-sm leading-6 text-text-secondary"
        >
          Volvé al perfil inicial de demostración y borrá el progreso hecho
          durante esta sesión.
        </p>
        {confirming ? (
          <ResetConfirmation
            message="Se borrarán los cambios y el progreso de esta sesión."
            onCancel={cancelReset}
            onConfirm={handleReset}
            returnFocusId="profile-reset-demo-trigger"
          />
        ) : null}
        <Button
          id="profile-reset-demo-trigger"
          type="button"
          variant="danger"
          leadingIcon={<RotateCcw aria-hidden="true" size={17} />}
          aria-describedby="reset-demo-description"
          onClick={() => setConfirming(true)}
          className="mt-4 w-full sm:w-auto"
          hidden={confirming}
        >
          Reiniciar demo
        </Button>
      </section>
    </Card>
  );
}
