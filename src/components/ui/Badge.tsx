import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type BadgeVariant =
  | "default"
  | "teal"
  | "success"
  | "warning"
  | "danger"
  | "neutral"
  | "proximamente";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variants: Record<BadgeVariant, string> = {
  default: "bg-teal-100 text-teal-800",
  teal: "bg-teal-100 text-teal-800",
  success: "bg-teal-700 text-white",
  warning: "bg-warning-soft text-warning-dark",
  danger: "bg-danger-soft text-danger-dark",
  neutral: "bg-background text-navy-800 ring-1 ring-inset ring-border",
  proximamente: "bg-navy-800/8 text-navy-800 ring-1 ring-inset ring-navy-800/15",
};

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-6 items-center rounded-full px-2.5 py-1 text-xs font-semibold leading-4",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
