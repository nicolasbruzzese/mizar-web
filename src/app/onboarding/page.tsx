import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Contanos sobre tu negocio — Mizar",
  description: "Configurá tu perfil para que Mizar prepare una hoja de ruta a tu medida.",
};

export default function OnboardingPage() {
  redirect("/registro");
}
