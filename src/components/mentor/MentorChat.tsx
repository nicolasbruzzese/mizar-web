"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { MentorComposer } from "@/components/mentor/MentorComposer";
import { MentorContextPanel } from "@/components/mentor/MentorContextPanel";
import { MentorHeader } from "@/components/mentor/MentorHeader";
import { MentorMessageList } from "@/components/mentor/MentorMessageList";
import { SuggestedQuestions } from "@/components/mentor/SuggestedQuestions";
import { PageContainer } from "@/components/layout/PageContainer";
import { useDemo } from "@/context/DemoContext";
import { mentorSuggestedQuestions } from "@/data/mentorResponses";
import { getFallbackMentorResponse } from "@/services/mentor/FallbackMentorService";
import { hybridMentorService } from "@/services/mentor/HybridMentorService";
import { buildMentorContext } from "@/services/mentor/buildMentorContext";
import {
  buildMentorResponseDiagnostics,
  prepareMentorInputs,
} from "@/services/mentor/prepareMentorInputs";
import type { MentorHistoryMessage, MentorRequest } from "@/types/mentor";

const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_MESSAGE_LENGTH = 1500;
const COOLDOWN_MS = 700;

function locationLabel(city: string, region: string) {
  const parts = [city.trim(), region.trim()].filter(Boolean);
  return [...new Set(parts)].join(" · ") || "Ubicación pendiente";
}

function buildLimitedHistory(
  messages: Array<{ role: "user" | "assistant"; content: string }>,
) {
  return messages
    .slice(-6)
    .map<MentorHistoryMessage>(({ role, content }) => ({
      role,
      content: content
        .replace(/\s+/gu, " ")
        .trim()
        .slice(0, MAX_HISTORY_MESSAGE_LENGTH),
    }))
    .filter(({ content }) => Boolean(content));
}

export function MentorChat() {
  const demo = useDemo();
  const {
    businessProfile,
    mentorMessages,
    sendMentorMessage,
    updateMentorDiagnostics,
  } = demo;
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const [coolingDown, setCoolingDown] = useState(false);
  const [validationError, setValidationError] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(true);
  const inFlightRef = useRef(false);
  const cooldownTimerRef = useRef<number | null>(null);
  const requestAbortRef = useRef<AbortController | null>(null);
  const mentorContext = buildMentorContext(demo);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      inFlightRef.current = false;
      if (cooldownTimerRef.current !== null) {
        window.clearTimeout(cooldownTimerRef.current);
      }
      requestAbortRef.current?.abort();
      requestAbortRef.current = null;
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    endRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "end",
    });
  }, [mentorMessages.length, thinking]);

  const sendMessage = useCallback(
    async (content: string) => {
      const message = content.trim();
      if (inFlightRef.current) return;
      if (!message) {
        setValidationError("Escribí un mensaje antes de enviarlo.");
        return;
      }
      if (message.length > MAX_MESSAGE_LENGTH) {
        setValidationError(
          `El mensaje puede tener hasta ${MAX_MESSAGE_LENGTH} caracteres.`,
        );
        return;
      }

      const request: MentorRequest = {
        message,
        history: buildLimitedHistory(mentorMessages),
        context: mentorContext,
      };

      inFlightRef.current = true;
      const requestController = new AbortController();
      requestAbortRef.current = requestController;
      setValidationError("");
      sendMentorMessage(message, "user");
      setDraft("");
      setThinking(true);

      try {
        const response = await hybridMentorService.getResponse(request, {
          signal: requestController.signal,
        });
        if (mountedRef.current) {
          sendMentorMessage(response.message, "assistant");
          updateMentorDiagnostics({
            lastSource: response.source,
            durationMs: response.durationMs,
            ...(response.model ? { model: response.model } : {}),
            fallbackReason: response.fallbackReason,
            ...(response.diagnostics ?? {}),
          });
        }
      } catch {
        if (mountedRef.current) {
          const preparedInputs = prepareMentorInputs(request);
          sendMentorMessage(
            getFallbackMentorResponse(request, preparedInputs),
            "assistant",
          );
          updateMentorDiagnostics({
            lastSource: "fallback",
            durationMs: 0,
            fallbackReason: "unknown",
            ...buildMentorResponseDiagnostics(preparedInputs),
          });
        }
      } finally {
        if (requestAbortRef.current === requestController) {
          requestAbortRef.current = null;
        }
        if (!mountedRef.current) {
          inFlightRef.current = false;
          return;
        }

        setThinking(false);
        setCoolingDown(true);
        cooldownTimerRef.current = window.setTimeout(() => {
          inFlightRef.current = false;
          setCoolingDown(false);
          cooldownTimerRef.current = null;
        }, COOLDOWN_MS);
      }
    },
    [
      mentorContext,
      mentorMessages,
      sendMentorMessage,
      updateMentorDiagnostics,
    ],
  );

  return (
    <PageContainer
      fullBleedMobile
      className="h-[calc(100dvh-4rem-5.25rem-env(safe-area-inset-bottom))] min-h-0 max-w-[1320px] md:min-h-[36rem] lg:h-svh lg:min-h-[42rem]"
    >
      <div className="grid h-full min-h-0 gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
        <section className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden bg-surface md:rounded-3xl md:border md:border-border md:shadow-[0_12px_40px_rgba(6,21,46,0.07)]">
          <MentorHeader
            businessName={mentorContext.profile.businessName ?? "Tu negocio"}
            location={locationLabel(
              businessProfile.city,
              businessProfile.region,
            )}
          />
          <MentorMessageList
            messages={mentorMessages}
            thinking={thinking}
            endRef={endRef}
          />
          <SuggestedQuestions
            questions={mentorSuggestedQuestions}
            disabled={thinking || coolingDown}
            onSelect={sendMessage}
          />
          <MentorComposer
            value={draft}
            thinking={thinking}
            coolingDown={coolingDown}
            validationError={validationError}
            maxLength={MAX_MESSAGE_LENGTH}
            onChange={(value) => {
              setDraft(value);
              if (validationError) setValidationError("");
            }}
            onSubmit={() => sendMessage(draft)}
          />
        </section>

        <MentorContextPanel
          context={mentorContext}
          location={locationLabel(
            businessProfile.city,
            businessProfile.region,
          )}
        />
      </div>
    </PageContainer>
  );
}
