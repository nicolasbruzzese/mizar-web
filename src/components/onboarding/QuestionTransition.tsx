import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type TransitionDirection = "forward" | "backward";
export type TransitionPhase = "idle" | "exiting" | "entering";

interface QuestionTransitionProps {
  children: ReactNode;
  direction: TransitionDirection;
  phase: TransitionPhase;
}

export function QuestionTransition({
  children,
  direction,
  phase,
}: QuestionTransitionProps) {
  return (
    <div
      className={cn(
        "min-h-[390px] will-change-[opacity,transform] sm:min-h-[430px] lg:min-h-[500px]",
        phase === "exiting" &&
          (direction === "forward"
            ? "onboarding-exit-forward"
            : "onboarding-exit-backward"),
        phase === "entering" &&
          (direction === "forward"
            ? "onboarding-enter-forward"
            : "onboarding-enter-backward"),
      )}
    >
      {children}
    </div>
  );
}
