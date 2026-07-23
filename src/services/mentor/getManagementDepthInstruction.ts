import { managementDepthGuidelines } from "@/config/mentorGuidelines";
import type { ManagementLevel } from "@/types/mentor";

const INITIAL_PERCEPTIONS = new Set([
  "Me cuesta mantener la información al día",
  "Suelo resolver los problemas cuando aparecen",
]);

const ADVANCED_PERCEPTIONS = new Set(["Tengo todo bastante ordenado"]);

export function getManagementLevel(
  assignedLevel?: number,
  managementPerception?: string,
): ManagementLevel {
  if (assignedLevel !== undefined) {
    if (assignedLevel >= 4) return "avanzado";
    if (assignedLevel >= 3) return "intermedio";
    return "inicial";
  }

  if (managementPerception) {
    if (ADVANCED_PERCEPTIONS.has(managementPerception)) return "avanzado";
    if (INITIAL_PERCEPTIONS.has(managementPerception)) return "inicial";
    if (managementPerception === "Registro algunas cosas") return "intermedio";
  }

  return "inicial";
}

export function getManagementDepthInstruction(level: ManagementLevel) {
  return managementDepthGuidelines[level].join(" ");
}

