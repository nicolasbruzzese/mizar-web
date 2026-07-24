"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  appNavigation,
  isNavigationItemActive,
} from "@/components/layout/navigation";
import { UserSummary } from "@/components/layout/UserSummary";
import { cn } from "@/lib/utils";

export function DesktopSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[272px] flex-col overflow-y-auto bg-navy-950 px-5 py-7 text-white lg:flex">
      <Link
        href="/hoy"
        aria-label="Mizar, ir a Hoy"
        className="w-fit rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-4 focus-visible:ring-offset-navy-950"
      >
        <Image
          src="/brand/mizar-logo-white.png.png"
          alt="Mizar"
          width={1583}
          height={489}
          priority
          className="h-auto w-[132px]"
        />
      </Link>

      <nav aria-label="Navegación principal" className="my-auto py-10">
        <ul className="space-y-2">
          {appNavigation.map((item) => {
            const active = isNavigationItemActive(pathname, item);
            const Icon = item.icon;

            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative flex min-h-12 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-[background-color,color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950",
                    active
                      ? "bg-white/12 text-white"
                      : "text-white/68 hover:bg-white/[0.08] hover:text-white",
                  )}
                >
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute -left-1 h-6 w-1 rounded-full bg-teal-500"
                    />
                  ) : null}
                  <Icon
                    aria-hidden="true"
                    size={20}
                    className={cn(
                      "transition-colors duration-200",
                      active ? "text-teal-500" : "text-white/55 group-hover:text-white/80",
                    )}
                  />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-white/10 pt-4">
        <UserSummary />
      </div>
    </aside>
  );
}
