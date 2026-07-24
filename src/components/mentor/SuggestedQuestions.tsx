import { Lightbulb } from "lucide-react";

interface SuggestedQuestionsProps {
  questions: readonly string[];
  disabled?: boolean;
  onSelect: (question: string) => void;
}

export function SuggestedQuestions({
  questions,
  disabled = false,
  onSelect,
}: SuggestedQuestionsProps) {
  return (
    <section className="mentor-suggestions hidden border-t border-border bg-surface px-4 py-3 sm:block sm:px-5" aria-labelledby="suggested-questions-title">
      <div className="mx-auto w-full max-w-[760px]">
        <h2
          id="suggested-questions-title"
          className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-teal-700"
        >
          <Lightbulb className="size-3.5" aria-hidden="true" />
          Preguntas sugeridas
        </h2>
        <div className="flex flex-wrap gap-2">
          {questions.map((question) => (
            <button
              key={question}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(question)}
              className="min-h-11 rounded-xl border border-teal-600/25 bg-teal-50 px-3 py-2 text-left text-xs font-semibold leading-5 text-teal-800 shadow-[0_3px_12px_rgba(6,21,46,0.035)] transition-[border-color,background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-teal-600/50 hover:bg-teal-100 hover:shadow-[0_8px_24px_rgba(6,21,46,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:translate-y-0 disabled:hover:shadow-[0_3px_12px_rgba(6,21,46,0.035)] motion-reduce:transform-none sm:text-sm"
            >
              {question}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
