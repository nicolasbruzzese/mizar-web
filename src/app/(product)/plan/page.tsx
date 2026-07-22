import type { Metadata } from "next";

import { RoadmapPage } from "@/components/roadmap/RoadmapPage";

export const metadata: Metadata = {
  title: "Plan — Mizar",
  description: "La hoja de ruta personalizada de tu negocio.",
};

export default function PlanPage() {
  return <RoadmapPage />;
}
