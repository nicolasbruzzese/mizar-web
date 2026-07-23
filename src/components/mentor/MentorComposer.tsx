import type { FormEvent, KeyboardEvent } from "react";
import { Send, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/Button";

interface MentorComposerProps {
  value: string;
  thinking: boolean;
  coolingDown: boolean;
  validationError: string;
  maxLength: number;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

export function MentorComposer({
  value,
  thinking,
  coolingDown,
  validationError,
  maxLength,
  onChange,
  onSubmit,
}: MentorComposerProps) {
  const canSend =
    Boolean(value.trim()) &&
    value.length <= maxLength &&
    !thinking &&
    !coolingDown;
  const showCounter = value.length >= Math.floor(maxLength * 0.8);
  const describedBy = [
    "mentor-disclaimer",
    "mentor-keyboard-hint",
    showCounter ? "mentor-character-count" : "",
    validationError ? "mentor-validation-error" : "",
  ]
    .filter(Boolean)
    .join(" ");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (canSend) onSubmit();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      if (canSend) onSubmit();
    }
  }

  return (
    <footer className="border-t border-border bg-surface px-4 pb-3 pt-2.5 sm:px-5 sm:pb-4">
      <div className="mx-auto w-full max-w-[760px]">
        <p
          id="mentor-disclaimer"
          className="mb-2 flex items-start gap-1.5 text-[0.6875rem] leading-4 text-text-secondary sm:text-xs"
        >
          <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-teal-700" aria-hidden="true" />
          Mizar brinda orientación educativa y no reemplaza asesoramiento contable, legal o financiero profesional.
        </p>
        <form onSubmit={handleSubmit} className="flex items-end gap-2">
          <label htmlFor="mentor-message" className="sr-only">
            Escribí tu mensaje
          </label>
          <textarea
            id="mentor-message"
            name="mentorMessage"
            rows={1}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Preguntale algo a Mizar…"
            maxLength={maxLength}
            aria-describedby={describedBy}
            aria-invalid={Boolean(validationError)}
            className="max-h-28 min-h-12 min-w-0 flex-1 resize-none rounded-2xl border border-border bg-background px-4 py-3 text-base leading-6 text-navy-950 outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-text-secondary/65 focus:border-teal-600 focus:ring-3 focus:ring-teal-600/15"
          />
          <Button
            type="submit"
            size="lg"
            disabled={!canSend}
            leadingIcon={<Send className="size-4" aria-hidden="true" />}
            className="px-4 sm:px-5"
          >
            Enviar
          </Button>
        </form>
        <div className="mt-1.5 flex min-h-5 items-start justify-between gap-3 text-xs">
          <p
            id="mentor-validation-error"
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="font-medium text-danger"
          >
            {validationError}
          </p>
          {showCounter ? (
            <p
              id="mentor-character-count"
              className="ml-auto shrink-0 text-text-secondary"
            >
              {value.length}/{maxLength}
            </p>
          ) : null}
        </div>
        <p id="mentor-keyboard-hint" className="sr-only">
          Enter para enviar. Shift más Enter para agregar una nueva línea.
        </p>
      </div>
    </footer>
  );
}
