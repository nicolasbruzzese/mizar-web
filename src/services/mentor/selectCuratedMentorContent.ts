import { financeCuratedContent } from "@/data/mentor/curatedContent";
import type {
  CuratedMentorFragment,
  ManagementLevel,
  MentorRequestContext,
} from "@/types/mentor";

const MAX_SELECTED_FRAGMENTS = 3;
const MAX_TOTAL_CONTENT_LENGTH = 1_400;
const BROAD_QUERY_TERMS = [
  "primero",
  "prioridad",
  "negocio",
  "proximo paso",
  "por donde",
];

function normalize(value?: string) {
  return (
    value
      ?.toLocaleLowerCase("es")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/gu, "")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/gu, " ")
      .trim() ?? ""
  );
}

function includesKeyword(text: string, keyword: string) {
  return text.includes(normalize(keyword));
}

function fragmentScore(
  fragment: CuratedMentorFragment,
  message: string,
  context: MentorRequestContext,
  level: ManagementLevel,
) {
  const profile = context.profile;
  const progress = context.progress;
  const lesson = normalize(progress.currentLesson);
  const challenge = normalize(
    profile.mainChallenges?.join(" ") ?? profile.mainChallenge,
  );
  const attention = normalize(progress.currentAttention);

  let score = fragment.applicableLevels.includes(level) ? 1 : 0;
  for (const keyword of fragment.keywords) {
    if (includesKeyword(message, keyword)) score += 8;
    if (includesKeyword(attention, keyword)) score += 4;
    if (includesKeyword(lesson, keyword)) score += 3;
    if (includesKeyword(challenge, keyword)) score += 2;
  }

  return score;
}

export interface SelectCuratedMentorContentInput {
  message: string;
  context: MentorRequestContext;
  managementLevel: ManagementLevel;
}

export function selectCuratedMentorContent({
  message,
  context,
  managementLevel,
}: SelectCuratedMentorContentInput) {
  const normalizedMessage = normalize(message);
  const hasDirectMatch = financeCuratedContent.some((fragment) =>
    fragment.keywords.some((keyword) =>
      includesKeyword(normalizedMessage, keyword),
    ),
  );
  const isBroadQuery = BROAD_QUERY_TERMS.some((term) =>
    normalizedMessage.includes(term),
  );

  if (!hasDirectMatch && !isBroadQuery) return [];

  const ranked = financeCuratedContent
    .map((fragment) => ({
      fragment,
      score: fragmentScore(
        fragment,
        normalizedMessage,
        context,
        managementLevel,
      ),
    }))
    .filter(({ score }) => score > 1)
    .sort(
      (left, right) =>
        right.score - left.score ||
        left.fragment.id.localeCompare(right.fragment.id),
    );

  const selected: CuratedMentorFragment[] = [];
  let totalLength = 0;

  for (const { fragment } of ranked) {
    if (selected.some(({ id }) => id === fragment.id)) continue;
    if (totalLength + fragment.content.length > MAX_TOTAL_CONTENT_LENGTH) {
      continue;
    }

    selected.push(fragment);
    totalLength += fragment.content.length;
    if (selected.length === MAX_SELECTED_FRAGMENTS) break;
  }

  return selected;
}
