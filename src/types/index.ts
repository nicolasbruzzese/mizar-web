export interface RegistrationData {
  name: string;
  email: string;
  acceptedPersonalization: boolean;
}

export type BusinessStage = "idea" | "starting" | "operating" | "growing";

export type FormalizationStatus = "yes" | "no" | "partial";

export interface BusinessProfile {
  businessName: string;
  businessSituation: string;
  industry: string;
  otherIndustry: string;
  primaryChallenge: string;
  stage: BusinessStage;
  employeeCount: number;
  employeeRange: string;
  country: string;
  region: string;
  city: string;
  formalized: boolean | null;
  formalizationStatus: FormalizationStatus | "";
  managementConfidence: string;
}

export type MentorMessageRole = "user" | "assistant";

export interface MentorMessage {
  id: string;
  role: MentorMessageRole;
  content: string;
  createdAt: string;
}

export interface DemoState {
  registration: RegistrationData | null;
  businessProfile: BusinessProfile;
  onboardingCompleted: boolean;
  diagnosticCompleted: boolean;
  assignedLevel: number | null;
  completedLessonIds: string[];
  completedDailyCardIds: string[];
  mentorMessages: MentorMessage[];
}
