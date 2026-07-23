"use client";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { useStartRegistration } from "@/hooks/useStartRegistration";
import type { RegistrationEntrySource } from "@/types";

interface RegistrationStartButtonProps {
  source: RegistrationEntrySource;
  children: string;
  className?: string;
}

export function RegistrationStartButton({
  source,
  children,
  className,
}: RegistrationStartButtonProps) {
  const startRegistration = useStartRegistration();

  return (
    <Button
      type="button"
      size="lg"
      className={className}
      trailingIcon={<ArrowRight aria-hidden="true" size={18} />}
      onClick={() => startRegistration({ source })}
    >
      {children}
    </Button>
  );
}
