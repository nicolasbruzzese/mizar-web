import type { CommunicationTone } from "@/types";
import { communicationToneById } from "@/config/communicationTones";

function tonePrefix(firstName: string, tone: CommunicationTone) {
  const name = firstName || "Hola";
  const style = communicationToneById[tone].fallbackStyle;

  if (style === "action-first") return `${name}:`;
  if (style === "explanatory") {
    return `${name}, te recomiendo esto porque ordenar la información te ayuda a decidir mejor.`;
  }
  if (style === "motivating") return `${name}, hoy es momento de avanzar.`;
  return `${name}, vamos paso a paso.`;
}

export function applyCommunicationTone(
  message: string,
  firstName: string,
  tone: CommunicationTone,
) {
  return `${tonePrefix(firstName, tone)} ${message}`;
}

export function createMentorWelcomeMessage(
  firstName: string,
  tone: CommunicationTone,
) {
  return applyCommunicationTone(
    "Tu flujo de caja mejoró este mes. ¿Revisamos los pagos que vencen esta semana?",
    firstName,
    tone,
  );
}

export const mentorSuggestedQuestions = [
  "¿Cómo estoy de caja?",
  "¿Qué pago debería priorizar?",
  "¿Cómo registro mis gastos?",
] as const;
