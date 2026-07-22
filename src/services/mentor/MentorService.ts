export interface MentorBusinessContext {
  businessName: string;
  industry: string;
  city: string;
  region: string;
  primaryChallenge: string;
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
