import { isCommunicationTone } from "@/config/communicationTones";
import type {
  MentorBusinessProfileContext,
  MentorCheckIn,
  MentorFinancialSnapshot,
  MentorHistoryMessage,
  MentorProgressContext,
  MentorRequest,
  MentorRequestContext,
} from "@/types/mentor";

const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_LENGTH = 6;
const MAX_HISTORY_MESSAGE_LENGTH = 1500;
const MAX_FIRST_NAME_LENGTH = 80;
const MAX_BUSINESS_NAME_LENGTH = 120;
const MAX_SHORT_CONTEXT_LENGTH = 120;
const MAX_LONG_CONTEXT_LENGTH = 200;
const MAX_COMPLETED_ITEMS = 12;
const MAX_CHECK_INS = 6;

const REQUEST_KEYS = new Set(["message", "history", "context"]);
const HISTORY_KEYS = new Set(["role", "content"]);
const CONTEXT_KEYS = new Set(["profile", "progress"]);
const PROFILE_KEYS = new Set([
  "firstName",
  "communicationTone",
  "businessName",
  "industry",
  "stage",
  "employees",
  "country",
  "region",
  "city",
  "formalized",
  "mainChallenges",
  "mainChallenge",
  "managementPerception",
  "availableTimeMinutes",
  "currency",
  "currencyLabel",
]);
const PROGRESS_KEYS = new Set([
  "assignedLevel",
  "currentLesson",
  "completedLessons",
  "completedDailyCards",
  "diagnosticCompleted",
  "currentAttention",
  "checkIns",
  "financialSnapshot",
]);
const CHECK_IN_KEYS = new Set(["id", "type", "answer", "createdAt"]);
const FINANCIAL_KEYS = new Set([
  "availableCash",
  "upcomingPayments",
  "nextExpectedIncome",
]);
const CHECK_IN_TYPES = new Set<MentorCheckIn["type"]>([
  "upcoming_payments",
  "expenses_registered",
  "personal_business_separation",
]);

export const INVALID_MENTOR_REQUEST_MESSAGE =
  "La solicitud del mentor no es válida.";

type ValidationResult =
  | { success: true; data: MentorRequest }
  | { success: false; error: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasOnlyKeys(
  value: Record<string, unknown>,
  allowedKeys: ReadonlySet<string>,
) {
  return Object.keys(value).every((key) => allowedKeys.has(key));
}

function normalizeSpaces(value: string) {
  return value.replace(/\s+/gu, " ").trim();
}

function requiredText(value: unknown, maximumLength: number) {
  if (typeof value !== "string") return null;
  const normalized = normalizeSpaces(value);
  if (!normalized || normalized.length > maximumLength) return null;
  return normalized;
}

function optionalText(
  value: unknown,
  maximumLength: number,
): string | undefined | null {
  if (value === undefined) return undefined;
  if (typeof value !== "string") return null;
  const normalized = normalizeSpaces(value);
  if (!normalized) return undefined;
  if (normalized.length > maximumLength) return null;
  return normalized;
}

function validateHistory(value: unknown): MentorHistoryMessage[] | null {
  if (!Array.isArray(value) || value.length > MAX_HISTORY_LENGTH) return null;

  const history: MentorHistoryMessage[] = [];
  for (const item of value) {
    if (
      !isRecord(item) ||
      !hasOnlyKeys(item, HISTORY_KEYS) ||
      (item.role !== "user" && item.role !== "assistant")
    ) {
      return null;
    }

    const content = requiredText(item.content, MAX_HISTORY_MESSAGE_LENGTH);
    if (!content) return null;
    history.push({ role: item.role, content });
  }

  return history;
}

function validateStringArray(value: unknown) {
  if (value === undefined) return undefined;
  if (!Array.isArray(value) || value.length > MAX_COMPLETED_ITEMS) return null;

  const values: string[] = [];
  for (const item of value) {
    const normalized = requiredText(item, MAX_LONG_CONTEXT_LENGTH);
    if (!normalized) return null;
    values.push(normalized);
  }

  return [...new Set(values)];
}

function validateFinancialSnapshot(
  value: unknown,
): MentorFinancialSnapshot | undefined | null {
  if (value === undefined) return undefined;
  if (!isRecord(value) || !hasOnlyKeys(value, FINANCIAL_KEYS)) return null;

  const snapshot: MentorFinancialSnapshot = {};
  for (const key of FINANCIAL_KEYS) {
    const amount = value[key];
    if (amount === undefined) continue;
    if (typeof amount !== "number" || !Number.isFinite(amount)) return null;
    snapshot[key as keyof MentorFinancialSnapshot] = amount;
  }

  return snapshot;
}

function validateCheckIns(value: unknown): MentorCheckIn[] | undefined | null {
  if (value === undefined) return undefined;
  if (!Array.isArray(value) || value.length > MAX_CHECK_INS) return null;

  const checkIns: MentorCheckIn[] = [];
  for (const item of value) {
    if (!isRecord(item) || !hasOnlyKeys(item, CHECK_IN_KEYS)) return null;

    const id = requiredText(item.id, 80);
    const createdAt = requiredText(item.createdAt, 50);
    if (
      !id ||
      !createdAt ||
      !CHECK_IN_TYPES.has(item.type as MentorCheckIn["type"])
    ) {
      return null;
    }

    const answer = item.answer;
    if (
      typeof answer !== "boolean" &&
      !(typeof answer === "number" && Number.isFinite(answer)) &&
      !(typeof answer === "string" && answer.trim().length <= 200)
    ) {
      return null;
    }

    checkIns.push({
      id,
      type: item.type as MentorCheckIn["type"],
      answer: typeof answer === "string" ? normalizeSpaces(answer) : answer,
      createdAt,
    });
  }

  return checkIns;
}

function validateProfile(
  value: unknown,
): MentorBusinessProfileContext | null {
  if (!isRecord(value) || !hasOnlyKeys(value, PROFILE_KEYS)) return null;
  if (!isCommunicationTone(value.communicationTone)) return null;

  const firstName = optionalText(value.firstName, MAX_FIRST_NAME_LENGTH);
  const businessName = optionalText(
    value.businessName,
    MAX_BUSINESS_NAME_LENGTH,
  );
  const industry = optionalText(value.industry, MAX_SHORT_CONTEXT_LENGTH);
  const stage = optionalText(value.stage, MAX_SHORT_CONTEXT_LENGTH);
  const employees = optionalText(value.employees, MAX_SHORT_CONTEXT_LENGTH);
  const country = requiredText(value.country, MAX_SHORT_CONTEXT_LENGTH);
  const region = optionalText(value.region, MAX_SHORT_CONTEXT_LENGTH);
  const city = optionalText(value.city, MAX_SHORT_CONTEXT_LENGTH);
  const formalized = optionalText(value.formalized, MAX_SHORT_CONTEXT_LENGTH);
  const mainChallenge = optionalText(
    value.mainChallenge,
    MAX_LONG_CONTEXT_LENGTH,
  );
  const mainChallenges = validateStringArray(value.mainChallenges);
  const managementPerception = optionalText(
    value.managementPerception,
    MAX_LONG_CONTEXT_LENGTH,
  );

  if (
    [
      firstName,
      businessName,
      industry,
      stage,
      employees,
      region,
      city,
      formalized,
      mainChallenges,
      mainChallenge,
      managementPerception,
    ].includes(null) ||
    !country ||
    value.currency !== "ARS" ||
    value.currencyLabel !== "pesos argentinos"
  ) {
    return null;
  }

  let availableTimeMinutes: number | undefined;
  if (value.availableTimeMinutes !== undefined) {
    if (
      typeof value.availableTimeMinutes !== "number" ||
      !Number.isInteger(value.availableTimeMinutes) ||
      value.availableTimeMinutes < 1 ||
      value.availableTimeMinutes > 480
    ) {
      return null;
    }
    availableTimeMinutes = value.availableTimeMinutes;
  }

  return {
    ...(firstName ? { firstName } : {}),
    communicationTone: value.communicationTone,
    ...(businessName ? { businessName } : {}),
    ...(industry ? { industry } : {}),
    ...(stage ? { stage } : {}),
    ...(employees ? { employees } : {}),
    country,
    ...(region ? { region } : {}),
    ...(city ? { city } : {}),
    ...(formalized ? { formalized } : {}),
    ...(mainChallenges?.length ? { mainChallenges } : {}),
    ...(mainChallenge ? { mainChallenge } : {}),
    ...(managementPerception ? { managementPerception } : {}),
    ...(availableTimeMinutes ? { availableTimeMinutes } : {}),
    currency: "ARS",
    currencyLabel: "pesos argentinos",
  };
}

function validateProgress(value: unknown): MentorProgressContext | null {
  if (
    !isRecord(value) ||
    !hasOnlyKeys(value, PROGRESS_KEYS) ||
    typeof value.diagnosticCompleted !== "boolean"
  ) {
    return null;
  }

  const currentLesson = optionalText(
    value.currentLesson,
    MAX_LONG_CONTEXT_LENGTH,
  );
  const completedLessons = validateStringArray(value.completedLessons);
  const completedDailyCards = validateStringArray(value.completedDailyCards);
  const currentAttention = optionalText(
    value.currentAttention,
    MAX_LONG_CONTEXT_LENGTH,
  );
  const checkIns = validateCheckIns(value.checkIns);
  const financialSnapshot = validateFinancialSnapshot(value.financialSnapshot);

  if (
    [
      currentLesson,
      completedLessons,
      completedDailyCards,
      currentAttention,
      checkIns,
      financialSnapshot,
    ].includes(null)
  ) {
    return null;
  }

  let assignedLevel: number | undefined;
  if (value.assignedLevel !== undefined) {
    if (
      typeof value.assignedLevel !== "number" ||
      !Number.isInteger(value.assignedLevel) ||
      value.assignedLevel < 1 ||
      value.assignedLevel > 5
    ) {
      return null;
    }
    assignedLevel = value.assignedLevel;
  }

  return {
    ...(assignedLevel ? { assignedLevel } : {}),
    ...(currentLesson ? { currentLesson } : {}),
    ...(completedLessons ? { completedLessons } : {}),
    ...(completedDailyCards ? { completedDailyCards } : {}),
    diagnosticCompleted: value.diagnosticCompleted,
    ...(currentAttention ? { currentAttention } : {}),
    ...(checkIns ? { checkIns } : {}),
    ...(financialSnapshot ? { financialSnapshot } : {}),
  };
}

function validateContext(value: unknown): MentorRequestContext | null {
  if (!isRecord(value) || !hasOnlyKeys(value, CONTEXT_KEYS)) return null;

  const profile = validateProfile(value.profile);
  const progress = validateProgress(value.progress);
  return profile && progress ? { profile, progress } : null;
}

export function validateMentorRequest(value: unknown): ValidationResult {
  if (!isRecord(value) || !hasOnlyKeys(value, REQUEST_KEYS)) {
    return { success: false, error: INVALID_MENTOR_REQUEST_MESSAGE };
  }

  const message = requiredText(value.message, MAX_MESSAGE_LENGTH);
  const history = validateHistory(value.history);
  const context = validateContext(value.context);

  if (!message || !history || !context) {
    return { success: false, error: INVALID_MENTOR_REQUEST_MESSAGE };
  }

  return {
    success: true,
    data: { message, history, context },
  };
}
