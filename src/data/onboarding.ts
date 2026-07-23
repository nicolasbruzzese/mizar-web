import type {
  BusinessChallenge,
  BusinessStage,
  FormalizationStatus,
} from "@/types";

export interface ChoiceOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
}

export interface OnboardingStepMeta {
  eyebrow: string;
  contextTitle: string;
  contextDescription: string;
}

export const ONBOARDING_TOTAL_STEPS = 9;

export const onboardingSteps: OnboardingStepMeta[] = [
  {
    eyebrow: "Tu punto de partida",
    contextTitle: "Arranquemos por lo esencial.",
    contextDescription:
      "Conocer el nombre y la situación de tu negocio nos ayuda a hablar tu mismo idioma.",
  },
  {
    eyebrow: "Tu actividad",
    contextTitle: "Cada negocio tiene su propia lógica.",
    contextDescription:
      "Vamos a adaptar los ejemplos y las próximas acciones a tu rubro.",
  },
  {
    eyebrow: "Tu prioridad",
    contextTitle: "Primero, lo que más pesa.",
    contextDescription:
      "Tu principal dificultad va a orientar el comienzo de la hoja de ruta.",
  },
  {
    eyebrow: "Tu recorrido",
    contextTitle: "El momento importa.",
    contextDescription:
      "No necesita lo mismo un negocio que está por abrir que uno con varios años.",
  },
  {
    eyebrow: "Tu equipo",
    contextTitle: "Una guía a tu medida.",
    contextDescription:
      "El tamaño del equipo cambia las tareas, los tiempos y las decisiones cotidianas.",
  },
  {
    eyebrow: "Tu ubicación",
    contextTitle: "El contexto también cuenta.",
    contextDescription:
      "La ubicación nos permite preparar recomendaciones más cercanas a tu realidad.",
  },
  {
    eyebrow: "Tu forma de gestionar",
    contextTitle: "Ya casi terminamos.",
    contextDescription:
      "No buscamos respuestas perfectas: queremos entender cómo acompañarte mejor desde hoy.",
  },
  {
    eyebrow: "Sobre vos",
    contextTitle: "Ahora sí, conozcámonos.",
    contextDescription:
      "Tus datos personales nos permiten guardar y personalizar esta experiencia de demostración.",
  },
  {
    eyebrow: "Tu acompañamiento",
    contextTitle: "Elegí cómo querés avanzar.",
    contextDescription:
      "El estilo cambia la forma de responder, pero siempre conserva recomendaciones claras y útiles.",
  },
];

export const businessSituationOptions: ChoiceOption[] = [
  { value: "operating", label: "Ya está funcionando." },
  { value: "preparing", label: "Todavía lo estoy preparando." },
];

export const industryOptions: ChoiceOption[] = [
  { value: "gastronomy", label: "Gastronomía." },
  { value: "retail", label: "Comercio." },
  { value: "services", label: "Servicios." },
  { value: "production", label: "Producción." },
  { value: "other", label: "Otro." },
];

export const challengeOptions: ChoiceOption<BusinessChallenge>[] = [
  {
    value: "cash-flow",
    label: "Flujo de caja.",
    description: "Ordenar lo que entra, lo que sale y anticipar pagos.",
  },
  { value: "customers", label: "Conseguir clientes." },
  { value: "pricing-margins", label: "Precios y márgenes." },
  { value: "administration", label: "Administración." },
  { value: "taxes", label: "Impuestos." },
];

export const stageOptions: ChoiceOption<BusinessStage>[] = [
  { value: "idea", label: "Todavía no abrió." },
  { value: "starting", label: "Menos de un año." },
  { value: "operating", label: "Entre uno y tres años." },
  { value: "growing", label: "Más de tres años." },
];

export const teamSizeOptions: ChoiceOption[] = [
  { value: "solo", label: "Solo yo." },
  { value: "2-5", label: "De 2 a 5." },
  { value: "6-10", label: "De 6 a 10." },
  { value: "10+", label: "Más de 10." },
];

export const managementOptions: ChoiceOption[] = [
  { value: "ordered", label: "Tengo todo bastante ordenado." },
  { value: "some-records", label: "Registro algunas cosas." },
  {
    value: "hard-to-maintain",
    label: "Me cuesta mantener la información al día.",
  },
  {
    value: "reactive",
    label: "Suelo resolver los problemas cuando aparecen.",
  },
];

export const formalizationOptions: ChoiceOption<FormalizationStatus>[] = [
  { value: "yes", label: "Sí." },
  { value: "no", label: "No." },
  { value: "partial", label: "Parcialmente." },
];

export const ARGENTINA_COUNTRY = "Argentina";

export const argentinaProvinces = [
  "Buenos Aires",
  "Catamarca",
  "Chaco",
  "Chubut",
  "Ciudad Autónoma de Buenos Aires",
  "Córdoba",
  "Corrientes",
  "Entre Ríos",
  "Formosa",
  "Jujuy",
  "La Pampa",
  "La Rioja",
  "Mendoza",
  "Misiones",
  "Neuquén",
  "Río Negro",
  "Salta",
  "San Juan",
  "San Luis",
  "Santa Cruz",
  "Santa Fe",
  "Santiago del Estero",
  "Tierra del Fuego, Antártida e Islas del Atlántico Sur",
  "Tucumán",
] as const;

export function isArgentinaProvince(value: unknown): value is string {
  return (
    typeof value === "string" &&
    argentinaProvinces.some((province) => province === value)
  );
}

export function employeeCountFromRange(range: string) {
  const representativeCounts: Record<string, number> = {
    solo: 1,
    "2-5": 2,
    "6-10": 6,
    "10+": 11,
  };

  return representativeCounts[range] ?? 0;
}
