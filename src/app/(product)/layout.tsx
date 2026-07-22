import { AppShell } from "@/components/layout/AppShell";

export default function ProductLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <AppShell>{children}</AppShell>;
}
