"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  createInitialDemoState,
  createInitialRenderState,
  createInitialUserState,
} from "@/data/demoProfile";
import {
  ARGENTINA_COUNTRY,
  isArgentinaProvince,
} from "@/data/onboarding";
import {
  DEMO_SESSION_STORAGE_KEY,
  deserializeDemoState,
  serializeDemoState,
} from "@/lib/demoStorage";
import type {
  BusinessProfile,
  CommunicationTone,
  DemoState,
  MentorMessageRole,
  RegistrationData,
} from "@/types";
import type { MentorDiagnostics } from "@/types/mentor";

interface DemoContextValue extends DemoState {
  saveRegistration: (registration: RegistrationData) => void;
  updateBusinessProfile: (profile: Partial<BusinessProfile>) => void;
  updateCommunicationTone: (tone: CommunicationTone) => void;
  completeOnboarding: () => void;
  completeDiagnostic: (level: number) => void;
  completeLesson: (lessonId: string) => void;
  completeDailyCard: (cardId: string) => void;
  sendMentorMessage: (content: string, role?: MentorMessageRole) => void;
  updateMentorDiagnostics: (
    diagnostics: Partial<MentorDiagnostics>,
  ) => void;
  resetDemo: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

function appendUnique(items: string[], item: string) {
  return items.includes(item) ? items : [...items, item];
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(createInitialRenderState);
  const [storageHydrated, setStorageHydrated] = useState(false);
  const skipNextPersistence = useRef(false);

  useEffect(() => {
    let nextState = createInitialDemoState();
    try {
      const storedState = window.sessionStorage.getItem(
        DEMO_SESSION_STORAGE_KEY,
      );
      if (storedState) {
        const restoredState = deserializeDemoState(storedState);
        if (restoredState) nextState = restoredState;
      }
    } catch {
      // La demo sigue funcionando en memoria si sessionStorage no está disponible.
    }

    const hydrationTimer = window.setTimeout(() => {
      setState(nextState);
      setStorageHydrated(true);
    }, 0);

    return () => window.clearTimeout(hydrationTimer);
  }, []);

  useEffect(() => {
    if (!storageHydrated) return;
    if (skipNextPersistence.current) {
      skipNextPersistence.current = false;
      return;
    }

    try {
      window.sessionStorage.setItem(
        DEMO_SESSION_STORAGE_KEY,
        serializeDemoState(state),
      );
    } catch {
      // La persistencia es una mejora de la demo, no un requisito para navegar.
    }
  }, [state, storageHydrated]);

  const saveRegistration = useCallback((registration: RegistrationData) => {
    setState((current) => {
      if (current.profileSource === "demo") {
        return createInitialUserState(registration);
      }

      return {
        ...current,
        registration,
        communicationTone: registration.communicationTone,
        profileSource: "user",
      };
    });
  }, []);

  const updateBusinessProfile = useCallback((profile: Partial<BusinessProfile>) => {
    setState((current) => ({
      ...current,
      businessProfile: {
        ...current.businessProfile,
        ...profile,
        country: ARGENTINA_COUNTRY,
        ...(profile.region !== undefined
          ? { region: isArgentinaProvince(profile.region) ? profile.region : "" }
          : {}),
      },
    }));
  }, []);

  const updateCommunicationTone = useCallback(
    (communicationTone: CommunicationTone) => {
      setState((current) => ({
        ...current,
        communicationTone,
        registration: current.registration
          ? { ...current.registration, communicationTone }
          : current.registration,
      }));
    },
    [],
  );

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
        ].slice(-12),
      }));
    },
    [],
  );

  const updateMentorDiagnostics = useCallback(
    (diagnostics: Partial<MentorDiagnostics>) => {
      setState((current) => ({
        ...current,
        mentorDiagnostics: {
          ...current.mentorDiagnostics,
          ...diagnostics,
        },
      }));
    },
    [],
  );

  const resetDemo = useCallback(() => {
    skipNextPersistence.current = true;
    try {
      window.sessionStorage.removeItem(DEMO_SESSION_STORAGE_KEY);
    } catch {
      // El estado en memoria igualmente puede reiniciarse.
    }
    setState(createInitialDemoState());
  }, []);

  const value = useMemo<DemoContextValue>(
    () => ({
      ...state,
      saveRegistration,
      updateBusinessProfile,
      updateCommunicationTone,
      completeOnboarding,
      completeDiagnostic,
      completeLesson,
      completeDailyCard,
      sendMentorMessage,
      updateMentorDiagnostics,
      resetDemo,
    }),
    [
      state,
      saveRegistration,
      updateBusinessProfile,
      updateCommunicationTone,
      completeOnboarding,
      completeDiagnostic,
      completeLesson,
      completeDailyCard,
      sendMentorMessage,
      updateMentorDiagnostics,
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
