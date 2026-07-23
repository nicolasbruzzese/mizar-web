"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { RotateCcw } from "lucide-react";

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
    <Card className={cn("min-w-0 border-danger/25 p-5 shadow-none sm:p-6", className)}>
      <section aria-labelledby="reset-demo-title">
        <h2 id="reset-demo-title" className="font-heading text-lg font-bold text-navy-950">
          Reiniciar la experiencia
        </h2>
        <p id="reset-demo-description" className="mt-2 text-sm leading-6 text-text-secondary">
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
          className="mt-4 w-full"
          hidden={confirming}
        >
          Reiniciar demo
        </Button>
      </section>
    </Card>
  );
}
