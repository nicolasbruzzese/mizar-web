import {
  GraduationCap,
  House,
  Map,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";

export interface AppNavigationItem {
  id: "today" | "plan" | "learn" | "mentor";
  label: string;
  href: string;
  icon: LucideIcon;
}

export const appNavigation: AppNavigationItem[] = [
  { id: "today", label: "Hoy", href: "/hoy", icon: House },
  { id: "plan", label: "Plan", href: "/plan", icon: Map },
  {
    id: "learn",
    label: "Aprender",
    href: "/leccion/flujo-de-caja",
    icon: GraduationCap,
  },
  { id: "mentor", label: "Mentor", href: "/mentor", icon: MessageCircle },
];

export function isNavigationItemActive(
  pathname: string,
  item: AppNavigationItem,
) {
  if (item.id === "today") return pathname === "/hoy";
  if (item.id === "plan") {
    return pathname === "/plan" || pathname.startsWith("/diagnostico/");
  }
  if (item.id === "learn") return pathname.startsWith("/leccion/");
  return pathname === "/mentor" || pathname.startsWith("/mentor/");
}
