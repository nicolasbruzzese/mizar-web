import type { MentorBusinessProfileContext } from "@/types/mentor";

function normalize(value?: string) {
  return value
    ?.toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/gu, "");
}

export function buildIndustryContext(context: MentorBusinessProfileContext) {
  const industry = normalize(context.industry);
  const businessName = normalize(context.businessName);

  if (
    industry?.includes("gastronom") ||
    industry?.includes("caf") ||
    businessName?.includes("caf")
  ) {
    return "Para una cafetería o negocio gastronómico, usá ejemplos condicionales como ventas diarias, compras a proveedores, alquiler, insumos o gastos de personal. No afirmes que esos movimientos existen si no fueron informados.";
  }

  if (industry?.includes("comercio")) {
    return "Para un comercio, podés usar ejemplos condicionales de ventas, reposición de mercadería y pagos a proveedores, sin asumir que existen.";
  }

  if (industry?.includes("servicio")) {
    return "Para un negocio de servicios, podés usar ejemplos condicionales de honorarios, fechas de cobro y gastos operativos, sin asumir datos.";
  }

  if (industry?.includes("produccion")) {
    return "Para producción, podés usar ejemplos condicionales de insumos, tiempos de fabricación, ventas y pagos, sin asumir datos.";
  }

  return undefined;
}

