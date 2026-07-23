import type { CommunicationTone } from "@/types";

export interface CommunicationToneOption {
  value: CommunicationTone;
  label: string;
  description: string;
  example: string;
}

export const DEFAULT_COMMUNICATION_TONE: CommunicationTone = "cercano";

export const communicationToneOptions: CommunicationToneOption[] = [
  {
    value: "cercano",
    label: "Cercano",
    description: "Cálido y alentador, como un compañero de confianza.",
    example: "Vamos paso a paso. Estoy acá para ayudarte.",
  },
  {
    value: "directo",
    label: "Directo",
    description: "Breve, claro y sin vueltas.",
    example: "Primero revisá los pagos de esta semana.",
  },
  {
    value: "mentor",
    label: "Mentor",
    description: "Explica el porqué y te guía paso a paso.",
    example: "Veamos por qué conviene ordenar la caja primero.",
  },
  {
    value: "impulsor",
    label: "Impulsor",
    description: "Te desafía y te ayuda a pasar a la acción.",
    example: "Hoy podés dar el primer paso: registrá tus gastos.",
  },
];

export function isCommunicationTone(value: unknown): value is CommunicationTone {
  return communicationToneOptions.some((option) => option.value === value);
}
