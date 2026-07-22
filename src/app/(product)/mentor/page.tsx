import type { Metadata } from "next";

import { MentorChat } from "@/components/mentor/MentorChat";

export const metadata: Metadata = {
  title: "Mentor Mizar",
  description: "Un espacio para conversar sobre tu negocio con contexto.",
};

export default function MentorPage() {
  return <MentorChat />;
}
