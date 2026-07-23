import { buildIndustryContext } from "@/services/mentor/buildIndustryContext";
import { getManagementLevel } from "@/services/mentor/getManagementDepthInstruction";
import { selectCuratedMentorContent } from "@/services/mentor/selectCuratedMentorContent";
import type {
  MentorRequest,
  MentorResponseDiagnostics,
  MentorResponseInputs,
} from "@/types/mentor";

export function prepareMentorInputs(
  request: MentorRequest,
): MentorResponseInputs {
  const { profile, progress } = request.context;
  const managementLevel = getManagementLevel(
    progress.assignedLevel,
    profile.managementPerception,
  );
  const curatedContent = selectCuratedMentorContent({
    message: request.message,
    context: request.context,
    managementLevel,
  });

  return {
    profile,
    progress,
    curatedContent,
    managementLevel,
    industryContext: buildIndustryContext(profile),
  };
}

export function buildMentorResponseDiagnostics(
  inputs: MentorResponseInputs,
): MentorResponseDiagnostics {
  return {
    selectedTopics: [
      ...new Set(inputs.curatedContent.map(({ topic }) => topic)),
    ],
    selectedFragmentIds: inputs.curatedContent.map(({ id }) => id),
    communicationTone: inputs.profile.communicationTone,
    managementLevel: inputs.managementLevel,
  };
}

