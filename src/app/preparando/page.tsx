import type { Metadata } from "next";

import { PreparingScreen } from "@/components/preparing/PreparingScreen";

export const metadata: Metadata = {
  title: "Preparando tu hoja de ruta — Mizar",
  description: "Mizar está preparando tus primeros pasos personalizados.",
};

export default function PreparingPage() {
  return <PreparingScreen />;
}
