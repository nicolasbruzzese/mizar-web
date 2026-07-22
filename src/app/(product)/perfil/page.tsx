import type { Metadata } from "next";

import { ProfileScreen } from "@/components/profile/ProfileScreen";

export const metadata: Metadata = {
  title: "Perfil — Mizar",
  description: "Los datos y el progreso de tu negocio.",
};

export default function ProfilePage() {
  return <ProfileScreen />;
}
