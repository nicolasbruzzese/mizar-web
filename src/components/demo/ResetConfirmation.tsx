"use client";

import { useEffect, useId, useRef } from "react";
import { AlertTriangle } from "lucide-react";

import { Button } from "@/components/ui/Button";

interface ResetConfirmationProps {
  message: string;
  onCancel: () => void;
  onConfirm: () => void;
  returnFocusId: string;
}

export function ResetConfirmation({
  message,
  onCancel,
  onConfirm,
  returnFocusId,
}: ResetConfirmationProps) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef(true);

  useEffect(() => {
    dialogRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      onCancel();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (restoreFocus.current) document.getElementById(returnFocusId)?.focus();
    };
  }, [onCancel, returnFocusId]);

  return (
    <div
      ref={dialogRef}
      role="alertdialog"
      tabIndex={-1}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className="mt-4 rounded-2xl border border-danger/30 bg-danger-soft p-4 outline-none focus-visible:ring-2 focus-visible:ring-danger-dark focus-visible:ring-offset-2"
    >
      <div className="flex items-start gap-3">
        <AlertTriangle
          aria-hidden="true"
          className="mt-0.5 size-5 shrink-0 text-danger-dark"
        />
        <div className="min-w-0">
          <p id={titleId} className="font-heading text-base font-bold text-navy-950">
            ¿Reiniciar la demo?
          </p>
          <p id={descriptionId} className="mt-1.5 text-sm leading-6 text-danger-dark">
            {message}
          </p>
        </div>
      </div>
      <div className="mt-4 grid gap-2 sm:flex sm:justify-end">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button
          type="button"
          variant="danger"
          onClick={() => {
            restoreFocus.current = false;
            onConfirm();
          }}
        >
          Sí, reiniciar
        </Button>
      </div>
    </div>
  );
}
