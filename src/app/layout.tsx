import type { Metadata } from "next";
import { DM_Sans, Poppins } from "next/font/google";

import { DemoProvider } from "@/context/DemoContext";

import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mizar — Emprender acompañado",
  description: "Un próximo paso claro cada día para aprender, actuar y anticiparte en tu negocio.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${dmSans.variable} ${poppins.variable}`}>
      <body>
        <DemoProvider>{children}</DemoProvider>
      </body>
    </html>
  );
}
