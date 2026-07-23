"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { MentorComposer } from "@/components/mentor/MentorComposer";
import { MentorContextPanel } from "@/components/mentor/MentorContextPanel";
import { MentorHeader } from "@/components/mentor/MentorHeader";
import { MentorMessageList } from "@/components/mentor/MentorMessageList";
import { SuggestedQuestions } from "@/components/mentor/SuggestedQuestions";
import { PageContainer } from "@/components/layout/PageContainer";
import { useDemo } from "@/context/DemoContext";
import {
  createMentorFallbackResponse,
  mentorSuggestedQuestions,
} from "@/data/mentorResponses";
import { getFirstName } from "@/lib/identity";
import { mockMentorService } from "@/services/mentor/MockMentorService";
import type { MentorBusinessContext } from "@/services/mentor/MentorService";

function locationLabel(city: string, region: string) {
  const parts = [city.trim(), region.trim()].filter(Boolean);
  return [...new Set(parts)].join(" · ") || "Ubicación pendiente";
}

function industryLabel(industry: string) {
  if (industry === "gastronomy") return "Gastronomía";
  if (industry === "commerce") return "Comercio";
  if (industry === "services") return "Servicios";
  if (industry === "production") return "Producción";
  return industry || "Rubro pendiente";
}

export function MentorChat() {
  const {
    businessProfile,
    assignedLevel,
    completedLessonIds,
    mentorMessages,
    sendMentorMessage,
    registration,
    communicationTone,
    profileSource,
  } = useDemo();
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(true);

  const mentorContext = useMemo<MentorBusinessContext>(
    () => ({
      firstName:
        getFirstName(registration?.fullName, profileSource) || "Hola",
      businessName:
        businessProfile.businessName.trim() ||
        (profileSource === "demo" ? "Café de Lucía" : "tu negocio"),
      industry: industryLabel(businessProfile.industry),
      city: businessProfile.city,
      region: businessProfile.region,
      primaryChallenge:
        businessProfile.primaryChallenge ||
        (profileSource === "demo" ? "Flujo de caja" : ""),
      communicationTone,
      assignedLevel,
      completedLessonIds,
    }),
    [
      assignedLevel,
      businessProfile,
      communicationTone,
      completedLessonIds,
      profileSource,
      registration,
    ],
  );

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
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
      if (!message || thinking) return;

      sendMentorMessage(message, "user");
      setDraft("");
      setThinking(true);

      try {
        const response = await mockMentorService.getResponse({
          message,
          context: mentorContext,
        });
        if (mountedRef.current) sendMentorMessage(response, "assistant");
      } catch {
        if (mountedRef.current) {
          sendMentorMessage(
            createMentorFallbackResponse(mentorContext),
            "assistant",
          );
        }
      } finally {
        if (mountedRef.current) setThinking(false);
      }
    },
    [mentorContext, sendMentorMessage, thinking],
  );

  return (
    <PageContainer
      fullBleedMobile
      className="h-[calc(100dvh-4rem-5.25rem-env(safe-area-inset-bottom))] min-h-0 max-w-[1320px] md:min-h-[36rem] lg:h-svh lg:min-h-[42rem]"
    >
      <div className="grid h-full min-h-0 gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
        <section className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden bg-surface md:rounded-3xl md:border md:border-border md:shadow-[0_12px_40px_rgba(6,21,46,0.07)]">
          <MentorHeader
            businessName={mentorContext.businessName}
            location={locationLabel(mentorContext.city, mentorContext.region)}
          />
          <MentorMessageList
            messages={mentorMessages}
            thinking={thinking}
            endRef={endRef}
          />
          <SuggestedQuestions
            questions={mentorSuggestedQuestions}
            disabled={thinking}
            onSelect={sendMessage}
          />
          <MentorComposer
            value={draft}
            thinking={thinking}
            onChange={setDraft}
            onSubmit={() => sendMessage(draft)}
          />
        </section>

        <MentorContextPanel context={mentorContext} />
      </div>
    </PageContainer>
  );
}
