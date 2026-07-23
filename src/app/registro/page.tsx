import type { Metadata } from "next";

import { RegistrationFlow } from "@/components/registration/RegistrationFlow";

export const metadata: Metadata = {
  title: "Registro | Mizar",
  description: "Contanos quién sos para empezar a personalizar tu experiencia en Mizar.",
};

export default function RegistrationPage() {
  return <RegistrationFlow />;
}
