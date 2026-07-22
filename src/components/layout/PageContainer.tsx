import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

interface PageContainerProps extends HTMLAttributes<HTMLDivElement> {
  fullBleedMobile?: boolean;
  width?: "default" | "reading";
}

export function PageContainer({
  className,
  fullBleedMobile = false,
  width = "default",
  ...props
}: PageContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full",
        width === "reading" ? "max-w-[760px]" : "max-w-[1180px]",
        fullBleedMobile
          ? "px-0 py-0 md:px-8 md:py-8 lg:px-10 lg:py-10"
          : "px-5 py-6 sm:px-6 sm:py-8 md:px-8 lg:px-10 lg:py-10",
        className,
      )}
      {...props}
    />
  );
}
