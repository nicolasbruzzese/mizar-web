export const INITIAL_MENTOR_MESSAGE =
  "Hola, Lucía 👋 Tu flujo de caja mejoró este mes. ¿Revisamos juntos los pagos que vencen esta semana?";

export const MENTOR_FALLBACK_RESPONSE =
  "Podemos revisar eso juntas. Contame qué dato tenés disponible y qué decisión necesitás tomar.";

export const mentorSuggestedQuestions = [
  "¿Cómo estoy de caja?",
  "¿Qué pago debería priorizar?",
  "¿Cómo registro mis gastos?",
] as const;

export const mentorResponseRules = [
  {
    keyword: "proveedor",
    response:
      "Tenés $86.000 para pagar el jueves y cobrás $100.000 el viernes. El café queda ajustado por un día. Podés intentar adelantar un cobro o acordar el pago con el proveedor.",
  },
  {
    keyword: "pago",
    response:
      "Tenés dos pagos por revisar esta semana. Priorizá primero el que pueda afectar la operación del café y confirmá si podés mover la fecha del otro.",
  },
  {
    keyword: "caja",
    response:
      "Tu proyección de caja es positiva, pero esta semana queda ajustada entre el pago del jueves y el cobro del viernes. Conviene mirar esos dos movimientos juntos antes de decidir.",
  },
  {
    keyword: "gastos",
    response:
      "Empezá registrando fecha, concepto y monto de cada gasto. Si lo hacés una vez por semana, vas a poder comparar mejor cuánto sale realmente operar el café.",
  },
  {
    keyword: "ingresos",
    response:
      "Separá las ventas que ya cobraste de las que todavía están pendientes. Para la caja importa cuándo entra el dinero, no solamente cuándo hiciste la venta.",
  },
  {
    keyword: "financiamiento",
    response:
      "Antes de buscar financiamiento, proyectá los cobros y pagos de las próximas semanas. Así podés distinguir una falta puntual de caja de una necesidad más permanente.",
  },
] as const;
