import type {
  CommunicationTone,
  MentorDiagnostics,
} from "@/types/mentor";

export type { CommunicationTone } from "@/types/mentor";

export type ProfileSource = "demo" | "user";

export interface RegistrationData {
  fullName: string;
  email: string;
  acceptedTerms: boolean;
  communicationTone: CommunicationTone;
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
  communicationTone: CommunicationTone;
  profileSource: ProfileSource;
  onboardingCompleted: boolean;
  diagnosticCompleted: boolean;
  assignedLevel: number | null;
  completedLessonIds: string[];
  completedDailyCardIds: string[];
  mentorMessages: MentorMessage[];
  mentorDiagnostics: MentorDiagnostics;
}
