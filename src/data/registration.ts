import { DEFAULT_COMMUNICATION_TONE } from "@/data/communicationTones";
import { ARGENTINA_COUNTRY, challengeOptions } from "@/data/onboarding";
import type {
  BusinessChallenge,
  RegistrationDraft,
  RegistrationEntrySource,
} from "@/types";

export const REGISTRATION_TOTAL_STEPS = 9;

const businessChallengeValues = new Set<BusinessChallenge>(
  challengeOptions.map(({ value }) => value),
);

const legacyChallengeByNormalizedLabel = new Map(
  challengeOptions.map(({ value, label }) => [
    label
      .replace(/\.$/u, "")
      .toLocaleLowerCase("es")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/gu, ""),
    value,
  ]),
);

export function isBusinessChallenge(
  value: unknown,
): value is BusinessChallenge {
  return (
    typeof value === "string" &&
    businessChallengeValues.has(value as BusinessChallenge)
  );
}

export function normalizeBusinessChallenges(
  value: unknown,
  legacyValue?: unknown,
): BusinessChallenge[] {
  const candidates = Array.isArray(value) ? value : [];
  const normalized = candidates.filter(isBusinessChallenge);

  if (!normalized.length && typeof legacyValue === "string") {
    if (isBusinessChallenge(legacyValue)) {
      normalized.push(legacyValue);
    } else {
      const legacyKey = legacyValue
        .trim()
        .replace(/\.$/u, "")
        .toLocaleLowerCase("es")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/gu, "");
      const migrated = legacyChallengeByNormalizedLabel.get(legacyKey);
      if (migrated) normalized.push(migrated);
    }
  }

  return [...new Set(normalized)];
}

export function businessChallengeLabel(value: BusinessChallenge) {
  return (
    challengeOptions
      .find((option) => option.value === value)
      ?.label.replace(/\.$/u, "") ?? value
  );
}

export function primaryChallengeFrom(
  challenges: readonly BusinessChallenge[],
) {
  const firstChallenge = challenges[0];
  return firstChallenge ? businessChallengeLabel(firstChallenge) : "";
}

export function createRegistrationDraft({
  source,
  businessName,
}: {
  source: RegistrationEntrySource;
  businessName?: string;
}): RegistrationDraft {
  return {
    entrySource: source,
    currentStep: 1,
    businessName: source === "hero-business-name" ? businessName?.trim() ?? "" : "",
    businessSituation: "",
    industry: "",
    otherIndustry: "",
    mainChallenges: [],
    stage: "",
    employeeRange: "",
    country: ARGENTINA_COUNTRY,
    region: "",
    city: "",
    managementConfidence: "",
    formalizationStatus: "",
    fullName: "",
    email: "",
    acceptedTerms: false,
    communicationTone: DEFAULT_COMMUNICATION_TONE,
  };
}
