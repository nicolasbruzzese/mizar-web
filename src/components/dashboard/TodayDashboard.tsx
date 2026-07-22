"use client";

import { useEffect, useRef, useState } from "react";

import { CashFlowSummary } from "@/components/dashboard/CashFlowSummary";
import { DailyTaskCard } from "@/components/dashboard/DailyTaskCard";
import { JourneyProgress } from "@/components/dashboard/JourneyProgress";
import { MizarSuggestion } from "@/components/dashboard/MizarSuggestion";
import { TodayHeader } from "@/components/dashboard/TodayHeader";
import { PageContainer } from "@/components/layout/PageContainer";
import { useDemo } from "@/context/DemoContext";

const WEEKLY_EXPENSES_CARD_ID = "weekly-expenses";
const DUE_PAYMENTS_CARD_ID = "due-payments";
const CASH_FLOW_LESSON_ID = "flujo-de-caja";

function firstName(name: string | undefined) {
  const normalized = name?.trim();
  return normalized ? normalized.split(/\s+/)[0] : "Lucía";
}

export function TodayDashboard() {
  const {
    registration,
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
      <TodayHeader name={firstName(registration?.name)} />

      <div className="grid min-w-0 gap-7 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.85fr)] xl:items-start">
        <div className="min-w-0 space-y-7">
          <CashFlowSummary />

          <section aria-labelledby="today-plan-title">
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                  Un paso por vez
                </p>
                <h2 id="today-plan-title" className="mt-1 font-heading text-2xl font-semibold text-navy-950">
                  Plan de hoy
                </h2>
              </div>
              <p className="shrink-0 text-sm font-semibold tabular-nums text-text-secondary">
                {completedCount} de 3
              </p>
            </div>

            <div className="min-h-6" aria-live="polite" aria-atomic="true">
              {feedback ? (
                <p role="status" className="today-feedback-enter text-sm font-semibold text-teal-700">
                  {feedback}
                </p>
              ) : (
                <span aria-hidden="true">&nbsp;</span>
              )}
            </div>

            <div className="mt-2 space-y-3.5">
              <DailyTaskCard
                kind="learn"
                title="Cómo leer tu flujo de caja"
                detail="Lección · 6 min"
                completed={lessonCompleted}
                completionLabel="Aprendida"
                href="/leccion/flujo-de-caja"
                hrefLabel={lessonCompleted ? "Repasar" : "Empezar"}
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
        </div>

        <aside aria-label="Progreso y sugerencias" className="min-w-0 space-y-5 xl:sticky xl:top-10">
          <JourneyProgress lessonCompleted={lessonCompleted} />
          <MizarSuggestion />
        </aside>
      </div>
    </PageContainer>
  );
}
