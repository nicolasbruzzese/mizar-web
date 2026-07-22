"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { createInitialDemoState } from "@/data/demoProfile";
import type {
  BusinessProfile,
  DemoState,
  MentorMessageRole,
  RegistrationData,
} from "@/types";

interface DemoContextValue extends DemoState {
  saveRegistration: (registration: RegistrationData) => void;
  updateBusinessProfile: (profile: Partial<BusinessProfile>) => void;
  completeOnboarding: () => void;
  completeDiagnostic: (level: number) => void;
  completeLesson: (lessonId: string) => void;
  completeDailyCard: (cardId: string) => void;
  sendMentorMessage: (content: string, role?: MentorMessageRole) => void;
  resetDemo: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

function appendUnique(items: string[], item: string) {
  return items.includes(item) ? items : [...items, item];
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(createInitialDemoState);

  const saveRegistration = useCallback((registration: RegistrationData) => {
    setState((current) => ({ ...current, registration }));
  }, []);

  const updateBusinessProfile = useCallback((profile: Partial<BusinessProfile>) => {
    setState((current) => ({
      ...current,
      businessProfile: { ...current.businessProfile, ...profile },
    }));
  }, []);

  const completeOnboarding = useCallback(() => {
    setState((current) => ({ ...current, onboardingCompleted: true }));
  }, []);

  const completeDiagnostic = useCallback((level: number) => {
    const assignedLevel = Math.min(5, Math.max(1, Math.round(level)));
    setState((current) => ({ ...current, diagnosticCompleted: true, assignedLevel }));
  }, []);

  const completeLesson = useCallback((lessonId: string) => {
    setState((current) => ({
      ...current,
      completedLessonIds: appendUnique(current.completedLessonIds, lessonId),
    }));
  }, []);

  const completeDailyCard = useCallback((cardId: string) => {
    setState((current) => ({
      ...current,
      completedDailyCardIds: appendUnique(current.completedDailyCardIds, cardId),
    }));
  }, []);

  const sendMentorMessage = useCallback(
    (content: string, role: MentorMessageRole = "user") => {
      const trimmedContent = content.trim();
      if (!trimmedContent) return;

      setState((current) => ({
        ...current,
        mentorMessages: [
          ...current.mentorMessages,
          {
            id: crypto.randomUUID(),
            role,
            content: trimmedContent,
            createdAt: new Date().toISOString(),
          },
        ],
      }));
    },
    [],
  );

  const resetDemo = useCallback(() => {
    setState(createInitialDemoState());
  }, []);

  const value = useMemo<DemoContextValue>(
    () => ({
      ...state,
      saveRegistration,
      updateBusinessProfile,
      completeOnboarding,
      completeDiagnostic,
      completeLesson,
      completeDailyCard,
      sendMentorMessage,
      resetDemo,
    }),
    [
      state,
      saveRegistration,
      updateBusinessProfile,
      completeOnboarding,
      completeDiagnostic,
      completeLesson,
      completeDailyCard,
      sendMentorMessage,
      resetDemo,
    ],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error("useDemo debe utilizarse dentro de DemoProvider.");
  }
  return context;
}
