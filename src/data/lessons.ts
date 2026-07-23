export interface LessonExample {
  income: number;
  expenses: number;
  balance: number;
}

export interface LessonData {
  id: string;
  slug: string;
  position: number;
  totalLessons: number;
  title: string;
  duration: string;
  module: string;
  adaptation: string;
  explanation: string;
  example: LessonExample;
  applicationTitle: string;
  applicationText: string;
}

export const cashFlowLesson: LessonData = {
  id: "flujo-de-caja",
  slug: "flujo-de-caja",
  position: 3,
  totalLessons: 7,
  title: "Cómo leer tu flujo de caja",
  duration: "6 min",
  module: "Finanzas y flujo de caja",
  adaptation: "Adaptada a tu negocio",
  explanation:
    "Tu flujo de caja es la película de lo que entra y sale del negocio cada semana. No mires solamente lo que vendés: mirá cuándo tenés el dinero disponible.",
  example: {
    income: 128400,
    expenses: 96200,
    balance: 32200,
  },
  applicationTitle: "Aplicalo ahora",
  applicationText:
    "Anotá los ingresos y egresos de esta semana en tu negocio. Con eso Mizar arma tu primer flujo.",
};

const lessonsBySlug: Record<string, LessonData> = {
  [cashFlowLesson.slug]: cashFlowLesson,
};

export function getLessonBySlug(slug: string) {
  return lessonsBySlug[slug];
}

export function lessonTitleFromSlug(slug: string) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
    .join(" ");
}
