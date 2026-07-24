"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ClipboardCheck, Info } from "lucide-react";

import { DiagnosticChoiceQuestion } from "@/components/diagnostic/DiagnosticChoiceQuestion";
import { DiagnosticOpenQuestion } from "@/components/diagnostic/DiagnosticOpenQuestion";
import { DiagnosticProgress } from "@/components/diagnostic/DiagnosticProgress";
import { DiagnosticResult } from "@/components/diagnostic/DiagnosticResult";
import { PageContainer } from "@/components/layout/PageContainer";
import { NavigationControls } from "@/components/onboarding/NavigationControls";
import {
  QuestionTransition,
  type TransitionDirection,
  type TransitionPhase,
} from "@/components/onboarding/QuestionTransition";
import { useDemo } from "@/context/DemoContext";
import {
  FINANCIAL_DIAGNOSTIC_TOTAL_STEPS,
  financialDiagnosticQuestions,
  scoreFinancialDiagnostic,
  type FinancialDiagnosticQuestionId,
} from "@/data/financialDiagnostic";

type DiagnosticAnswers = Record<FinancialDiagnosticQuestionId, string> & {
  cashConcern: string;
};

const initialAnswers: DiagnosticAnswers = {
  recordFrequency: "",
  weeklyVisibility: "",
  moneySeparation: "",
  cashConcern: "",
};

function isReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function FinancialDiagnosticFlow() {
  const router = useRouter();
  const { completeDiagnostic } = useDemo();
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<DiagnosticAnswers>(initialAnswers);
  const [error, setError] = useState("");
  const [direction, setDirection] = useState<TransitionDirection>("forward");
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [autoAdvancePending, setAutoAdvancePending] = useState(false);
  const [resultLevel, setResultLevel] = useState<number | null>(null);

  const autoAdvanceTimer = useRef<number | null>(null);
  const exitTimer = useRef<number | null>(null);
  const enterTimer = useRef<number | null>(null);

  const clearTimer = (timer: { current: number | null }) => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  };

  const cancelAutoAdvance = useCallback(() => {
    clearTimer(autoAdvanceTimer);
    setAutoAdvancePending(false);
  }, []);

  useEffect(() => {
    return () => {
      clearTimer(autoAdvanceTimer);
      clearTimer(exitTimer);
      clearTimer(enterTimer);
    };
  }, []);

  const focusCurrentContent = useCallback((showResult = false) => {
    window.setTimeout(() => {
      document
        .getElementById(showResult ? "diagnostic-result-title" : "diagnostic-question-title")
        ?.focus();
    }, 0);
  }, []);

  const moveToStep = useCallback(
    (nextStep: number, nextDirection: TransitionDirection) => {
      clearTimer(exitTimer);
      clearTimer(enterTimer);
      cancelAutoAdvance();
      setDirection(nextDirection);
      setError("");

      if (isReducedMotion()) {
        setCurrentStep(nextStep);
        setPhase("idle");
        focusCurrentContent();
        return;
      }

      setPhase("exiting");
      exitTimer.current = window.setTimeout(() => {
        setCurrentStep(nextStep);
        setPhase("entering");
        focusCurrentContent();
        enterTimer.current = window.setTimeout(() => setPhase("idle"), 230);
      }, 170);
    },
    [cancelAutoAdvance, focusCurrentContent],
  );

  const showResult = useCallback(
    (level: number) => {
      clearTimer(exitTimer);
      clearTimer(enterTimer);
      cancelAutoAdvance();
      setDirection("forward");

      if (isReducedMotion()) {
        setResultLevel(level);
        setPhase("idle");
        focusCurrentContent(true);
        return;
      }

      setPhase("exiting");
      exitTimer.current = window.setTimeout(() => {
        setResultLevel(level);
        setPhase("entering");
        focusCurrentContent(true);
        enterTimer.current = window.setTimeout(() => setPhase("idle"), 230);
      }, 170);
    },
    [cancelAutoAdvance, focusCurrentContent],
  );

  const validateCurrentStep = useCallback(() => {
    if (currentStep <= financialDiagnosticQuestions.length) {
      const question = financialDiagnosticQuestions[currentStep - 1];
      if (!answers[question.id]) {
        return {
          message: "Elegí una opción para poder continuar.",
          focusId: `diagnostic-${question.id}`,
        };
      }
      return null;
    }

    if (answers.cashConcern.trim().length < 4) {
      return {
        message: "Contanos brevemente qué te preocupa hoy de tu caja.",
        focusId: "cash-concern",
      };
    }

    return null;
  }, [answers, currentStep]);

  const handleContinue = useCallback(() => {
    if (phase !== "idle" || resultLevel !== null) return;
    cancelAutoAdvance();
    const validationError = validateCurrentStep();

    if (validationError) {
      setError(validationError.message);
      window.requestAnimationFrame(() => {
        document.getElementById(validationError.focusId)?.focus();
      });
      return;
    }

    if (currentStep < FINANCIAL_DIAGNOSTIC_TOTAL_STEPS) {
      moveToStep(currentStep + 1, "forward");
      return;
    }

    const level = scoreFinancialDiagnostic(answers);
    completeDiagnostic(level);
    showResult(level);
  }, [
    answers,
    cancelAutoAdvance,
    completeDiagnostic,
    currentStep,
    moveToStep,
    phase,
    resultLevel,
    showResult,
    validateCurrentStep,
  ]);

  const handleBack = useCallback(() => {
    if (phase !== "idle" || resultLevel !== null) return;
    cancelAutoAdvance();

    if (currentStep === 1) {
      router.push("/plan");
      return;
    }

    moveToStep(currentStep - 1, "backward");
  }, [cancelAutoAdvance, currentStep, moveToStep, phase, resultLevel, router]);

  const handleChoice = useCallback(
    (questionId: FinancialDiagnosticQuestionId, value: string) => {
      if (phase !== "idle") return;
      cancelAutoAdvance();
      setAnswers((current) => ({ ...current, [questionId]: value }));
      setError("");
      setAutoAdvancePending(true);
      autoAdvanceTimer.current = window.setTimeout(() => {
        setAutoAdvancePending(false);
        moveToStep(currentStep + 1, "forward");
      }, isReducedMotion() ? 0 : 350);
    },
    [cancelAutoAdvance, currentStep, moveToStep, phase],
  );

  const handleConcernChange = useCallback((value: string) => {
    setAnswers((current) => ({ ...current, cashConcern: value }));
    setError("");
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" || phase !== "idle" || resultLevel !== null) return;

      const target = event.target as HTMLElement | null;
      const tagName = target?.tagName;
      const isTextarea = tagName === "TEXTAREA";
      const isNativeControl =
        isTextarea || tagName === "INPUT" || tagName === "SELECT" || tagName === "BUTTON" || tagName === "A";

      if (event.key === "ArrowLeft" && !isNativeControl) {
        event.preventDefault();
        handleBack();
        return;
      }

      if (
        event.key === "Enter" &&
        ((!isNativeControl && !event.shiftKey) || (isTextarea && (event.ctrlKey || event.metaKey)))
      ) {
        event.preventDefault();
        handleContinue();
        return;
      }

      if (isNativeControl || event.ctrlKey || event.metaKey || event.altKey) return;
      const optionIndex = Number(event.key) - 1;
      if (optionIndex < 0 || optionIndex > 3 || currentStep > financialDiagnosticQuestions.length) {
        return;
      }

      const question = financialDiagnosticQuestions[currentStep - 1];
      const option = question.options[optionIndex];
      if (!option) return;

      event.preventDefault();
      handleChoice(question.id, option.value);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentStep, handleBack, handleChoice, handleContinue, phase, resultLevel]);

  const currentQuestion = financialDiagnosticQuestions[currentStep - 1];

  return (
    <PageContainer width="reading" className="flex min-h-[calc(100svh-4rem)] flex-col py-0 lg:min-h-svh">
      {resultLevel === null ? (
        <>
          <header className="sticky top-16 z-20 -mx-5 border-b border-border/80 bg-background/95 px-5 py-4 backdrop-blur-md sm:-mx-6 sm:px-6 md:-mx-8 md:px-8 lg:top-0 lg:-mx-10 lg:px-10">
            <DiagnosticProgress
              currentStep={currentStep}
              totalSteps={FINANCIAL_DIAGNOSTIC_TOTAL_STEPS}
            />
          </header>

          <div className="flex flex-1 items-start py-5 sm:py-10 lg:items-center">
            <div className="w-full">
              <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-700 sm:mb-5">
                <ClipboardCheck className="size-3.5" aria-hidden="true" />
                Diagnóstico educativo · Finanzas
              </div>

              <QuestionTransition direction={direction} phase={phase}>
                {currentQuestion ? (
                  <>
                    <div className="mb-5 sm:mb-7">
                      <h1
                        id="diagnostic-question-title"
                        tabIndex={-1}
                        className="text-balance font-heading text-[1.75rem] font-semibold leading-[1.18] tracking-tight text-navy-950 outline-none sm:text-4xl"
                      >
                        {currentQuestion.prompt}
                      </h1>
                      <p className="mt-2.5 max-w-2xl text-base leading-6 text-text-secondary sm:mt-3 sm:text-lg sm:leading-7">
                        {currentQuestion.helper}
                      </p>
                    </div>
                    <DiagnosticChoiceQuestion
                      id={`diagnostic-${currentQuestion.id}`}
                      options={currentQuestion.options}
                      value={answers[currentQuestion.id]}
                      error={error}
                      disabled={autoAdvancePending}
                      onSelect={(value) => handleChoice(currentQuestion.id, value)}
                    />
                  </>
                ) : (
                  <>
                    <div className="mb-5 sm:mb-7">
                      <h1
                        id="diagnostic-question-title"
                        tabIndex={-1}
                        className="text-balance font-heading text-[1.75rem] font-semibold leading-[1.18] tracking-tight text-navy-950 outline-none sm:text-4xl"
                      >
                        ¿Qué es lo que más te preocupa hoy de tu caja?
                      </h1>
                      <p className="mt-2.5 max-w-2xl text-base leading-6 text-text-secondary sm:mt-3 sm:text-lg sm:leading-7">
                        Contalo con tus palabras. Nos ayuda a contextualizar tu recorrido.
                      </p>
                    </div>
                    <DiagnosticOpenQuestion
                      value={answers.cashConcern}
                      error={error}
                      onChange={handleConcernChange}
                    />
                  </>
                )}
              </QuestionTransition>

              <div className="mt-3 border-t border-border pt-4">
                <NavigationControls
                  onBack={handleBack}
                  onContinue={handleContinue}
                  continueLabel={
                    currentStep === FINANCIAL_DIAGNOSTIC_TOTAL_STEPS
                      ? "Ver mi resultado"
                      : "Continuar"
                  }
                  disabled={phase !== "idle"}
                  autoAdvancePending={autoAdvancePending}
                />
                <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-text-secondary">
                  <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  {currentStep === FINANCIAL_DIAGNOSTIC_TOTAL_STEPS
                    ? "Usá Ctrl + Enter para ver el resultado."
                    : "También podés elegir con los números y usar la flecha izquierda para volver."}
                </p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-1 items-center py-8 sm:py-12">
          <QuestionTransition direction={direction} phase={phase}>
            <DiagnosticResult level={resultLevel} />
          </QuestionTransition>
        </div>
      )}
    </PageContainer>
  );
}
