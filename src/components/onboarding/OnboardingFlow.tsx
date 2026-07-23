"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { ChoiceCard } from "@/components/onboarding/ChoiceCard";
import { LocationQuestion } from "@/components/onboarding/LocationQuestion";
import { NavigationControls } from "@/components/onboarding/NavigationControls";
import { OnboardingShell } from "@/components/onboarding/OnboardingShell";
import {
  QuestionTransition,
  type TransitionDirection,
  type TransitionPhase,
} from "@/components/onboarding/QuestionTransition";
import { TextQuestion } from "@/components/onboarding/TextQuestion";
import {
  businessSituationOptions,
  challengeOptions,
  employeeCountFromRange,
  formalizationOptions,
  industryOptions,
  managementOptions,
  ONBOARDING_TOTAL_STEPS,
  onboardingSteps,
  stageOptions,
  teamSizeOptions,
  type ChoiceOption,
} from "@/data/onboarding";
import { useDemo } from "@/context/DemoContext";
import { cn } from "@/lib/utils";
import type {
  BusinessProfile,
  BusinessStage,
  FormalizationStatus,
} from "@/types";

interface OnboardingDraft {
  businessName: string;
  businessSituation: string;
  industry: string;
  otherIndustry: string;
  primaryChallenge: string;
  stage: BusinessStage | "";
  employeeRange: string;
  country: string;
  region: string;
  city: string;
  managementConfidence: string;
  formalizationStatus: FormalizationStatus | "";
}

type DraftErrors = Partial<Record<keyof OnboardingDraft, string>>;

interface ChoiceGroupProps {
  id: string;
  legend?: string;
  helper?: string;
  options: readonly ChoiceOption[];
  value: string;
  error?: string;
  onSelect: (value: string) => void;
  compact?: boolean;
}

function ChoiceGroup({
  id,
  legend,
  helper,
  options,
  value,
  error,
  onSelect,
  compact = false,
}: ChoiceGroupProps) {
  const errorId = `${id}-error`;

  return (
    <fieldset
      id={id}
      tabIndex={-1}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? errorId : undefined}
      className="rounded-2xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-teal-600/25"
    >
      {legend ? (
        <legend className="mb-1 text-lg font-semibold text-navy-900">{legend}</legend>
      ) : (
        <legend className="sr-only">Elegí una opción</legend>
      )}
      {helper ? <p className="mb-3 text-sm leading-6 text-text-secondary">{helper}</p> : null}
      <div className={cn("grid gap-2.5", compact && "sm:grid-cols-3")}>
        {options.map((option, index) => (
          <ChoiceCard
            key={option.value}
            value={option.value}
            label={option.label}
            description={option.description}
            number={index + 1}
            selected={value === option.value}
            onSelect={onSelect}
          />
        ))}
      </div>
      {error ? (
        <p id={errorId} role="alert" className="form-error mt-2 text-sm font-medium text-danger-dark">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

function QuestionHeading({ children, description }: { children: string; description: string }) {
  return (
    <div className="mb-6 sm:mb-7">
      <h1
        id="onboarding-question-title"
        tabIndex={-1}
        className="text-balance font-heading text-[1.75rem] font-semibold leading-[1.18] tracking-tight text-navy-950 outline-none sm:text-4xl"
      >
        {children}
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
        {description}
      </p>
    </div>
  );
}

function isReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function OnboardingFlow() {
  const router = useRouter();
  const {
    businessProfile,
    updateBusinessProfile,
    completeOnboarding,
  } = useDemo();

  const [currentStep, setCurrentStep] = useState(1);
  const [draft, setDraft] = useState<OnboardingDraft>(() => ({
    businessName: businessProfile.businessName ?? "",
    businessSituation: businessProfile.businessSituation ?? "",
    industry: businessProfile.industry ?? "",
    otherIndustry: businessProfile.otherIndustry ?? "",
    primaryChallenge: businessProfile.primaryChallenge ?? "",
    stage: businessProfile.stage ?? "",
    employeeRange: businessProfile.employeeRange ?? "",
    country: businessProfile.country ?? "",
    region: businessProfile.region ?? "",
    city: businessProfile.city ?? "",
    managementConfidence: businessProfile.managementConfidence ?? "",
    formalizationStatus: businessProfile.formalizationStatus ?? "",
  }));
  const [errors, setErrors] = useState<DraftErrors>({});
  const [direction, setDirection] = useState<TransitionDirection>("forward");
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [autoAdvancePending, setAutoAdvancePending] = useState(false);
  const [isFinishing, setIsFinishing] = useState(false);

  const autoAdvanceTimer = useRef<number | null>(null);
  const exitTimer = useRef<number | null>(null);
  const enterTimer = useRef<number | null>(null);

  const clearTimer = (timer: typeof autoAdvanceTimer) => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  };

  const cancelAutoAdvance = useCallback(() => {
    if (autoAdvanceTimer.current !== null) {
      window.clearTimeout(autoAdvanceTimer.current);
      autoAdvanceTimer.current = null;
    }
    setAutoAdvancePending(false);
  }, []);

  useEffect(() => {
    return () => {
      if (autoAdvanceTimer.current !== null) window.clearTimeout(autoAdvanceTimer.current);
      if (exitTimer.current !== null) window.clearTimeout(exitTimer.current);
      if (enterTimer.current !== null) window.clearTimeout(enterTimer.current);
    };
  }, []);

  const persistDraft = useCallback(
    (nextDraft: OnboardingDraft) => {
      const formalized =
        nextDraft.formalizationStatus === "yes"
          ? true
          : nextDraft.formalizationStatus === "no"
            ? false
            : null;

      const profile: Partial<BusinessProfile> = {
        businessName: nextDraft.businessName.trim(),
        businessSituation: nextDraft.businessSituation,
        industry: nextDraft.industry,
        otherIndustry: nextDraft.otherIndustry.trim(),
        primaryChallenge: nextDraft.primaryChallenge,
        employeeRange: nextDraft.employeeRange,
        employeeCount: employeeCountFromRange(nextDraft.employeeRange),
        country: nextDraft.country,
        region: nextDraft.region.trim(),
        city: nextDraft.city.trim(),
        managementConfidence: nextDraft.managementConfidence,
        formalizationStatus: nextDraft.formalizationStatus,
        formalized,
      };

      if (nextDraft.stage) profile.stage = nextDraft.stage;
      updateBusinessProfile(profile);
    },
    [updateBusinessProfile],
  );

  const focusQuestion = useCallback(() => {
    window.setTimeout(() => {
      document.getElementById("onboarding-question-title")?.focus();
    }, 0);
  }, []);

  const moveToStep = useCallback(
    (nextStep: number, nextDirection: TransitionDirection) => {
      clearTimer(exitTimer);
      clearTimer(enterTimer);
      cancelAutoAdvance();
      setDirection(nextDirection);

      if (isReducedMotion()) {
        setCurrentStep(nextStep);
        setPhase("idle");
        focusQuestion();
        return;
      }

      setPhase("exiting");
      exitTimer.current = window.setTimeout(() => {
        setCurrentStep(nextStep);
        setPhase("entering");
        focusQuestion();
        enterTimer.current = window.setTimeout(() => setPhase("idle"), 230);
      }, 170);
    },
    [cancelAutoAdvance, focusQuestion],
  );

  const setDraftField = useCallback(
    <K extends keyof OnboardingDraft>(field: K, value: OnboardingDraft[K]) => {
      cancelAutoAdvance();
      setDraft((current) => {
        const next = { ...current, [field]: value };
        return next;
      });
      setErrors((current) => ({ ...current, [field]: undefined }));
    },
    [cancelAutoAdvance],
  );

  const selectWithOptionalAdvance = useCallback(
    <K extends keyof OnboardingDraft>(
      field: K,
      value: OnboardingDraft[K],
      shouldAdvance: boolean,
    ) => {
      cancelAutoAdvance();
      const nextDraft = { ...draft, [field]: value };
      setDraft(nextDraft);
      setErrors((current) => ({ ...current, [field]: undefined }));
      persistDraft(nextDraft);

      if (shouldAdvance) {
        setAutoAdvancePending(true);
        autoAdvanceTimer.current = window.setTimeout(() => {
          setAutoAdvancePending(false);
          moveToStep(currentStep + 1, "forward");
        }, isReducedMotion() ? 0 : 350);
      }
    },
    [cancelAutoAdvance, currentStep, draft, moveToStep, persistDraft],
  );

  const validateCurrentStep = useCallback(() => {
    const nextErrors: DraftErrors = {};
    let focusId = "";

    if (currentStep === 1) {
      if (draft.businessName.trim().length < 2) {
        nextErrors.businessName = "Ingresá el nombre de tu negocio.";
        focusId = "businessName";
      }
      if (!draft.businessSituation) {
        nextErrors.businessSituation = "Contanos en qué situación está.";
        if (!focusId) focusId = "business-situation-group";
      }
    }

    if (currentStep === 2) {
      if (!draft.industry) {
        nextErrors.industry = "Elegí el rubro que mejor representa a tu negocio.";
        focusId = "industry-group";
      } else if (draft.industry === "other" && draft.otherIndustry.trim().length < 2) {
        nextErrors.otherIndustry = "Contanos brevemente a qué se dedica.";
        focusId = "otherIndustry";
      }
    }

    if (currentStep === 3 && !draft.primaryChallenge) {
      nextErrors.primaryChallenge = "Elegí la dificultad que hoy te ocupa más.";
      focusId = "challenge-group";
    }

    if (currentStep === 4 && !draft.stage) {
      nextErrors.stage = "Elegí el momento que mejor describe a tu negocio.";
      focusId = "stage-group";
    }

    if (currentStep === 5 && !draft.employeeRange) {
      nextErrors.employeeRange = "Elegí cuántas personas forman parte del negocio.";
      focusId = "team-group";
    }

    if (currentStep === 6) {
      if (!draft.country) {
        nextErrors.country = "Elegí el país donde funciona tu negocio.";
        focusId = "country";
      }
      if (draft.region.trim().length < 2) {
        nextErrors.region = "Ingresá tu región, provincia o departamento.";
        if (!focusId) focusId = "region";
      }
    }

    if (currentStep === 7) {
      if (!draft.managementConfidence) {
        nextErrors.managementConfidence = "Elegí la opción que más se acerca a tu día a día.";
        focusId = "management-group";
      }
      if (!draft.formalizationStatus) {
        nextErrors.formalizationStatus = "Indicá si tu negocio está formalizado.";
        if (!focusId) focusId = "formalization-group";
      }
    }

    return { nextErrors, focusId };
  }, [currentStep, draft]);

  const handleContinue = useCallback(() => {
    if (phase !== "idle" || isFinishing) return;
    cancelAutoAdvance();
    const { nextErrors, focusId } = validateCurrentStep();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      window.requestAnimationFrame(() => document.getElementById(focusId)?.focus());
      return;
    }

    persistDraft(draft);

    if (currentStep < ONBOARDING_TOTAL_STEPS) {
      moveToStep(currentStep + 1, "forward");
      return;
    }

    setIsFinishing(true);
    setDirection("forward");
    setPhase("exiting");
    completeOnboarding();
    exitTimer.current = window.setTimeout(
      () => router.push("/preparando"),
      isReducedMotion() ? 0 : 180,
    );
  }, [
    cancelAutoAdvance,
    completeOnboarding,
    currentStep,
    draft,
    isFinishing,
    moveToStep,
    persistDraft,
    phase,
    router,
    validateCurrentStep,
  ]);

  const handleBack = useCallback(() => {
    if (phase !== "idle" || isFinishing) return;
    cancelAutoAdvance();
    persistDraft(draft);

    if (currentStep === 1) {
      router.push("/registro");
      return;
    }

    setErrors({});
    moveToStep(currentStep - 1, "backward");
  }, [
    cancelAutoAdvance,
    currentStep,
    draft,
    isFinishing,
    moveToStep,
    persistDraft,
    phase,
    router,
  ]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") return;

      const target = event.target as HTMLElement | null;
      const tagName = target?.tagName;
      const isTextControl = tagName === "INPUT" || tagName === "TEXTAREA";
      const isNativeControl =
        isTextControl || tagName === "SELECT" || tagName === "BUTTON" || tagName === "A";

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

      if (isNativeControl || event.ctrlKey || event.metaKey || event.altKey) return;
      const optionIndex = Number(event.key) - 1;
      if (optionIndex < 0 || optionIndex > 4) return;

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
        selectWithOptionalAdvance(
          "primaryChallenge",
          challengeOptions[optionIndex].value,
          true,
        );
      } else if (currentStep === 4 && stageOptions[optionIndex]) {
        selectWithOptionalAdvance("stage", stageOptions[optionIndex].value, true);
      } else if (currentStep === 5 && teamSizeOptions[optionIndex]) {
        selectWithOptionalAdvance("employeeRange", teamSizeOptions[optionIndex].value, true);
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
    currentStep,
    handleBack,
    handleContinue,
    selectWithOptionalAdvance,
  ]);

  function renderQuestion() {
    if (currentStep === 1) {
      return (
        <>
          <QuestionHeading description="Así vamos a reconocerlo durante todo tu recorrido.">
            ¿Cómo se llama tu negocio?
          </QuestionHeading>
          <div className="space-y-7">
            <TextQuestion
              id="businessName"
              label="Nombre del negocio"
              value={draft.businessName}
              onChange={(value) => setDraftField("businessName", value)}
              placeholder="Escribí el nombre de tu negocio"
              autoComplete="organization"
              error={errors.businessName}
            />
            <ChoiceGroup
              id="business-situation-group"
              legend="¿En qué situación está?"
              options={businessSituationOptions}
              value={draft.businessSituation}
              error={errors.businessSituation}
              onSelect={(value) =>
                selectWithOptionalAdvance("businessSituation", value, false)
              }
            />
          </div>
        </>
      );
    }

    if (currentStep === 2) {
      return (
        <>
          <QuestionHeading description="Elegí la opción que más se acerque. Después vas a poder ajustar los detalles.">
            ¿A qué se dedica tu negocio?
          </QuestionHeading>
          <ChoiceGroup
            id="industry-group"
            options={industryOptions}
            value={draft.industry}
            error={errors.industry}
            onSelect={(value) =>
              selectWithOptionalAdvance("industry", value, value !== "other")
            }
          />
          {draft.industry === "other" ? (
            <div className="mt-4">
              <TextQuestion
                id="otherIndustry"
                label="Contanos brevemente a qué se dedica"
                value={draft.otherIndustry}
                onChange={(value) => setDraftField("otherIndustry", value)}
                placeholder="Por ejemplo, turismo rural"
                error={errors.otherIndustry}
                autoFocus
              />
            </div>
          ) : null}
        </>
      );
    }

    if (currentStep === 3) {
      return (
        <>
          <QuestionHeading description="Elegí lo que más te preocupa hoy. Con esto Mizar arma tu hoja de ruta.">
            ¿Qué es lo que más te cuesta gestionar?
          </QuestionHeading>
          <ChoiceGroup
            id="challenge-group"
            options={challengeOptions}
            value={draft.primaryChallenge}
            error={errors.primaryChallenge}
            onSelect={(value) =>
              selectWithOptionalAdvance("primaryChallenge", value, true)
            }
          />
        </>
      );
    }

    if (currentStep === 4) {
      return (
        <>
          <QuestionHeading description="Esto nos ayuda a proponerte pasos realistas para el momento que estás viviendo.">
            ¿En qué momento está tu negocio?
          </QuestionHeading>
          <ChoiceGroup
            id="stage-group"
            options={stageOptions}
            value={draft.stage}
            error={errors.stage}
            onSelect={(value) =>
              selectWithOptionalAdvance("stage", value as BusinessStage, true)
            }
          />
        </>
      );
    }

    if (currentStep === 5) {
      return (
        <>
          <QuestionHeading description="Contate también a vos si sos parte del trabajo cotidiano.">
            ¿Cuántas personas trabajan en el negocio?
          </QuestionHeading>
          <ChoiceGroup
            id="team-group"
            options={teamSizeOptions}
            value={draft.employeeRange}
            error={errors.employeeRange}
            onSelect={(value) =>
              selectWithOptionalAdvance("employeeRange", value, true)
            }
          />
        </>
      );
    }

    if (currentStep === 6) {
      return (
        <>
          <QuestionHeading description="Usaremos esta información para contextualizar ejemplos y recomendaciones.">
            ¿Dónde funciona tu negocio?
          </QuestionHeading>
          <LocationQuestion
            country={draft.country}
            region={draft.region}
            city={draft.city}
            errors={{ country: errors.country, region: errors.region }}
            onChange={(field, value) => setDraftField(field, value)}
          />
        </>
      );
    }

    return (
      <>
        <QuestionHeading description="No hay una respuesta correcta. Elegí la que mejor refleje cómo trabajás hoy.">
          ¿Cómo sentís que llevás la gestión de tu negocio?
        </QuestionHeading>
        <div className="space-y-7">
          <ChoiceGroup
            id="management-group"
            options={managementOptions}
            value={draft.managementConfidence}
            error={errors.managementConfidence}
            onSelect={(value) =>
              selectWithOptionalAdvance("managementConfidence", value, false)
            }
          />
          <ChoiceGroup
            id="formalization-group"
            legend="¿Tu negocio está formalizado?"
            helper="Podés elegir parcialmente si todavía estás completando trámites."
            options={formalizationOptions}
            value={draft.formalizationStatus}
            error={errors.formalizationStatus}
            compact
            onSelect={(value) =>
              selectWithOptionalAdvance(
                "formalizationStatus",
                value as FormalizationStatus,
                false,
              )
            }
          />
        </div>
      </>
    );
  }

  const context = onboardingSteps[currentStep - 1];

  return (
    <OnboardingShell
      currentStep={currentStep}
      totalSteps={ONBOARDING_TOTAL_STEPS}
      context={context}
      controls={
        <NavigationControls
          onBack={handleBack}
          onContinue={handleContinue}
          continueLabel={currentStep === ONBOARDING_TOTAL_STEPS ? "Preparar mi hoja de ruta" : "Continuar"}
          disabled={phase !== "idle" || isFinishing}
          autoAdvancePending={autoAdvancePending}
        />
      }
    >
      <QuestionTransition direction={direction} phase={phase}>
        {renderQuestion()}
      </QuestionTransition>
    </OnboardingShell>
  );
}
