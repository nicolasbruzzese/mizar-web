export type MentorTemplateVariable =
  | "primer_nombre"
  | "nombre_negocio"
  | "rubro"
  | "moneda"
  | "ejemplo_del_rubro"
  | "nivel"
  | "etapa"
  | "cantidad_empleados"
  | "tiempo_disponible";

export type MentorTemplateVariables = Partial<
  Record<MentorTemplateVariable, string | number>
>;

const ALLOWED_VARIABLES = new Set<MentorTemplateVariable>([
  "primer_nombre",
  "nombre_negocio",
  "rubro",
  "moneda",
  "ejemplo_del_rubro",
  "nivel",
  "etapa",
  "cantidad_empleados",
  "tiempo_disponible",
]);

const FALLBACK_VALUES: Record<MentorTemplateVariable, string> = {
  primer_nombre: "",
  nombre_negocio: "tu negocio",
  rubro: "tu actividad",
  moneda: "pesos argentinos",
  ejemplo_del_rubro: "un movimiento habitual de tu negocio",
  nivel: "inicial",
  etapa: "la etapa actual",
  cantidad_empleados: "tu equipo",
  tiempo_disponible: "10 minutos",
};

function safeValue(value: string | number | undefined) {
  if (value === undefined) return undefined;
  return String(value)
    .replace(/[{}<>]/gu, "")
    .replace(/\s+/gu, " ")
    .trim()
    .slice(0, 160);
}

export function interpolateMentorTemplate(
  template: string,
  variables: MentorTemplateVariables,
) {
  return template
    .replace(/\{([^{}]+)\}/gu, (_match, rawName: string) => {
      const name = rawName.trim() as MentorTemplateVariable;
      if (!ALLOWED_VARIABLES.has(name)) return "";
      return safeValue(variables[name]) ?? FALLBACK_VALUES[name];
    })
    .replace(/\s+([,.;:!?])/gu, "$1")
    .replace(/[ \t]{2,}/gu, " ")
    .trim();
}

