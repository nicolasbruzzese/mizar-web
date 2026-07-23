import type { CommunicationTone } from "@/types";

export interface MentorBusinessContext {
  firstName: string;
  businessName: string;
  industry: string;
  city: string;
  region: string;
  primaryChallenge: string;
  communicationTone: CommunicationTone;
  assignedLevel: number | null;
  completedLessonIds: string[];
}

export interface MentorRequest {
  message: string;
  context: MentorBusinessContext;
}

export interface MentorService {
  getResponse(request: MentorRequest): Promise<string>;
}
