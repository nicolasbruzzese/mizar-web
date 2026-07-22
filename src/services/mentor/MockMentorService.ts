import {
  MENTOR_FALLBACK_RESPONSE,
  mentorResponseRules,
} from "@/data/mentorResponses";
import type { MentorRequest, MentorService } from "@/services/mentor/MentorService";

const DEFAULT_RESPONSE_DELAY = 520;

function normalizeMessage(message: string) {
  return message
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export class MockMentorService implements MentorService {
  constructor(private readonly responseDelay = DEFAULT_RESPONSE_DELAY) {}

  async getResponse({ message }: MentorRequest) {
    const normalizedMessage = normalizeMessage(message);
    const matchedRule = mentorResponseRules.find(({ keyword }) =>
      normalizedMessage.includes(keyword),
    );

    await new Promise<void>((resolve) => {
      globalThis.setTimeout(
        resolve,
        Math.min(800, Math.max(0, this.responseDelay)),
      );
    });

    return matchedRule?.response ?? MENTOR_FALLBACK_RESPONSE;
  }
}

export const mockMentorService: MentorService = new MockMentorService();
