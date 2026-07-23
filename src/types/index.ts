import type {
  CommunicationTone,
  MentorDiagnostics,
} from "@/types/mentor";

export type { CommunicationTone } from "@/types/mentor";

export type ProfileSource = "demo" | "user";

export type RegistrationEntrySource =
  | "header"
  | "hero-business-name"
  | "final-cta"
  | "direct";

export type BusinessChallenge =
  | "cash-flow"
  | "customers"
  | "pricing-margins"
  | "administration"
  | "taxes";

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
  mainChallenges: BusinessChallenge[];
  /** Compatibilidad temporal para consumidores que todavía esperan un solo foco. */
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

export interface RegistrationDraft {
  entrySource: RegistrationEntrySource;
  currentStep: number;
  businessName: string;
  businessSituation: string;
  industry: string;
  otherIndustry: string;
  mainChallenges: BusinessChallenge[];
  stage: BusinessStage | "";
  employeeRange: string;
  country: "Argentina";
  region: string;
  city: string;
  managementConfidence: string;
  formalizationStatus: FormalizationStatus | "";
  fullName: string;
  email: string;
  acceptedTerms: boolean;
  communicationTone: CommunicationTone;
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
  registrationDraft: RegistrationDraft | null;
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
