import type { Metadata } from "next";

import { TodayDashboard } from "@/components/dashboard/TodayDashboard";

export const metadata: Metadata = {
  title: "Hoy — Mizar",
  description: "Tus próximos pasos para avanzar con tu negocio.",
};

export default function TodayPage() {
  return <TodayDashboard />;
}
