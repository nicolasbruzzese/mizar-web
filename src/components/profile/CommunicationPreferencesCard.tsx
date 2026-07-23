"use client";

import { useState } from "react";
import { MessageCircleMore } from "lucide-react";

import { CommunicationToneSelector } from "@/components/communication/CommunicationToneSelector";
import { Card } from "@/components/ui/Card";
import { useDemo } from "@/context/DemoContext";
import { communicationToneOptions } from "@/data/communicationTones";
import { cn } from "@/lib/utils";
import type { CommunicationTone } from "@/types";

export function CommunicationPreferencesCard({
  className,
}: {
  className?: string;
}) {
  const { communicationTone, updateCommunicationTone } = useDemo();
  const [announcement, setAnnouncement] = useState("");

  function handleChange(tone: CommunicationTone) {
    updateCommunicationTone(tone);
    const label =
      communicationToneOptions.find((option) => option.value === tone)?.label ??
      tone;
    setAnnouncement(
      `Tono ${label} seleccionado. Se aplicará desde el próximo mensaje.`,
    );
  }

  return (
    <Card className={cn("min-w-0 overflow-hidden", className)}>
      <section aria-labelledby="communication-preferences-title">
        <div className="border-b border-border px-5 py-5 sm:px-6 sm:py-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                Preferencia
              </p>
              <h2
                id="communication-preferences-title"
                className="mt-1.5 font-heading text-xl font-bold text-navy-950 sm:text-2xl"
              >
                Cómo te acompaña Mizar
              </h2>
            </div>
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/20"
            >
              <MessageCircleMore size={21} />
            </span>
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">
            Elegí el estilo que te resulte más útil. El cambio se aplica a la
            próxima respuesta y conserva tu conversación.
          </p>
        </div>

        <div className="p-5 sm:p-6">
          <CommunicationToneSelector
            name="profileCommunicationTone"
            value={communicationTone}
            onChange={handleChange}
          />
          <p
            className="mt-4 min-h-6 text-sm font-semibold text-teal-700"
            aria-live="polite"
          >
            {announcement}
          </p>
        </div>
      </section>
    </Card>
  );
}
