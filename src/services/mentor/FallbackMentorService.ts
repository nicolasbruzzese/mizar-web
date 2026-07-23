import { communicationToneById } from "@/config/communicationTones";
import { mentorResponseGuidelines } from "@/config/mentorGuidelines";
import { interpolateMentorTemplate } from "@/services/mentor/interpolateMentorTemplate";
import { prepareMentorInputs } from "@/services/mentor/prepareMentorInputs";
import { validateMentorResponse } from "@/services/mentor/validateMentorResponse";
import type {
  ManagementLevel,
  MentorFinancialSnapshot,
  MentorRequest,
  MentorResponseInputs,
  MentorTopic,
} from "@/types/mentor";

interface FallbackRecommendation {
  reading: string;
  action: string;
  clarifyingQuestion?: string;
  professionalLimit?: string;
}

function normalizeForMatching(message: string) {
  return message
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/gu, "");
}

function formatAmount(value: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 2,
  }).format(value);
}

function explicitFinancialDetails(snapshot?: MentorFinancialSnapshot) {
  if (!snapshot) return "";

  const details = [
    snapshot.availableCash === undefined
      ? ""
      : `caja disponible informada: ${formatAmount(snapshot.availableCash)}`,
    snapshot.upcomingPayments === undefined
      ? ""
      : `pagos próximos informados: ${formatAmount(snapshot.upcomingPayments)}`,
    snapshot.nextExpectedIncome === undefined
      ? ""
      : `próximo cobro informado: ${formatAmount(snapshot.nextExpectedIncome)}`,
  ].filter(Boolean);

  return details.length
    ? ` Con los datos que compartiste (${details.join("; ")}), compará fechas y montos sin sumar supuestos.`
    : "";
}

function topicSet(inputs: MentorResponseInputs) {
  return new Set<MentorTopic>(
    inputs.curatedContent.map(({ topic }) => topic),
  );
}

function conditionalIndustryExample(inputs: MentorResponseInputs) {
  const industry = normalizeForMatching(inputs.profile.industry ?? "");
  const businessName = normalizeForMatching(
    inputs.profile.businessName ?? "",
  );

  if (
    industry.includes("gastronom") ||
    industry.includes("caf") ||
    businessName.includes("caf")
  ) {
    return " En gastronomía, por ejemplo, podrías revisar ventas diarias o compras de insumos, solamente si corresponden a tu caso.";
  }
  if (industry.includes("comercio")) {
    return " En un comercio, por ejemplo, podrías revisar ventas y reposición de mercadería, solamente si corresponden a tu caso.";
  }
  if (industry.includes("servicio")) {
    return " En servicios, por ejemplo, podrías revisar fechas de cobro y gastos operativos, solamente si corresponden a tu caso.";
  }
  if (industry.includes("produccion")) {
    return " En producción, por ejemplo, podrías revisar cobros, insumos y pagos, solamente si corresponden a tu caso.";
  }
  return "";
}

function actionTime(inputs: MentorResponseInputs) {
  const minutes =
    inputs.profile.availableTimeMinutes ??
    mentorResponseGuidelines.defaultActionMinutes;
  return inputs.profile.availableTimeMinutes
    ? `Usá los ${minutes} minutos que indicaste`
    : `Dedicá aproximadamente ${minutes} minutos`;
}

function levelDetail(level: ManagementLevel) {
  if (level === "avanzado") {
    return "Separá datos confirmados de supuestos y observá un escenario base antes de decidir.";
  }
  if (level === "intermedio") {
    return "Compará fechas y consecuencias para entender la causa del descalce.";
  }
  return "Trabajá con pocos datos y una sola decisión por vez.";
}

function professionalLimitNeeded(
  normalizedMessage: string,
  inputs: MentorResponseInputs,
) {
  return (
    inputs.curatedContent.some(
      ({ professionalReviewRequired }) => professionalReviewRequired,
    ) ||
    [
      "impuesto",
      "tribut",
      "contrato",
      "legal",
      "desped",
      "contratar",
      "inversion",
      "prestamo",
      "credito",
      "deuda",
    ].some((term) => normalizedMessage.includes(term))
  );
}

function buildRecommendation(
  request: MentorRequest,
  inputs: MentorResponseInputs,
): FallbackRecommendation {
  const normalized = normalizeForMatching(request.message);
  const topics = topicSet(inputs);
  const completedDailyCards = new Set(
    inputs.progress.completedDailyCards ?? [],
  );
  const business = inputs.profile.businessName
    ? ` en ${inputs.profile.businessName}`
    : " en tu negocio";
  const time = actionTime(inputs);
  const knowledge = inputs.curatedContent[0]?.content;
  const professionalLimit = professionalLimitNeeded(normalized, inputs)
    ? "Puedo ayudarte a ordenar la información y preparar las preguntas, pero esta decisión conviene confirmarla con el profesional correspondiente."
    : undefined;

  if (
    topics.has("upcoming_payments") ||
    topics.has("due_date_priority") ||
    normalized.includes("proveedor") ||
    normalized.includes("pago")
  ) {
    const alreadyReviewed = completedDailyCards.has(
      "Revisá 2 pagos por vencer",
    );
    return {
      reading:
        `${knowledge ?? "Para priorizar un pago necesitás mirar vencimiento, impacto y dinero realmente disponible."}${conditionalIndustryExample(inputs)}`,
      action: alreadyReviewed
        ? `${time} a confirmar si apareció un nuevo vencimiento y actualizá sólo ese registro${business}.`
        : `${time} a anotar saldo disponible, monto, vencimiento y próximo cobro confirmado; después definí qué pago sostiene primero la operación${business}.${explicitFinancialDetails(inputs.progress.financialSnapshot)}`,
      professionalLimit,
    };
  }

  if (
    topics.has("cash_flow") ||
    topics.has("available_balance") ||
    normalized.includes("caja")
  ) {
    return {
      reading:
        `${knowledge ?? "La caja se ordena por la fecha real en que el dinero entra y sale."}${conditionalIndustryExample(inputs)}`,
      action: `${time} a listar saldo disponible, próximos pagos y cobros confirmados por fecha${business}.${explicitFinancialDetails(inputs.progress.financialSnapshot)}`,
    };
  }

  if (
    topics.has("weekly_records") ||
    topics.has("expense_payment") ||
    topics.has("fixed_variable_costs") ||
    normalized.includes("gasto")
  ) {
    const alreadyRegistered = completedDailyCards.has(
      "Registrá los gastos de la semana",
    );
    return {
      reading:
        `${knowledge ?? "Registrar fecha, concepto y monto permite separar los movimientos del negocio de los personales."}${conditionalIndustryExample(inputs)}`,
      action: alreadyRegistered
        ? `${time} a revisar si quedó algún movimiento de esta semana sin categoría; corregí solamente ese registro.`
        : `${time} a registrar los movimientos de los últimos siete días con fecha, concepto, entrada o salida y monto.`,
    };
  }

  if (
    topics.has("income_collection") ||
    normalized.includes("ingreso") ||
    normalized.includes("cobro") ||
    normalized.includes("venta")
  ) {
    return {
      reading:
        knowledge ??
        "Para decidir con la caja importa distinguir lo vendido de lo efectivamente cobrado.",
      action: `${time} a separar cobros disponibles de ventas pendientes y anotar la fecha confirmada de cada entrada.`,
    };
  }

  if (topics.has("cash_projection") || normalized.includes("proye")) {
    return {
      reading:
        knowledge ??
        "Una proyección simple ordena saldo inicial, cobros y pagos por fecha.",
      action: `${time} a armar una primera semana de proyección, separando datos confirmados de supuestos.`,
    };
  }

  if (topics.has("financing")) {
    return {
      reading:
        knowledge ??
        "El financiamiento debe evaluarse contra la capacidad de devolución y el costo total.",
      action: `${time} a proyectar cobros y pagos antes de comparar alternativas de financiamiento.`,
      professionalLimit,
    };
  }

  if (topics.has("pricing")) {
    return {
      reading:
        knowledge ??
        "Un precio necesita apoyarse en costos, gastos asociados y un margen definido.",
      action: `${time} a reunir esos tres datos para un solo producto o servicio antes de modificar el precio.`,
    };
  }

  if (topics.has("customers")) {
    return {
      reading:
        knowledge ??
        "Para conseguir clientes conviene probar una sola acción y observar su resultado.",
      action: `${time} a elegir una acción comercial concreta y definir qué señal vas a observar para evaluarla.`,
    };
  }

  if (
    topics.has("formalization") ||
    topics.has("taxes") ||
    topics.has("professional_limits")
  ) {
    return {
      reading:
        knowledge ??
        "Podemos ordenar los datos de la consulta sin afirmar requisitos específicos.",
      action: `${time} a anotar actividad, provincia y decisión pendiente para preparar una consulta profesional concreta.`,
      professionalLimit,
    };
  }

  return {
    reading:
      "Todavía falta precisar qué decisión querés resolver. No voy a completar ese dato con supuestos.",
    clarifyingQuestion: "¿Qué decisión necesitás tomar primero?",
    action: `${time} a escribir esa decisión y el dato que ya tenés disponible.`,
  };
}

function withCountryLimit(
  response: string,
  inputs: MentorResponseInputs,
) {
  if (inputs.profile.country === "Argentina") return response;
  return `Esta versión de Mizar está preparada para Argentina, así que sólo puedo darte orientación general no normativa. ${response}`;
}

function applyTone(
  request: MentorRequest,
  inputs: MentorResponseInputs,
  recommendation: FallbackRecommendation,
) {
  const tone =
    communicationToneById[inputs.profile.communicationTone].fallbackStyle;
  const firstName =
    request.history.length === 0 ? inputs.profile.firstName : undefined;
  const nameLead = firstName ? `${firstName}, ` : "";
  const depth = levelDetail(inputs.managementLevel);
  const question = recommendation.clarifyingQuestion
    ? ` ${recommendation.clarifyingQuestion}`
    : "";
  const limit = recommendation.professionalLimit
    ? ` ${recommendation.professionalLimit}`
    : "";

  if (tone === "action-first") {
    return `${firstName ? `${firstName}: ` : ""}${recommendation.action} ${recommendation.reading} ${depth}${question}${limit} Empezá por esa acción ahora.`;
  }
  if (tone === "explanatory") {
    return `${nameLead}${recommendation.reading} ${depth}${question}${limit} Tu próximo paso es este: ${recommendation.action}`;
  }
  if (tone === "motivating") {
    return `${nameLead}enfoquémonos en avanzar con una sola cosa. ${recommendation.reading} ${depth}${question}${limit} Hacé esto ahora: ${recommendation.action}`;
  }
  return `${nameLead}vamos paso a paso. ${recommendation.reading} ${depth}${question}${limit} Para avanzar sin abrumarte, ${recommendation.action}`;
}

export function getFallbackMentorResponse(
  request: MentorRequest,
  preparedInputs: MentorResponseInputs = prepareMentorInputs(request),
) {
  const recommendation = buildRecommendation(request, preparedInputs);
  const response = withCountryLimit(
    applyTone(request, preparedInputs, recommendation),
    preparedInputs,
  );
  const personalized = interpolateMentorTemplate(response, {
    primer_nombre: preparedInputs.profile.firstName,
    nombre_negocio: preparedInputs.profile.businessName,
    rubro: preparedInputs.profile.industry,
    moneda: preparedInputs.profile.currencyLabel,
    nivel: preparedInputs.managementLevel,
    etapa: preparedInputs.profile.stage,
    cantidad_empleados: preparedInputs.profile.employees,
    tiempo_disponible:
      preparedInputs.profile.availableTimeMinutes ??
      `${mentorResponseGuidelines.defaultActionMinutes} minutos`,
  });
  const validation = validateMentorResponse(personalized);

  return validation.valid
    ? validation.message
    : "Vamos a ordenar una sola cosa. Escribí qué decisión necesitás tomar y qué dato tenés disponible. Tu próximo paso es registrar esa información sin sumar supuestos.";
}
