import type { Metadata } from "next";

import { FinancialDiagnosticFlow } from "@/components/diagnostic/FinancialDiagnosticFlow";

export const metadata: Metadata = {
  title: "Diagnóstico financiero — Mizar",
  description: "Una orientación educativa breve para encontrar tu nivel de inicio.",
};

export default function FinancialDiagnosticPage() {
  return <FinancialDiagnosticFlow />;
}
