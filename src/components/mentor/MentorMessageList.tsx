import { Fragment, type RefObject } from "react";
import { Sparkles, UserRound } from "lucide-react";

import { cn } from "@/lib/utils";
import type { MentorMessage } from "@/types";

interface MentorMessageListProps {
  messages: MentorMessage[];
  thinking: boolean;
  endRef: RefObject<HTMLDivElement | null>;
}

function renderMessageContent(content: string) {
  return content.split(/(\*\*[^*\n]+\*\*)/g).map((part, index) => {
    const isEmphasized = part.startsWith("**") && part.endsWith("**");

    return (
      <Fragment key={`${index}-${part.length}`}>
        {isEmphasized ? (
          <strong className="font-semibold">{part.slice(2, -2)}</strong>
        ) : (
          part
        )}
      </Fragment>
    );
  });
}

export function MentorMessageList({
  messages,
  thinking,
  endRef,
}: MentorMessageListProps) {
  return (
    <div
      role="log"
      aria-live="polite"
      aria-relevant="additions"
      aria-label="Conversación con Mentor Mizar"
      className="min-h-0 flex-1 overflow-y-auto bg-background/60 px-4 py-5 sm:px-5"
    >
      <div className="mx-auto flex w-full max-w-[760px] flex-col gap-5">
        {messages.map((message) => {
          const fromMentor = message.role === "assistant";

          return (
            <article
              key={message.id}
              className={cn(
                "mentor-message-enter flex max-w-[92%] items-end gap-2.5 sm:max-w-[82%]",
                fromMentor ? "self-start" : "self-end flex-row-reverse",
              )}
              aria-label={fromMentor ? "Mensaje de Mentor Mizar" : "Tu mensaje"}
            >
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full",
                  fromMentor
                    ? "bg-navy-900 text-teal-500"
                    : "bg-navy-800/10 text-navy-800",
                )}
                aria-hidden="true"
              >
                {fromMentor ? <Sparkles className="size-4" /> : <UserRound className="size-4" />}
              </span>
              <p
                className={cn(
                  "whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm sm:text-base sm:leading-7",
                  fromMentor
                    ? "rounded-bl-md border border-border bg-surface text-navy-900"
                    : "rounded-br-md bg-navy-900 text-white",
                )}
              >
                {fromMentor
                  ? renderMessageContent(message.content)
                  : message.content}
              </p>
            </article>
          );
        })}

        {thinking ? (
          <div
            role="status"
            className="mentor-message-enter flex max-w-[92%] items-end gap-2.5 self-start"
          >
            <span
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-navy-900 text-teal-500"
              aria-hidden="true"
            >
              <Sparkles className="size-4" />
            </span>
            <div className="rounded-2xl rounded-bl-md border border-border bg-surface px-4 py-3 text-sm text-text-secondary shadow-sm">
              <span>Mizar está pensando</span>
              <span className="ml-1 inline-flex gap-0.5" aria-hidden="true">
                <span className="mentor-thinking-dot">.</span>
                <span className="mentor-thinking-dot mentor-thinking-dot-2">.</span>
                <span className="mentor-thinking-dot mentor-thinking-dot-3">.</span>
              </span>
            </div>
          </div>
        ) : null}

        <div ref={endRef} aria-hidden="true" />
      </div>
    </div>
  );
}
