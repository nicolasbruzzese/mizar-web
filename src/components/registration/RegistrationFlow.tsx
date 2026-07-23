"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { NavigationControls } from "@/components/onboarding/NavigationControls";
import { OnboardingShell } from "@/components/onboarding/OnboardingShell";
import {
  QuestionTransition,
  type TransitionDirection,
  type TransitionPhase,
} from "@/components/onboarding/QuestionTransition";
import {
  RegistrationStepContent,
  type RegistrationDraftErrors,
} from "@/components/registration/RegistrationStepContent";
import { useDemo } from "@/context/DemoContext";
import {
  businessSituationOptions,
  challengeOptions,
  industryOptions,
  managementOptions,
  onboardingSteps,
  stageOptions,
  teamSizeOptions,
} from "@/data/onboarding";
import { REGISTRATION_TOTAL_STEPS } from "@/data/registration";
import { registrationEmailPattern } from "@/components/registration/RegistrationDataFields";
import type {
  BusinessChallenge,
  RegistrationDraft,
} from "@/types";

const BUSINESS_NAME_MAX_LENGTH = 80;

function isReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function normalizedBusinessName(value: string) {
  return value.trim().replace(/\s+/gu, " ");
}

export function RegistrationFlow() {
  const router = useRouter();
  const {
    registrationDraft,
    storageHydrated,
    startRegistration,
    updateRegistrationDraft,
    completeRegistrationFlow,
  } = useDemo();
  const [errors, setErrors] = useState<RegistrationDraftErrors>({});
  const [direction, setDirection] =
    useState<TransitionDirection>("forward");
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [autoAdvancePending, setAutoAdvancePending] = useState(false);
  const [isFinishing, setIsFinishing] = useState(false);

  const autoAdvanceTimer = useRef<number | null>(null);
  const exitTimer = useRef<number | null>(null);
  const enterTimer = useRef<number | null>(null);

  useEffect(() => {
    router.prefetch("/preparando");
  }, [router]);

  useEffect(() => {
    if (!storageHydrated || registrationDraft || isFinishing) return;
    startRegistration({ source: "direct" });
  }, [
    isFinishing,
    registrationDraft,
    startRegistration,
    storageHydrated,
  ]);

  useEffect(() => {
    return () => {
      if (autoAdvanceTimer.current !== null) {
        window.clearTimeout(autoAdvanceTimer.current);
      }
      if (exitTimer.current !== null) window.clearTimeout(exitTimer.current);
      if (enterTimer.current !== null) window.clearTimeout(enterTimer.current);
    };
  }, []);

  const cancelAutoAdvance = useCallback(() => {
    if (autoAdvanceTimer.current !== null) {
      window.clearTimeout(autoAdvanceTimer.current);
      autoAdvanceTimer.current = null;
    }
    setAutoAdvancePending(false);
  }, []);

  const focusQuestion = useCallback(() => {
    window.setTimeout(() => {
      document.getElementById("registration-question-title")?.focus({
        preventScroll: true,
      });
    }, 0);
  }, []);

  const moveToStep = useCallback(
    (nextStep: number, nextDirection: TransitionDirection) => {
      if (exitTimer.current !== null) window.clearTimeout(exitTimer.current);
      if (enterTimer.current !== null) window.clearTimeout(enterTimer.current);
      cancelAutoAdvance();
      setDirection(nextDirection);

      if (isReducedMotion()) {
        updateRegistrationDraft({ currentStep: nextStep });
        setPhase("idle");
        focusQuestion();
        return;
      }

      setPhase("exiting");
      exitTimer.current = window.setTimeout(() => {
        updateRegistrationDraft({ currentStep: nextStep });
        setPhase("entering");
        focusQuestion();
        enterTimer.current = window.setTimeout(() => setPhase("idle"), 230);
      }, 170);
    },
    [cancelAutoAdvance, focusQuestion, updateRegistrationDraft],
  );

  const setDraftField = useCallback(
    <K extends keyof RegistrationDraft>(
      field: K,
      value: RegistrationDraft[K],
    ) => {
      cancelAutoAdvance();
      updateRegistrationDraft({ [field]: value });
      setErrors((current) => ({ ...current, [field]: undefined }));
    },
    [cancelAutoAdvance, updateRegistrationDraft],
  );

  const selectWithOptionalAdvance = useCallback(
    <K extends keyof RegistrationDraft>(
      field: K,
      value: RegistrationDraft[K],
      shouldAdvance: boolean,
    ) => {
      if (!registrationDraft) return;
      cancelAutoAdvance();
      updateRegistrationDraft({ [field]: value });
      setErrors((current) => ({ ...current, [field]: undefined }));

      if (shouldAdvance) {
        setAutoAdvancePending(true);
        autoAdvanceTimer.current = window.setTimeout(() => {
          setAutoAdvancePending(false);
          moveToStep(registrationDraft.currentStep + 1, "forward");
        }, isReducedMotion() ? 0 : 350);
      }
    },
    [
      cancelAutoAdvance,
      moveToStep,
      registrationDraft,
      updateRegistrationDraft,
    ],
  );

  const toggleChallenge = useCallback(
    (challenge: BusinessChallenge, selected: boolean) => {
      cancelAutoAdvance();
      updateRegistrationDraft((current) => {
        const mainChallenges = selected
          ? [...new Set([...current.mainChallenges, challenge])]
          : current.mainChallenges.filter((item) => item !== challenge);
        return { ...current, mainChallenges };
      });
      setErrors((current) => ({ ...current, mainChallenges: undefined }));
    },
    [cancelAutoAdvance, updateRegistrationDraft],
  );

  const validateCurrentStep = useCallback(() => {
    if (!registrationDraft) {
      return { nextErrors: {}, focusId: "" };
    }

    const draft = registrationDraft;
    const currentStep = draft.currentStep;
    const nextErrors: RegistrationDraftErrors = {};
    let focusId = "";

    if (currentStep === 1) {
      const businessName = normalizedBusinessName(draft.businessName);
      if (businessName.length < 2) {
        nextErrors.businessName = "Ingresá el nombre de tu negocio.";
        focusId = "businessName";
      } else if (businessName.length > BUSINESS_NAME_MAX_LENGTH) {
        nextErrors.businessName =
          "El nombre puede tener hasta 80 caracteres.";
        focusId = "businessName";
      }
      if (!draft.businessSituation) {
        nextErrors.businessSituation = "Contanos en qué situación está.";
        if (!focusId) focusId = "business-situation-group";
      }
    }

    if (currentStep === 2) {
      if (!draft.industry) {
        nextErrors.industry =
          "Elegí el rubro que mejor representa a tu negocio.";
        focusId = "industry-group";
      } else if (
        draft.industry === "other" &&
        draft.otherIndustry.trim().length < 2
      ) {
        nextErrors.otherIndustry =
          "Contanos brevemente a qué se dedica.";
        focusId = "otherIndustry";
      }
    }

    if (currentStep === 3 && draft.mainChallenges.length === 0) {
      nextErrors.mainChallenges =
        "Elegí al menos una opción para continuar.";
      focusId = "challenge-group";
    }

    if (currentStep === 4 && !draft.stage) {
      nextErrors.stage =
        "Elegí el momento que mejor describe a tu negocio.";
      focusId = "stage-group";
    }

    if (currentStep === 5 && !draft.employeeRange) {
      nextErrors.employeeRange =
        "Elegí cuántas personas forman parte del negocio.";
      focusId = "team-group";
    }

    if (currentStep === 6 && !draft.region) {
      nextErrors.region =
        "Elegí la provincia donde funciona tu negocio.";
      focusId = "region";
    }

    if (currentStep === 7) {
      if (!draft.managementConfidence) {
        nextErrors.managementConfidence =
          "Elegí la opción que más se acerca a tu día a día.";
        focusId = "management-group";
      }
      if (!draft.formalizationStatus) {
        nextErrors.formalizationStatus =
          "Indicá si tu negocio está formalizado.";
        if (!focusId) focusId = "formalization-group";
      }
    }

    if (currentStep === 8) {
      if (draft.fullName.trim().length < 2) {
        nextErrors.fullName =
          "Ingresá tu nombre completo para que podamos acompañarte.";
        focusId = "fullName";
      }
      if (!registrationEmailPattern.test(draft.email.trim())) {
        nextErrors.email =
          "Ingresá un correo válido, por ejemplo nombre@correo.com.";
        if (!focusId) focusId = "email";
      }
      if (!draft.acceptedTerms) {
        nextErrors.acceptedTerms =
          "Necesitamos tu aceptación para personalizar la experiencia.";
        if (!focusId) focusId = "acceptedTerms";
      }
    }

    if (currentStep === 9 && !draft.communicationTone) {
      nextErrors.communicationTone =
        "Elegí cómo querés que Mizar te acompañe.";
      focusId = "communicationTone-cercano";
    }

    return { nextErrors, focusId };
  }, [registrationDraft]);

  const handleContinue = useCallback(() => {
    if (
      !registrationDraft ||
      phase !== "idle" ||
      isFinishing
    ) {
      return;
    }

    cancelAutoAdvance();
    const { nextErrors, focusId } = validateCurrentStep();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      window.requestAnimationFrame(() =>
        document.getElementById(focusId)?.focus(),
      );
      return;
    }

    if (registrationDraft.currentStep === 1) {
      updateRegistrationDraft({
        businessName: normalizedBusinessName(
          registrationDraft.businessName,
        ),
      });
    }

    if (registrationDraft.currentStep < REGISTRATION_TOTAL_STEPS) {
      moveToStep(registrationDraft.currentStep + 1, "forward");
      return;
    }

    setIsFinishing(true);
    setDirection("forward");
    setPhase("exiting");
    completeRegistrationFlow(registrationDraft);
    exitTimer.current = window.setTimeout(
      () => router.push("/preparando"),
      isReducedMotion() ? 0 : 180,
    );
  }, [
    cancelAutoAdvance,
    completeRegistrationFlow,
    isFinishing,
    moveToStep,
    phase,
    registrationDraft,
    router,
    updateRegistrationDraft,
    validateCurrentStep,
  ]);

  const handleBack = useCallback(() => {
    if (
      !registrationDraft ||
      phase !== "idle" ||
      isFinishing
    ) {
      return;
    }

    cancelAutoAdvance();
    if (registrationDraft.currentStep === 1) {
      router.push("/");
      return;
    }

    setErrors({});
    moveToStep(registrationDraft.currentStep - 1, "backward");
  }, [
    cancelAutoAdvance,
    isFinishing,
    moveToStep,
    phase,
    registrationDraft,
    router,
  ]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (!registrationDraft || event.key === "Escape") return;

      const target = event.target as HTMLElement | null;
      const tagName = target?.tagName;
      const inputType =
        target instanceof HTMLInputElement ? target.type : "";
      const isTextControl =
        tagName === "TEXTAREA" ||
        (tagName === "INPUT" &&
          ["text", "email", "search", "tel", "url"].includes(inputType));
      const isNativeControl =
        tagName === "INPUT" ||
        tagName === "TEXTAREA" ||
        tagName === "SELECT" ||
        tagName === "BUTTON" ||
        tagName === "A";

      if (event.key === "ArrowLeft" && !isNativeControl) {
        event.preventDefault();
        handleBack();
        return;
      }

      if (event.key === "Enter" && (isTextControl || !isNativeControl)) {
        event.preventDefault();
        handleContinue();
        return;
      }

      if (
        isTextControl ||
        tagName === "SELECT" ||
        tagName === "BUTTON" ||
        tagName === "A" ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      ) {
        return;
      }

      const optionIndex = Number(event.key) - 1;
      if (optionIndex < 0 || optionIndex > 4) return;
      const currentStep = registrationDraft.currentStep;

      if (currentStep === 1 && businessSituationOptions[optionIndex]) {
        selectWithOptionalAdvance(
          "businessSituation",
          businessSituationOptions[optionIndex].value,
          false,
        );
      } else if (currentStep === 2 && industryOptions[optionIndex]) {
        const value = industryOptions[optionIndex].value;
        selectWithOptionalAdvance("industry", value, value !== "other");
      } else if (currentStep === 3 && challengeOptions[optionIndex]) {
        const challenge = challengeOptions[optionIndex].value;
        toggleChallenge(
          challenge,
          !registrationDraft.mainChallenges.includes(challenge),
        );
      } else if (currentStep === 4 && stageOptions[optionIndex]) {
        selectWithOptionalAdvance(
          "stage",
          stageOptions[optionIndex].value,
          true,
        );
      } else if (currentStep === 5 && teamSizeOptions[optionIndex]) {
        selectWithOptionalAdvance(
          "employeeRange",
          teamSizeOptions[optionIndex].value,
          true,
        );
      } else if (currentStep === 7 && managementOptions[optionIndex]) {
        selectWithOptionalAdvance(
          "managementConfidence",
          managementOptions[optionIndex].value,
          false,
        );
      } else {
        return;
      }

      event.preventDefault();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    handleBack,
    handleContinue,
    registrationDraft,
    selectWithOptionalAdvance,
    toggleChallenge,
  ]);

  if (!storageHydrated || !registrationDraft) {
    return (
      <main className="flex min-h-svh items-center justify-center bg-background px-5">
        <p role="status" className="text-sm font-semibold text-text-secondary">
          Preparando el registro…
        </p>
      </main>
    );
  }

  const currentStep = registrationDraft.currentStep;
  const context = onboardingSteps[currentStep - 1];
  const continueDisabled =
    phase !== "idle" ||
    isFinishing ||
    autoAdvancePending ||
    (currentStep === 3 && registrationDraft.mainChallenges.length === 0);

  return (
    <OnboardingShell
      currentStep={currentStep}
      totalSteps={REGISTRATION_TOTAL_STEPS}
      context={context}
      controls={
        <NavigationControls
          onBack={handleBack}
          onContinue={handleContinue}
          continueLabel={
            currentStep === REGISTRATION_TOTAL_STEPS
              ? "Crear mi hoja de ruta"
              : "Continuar"
          }
          disabled={continueDisabled}
          autoAdvancePending={autoAdvancePending}
        />
      }
    >
      <QuestionTransition direction={direction} phase={phase}>
        <RegistrationStepContent
          currentStep={currentStep}
          draft={registrationDraft}
          errors={errors}
          onFieldChange={setDraftField}
          onSingleSelect={selectWithOptionalAdvance}
          onToggleChallenge={toggleChallenge}
        />
      </QuestionTransition>
    </OnboardingShell>
  );
}
