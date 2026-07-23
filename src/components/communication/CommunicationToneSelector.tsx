"use client";

import {
  Check,
  Compass,
  HeartHandshake,
  Rocket,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { communicationToneOptions } from "@/data/communicationTones";
import { cn } from "@/lib/utils";
import type { CommunicationTone } from "@/types";

interface CommunicationToneSelectorProps {
  value: CommunicationTone;
  onChange: (tone: CommunicationTone) => void;
  name?: string;
  disabled?: boolean;
  className?: string;
  showExamples?: boolean;
  compact?: boolean;
}

const toneIcons: Record<CommunicationTone, LucideIcon> = {
  cercano: HeartHandshake,
  directo: Zap,
  mentor: Compass,
  impulsor: Rocket,
};

export function CommunicationToneSelector({
  value,
  onChange,
  name = "communicationTone",
  disabled = false,
  className,
  showExamples = true,
  compact = false,
}: CommunicationToneSelectorProps) {
  return (
    <fieldset className={className}>
      <legend className="sr-only">Tono de comunicación de Mizar</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {communicationToneOptions.map((option) => {
          const selected = value === option.value;
          const Icon = toneIcons[option.value];
          const descriptionId = `${name}-${option.value}-description`;
          const exampleId = `${name}-${option.value}-example`;

          return (
            <label
              key={option.value}
              className={cn(
                "group relative flex min-h-44 cursor-pointer flex-col rounded-2xl border bg-surface p-4 shadow-[0_3px_12px_rgba(6,21,46,0.035)] transition-[border-color,background-color,box-shadow,transform] duration-[220ms] ease-out hover:-translate-y-0.5 hover:border-teal-600/55 hover:shadow-[0_8px_24px_rgba(6,21,46,0.08)] focus-within:outline-none focus-within:ring-3 focus-within:ring-teal-600/25 focus-within:ring-offset-2 motion-reduce:transform-none",
                compact && "min-h-36",
                selected &&
                  "border-teal-600 bg-teal-50 shadow-[0_6px_20px_rgba(0,158,155,0.11)]",
                disabled && "cursor-not-allowed opacity-65 hover:translate-y-0",
              )}
            >
              <input
                id={`${name}-${option.value}`}
                type="radio"
                name={name}
                value={option.value}
                checked={selected}
                disabled={disabled}
                onChange={() => onChange(option.value)}
                aria-describedby={
                  showExamples
                    ? `${descriptionId} ${exampleId}`
                    : descriptionId
                }
                className="sr-only"
              />

              <span className="flex items-start justify-between gap-3">
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-11 items-center justify-center rounded-xl bg-background text-navy-800 ring-1 ring-inset ring-border transition-colors",
                    selected && "bg-teal-600 text-white ring-teal-600",
                  )}
                >
                  <Icon size={21} />
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-6 items-center justify-center rounded-full border border-border bg-surface text-transparent transition-colors",
                    selected && "border-teal-600 bg-teal-600 text-white",
                  )}
                >
                  <Check size={14} strokeWidth={3} />
                </span>
              </span>

              <span className="mt-3 block font-heading text-lg font-bold text-navy-950">
                {option.label}
              </span>
              <span
                id={descriptionId}
                className="mt-1 block text-sm leading-5 text-text-secondary"
              >
                {option.description}
              </span>
              {showExamples ? (
                <span
                  id={exampleId}
                  className="mt-3 block border-t border-border/80 pt-3 text-sm font-medium leading-5 text-navy-900"
                >
                  “{option.example}”
                </span>
              ) : null}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
