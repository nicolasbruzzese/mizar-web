"use client";

import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useDemo } from "@/context/DemoContext";
import { cn } from "@/lib/utils";

export function ResetDemoCard({ className }: { className?: string }) {
  const router = useRouter();
  const { resetDemo } = useDemo();

  function handleReset() {
    const confirmed = window.confirm(
      "Esto borra los cambios y el progreso de esta sesión. ¿Querés reiniciar la demo?",
    );
    if (!confirmed) return;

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
          Volvé al perfil inicial de Lucía y borrá el progreso hecho durante esta sesión.
        </p>
        <Button
          type="button"
          variant="danger"
          leadingIcon={<RotateCcw aria-hidden="true" size={17} />}
          aria-describedby="reset-demo-description"
          onClick={handleReset}
          className="mt-4 w-full"
        >
          Reiniciar demo
        </Button>
      </section>
    </Card>
  );
}
