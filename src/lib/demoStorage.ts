import { isCommunicationTone } from "@/data/communicationTones";
import {
  ARGENTINA_COUNTRY,
  isArgentinaProvince,
} from "@/data/onboarding";
import {
  createEmptyMentorDiagnostics,
  createInitialDemoState,
  createInitialRenderState,
  createInitialUserState,
} from "@/data/demoProfile";
import {
  createRegistrationDraft,
  normalizeBusinessChallenges,
  primaryChallengeFrom,
} from "@/data/registration";
import type {
  BusinessProfile,
  BusinessStage,
  DemoState,
  FormalizationStatus,
  MentorMessage,
  RegistrationData,
  RegistrationDraft,
  RegistrationEntrySource,
} from "@/types";
import type {
  MentorDiagnostics,
  MentorFallbackReason,
  ManagementLevel,
  MentorResponseSource,
  MentorTopic,
} from "@/types/mentor";

export const DEMO_SESSION_STORAGE_KEY = "mizar-demo-state:v3";
export const LEGACY_DEMO_SESSION_STORAGE_KEYS = ["mizar-demo-state:v2"] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function stringValue(value: unknown, fallback: string) {
  return typeof value === "string" ? value : fallback;
}

function booleanValue(value: unknown, fallback: boolean) {
  return typeof value === "boolean" ? value : fallback;
}

function stringArray(value: unknown, fallback: string[]) {
  if (!Array.isArray(value)) return fallback;
  return [...new Set(value.filter((item): item is string => typeof item === "string"))];
}

function isBusinessStage(value: unknown): value is BusinessStage {
  return ["idea", "starting", "operating", "growing"].includes(String(value));
}

function isRegistrationEntrySource(
  value: unknown,
): value is RegistrationEntrySource {
  return [
    "header",
    "hero-business-name",
    "final-cta",
    "direct",
  ].includes(String(value));
}

function isFormalizationStatus(
  value: unknown,
): value is FormalizationStatus | "" {
  return ["", "yes", "no", "partial"].includes(String(value));
}

function registrationFromStored(value: unknown): RegistrationData | null {
  if (!isRecord(value)) return null;

  const fullName = stringValue(value.fullName ?? value.name, "").trim();
  const email = stringValue(value.email, "").trim();
  const acceptedTerms = booleanValue(
    value.acceptedTerms ?? value.acceptedPersonalization,
    false,
  );
  const communicationTone = isCommunicationTone(value.communicationTone)
    ? value.communicationTone
    : "cercano";

  if (!fullName || !email || !acceptedTerms) return null;
  return { fullName, email, acceptedTerms, communicationTone };
}

function mergeBusinessProfile(
  base: BusinessProfile,
  value: unknown,
): BusinessProfile {
  if (!isRecord(value)) return base;
  const mainChallenges = normalizeBusinessChallenges(
    value.mainChallenges,
    value.primaryChallenge,
  );

  return {
    businessName: stringValue(value.businessName, base.businessName),
    businessSituation: stringValue(
      value.businessSituation,
      base.businessSituation,
    ),
    industry: stringValue(value.industry, base.industry),
    otherIndustry: stringValue(value.otherIndustry, base.otherIndustry),
    mainChallenges: mainChallenges.length
      ? mainChallenges
      : base.mainChallenges,
    primaryChallenge:
      primaryChallengeFrom(mainChallenges) ||
      stringValue(value.primaryChallenge, base.primaryChallenge),
    stage: isBusinessStage(value.stage) ? value.stage : base.stage,
    employeeCount:
      typeof value.employeeCount === "number" &&
      Number.isFinite(value.employeeCount)
        ? Math.max(0, Math.round(value.employeeCount))
        : base.employeeCount,
    employeeRange: stringValue(value.employeeRange, base.employeeRange),
    country: ARGENTINA_COUNTRY,
    region: isArgentinaProvince(value.region)
      ? value.region
      : isArgentinaProvince(base.region)
        ? base.region
        : "",
    city: stringValue(value.city, base.city),
    formalized:
      typeof value.formalized === "boolean" || value.formalized === null
        ? value.formalized
        : base.formalized,
    formalizationStatus: isFormalizationStatus(value.formalizationStatus)
      ? value.formalizationStatus
      : base.formalizationStatus,
    managementConfidence: stringValue(
      value.managementConfidence,
      base.managementConfidence,
    ),
  };
}

function registrationDraftFromStored(
  value: unknown,
): RegistrationDraft | null {
  if (!isRecord(value)) return null;

  const entrySource = isRegistrationEntrySource(value.entrySource)
    ? value.entrySource
    : "direct";
  const base = createRegistrationDraft({
    source: entrySource,
    businessName: stringValue(value.businessName, ""),
  });
  const currentStep =
    typeof value.currentStep === "number" && Number.isFinite(value.currentStep)
      ? Math.min(9, Math.max(1, Math.round(value.currentStep)))
      : 1;

  return {
    ...base,
    currentStep,
    businessName: stringValue(value.businessName, "").slice(0, 80),
    businessSituation: stringValue(value.businessSituation, ""),
    industry: stringValue(value.industry, ""),
    otherIndustry: stringValue(value.otherIndustry, ""),
    mainChallenges: normalizeBusinessChallenges(
      value.mainChallenges,
      value.primaryChallenge,
    ),
    stage: isBusinessStage(value.stage) ? value.stage : "",
    employeeRange: stringValue(value.employeeRange, ""),
    country: ARGENTINA_COUNTRY,
    region: isArgentinaProvince(value.region) ? value.region : "",
    city: stringValue(value.city, ""),
    managementConfidence: stringValue(value.managementConfidence, ""),
    formalizationStatus: isFormalizationStatus(value.formalizationStatus)
      ? value.formalizationStatus
      : "",
    fullName: stringValue(value.fullName, ""),
    email: stringValue(value.email, ""),
    acceptedTerms: booleanValue(value.acceptedTerms, false),
    communicationTone: isCommunicationTone(value.communicationTone)
      ? value.communicationTone
      : "cercano",
  };
}

function legacyRegistrationDraft(
  parsed: Record<string, unknown>,
  businessProfile: BusinessProfile,
  registration: RegistrationData | null,
): RegistrationDraft | null {
  if (
    parsed.registrationDraft !== undefined ||
    parsed.onboardingCompleted === true ||
    (parsed.profileSource !== "user" && !registration)
  ) {
    return null;
  }

  return {
    ...createRegistrationDraft({ source: "direct" }),
    businessName: businessProfile.businessName,
    businessSituation: businessProfile.businessSituation,
    industry: businessProfile.industry,
    otherIndustry: businessProfile.otherIndustry,
    mainChallenges: businessProfile.mainChallenges,
    stage: businessProfile.stage,
    employeeRange: businessProfile.employeeRange,
    region: businessProfile.region,
    city: businessProfile.city,
    managementConfidence: businessProfile.managementConfidence,
    formalizationStatus: businessProfile.formalizationStatus,
    fullName: registration?.fullName ?? "",
    email: registration?.email ?? "",
    acceptedTerms: registration?.acceptedTerms ?? false,
    communicationTone: registration?.communicationTone ?? "cercano",
  };
}

function isMentorMessage(value: unknown): value is MentorMessage {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    (value.role === "user" || value.role === "assistant") &&
    typeof value.content === "string" &&
    typeof value.createdAt === "string"
  );
}

function mentorMessages(value: unknown, fallback: MentorMessage[]) {
  if (!Array.isArray(value)) return fallback;
  return value.filter(isMentorMessage).slice(-12);
}

function isMentorSource(value: unknown): value is MentorResponseSource {
  return value === "ai" || value === "fallback";
}

function isFallbackReason(value: unknown): value is MentorFallbackReason {
  return [
    "disabled",
    "not_configured",
    "timeout",
    "authentication",
    "credits",
    "rate_limit",
    "provider",
    "invalid_response",
    "network",
    "unknown",
  ].includes(String(value));
}

function isManagementLevel(value: unknown): value is ManagementLevel {
  return value === "inicial" || value === "intermedio" || value === "avanzado";
}

const MENTOR_TOPICS = new Set<MentorTopic>([
  "cash_flow",
  "income_collection",
  "expense_payment",
  "weekly_records",
  "available_balance",
  "cash_projection",
  "upcoming_payments",
  "personal_business_separation",
  "fixed_variable_costs",
  "due_date_priority",
  "financing",
  "pricing",
  "customers",
  "formalization",
  "taxes",
  "professional_limits",
]);

function mentorTopics(value: unknown) {
  if (!Array.isArray(value)) return undefined;
  const topics = value.filter(
    (topic): topic is MentorTopic =>
      typeof topic === "string" && MENTOR_TOPICS.has(topic as MentorTopic),
  );
  return topics.length ? [...new Set(topics)].slice(0, 3) : undefined;
}

function diagnosticIds(value: unknown) {
  if (!Array.isArray(value)) return undefined;
  const ids = value
    .filter((id): id is string => typeof id === "string")
    .map((id) => id.trim().slice(0, 120))
    .filter(Boolean);
  return ids.length ? [...new Set(ids)].slice(0, 3) : undefined;
}

function mentorDiagnostics(value: unknown): MentorDiagnostics {
  const empty = createEmptyMentorDiagnostics();
  if (!isRecord(value)) return empty;

  const durationMs =
    typeof value.durationMs === "number" &&
    Number.isFinite(value.durationMs) &&
    value.durationMs >= 0
      ? value.durationMs
      : undefined;
  const selectedTopics = mentorTopics(value.selectedTopics);
  const selectedFragmentIds = diagnosticIds(value.selectedFragmentIds);

  return {
    enabled: typeof value.enabled === "boolean" ? value.enabled : null,
    configured:
      typeof value.configured === "boolean" ? value.configured : null,
    ...(typeof value.model === "string" && value.model
      ? { model: value.model }
      : {}),
    ...(isMentorSource(value.lastSource)
      ? { lastSource: value.lastSource }
      : {}),
    ...(durationMs !== undefined ? { durationMs } : {}),
    ...(isFallbackReason(value.fallbackReason)
      ? { fallbackReason: value.fallbackReason }
      : {}),
    ...(selectedTopics ? { selectedTopics } : {}),
    ...(selectedFragmentIds ? { selectedFragmentIds } : {}),
    ...(isCommunicationTone(value.communicationTone)
      ? { communicationTone: value.communicationTone }
      : {}),
    ...(isManagementLevel(value.managementLevel)
      ? { managementLevel: value.managementLevel }
      : {}),
  };
}

export function deserializeDemoState(raw: string): DemoState | null {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return null;

    const registration = registrationFromStored(parsed.registration);
    const isUserProfile =
      Boolean(registration) || parsed.profileSource === "user";
    const base = registration
      ? createInitialUserState(registration)
      : isUserProfile
        ? createInitialRenderState()
        : createInitialDemoState();
    const communicationTone = isCommunicationTone(parsed.communicationTone)
      ? parsed.communicationTone
      : registration?.communicationTone ?? "cercano";
    const assignedLevel =
      typeof parsed.assignedLevel === "number" &&
      Number.isFinite(parsed.assignedLevel)
        ? Math.min(5, Math.max(1, Math.round(parsed.assignedLevel)))
        : null;

    const businessProfile = mergeBusinessProfile(
      base.businessProfile,
      parsed.businessProfile,
    );
    const storedRegistrationDraft = registrationDraftFromStored(
      parsed.registrationDraft,
    );

    return {
      ...base,
      registration: registration
        ? { ...registration, communicationTone }
        : null,
      communicationTone,
      profileSource: isUserProfile ? "user" : "demo",
      registrationDraft:
        storedRegistrationDraft ??
        legacyRegistrationDraft(
          parsed,
          businessProfile,
          registration,
        ),
      businessProfile,
      onboardingCompleted: booleanValue(
        parsed.onboardingCompleted,
        base.onboardingCompleted,
      ),
      diagnosticCompleted: booleanValue(
        parsed.diagnosticCompleted,
        base.diagnosticCompleted,
      ),
      assignedLevel,
      completedLessonIds: stringArray(
        parsed.completedLessonIds,
        base.completedLessonIds,
      ),
      completedDailyCardIds: stringArray(
        parsed.completedDailyCardIds,
        base.completedDailyCardIds,
      ),
      mentorMessages: mentorMessages(
        parsed.mentorMessages,
        base.mentorMessages,
      ),
      mentorDiagnostics: mentorDiagnostics(parsed.mentorDiagnostics),
    };
  } catch {
    return null;
  }
}

export function serializeDemoState(state: DemoState) {
  return JSON.stringify({
    schemaVersion: 3,
    ...state,
    mentorMessages: state.mentorMessages.slice(-12),
  });
}
