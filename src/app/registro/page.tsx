import type { Metadata } from "next";

import { RegistrationForm } from "@/components/registration/RegistrationForm";

export const metadata: Metadata = {
  title: "Registro | Mizar",
  description: "Contanos quién sos para empezar a personalizar tu experiencia en Mizar.",
};

export default function RegistrationPage() {
  return <RegistrationForm />;
}
