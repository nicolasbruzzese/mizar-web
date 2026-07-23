import type { MentorBusinessContext } from "@/services/mentor/MentorService";
import type { CommunicationTone } from "@/types";

export const MENTOR_FALLBACK_RESPONSE =
  "Podemos revisar eso en conjunto. Contame qué dato tenés disponible y qué decisión necesitás tomar.";

function tonePrefix(firstName: string, tone: CommunicationTone) {
  const name = firstName || "Hola";

  if (tone === "directo") return `${name}:`;
  if (tone === "mentor") {
    return `${name}, te recomiendo esto porque ordenar la información te ayuda a decidir mejor.`;
  }
  if (tone === "impulsor") return `${name}, hoy es momento de avanzar.`;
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

export function createMentorFallbackResponse(context: MentorBusinessContext) {
  const challenge = context.primaryChallenge.trim().toLocaleLowerCase("es");
  const message = challenge
    ? `${MENTOR_FALLBACK_RESPONSE} Podemos empezar por tu desafío de ${challenge}.`
    : MENTOR_FALLBACK_RESPONSE;

  return applyCommunicationTone(
    message,
    context.firstName,
    context.communicationTone,
  );
}

export const mentorSuggestedQuestions = [
  "¿Cómo estoy de caja?",
  "¿Qué pago debería priorizar?",
  "¿Cómo registro mis gastos?",
] as const;

export const mentorResponseRules = [
  {
    keyword: "proveedor",
    getResponse: ({ businessName }: MentorBusinessContext) =>
      `Tenés $86.000 para pagar el jueves y cobrás $100.000 el viernes. ${businessName} queda ajustado por un día. Podés intentar adelantar un cobro o acordar el pago con el proveedor.`,
  },
  {
    keyword: "pago",
    getResponse: ({ businessName }: MentorBusinessContext) =>
      `Tenés dos pagos por revisar esta semana. Priorizá primero el que pueda afectar la operación de ${businessName} y confirmá si podés mover la fecha del otro.`,
  },
  {
    keyword: "caja",
    getResponse: () =>
      "Tu proyección de caja es positiva, pero esta semana queda ajustada entre el pago del jueves y el cobro del viernes. Conviene mirar esos dos movimientos juntos antes de decidir.",
  },
  {
    keyword: "gastos",
    getResponse: ({ businessName }: MentorBusinessContext) =>
      `Empezá registrando fecha, concepto y monto de cada gasto. Si lo hacés una vez por semana, vas a poder comparar mejor cuánto sale realmente operar ${businessName}.`,
  },
  {
    keyword: "ingresos",
    getResponse: () =>
      "Separá las ventas que ya cobraste de las que todavía están pendientes. Para la caja importa cuándo entra el dinero, no solamente cuándo hiciste la venta.",
  },
  {
    keyword: "financiamiento",
    getResponse: () =>
      "Antes de buscar financiamiento, proyectá los cobros y pagos de las próximas semanas. Así podés distinguir una falta puntual de caja de una necesidad más permanente.",
  },
] as const satisfies ReadonlyArray<{
  keyword: string;
  getResponse: (context: MentorBusinessContext) => string;
}>;
