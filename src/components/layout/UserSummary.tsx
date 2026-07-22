"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useDemo } from "@/context/DemoContext";
import { cn } from "@/lib/utils";

interface UserSummaryProps {
  variant?: "sidebar" | "header";
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "LF";
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function UserSummary({ variant = "sidebar" }: UserSummaryProps) {
  const pathname = usePathname();
  const { registration, businessProfile } = useDemo();
  const name = registration?.name.trim() || "Lucía Fernández";
  const businessName = businessProfile.businessName.trim() || "Café";
  const businessLabel = businessName === "Café de Lucía" ? "Café" : businessName;
  const city = businessProfile.city.trim() || businessProfile.region.trim() || "Córdoba";
  const active = pathname === "/perfil";
  const isSidebar = variant === "sidebar";

  return (
    <Link
      href="/perfil"
      aria-label={`Ver perfil de ${name}`}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group flex min-w-0 items-center rounded-2xl transition-[background-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2",
        isSidebar
          ? "gap-3 px-3 py-3 text-white focus-visible:ring-offset-navy-950"
          : "gap-2.5 px-1 py-1 text-navy-900 focus-visible:ring-offset-background",
        isSidebar && (active ? "bg-white/12" : "hover:bg-white/[0.08]"),
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full border font-heading font-semibold",
          isSidebar
            ? "size-11 border-teal-500/45 bg-teal-500/15 text-sm text-teal-500"
            : "size-10 border-teal-600/25 bg-teal-50 text-xs text-teal-700",
          active && "ring-2 ring-teal-500 ring-offset-2",
          active && isSidebar && "ring-offset-navy-950",
          active && !isSidebar && "ring-offset-background",
        )}
      >
        {initials(name)}
      </span>

      <span className="min-w-0">
        <span
          className={cn(
            "block truncate text-sm font-semibold",
            isSidebar ? "text-white" : "max-w-32 text-navy-900",
          )}
        >
          {name}
        </span>
        <span
          className={cn(
            "mt-0.5 block truncate text-xs",
            isSidebar ? "text-white/60" : "max-w-32 text-text-secondary",
          )}
        >
          {businessLabel} · {city}
        </span>
      </span>
    </Link>
  );
}
