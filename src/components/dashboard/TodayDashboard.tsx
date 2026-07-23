"use client";

import { useEffect, useRef, useState } from "react";

import { CashFlowSummary } from "@/components/dashboard/CashFlowSummary";
import { DailyTaskCard } from "@/components/dashboard/DailyTaskCard";
import { JourneyProgress } from "@/components/dashboard/JourneyProgress";
import { MizarSuggestion } from "@/components/dashboard/MizarSuggestion";
import { TodayHeader } from "@/components/dashboard/TodayHeader";
import { PageContainer } from "@/components/layout/PageContainer";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useDemo } from "@/context/DemoContext";
import { getFirstName } from "@/lib/identity";

const WEEKLY_EXPENSES_CARD_ID = "weekly-expenses";
const DUE_PAYMENTS_CARD_ID = "due-payments";
const CASH_FLOW_LESSON_ID = "flujo-de-caja";

export function TodayDashboard() {
  const {
    registration,
    profileSource,
    completedLessonIds,
    completedDailyCardIds,
    completeDailyCard,
  } = useDemo();
  const [attentionExpanded, setAttentionExpanded] = useState(false);
  const [feedback, setFeedback] = useState("");
  const feedbackTimer = useRef<number | null>(null);

  const lessonCompleted = completedLessonIds.includes(CASH_FLOW_LESSON_ID);
  const expensesCompleted = completedDailyCardIds.includes(WEEKLY_EXPENSES_CARD_ID);
  const paymentsReviewed = completedDailyCardIds.includes(DUE_PAYMENTS_CARD_ID);
  const completedCount = [lessonCompleted, expensesCompleted, paymentsReviewed].filter(Boolean).length;
  const dailyProgress = (completedCount / 3) * 100;
  const currentTask = !lessonCompleted
    ? "learn"
    : !expensesCompleted
      ? "action"
      : !paymentsReviewed
        ? "attention"
        : null;

  useEffect(() => {
    return () => {
      if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current);
    };
  }, []);

  function markCardComplete(cardId: string, message: string) {
    completeDailyCard(cardId);
    setFeedback(message);

    if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current);
    feedbackTimer.current = window.setTimeout(() => setFeedback(""), 2400);
  }

  return (
    <PageContainer className="space-y-7 sm:space-y-8">
      <TodayHeader
        name={getFirstName(registration?.fullName, profileSource)}
      />

      <div className="grid min-w-0 gap-6 min-[1180px]:grid-cols-[minmax(0,2.15fr)_minmax(300px,0.85fr)] min-[1180px]:items-start min-[1280px]:gap-7">
        <section
          aria-labelledby="today-plan-title"
          className="min-w-0 rounded-[28px] border border-teal-600/15 bg-teal-50/30 p-4 shadow-[0_10px_32px_rgba(6,21,46,0.035)] sm:p-5 lg:p-6"
        >
          <div className="flex items-end justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden="true"
                className="h-10 w-1 shrink-0 rounded-full bg-teal-600"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                  Un paso por vez
                </p>
                <h2 id="today-plan-title" className="mt-1 font-heading text-2xl font-semibold text-navy-950">
                  Plan de hoy
                </h2>
              </div>
            </div>
            <p className="shrink-0 pb-0.5 text-sm font-semibold tabular-nums text-text-secondary">
              {completedCount} de 3
            </p>
          </div>

          <ProgressBar
            value={dailyProgress}
            size="thin"
            className="mt-3"
            ariaLabel={`Progreso del Plan de hoy: ${completedCount} de 3 tareas completadas`}
          />

          <div
            className="mt-1 min-h-4 text-xs leading-4"
            aria-live="polite"
            aria-atomic="true"
          >
            {feedback ? (
              <p role="status" className="today-feedback-enter font-semibold text-teal-700">
                {feedback}
              </p>
            ) : null}
          </div>

          <div className="mt-1 space-y-4">
            <DailyTaskCard
              kind="learn"
              title="Cómo leer tu flujo de caja"
              detail="Lección · 6 min"
              completed={lessonCompleted}
              completionLabel="Aprendida"
              href="/leccion/flujo-de-caja"
              hrefLabel={lessonCompleted ? "Repasar" : "Empezar"}
              highlighted={currentTask === "learn"}
              className="today-delay-2"
            />

            <DailyTaskCard
              kind="action"
              title="Registrá los gastos de la semana"
              detail="Tarea · 4 min"
              completed={expensesCompleted}
              completionLabel="Completada"
              onComplete={() =>
                markCardComplete(
                  WEEKLY_EXPENSES_CARD_ID,
                  "¡Listo! Registramos la tarea como completada.",
                )
              }
              highlighted={currentTask === "action"}
              className="today-delay-3"
            />

            <DailyTaskCard
              kind="attention"
              title="Revisá 2 pagos por vencer"
              detail="Atender hoy"
              completed={paymentsReviewed}
              completionLabel="Revisada"
              expanded={attentionExpanded}
              onToggleDetail={() => setAttentionExpanded((current) => !current)}
              detailId="due-payments-detail"
              onComplete={() =>
                markCardComplete(
                  DUE_PAYMENTS_CARD_ID,
                  "Pagos revisados. Tu plan de hoy quedó actualizado.",
                )
              }
              highlighted={currentTask === "attention"}
              className="today-delay-4"
            >
              <ul className="space-y-2 text-sm leading-6 text-navy-900">
                <li className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-warning" />
                  <span>Pago a proveedor: vence el jueves.</span>
                </li>
                <li className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-warning" />
                  <span>Servicio del local: vence el viernes.</span>
                </li>
              </ul>
            </DailyTaskCard>
          </div>
        </section>

        <aside aria-label="Resumen, progreso y sugerencias" className="min-w-0 space-y-5">
          <JourneyProgress lessonCompleted={lessonCompleted} />
          <MizarSuggestion />
          <CashFlowSummary variant="light" />
        </aside>
      </div>
    </PageContainer>
  );
}
