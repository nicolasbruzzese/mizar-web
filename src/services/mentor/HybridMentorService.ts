import { ApiMentorError, apiMentorService } from "@/services/mentor/ApiMentorService";
import { getFallbackMentorResponse } from "@/services/mentor/FallbackMentorService";
import type {
  MentorRequestOptions,
  MentorService,
} from "@/services/mentor/MentorService";
import type { MentorFallbackReason, MentorRequest } from "@/types/mentor";
import {
  buildMentorResponseDiagnostics,
  prepareMentorInputs,
} from "@/services/mentor/prepareMentorInputs";

export class HybridMentorService implements MentorService {
  constructor(private readonly apiService: MentorService = apiMentorService) {}

  async getResponse(
    request: MentorRequest,
    options?: MentorRequestOptions,
  ) {
    const startedAt = performance.now();

    try {
      return await this.apiService.getResponse(request, options);
    } catch (error) {
      const fallbackReason: MentorFallbackReason =
        error instanceof ApiMentorError ? error.reason : "unknown";
      const preparedInputs = prepareMentorInputs(request);

      return {
        message: getFallbackMentorResponse(request, preparedInputs),
        source: "fallback" as const,
        requestId: `client-${crypto.randomUUID()}`,
        durationMs: Math.max(0, Math.round(performance.now() - startedAt)),
        fallbackReason,
        diagnostics: buildMentorResponseDiagnostics(preparedInputs),
      };
    }
  }
}

export const hybridMentorService: MentorService =
  new HybridMentorService();
