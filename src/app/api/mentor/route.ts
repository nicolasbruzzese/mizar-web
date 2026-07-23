import { getMentorServerConfig } from "@/lib/server/mentorEnv";
import { getFallbackMentorResponse } from "@/services/mentor/FallbackMentorService";
import {
  OpenRouterMentorError,
  OpenRouterMentorService,
} from "@/services/mentor/OpenRouterMentorService";
import {
  buildMentorResponseDiagnostics,
  prepareMentorInputs,
} from "@/services/mentor/prepareMentorInputs";
import {
  INVALID_MENTOR_REQUEST_MESSAGE,
  validateMentorRequest,
} from "@/services/mentor/validateMentorRequest";
import type {
  MentorFallbackReason,
  MentorRequest,
  MentorResponseInputs,
  MentorResponse,
  MentorResponseSource,
  MentorTopic,
  ManagementLevel,
  CommunicationTone,
} from "@/types/mentor";

export const runtime = "nodejs";

const MAX_REQUEST_BODY_LENGTH = 32_000;

interface MentorLogEntry {
  requestId: string;
  source: MentorResponseSource;
  durationMs: number;
  externalStatus?: number;
  model?: string;
  fallbackReason?: MentorFallbackReason;
  selectedTopics?: MentorTopic[];
  selectedFragmentIds?: string[];
  communicationTone?: CommunicationTone;
  managementLevel?: ManagementLevel;
}

function elapsedMilliseconds(startedAt: number) {
  return Math.max(0, Math.round(performance.now() - startedAt));
}

function logMentorResult(entry: MentorLogEntry) {
  console.info("mentor_request", entry);
}

function fallbackResponse(
  request: MentorRequest,
  requestId: string,
  startedAt: number,
  fallbackReason: MentorFallbackReason,
  model?: string,
  externalStatus?: number,
  preparedInputs: MentorResponseInputs = prepareMentorInputs(request),
) {
  const durationMs = elapsedMilliseconds(startedAt);
  const diagnostics = buildMentorResponseDiagnostics(preparedInputs);
  const response: MentorResponse = {
    message: getFallbackMentorResponse(request, preparedInputs),
    source: "fallback",
    requestId,
    durationMs,
    ...(model ? { model } : {}),
    fallbackReason,
    diagnostics,
  };

  logMentorResult({
    requestId,
    source: response.source,
    durationMs,
    ...(externalStatus !== undefined ? { externalStatus } : {}),
    ...(model ? { model } : {}),
    fallbackReason,
    ...diagnostics,
  });

  return Response.json(response);
}

export function GET() {
  const config = getMentorServerConfig();

  return Response.json({
    enabled: config.enabled,
    configured: Boolean(config.apiKey),
    model: config.model,
    fallbackAvailable: true,
  });
}

export async function POST(request: Request) {
  const requestId = crypto.randomUUID();
  const startedAt = performance.now();

  const declaredLength = Number(request.headers.get("content-length"));
  if (
    Number.isFinite(declaredLength) &&
    declaredLength > MAX_REQUEST_BODY_LENGTH
  ) {
    return Response.json(
      { error: INVALID_MENTOR_REQUEST_MESSAGE },
      { status: 400 },
    );
  }

  let body: unknown;
  try {
    const rawBody = await request.text();
    if (rawBody.length > MAX_REQUEST_BODY_LENGTH) {
      throw new Error("Invalid request body");
    }
    body = JSON.parse(rawBody);
  } catch {
    return Response.json(
      { error: INVALID_MENTOR_REQUEST_MESSAGE },
      { status: 400 },
    );
  }

  const validation = validateMentorRequest(body);
  if (!validation.success) {
    return Response.json({ error: validation.error }, { status: 400 });
  }

  const config = getMentorServerConfig();
  const preparedInputs = prepareMentorInputs(validation.data);
  if (!config.enabled) {
    return fallbackResponse(
      validation.data,
      requestId,
      startedAt,
      "disabled",
      undefined,
      undefined,
      preparedInputs,
    );
  }
  if (!config.apiKey) {
    return fallbackResponse(
      validation.data,
      requestId,
      startedAt,
      "not_configured",
      undefined,
      undefined,
      preparedInputs,
    );
  }

  try {
    const service = new OpenRouterMentorService(config);
    const result = await service.getResponse(
      validation.data,
      preparedInputs,
    );
    const durationMs = elapsedMilliseconds(startedAt);
    const diagnostics = buildMentorResponseDiagnostics(preparedInputs);
    const response: MentorResponse = {
      message: result.message,
      source: "ai",
      requestId,
      durationMs,
      model: result.model,
      diagnostics,
    };

    logMentorResult({
      requestId,
      source: response.source,
      durationMs,
      externalStatus: result.externalStatus,
      model: result.model,
      ...diagnostics,
    });

    return Response.json(response);
  } catch (error) {
    const reason =
      error instanceof OpenRouterMentorError ? error.reason : "unknown";
    const externalStatus =
      error instanceof OpenRouterMentorError
        ? error.externalStatus
        : undefined;

    return fallbackResponse(
      validation.data,
      requestId,
      startedAt,
      reason,
      config.model,
      externalStatus,
      preparedInputs,
    );
  }
}
