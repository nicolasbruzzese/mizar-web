import type {
  CuratedMentorFragment,
  ManagementLevel,
} from "@/types/mentor";

const ALL_LEVELS: ManagementLevel[] = [
  "inicial",
  "intermedio",
  "avanzado",
];

export const financeCuratedContent: CuratedMentorFragment[] = [
  {
    id: "cash-flow-definition",
    topic: "cash_flow",
    category: "aprendizaje",
    title: "Qué es el flujo de caja",
    content:
      "El flujo de caja ordena cuándo entra y sale dinero. No alcanza con saber cuánto se vendió: importa cuándo el dinero queda disponible y cuándo debe pagarse cada compromiso.",
    keywords: ["caja", "flujo de caja", "movimientos"],
    applicableLevels: ALL_LEVELS,
  },
  {
    id: "income-versus-collection",
    topic: "income_collection",
    category: "tecnico",
    title: "Ingreso versus cobro",
    content:
      "Una venta o ingreso puede registrarse antes de que el dinero sea cobrado. Para decidir con la caja, separá lo vendido de lo efectivamente disponible.",
    keywords: ["ingreso", "ingresos", "cobro", "cobros", "venta", "ventas"],
    applicableLevels: ALL_LEVELS,
  },
  {
    id: "expense-versus-payment",
    topic: "expense_payment",
    category: "tecnico",
    title: "Gasto versus pago",
    content:
      "El gasto refleja el consumo o compromiso; el pago indica cuándo sale el dinero. Registrar ambas fechas ayuda a anticipar descalces.",
    keywords: ["gasto", "gastos", "egreso", "egresos", "pago", "pagos"],
    applicableLevels: ALL_LEVELS,
  },
  {
    id: "weekly-record",
    topic: "weekly_records",
    category: "vital",
    title: "Registro semanal",
    content:
      "Un registro semanal simple necesita fecha, concepto, entrada o salida y monto. Empezar por los últimos siete días permite ordenar sin reconstruir todo de una vez.",
    keywords: ["registrar", "registro", "anotar", "gastos", "movimientos"],
    applicableLevels: ["inicial", "intermedio"],
  },
  {
    id: "available-balance",
    topic: "available_balance",
    category: "vital",
    title: "Saldo disponible",
    content:
      "El saldo disponible es el dinero realmente utilizable hoy. No incluye cobros pendientes ni ventas todavía no cobradas.",
    keywords: ["saldo", "disponible", "dinero hoy", "caja"],
    applicableLevels: ALL_LEVELS,
  },
  {
    id: "cash-projection",
    topic: "cash_projection",
    category: "tecnico",
    title: "Proyección de caja",
    content:
      "Una proyección compara el saldo inicial con cobros y pagos esperados por fecha. Conviene separar datos confirmados de supuestos.",
    keywords: ["proyeccion", "proyectar", "proximo mes", "escenario"],
    applicableLevels: ["intermedio", "avanzado"],
  },
  {
    id: "upcoming-payments",
    topic: "upcoming_payments",
    category: "vital",
    title: "Pagos próximos",
    content:
      "Para revisar pagos próximos, anotá monto, vencimiento y consecuencia de demorarlos. Después comparalos con el saldo disponible y los cobros confirmados.",
    keywords: ["pago", "pagos", "proveedor", "proveedores", "vencimiento", "vence"],
    applicableLevels: ALL_LEVELS,
  },
  {
    id: "personal-business-separation",
    topic: "personal_business_separation",
    category: "vital",
    title: "Separación del dinero",
    content:
      "Separar movimientos personales y del negocio permite conocer la caja real. Si se mezclan, registralos en categorías distintas antes de analizar resultados.",
    keywords: ["personal", "separar", "mezclar", "retiro", "dinero del negocio"],
    applicableLevels: ALL_LEVELS,
  },
  {
    id: "fixed-variable-expenses",
    topic: "fixed_variable_costs",
    category: "aprendizaje",
    title: "Gastos fijos y variables",
    content:
      "Los gastos fijos suelen repetirse aunque cambien las ventas; los variables acompañan la actividad. Separarlos ayuda a ver qué parte puede ajustarse.",
    keywords: ["gasto fijo", "gastos fijos", "variable", "variables", "costos"],
    applicableLevels: ALL_LEVELS,
  },
  {
    id: "due-date-priority",
    topic: "due_date_priority",
    category: "vital",
    title: "Priorización de vencimientos",
    content:
      "Priorizá vencimientos por fecha y por impacto operativo. Antes de decidir, distinguí qué pago sostiene la actividad y cuál admite una conversación o reprogramación.",
    keywords: ["priorizar", "primero", "urgente", "vencimiento", "proveedor"],
    applicableLevels: ALL_LEVELS,
  },
  {
    id: "financing-analysis",
    topic: "financing",
    category: "tecnico",
    title: "Financiamiento",
    content:
      "Antes de asumir financiamiento, proyectá cobros y pagos y evaluá capacidad de devolución, costo total y escenarios. Una decisión específica requiere revisión profesional.",
    keywords: ["financiamiento", "credito", "prestamo", "deuda", "endeudamiento"],
    applicableLevels: ALL_LEVELS,
    professionalReviewRequired: true,
  },
  {
    id: "pricing-foundation",
    topic: "pricing",
    category: "aprendizaje",
    title: "Base para revisar precios",
    content:
      "Para revisar un precio, reuní costo directo, gastos asociados y margen buscado. No ajustes sobre supuestos si todavía falta uno de esos datos.",
    keywords: ["precio", "precios", "margen", "margenes"],
    applicableLevels: ALL_LEVELS,
  },
  {
    id: "customer-action",
    topic: "customers",
    category: "aprendizaje",
    title: "Una acción comercial medible",
    content:
      "Cuando el desafío son los clientes, elegí una sola acción comercial y observá su resultado durante un período definido antes de cambiar varias cosas a la vez.",
    keywords: ["cliente", "clientes", "venta", "ventas", "conseguir clientes"],
    applicableLevels: ALL_LEVELS,
  },
  {
    id: "formalization-professional-limit",
    topic: "formalization",
    category: "vital",
    title: "Formalización y alcance",
    content:
      "Mizar puede ayudarte a ordenar actividad, ubicación y preguntas, pero los requisitos concretos de formalización deben confirmarse con un profesional competente.",
    keywords: ["formalizacion", "formalizar", "habilitacion", "legal"],
    applicableLevels: ALL_LEVELS,
    professionalReviewRequired: true,
  },
  {
    id: "tax-professional-limit",
    topic: "taxes",
    category: "vital",
    title: "Impuestos y alcance",
    content:
      "Mizar no afirma obligaciones tributarias concretas sin contenido vigente. Podés ordenar la información y preparar preguntas para confirmarlas con un contador.",
    keywords: ["impuesto", "impuestos", "tributario", "declaracion"],
    applicableLevels: ALL_LEVELS,
    professionalReviewRequired: true,
  },
  {
    id: "professional-decision-limit",
    topic: "professional_limits",
    category: "vital",
    title: "Decisiones que requieren confirmación",
    content:
      "Las decisiones legales, tributarias, laborales, contractuales, de inversión o endeudamiento específico deben confirmarse con el profesional correspondiente.",
    keywords: [
      "contrato",
      "despedir",
      "contratar",
      "inversion",
      "abogado",
      "contador",
    ],
    applicableLevels: ALL_LEVELS,
    professionalReviewRequired: true,
  },
];

