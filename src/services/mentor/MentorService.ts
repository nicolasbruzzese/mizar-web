import type { MentorRequest, MentorResponse } from "@/types/mentor";

export interface MentorRequestOptions {
  signal?: AbortSignal;
}

export interface MentorService {
  getResponse(
    request: MentorRequest,
    options?: MentorRequestOptions,
  ): Promise<MentorResponse>;
}
