"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  appNavigation,
  isNavigationItemActive,
} from "@/components/layout/navigation";
import { cn } from "@/lib/utils";

export function MobileBottomNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación principal móvil"
      className="safe-area-bottom fixed inset-x-0 bottom-0 z-40 border-t border-border/90 bg-surface/95 px-2 pt-1.5 shadow-[0_-8px_28px_rgba(6,21,46,0.07)] backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto grid max-w-[680px] grid-cols-4">
        {appNavigation.map((item) => {
          const active = isNavigationItemActive(pathname, item);
          const Icon = item.icon;

          return (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                aria-label={item.label}
                className={cn(
                  "relative flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 text-[0.6875rem] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1",
                  active
                    ? "text-teal-700"
                    : "text-text-secondary hover:bg-teal-50 hover:text-navy-900",
                )}
              >
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute -top-1.5 h-1 w-8 rounded-b-full bg-teal-600"
                  />
                ) : null}
                <Icon aria-hidden="true" size={21} strokeWidth={active ? 2.5 : 2} />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
