export type FinancialDiagnosticQuestionId =
  | "recordFrequency"
  | "weeklyVisibility"
  | "moneySeparation";

export interface FinancialDiagnosticOption {
  value: string;
  label: string;
  score: number;
}

export interface FinancialDiagnosticQuestion {
  id: FinancialDiagnosticQuestionId;
  prompt: string;
  helper: string;
  options: readonly FinancialDiagnosticOption[];
}

export const FINANCIAL_DIAGNOSTIC_TOTAL_STEPS = 4;

export const financialDiagnosticQuestions: readonly FinancialDiagnosticQuestion[] = [
  {
    id: "recordFrequency",
    prompt: "¿Registrás cuánto dinero entra y sale de tu negocio?",
    helper: "Elegí la opción que más se parezca a tu rutina actual.",
    options: [
      { value: "never", label: "Nunca.", score: 0 },
      { value: "sometimes", label: "A veces.", score: 1 },
      { value: "weekly", label: "Todas las semanas.", score: 2 },
      { value: "daily", label: "Todos los días.", score: 3 },
    ],
  },
  {
    id: "weeklyVisibility",
    prompt: "¿Sabés cuánto entra y sale de tu caja cada semana?",
    helper: "No hace falta que sea perfecto: respondé según lo que podés ver hoy.",
    options: [
      { value: "memory", label: "No, lo llevo de memoria.", score: 0 },
      { value: "partial", label: "Más o menos, anoto algunas cosas.", score: 1 },
      { value: "registered", label: "Sí, lo registro cada semana.", score: 2 },
    ],
  },
  {
    id: "moneySeparation",
    prompt: "¿Separás el dinero del negocio de tus gastos personales?",
    helper: "Pensá en cómo lo manejás la mayor parte del tiempo.",
    options: [
      { value: "no", label: "No.", score: 0 },
      { value: "sometimes", label: "A veces.", score: 1 },
      { value: "yes", label: "Sí.", score: 2 },
    ],
  },
] as const;

export function scoreFinancialDiagnostic(
  answers: Record<FinancialDiagnosticQuestionId, string>,
) {
  const score = financialDiagnosticQuestions.reduce((total, question) => {
    const selected = question.options.find((option) => option.value === answers[question.id]);
    return total + (selected?.score ?? 0);
  }, 0);

  if (score <= 2) return 1;
  if (score <= 5) return 2;
  return 3;
}

export const diagnosticResultCopy: Record<number, string> = {
  1: "Estás empezando a ordenar tu caja. El recorrido va a ayudarte a registrar lo esencial paso a paso.",
  2: "Ya manejás algunos conceptos básicos, pero necesitás ordenar cómo registrás y proyectás tu caja.",
  3: "Ya tenés una base ordenada. El recorrido va a ayudarte a proyectar y anticipar decisiones.",
};
