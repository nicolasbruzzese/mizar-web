import type { BusinessProfile, DemoState } from "@/types";
import { INITIAL_MENTOR_MESSAGE } from "@/data/mentorResponses";

export const demoBusinessProfile: BusinessProfile = {
  businessName: "Café de Lucía",
  businessSituation: "operating",
  industry: "gastronomy",
  otherIndustry: "",
  primaryChallenge: "Flujo de caja",
  stage: "operating",
  employeeCount: 2,
  employeeRange: "2-5",
  country: "Argentina",
  region: "Córdoba",
  city: "Córdoba",
  formalized: null,
  formalizationStatus: "partial",
  managementConfidence: "some-records",
};

export function createInitialDemoState(): DemoState {
  return {
    registration: null,
    businessProfile: { ...demoBusinessProfile },
    onboardingCompleted: false,
    diagnosticCompleted: false,
    assignedLevel: null,
    completedLessonIds: [],
    completedDailyCardIds: [],
    mentorMessages: [
      {
        id: "mentor-welcome",
        role: "assistant",
        content: INITIAL_MENTOR_MESSAGE,
        createdAt: "2026-06-01T09:00:00.000Z",
      },
    ],
  };
}
