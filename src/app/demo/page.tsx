import type { Metadata } from "next";

import { DemoControl } from "@/components/demo/DemoControl";

export const metadata: Metadata = {
  title: "Control de demo — Mizar",
  description: "Accesos directos para presentar el prototipo navegable de Mizar.",
};

export default function DemoPage() {
  return <DemoControl />;
}
