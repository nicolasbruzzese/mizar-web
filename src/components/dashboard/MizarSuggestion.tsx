import { ArrowRight, Sparkles } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function MizarSuggestion() {
  return (
    <Card className="today-enter today-delay-5 border-teal-600/25 bg-teal-50 p-5 shadow-[0_10px_30px_rgba(0,158,155,0.08)] sm:p-6">
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white shadow-sm">
          <Sparkles aria-hidden="true" size={20} />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
            Sugerencia de Mizar
          </p>
          <h2 className="mt-0.5 font-heading text-lg font-semibold text-navy-950">
            Anticipate a los pagos
          </h2>
        </div>
      </div>

      <p className="mt-4 text-base leading-7 text-navy-900">
        Revisá los dos pagos antes del jueves para no quedar corta con la caja.
      </p>

      <ButtonLink
        href="/mentor"
        variant="outline"
        className="mt-5 w-full border-teal-600/35 bg-white"
        trailingIcon={<ArrowRight aria-hidden="true" size={17} />}
      >
        Hablar con el mentor
      </ButtonLink>
    </Card>
  );
}
