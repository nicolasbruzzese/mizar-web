import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export function Card({ className, interactive = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-surface shadow-[0_8px_30px_rgba(6,21,46,0.06)]",
        interactive &&
          "transition-[border-color,box-shadow,transform] duration-[240ms] ease-out hover:-translate-y-[3px] hover:border-teal-600/35 hover:shadow-[0_14px_36px_rgba(6,21,46,0.1)] focus-within:border-teal-600/40 focus-within:ring-3 focus-within:ring-teal-600/25 focus-within:ring-offset-2 motion-reduce:transform-none",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-5 pb-3 sm:p-6 sm:pb-3", className)} {...props} />;
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-5 pt-2 sm:p-6 sm:pt-2", className)} {...props} />;
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex items-center gap-3 border-t border-border p-5 sm:px-6", className)}
      {...props}
    />
  );
}
