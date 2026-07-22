"use client";

import { useState } from "react";
import { Lightbulb } from "lucide-react";

import { CashFlowExample } from "@/components/lesson/CashFlowExample";
import { CashFlowExercise } from "@/components/lesson/CashFlowExercise";
import { LessonCompletion } from "@/components/lesson/LessonCompletion";
import { LessonHeader } from "@/components/lesson/LessonHeader";
import { PageContainer } from "@/components/layout/PageContainer";
import { useDemo } from "@/context/DemoContext";
import type { LessonData } from "@/data/lessons";

interface LessonContentProps {
  lesson: LessonData;
}

export function LessonContent({ lesson }: LessonContentProps) {
  const { completedLessonIds, completeLesson } = useDemo();
  const [justCompleted, setJustCompleted] = useState(false);
  const completed = completedLessonIds.includes(lesson.id);

  function handleComplete() {
    if (completed) return;
    completeLesson(lesson.id);
    setJustCompleted(true);
    window.requestAnimationFrame(() => {
      document.getElementById("lesson-complete-title")?.focus();
    });
  }

  return (
    <PageContainer width="reading" className="lesson-enter max-w-[800px]">
      <article className="space-y-9 sm:space-y-11">
        <LessonHeader lesson={lesson} completed={completed} />

        <section aria-labelledby="lesson-explanation-title">
          <div className="flex items-start gap-3">
            <span
              className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-navy-800/8 text-navy-800"
              aria-hidden="true"
            >
              <Lightbulb className="size-5" />
            </span>
            <h2
              id="lesson-explanation-title"
              className="pt-1 font-heading text-2xl font-bold tracking-[-0.025em] text-navy-950"
            >
              Mirá el movimiento, no solo las ventas
            </h2>
          </div>
          <p className="mt-4 text-lg leading-8 text-navy-900">{lesson.explanation}</p>
        </section>

        <section aria-labelledby="cash-flow-example-title">
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
              Ejemplo semanal
            </p>
            <h2
              id="cash-flow-example-title"
              className="mt-1 font-heading text-2xl font-bold tracking-[-0.025em] text-navy-950"
            >
              La caja del café
            </h2>
          </div>
          <CashFlowExample {...lesson.example} />
        </section>

        <CashFlowExercise
          title={lesson.applicationTitle}
          description={lesson.applicationText}
        />

        <LessonCompletion
          completed={completed}
          justCompleted={justCompleted}
          onComplete={handleComplete}
        />
      </article>
    </PageContainer>
  );
}
