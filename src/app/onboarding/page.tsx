import type { Metadata } from "next";

import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";

export const metadata: Metadata = {
  title: "Contanos sobre tu negocio — Mizar",
  description: "Configurá tu perfil para que Mizar prepare una hoja de ruta a tu medida.",
};

export default function OnboardingPage() {
  return <OnboardingFlow />;
}
