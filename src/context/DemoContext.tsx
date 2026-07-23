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
  createMentorWelcomeMessage,
} from "@/data/mentorResponses";
import {
  createInitialDemoState,
  createInitialRenderState,
  createInitialUserState,
} from "@/data/demoProfile";
import {
  ARGENTINA_COUNTRY,
  employeeCountFromRange,
  isArgentinaProvince,
} from "@/data/onboarding";
import {
  createRegistrationDraft,
  primaryChallengeFrom,
} from "@/data/registration";
import {
  DEMO_SESSION_STORAGE_KEY,
  LEGACY_DEMO_SESSION_STORAGE_KEYS,
  deserializeDemoState,
  serializeDemoState,
} from "@/lib/demoStorage";
import { getFirstName } from "@/lib/identity";
import type {
  BusinessProfile,
  CommunicationTone,
  DemoState,
  MentorMessageRole,
  RegistrationData,
  RegistrationDraft,
  RegistrationEntrySource,
} from "@/types";
import type { MentorDiagnostics } from "@/types/mentor";

interface DemoContextValue extends DemoState {
  storageHydrated: boolean;
  startRegistration: (options: {
    source: RegistrationEntrySource;
    businessName?: string;
  }) => void;
  updateRegistrationDraft: (
    update:
      | Partial<RegistrationDraft>
      | ((current: RegistrationDraft) => RegistrationDraft),
  ) => void;
  completeRegistrationFlow: (draft: RegistrationDraft) => void;
  saveRegistration: (registration: RegistrationData) => void;
  updateBusinessProfile: (
    profile: Partial<BusinessProfile>,
    options?: { markAsUser?: boolean },
  ) => void;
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
      const storageKeys = [
        DEMO_SESSION_STORAGE_KEY,
        ...LEGACY_DEMO_SESSION_STORAGE_KEYS,
      ];
      for (const storageKey of storageKeys) {
        const storedState = window.sessionStorage.getItem(storageKey);
        if (!storedState) continue;
        const restoredState = deserializeDemoState(storedState);
        if (!restoredState) continue;
        nextState = restoredState;
        break;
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

  const startRegistration = useCallback(
    ({
      source,
      businessName,
    }: {
      source: RegistrationEntrySource;
      businessName?: string;
    }) => {
      setState((current) => ({
        ...current,
        registrationDraft: createRegistrationDraft({
          source,
          businessName,
        }),
      }));
    },
    [],
  );

  const updateRegistrationDraft = useCallback(
    (
      update:
        | Partial<RegistrationDraft>
        | ((current: RegistrationDraft) => RegistrationDraft),
    ) => {
      setState((current) => {
        if (!current.registrationDraft) return current;
        const registrationDraft =
          typeof update === "function"
            ? update(current.registrationDraft)
            : { ...current.registrationDraft, ...update };
        return { ...current, registrationDraft };
      });
    },
    [],
  );

  const completeRegistrationFlow = useCallback(
    (draft: RegistrationDraft) => {
      const registration: RegistrationData = {
        fullName: draft.fullName.trim().replace(/\s+/gu, " "),
        email: draft.email.trim().toLocaleLowerCase("es"),
        acceptedTerms: draft.acceptedTerms,
        communicationTone: draft.communicationTone,
      };
      const formalized =
        draft.formalizationStatus === "yes"
          ? true
          : draft.formalizationStatus === "no"
            ? false
            : null;
      const businessProfile: BusinessProfile = {
        businessName: draft.businessName.trim().replace(/\s+/gu, " "),
        businessSituation: draft.businessSituation,
        industry: draft.industry,
        otherIndustry:
          draft.industry === "other" ? draft.otherIndustry.trim() : "",
        mainChallenges: [...draft.mainChallenges],
        primaryChallenge: primaryChallengeFrom(draft.mainChallenges),
        stage: draft.stage || "starting",
        employeeCount: employeeCountFromRange(draft.employeeRange),
        employeeRange: draft.employeeRange,
        country: ARGENTINA_COUNTRY,
        region: isArgentinaProvince(draft.region) ? draft.region : "",
        city: draft.city.trim(),
        formalized,
        formalizationStatus: draft.formalizationStatus,
        managementConfidence: draft.managementConfidence,
      };
      const firstName = getFirstName(registration.fullName, "user");

      setState((current) => ({
        ...current,
        registration,
        registrationDraft: null,
        businessProfile,
        communicationTone: registration.communicationTone,
        profileSource: "user",
        onboardingCompleted: true,
        mentorMessages: [
          {
            id: crypto.randomUUID(),
            role: "assistant",
            content: createMentorWelcomeMessage(
              firstName,
              registration.communicationTone,
            ),
            createdAt: new Date().toISOString(),
          },
        ],
      }));
    },
    [],
  );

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

  const updateBusinessProfile = useCallback(
    (
      profile: Partial<BusinessProfile>,
      options?: { markAsUser?: boolean },
    ) => {
      setState((current) => ({
        ...current,
        profileSource: options?.markAsUser
          ? "user"
          : current.profileSource,
        businessProfile: {
          ...current.businessProfile,
          ...profile,
          ...(profile.mainChallenges !== undefined
            ? {
                primaryChallenge: primaryChallengeFrom(
                  profile.mainChallenges,
                ),
              }
            : {}),
          country: ARGENTINA_COUNTRY,
          ...(profile.region !== undefined
            ? {
                region: isArgentinaProvince(profile.region)
                  ? profile.region
                  : "",
              }
            : {}),
        },
      }));
    },
    [],
  );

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
      LEGACY_DEMO_SESSION_STORAGE_KEYS.forEach((key) =>
        window.sessionStorage.removeItem(key),
      );
    } catch {
      // El estado en memoria igualmente puede reiniciarse.
    }
    setState(createInitialDemoState());
  }, []);

  const value = useMemo<DemoContextValue>(
    () => ({
      ...state,
      storageHydrated,
      startRegistration,
      updateRegistrationDraft,
      completeRegistrationFlow,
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
      storageHydrated,
      startRegistration,
      updateRegistrationDraft,
      completeRegistrationFlow,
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
