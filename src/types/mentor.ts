export type CommunicationTone =
  | "cercano"
  | "directo"
  | "mentor"
  | "impulsor";

export type MentorHistoryRole = "user" | "assistant";

export type ManagementLevel = "inicial" | "intermedio" | "avanzado";

export type MentorTopic =
  | "cash_flow"
  | "income_collection"
  | "expense_payment"
  | "weekly_records"
  | "available_balance"
  | "cash_projection"
  | "upcoming_payments"
  | "personal_business_separation"
  | "fixed_variable_costs"
  | "due_date_priority"
  | "financing"
  | "pricing"
  | "customers"
  | "formalization"
  | "taxes"
  | "professional_limits";

export type CuratedMentorCategory = "vital" | "tecnico" | "aprendizaje";

export interface CuratedMentorFragment {
  id: string;
  topic: MentorTopic;
  category: CuratedMentorCategory;
  title: string;
  content: string;
  keywords: string[];
  applicableLevels: ManagementLevel[];
  professionalReviewRequired?: boolean;
}

export interface MentorHistoryMessage {
  role: MentorHistoryRole;
  content: string;
}

export interface MentorFinancialSnapshot {
  availableCash?: number;
  upcomingPayments?: number;
  nextExpectedIncome?: number;
}

export interface MentorCheckIn {
  id: string;
  type:
    | "upcoming_payments"
    | "expenses_registered"
    | "personal_business_separation";
  answer: boolean | string | number;
  createdAt: string;
}

export interface MentorBusinessProfileContext {
  firstName?: string;
  communicationTone: CommunicationTone;
  businessName?: string;
  industry?: string;
  stage?: string;
  employees?: string;
  country: string;
  region?: string;
  city?: string;
  formalized?: string;
  mainChallenges?: string[];
  mainChallenge?: string;
  managementPerception?: string;
  availableTimeMinutes?: number;
  currency: "ARS";
  currencyLabel: "pesos argentinos";
}

export interface MentorProgressContext {
  assignedLevel?: number;
  currentLesson?: string;
  completedLessons?: string[];
  completedDailyCards?: string[];
  diagnosticCompleted: boolean;
  currentAttention?: string;
  checkIns?: MentorCheckIn[];
  financialSnapshot?: MentorFinancialSnapshot;
}

export interface MentorRequestContext {
  profile: MentorBusinessProfileContext;
  progress: MentorProgressContext;
}

export interface MentorResponseInputs {
  profile: MentorBusinessProfileContext;
  curatedContent: CuratedMentorFragment[];
  progress: MentorProgressContext;
  managementLevel: ManagementLevel;
  industryContext?: string;
}

export interface MentorRequest {
  message: string;
  history: MentorHistoryMessage[];
  context: MentorRequestContext;
}

export type MentorResponseSource = "ai" | "fallback";

export type MentorFallbackReason =
  | "disabled"
  | "not_configured"
  | "timeout"
  | "authentication"
  | "credits"
  | "rate_limit"
  | "provider"
  | "invalid_response"
  | "network"
  | "unknown";

export interface MentorResponse {
  message: string;
  source: MentorResponseSource;
  requestId: string;
  durationMs: number;
  model?: string;
  fallbackReason?: MentorFallbackReason;
  diagnostics?: MentorResponseDiagnostics;
}

export interface MentorHealthResponse {
  enabled: boolean;
  configured: boolean;
  model: string;
  fallbackAvailable: true;
}

export interface MentorDiagnostics {
  enabled: boolean | null;
  configured: boolean | null;
  model?: string;
  lastSource?: MentorResponseSource;
  durationMs?: number;
  fallbackReason?: MentorFallbackReason;
  selectedTopics?: MentorTopic[];
  selectedFragmentIds?: string[];
  communicationTone?: CommunicationTone;
  managementLevel?: ManagementLevel;
}

export interface MentorResponseDiagnostics {
  selectedTopics: MentorTopic[];
  selectedFragmentIds: string[];
  communicationTone: CommunicationTone;
  managementLevel: ManagementLevel;
}
