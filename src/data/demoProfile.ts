import type { BusinessProfile, DemoState, RegistrationData } from "@/types";
import type { MentorDiagnostics } from "@/types/mentor";
import { DEFAULT_COMMUNICATION_TONE } from "@/data/communicationTones";
import { ARGENTINA_COUNTRY } from "@/data/onboarding";
import { createMentorWelcomeMessage } from "@/data/mentorResponses";
import { DEMO_FIRST_NAME, getFirstName } from "@/lib/identity";

export const demoBusinessProfile: BusinessProfile = {
  businessName: "Café de Lucía",
  businessSituation: "operating",
  industry: "gastronomy",
  otherIndustry: "",
  mainChallenges: ["cash-flow"],
  primaryChallenge: "Flujo de caja",
  stage: "operating",
  employeeCount: 2,
  employeeRange: "2-5",
  country: ARGENTINA_COUNTRY,
  region: "Córdoba",
  city: "Córdoba",
  formalized: null,
  formalizationStatus: "partial",
  managementConfidence: "some-records",
};

export function createEmptyMentorDiagnostics(): MentorDiagnostics {
  return {
    enabled: null,
    configured: null,
  };
}

export function createEmptyBusinessProfile(): BusinessProfile {
  return {
    businessName: "",
    businessSituation: "",
    industry: "",
    otherIndustry: "",
    mainChallenges: [],
    primaryChallenge: "",
    stage: "starting",
    employeeCount: 1,
    employeeRange: "",
    country: ARGENTINA_COUNTRY,
    region: "",
    city: "",
    formalized: null,
    formalizationStatus: "",
    managementConfidence: "",
  };
}

export function createInitialDemoState(): DemoState {
  return {
    registration: null,
    registrationDraft: null,
    businessProfile: { ...demoBusinessProfile },
    communicationTone: DEFAULT_COMMUNICATION_TONE,
    profileSource: "demo",
    onboardingCompleted: false,
    diagnosticCompleted: false,
    assignedLevel: null,
    completedLessonIds: [],
    completedDailyCardIds: [],
    mentorMessages: [
      {
        id: "mentor-welcome",
        role: "assistant",
        content: createMentorWelcomeMessage(
          DEMO_FIRST_NAME,
          DEFAULT_COMMUNICATION_TONE,
        ),
        createdAt: "2026-06-01T09:00:00.000Z",
      },
    ],
    mentorDiagnostics: createEmptyMentorDiagnostics(),
  };
}

export function createInitialRenderState(): DemoState {
  return {
    ...createInitialDemoState(),
    businessProfile: createEmptyBusinessProfile(),
    profileSource: "user",
    mentorMessages: [
      {
        id: "mentor-welcome",
        role: "assistant",
        content:
          "Hola 👋 Podemos revisar tus próximos pasos cuando tengas el perfil listo.",
        createdAt: "2026-06-01T09:00:00.000Z",
      },
    ],
    mentorDiagnostics: createEmptyMentorDiagnostics(),
  };
}

export function createInitialUserState(
  registration: RegistrationData,
): DemoState {
  const firstName = getFirstName(registration.fullName);

  return {
    registration,
    registrationDraft: null,
    businessProfile: createEmptyBusinessProfile(),
    communicationTone: registration.communicationTone,
    profileSource: "user",
    onboardingCompleted: false,
    diagnosticCompleted: false,
    assignedLevel: null,
    completedLessonIds: [],
    completedDailyCardIds: [],
    mentorMessages: [
      {
        id: "mentor-welcome",
        role: "assistant",
        content: createMentorWelcomeMessage(
          firstName,
          registration.communicationTone,
        ),
        createdAt: new Date().toISOString(),
      },
    ],
    mentorDiagnostics: createEmptyMentorDiagnostics(),
  };
}
