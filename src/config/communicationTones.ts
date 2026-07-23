import type { CommunicationTone } from "@/types/mentor";

export type MentorFallbackStyle =
  | "reassuring"
  | "action-first"
  | "explanatory"
  | "motivating";

export interface CommunicationToneConfig {
  id: CommunicationTone;
  label: string;
  description: string;
  example: string;
  promptInstruction: string;
  fallbackStyle: MentorFallbackStyle;
}

export const DEFAULT_COMMUNICATION_TONE: CommunicationTone = "cercano";

export const communicationToneConfigs: readonly CommunicationToneConfig[] = [
  {
    id: "cercano",
    label: "Cercano",
    description: "Cálido y alentador, como un compañero de confianza.",
    example: "Vamos paso a paso. Estoy acá para ayudarte.",
    promptInstruction:
      "Usá un tono cálido, humano y alentador. Reducí la ansiedad con naturalidad y avanzá paso a paso.",
    fallbackStyle: "reassuring",
  },
  {
    id: "directo",
    label: "Directo",
    description: "Breve, claro y sin vueltas.",
    example: "Primero revisá los pagos de esta semana.",
    promptInstruction:
      "Poné la acción primero. Sé breve, concreto y evitá explicaciones que no cambien la decisión.",
    fallbackStyle: "action-first",
  },
  {
    id: "mentor",
    label: "Mentor",
    description: "Explica el porqué y te guía paso a paso.",
    example: "Veamos por qué conviene ordenar la caja primero.",
    promptInstruction:
      "Explicá brevemente el motivo, conectalo con el aprendizaje y guiá mediante una secuencia corta.",
    fallbackStyle: "explanatory",
  },
  {
    id: "impulsor",
    label: "Impulsor",
    description: "Te desafía y te ayuda a pasar a la acción.",
    example: "Hoy podés dar el primer paso: registrá tus gastos.",
    promptInstruction:
      "Usá un tono firme, positivo y orientado a actuar. Motivá sin agresividad, culpa ni reproches.",
    fallbackStyle: "motivating",
  },
] as const;

export const communicationToneById: Record<
  CommunicationTone,
  CommunicationToneConfig
> = Object.fromEntries(
  communicationToneConfigs.map((config) => [config.id, config]),
) as Record<CommunicationTone, CommunicationToneConfig>;

export function isCommunicationTone(value: unknown): value is CommunicationTone {
  return communicationToneConfigs.some((config) => config.id === value);
}

