import type { ReactNode } from "react";

import { DesktopSidebar } from "@/components/layout/DesktopSidebar";
import { MobileBottomNavigation } from "@/components/layout/MobileBottomNavigation";
import { MobileHeader } from "@/components/layout/MobileHeader";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-svh bg-background">
      <a
        href="#app-content"
        className="pointer-events-none fixed left-4 top-3 z-[60] inline-flex min-h-11 -translate-y-[160%] items-center rounded-lg bg-navy-950 px-4 py-2.5 font-semibold text-white opacity-0 transition-[opacity,transform] duration-200 focus:pointer-events-auto focus:translate-y-0 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
      >
        Saltar al contenido
      </a>

      <DesktopSidebar />

      <div className="min-h-svh min-w-0 lg:pl-[272px]">
        <MobileHeader />
        <main
          id="app-content"
          tabIndex={-1}
          className="min-h-[calc(100svh-4rem)] pb-[calc(5.25rem+env(safe-area-inset-bottom))] outline-none lg:min-h-svh lg:pb-0"
        >
          {children}
        </main>
      </div>

      <MobileBottomNavigation />
    </div>
  );
}
