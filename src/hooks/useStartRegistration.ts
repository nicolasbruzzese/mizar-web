"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect } from "react";

import { useDemo } from "@/context/DemoContext";
import type { RegistrationEntrySource } from "@/types";

interface StartRegistrationOptions {
  source: RegistrationEntrySource;
  businessName?: string;
}

export function useStartRegistration() {
  const router = useRouter();
  const { startRegistration: initializeRegistration } = useDemo();

  useEffect(() => {
    router.prefetch("/registro");
  }, [router]);

  return useCallback(
    (options: StartRegistrationOptions) => {
      initializeRegistration(options);
      router.push("/registro");
    },
    [initializeRegistration, router],
  );
}
