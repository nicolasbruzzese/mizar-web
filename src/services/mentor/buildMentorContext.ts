import {
  formalizationOptions,
  industryOptions,
  managementOptions,
  stageOptions,
  teamSizeOptions,
} from "@/data/onboarding";
import { ARGENTINA_COUNTRY } from "@/data/onboarding";
import { businessChallengeLabel } from "@/data/registration";
import { getFirstName } from "@/lib/identity";
import type { DemoState } from "@/types";
import type {
  MentorFinancialSnapshot,
  MentorRequestContext,
} from "@/types/mentor";

const DAILY_CARD_NAMES: Record<string, string> = {
  "weekly-expenses": "Registrá los gastos de la semana",
  "due-payments": "Revisá 2 pagos por vencer",
};

function optionLabel(
  value: string,
  options: ReadonlyArray<{ value: string; label: string }>,
) {
  return options
    .find((option) => option.value === value)
    ?.label.replace(/\.$/u, "");
}

function completedLessonNames(lessonIds: string[]) {
  return lessonIds.flatMap((lessonId) =>
    lessonId === "flujo-de-caja" ? ["Cómo leer tu flujo de caja"] : [],
  );
}

function completedDailyCardNames(cardIds: string[]) {
  return cardIds.flatMap((cardId) =>
    DAILY_CARD_NAMES[cardId] ? [DAILY_CARD_NAMES[cardId]] : [],
  );
}

function explicitFinancialSnapshot(
  snapshot?: MentorFinancialSnapshot,
): MentorFinancialSnapshot | undefined {
  if (!snapshot) return undefined;

  const filtered: MentorFinancialSnapshot = {};
  if (
    typeof snapshot.availableCash === "number" &&
    Number.isFinite(snapshot.availableCash)
  ) {
    filtered.availableCash = snapshot.availableCash;
  }
  if (
    typeof snapshot.upcomingPayments === "number" &&
    Number.isFinite(snapshot.upcomingPayments)
  ) {
    filtered.upcomingPayments = snapshot.upcomingPayments;
  }
  if (
    typeof snapshot.nextExpectedIncome === "number" &&
    Number.isFinite(snapshot.nextExpectedIncome)
  ) {
    filtered.nextExpectedIncome = snapshot.nextExpectedIncome;
  }

  return Object.keys(filtered).length ? filtered : undefined;
}

export function buildMentorContext(
  state: DemoState,
  financialSnapshot?: MentorFinancialSnapshot,
): MentorRequestContext {
  const { businessProfile } = state;
  const industry =
    businessProfile.industry === "other" && businessProfile.otherIndustry.trim()
      ? businessProfile.otherIndustry.trim()
      : optionLabel(businessProfile.industry, industryOptions);
  const stage = optionLabel(businessProfile.stage, stageOptions);
  const employees = optionLabel(
    businessProfile.employeeRange,
    teamSizeOptions,
  );
  const formalized = optionLabel(
    businessProfile.formalizationStatus,
    formalizationOptions,
  );
  const managementPerception = optionLabel(
    businessProfile.managementConfidence,
    managementOptions,
  );
  const filteredSnapshot = explicitFinancialSnapshot(financialSnapshot);
  const mainChallenges = businessProfile.mainChallenges.map(
    businessChallengeLabel,
  );
  const firstName = getFirstName(
    state.registration?.fullName,
    state.profileSource,
  );

  return {
    profile: {
      ...(firstName ? { firstName } : {}),
      communicationTone: state.communicationTone,
      ...(businessProfile.businessName.trim()
        ? { businessName: businessProfile.businessName.trim() }
        : {}),
      ...(industry ? { industry } : {}),
      ...(stage ? { stage } : {}),
      ...(employees ? { employees } : {}),
      country: ARGENTINA_COUNTRY,
      ...(businessProfile.region ? { region: businessProfile.region } : {}),
      ...(businessProfile.city ? { city: businessProfile.city } : {}),
      ...(formalized ? { formalized } : {}),
      ...(mainChallenges.length ? { mainChallenges } : {}),
      ...(mainChallenges[0]
        ? { mainChallenge: mainChallenges[0] }
        : businessProfile.primaryChallenge
          ? { mainChallenge: businessProfile.primaryChallenge }
          : {}),
      ...(managementPerception ? { managementPerception } : {}),
      currency: "ARS",
      currencyLabel: "pesos argentinos",
    },
    progress: {
      ...(state.assignedLevel !== null
        ? { assignedLevel: state.assignedLevel }
        : {}),
      currentLesson: state.completedLessonIds.includes("flujo-de-caja")
        ? "Proyectar tu próximo mes"
        : "Cómo leer tu flujo de caja",
      completedLessons: completedLessonNames(state.completedLessonIds),
      completedDailyCards: completedDailyCardNames(
        state.completedDailyCardIds,
      ),
      diagnosticCompleted: state.diagnosticCompleted,
      ...(!state.completedDailyCardIds.includes("due-payments")
        ? { currentAttention: "Revisá 2 pagos por vencer" }
        : {}),
      checkIns: [],
      ...(filteredSnapshot ? { financialSnapshot: filteredSnapshot } : {}),
    },
  };
}
