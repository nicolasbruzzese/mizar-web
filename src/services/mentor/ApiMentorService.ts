import type {
  MentorRequestOptions,
  MentorService,
} from "@/services/mentor/MentorService";
import type {
  MentorFallbackReason,
  MentorHealthResponse,
  MentorRequest,
  MentorResponse,
  MentorResponseDiagnostics,
  MentorTopic,
} from "@/types/mentor";
import { isCommunicationTone } from "@/config/communicationTones";
import { validateMentorResponse } from "@/services/mentor/validateMentorResponse";

const DEFAULT_CLIENT_TIMEOUT_MS = 12_000;

const FALLBACK_REASONS = new Set<MentorFallbackReason>([
  "disabled",
  "not_configured",
  "timeout",
  "authentication",
  "credits",
  "rate_limit",
  "provider",
  "invalid_response",
  "network",
  "unknown",
]);
const MANAGEMENT_LEVELS = new Set(["inicial", "intermedio", "avanzado"]);
const MENTOR_TOPICS = new Set<MentorTopic>([
  "cash_flow",
  "income_collection",
  "expense_payment",
  "weekly_records",
  "available_balance",
  "cash_projection",
  "upcoming_payments",
  "personal_business_separation",
  "fixed_variable_costs",
  "due_date_priority",
  "financing",
  "pricing",
  "customers",
  "formalization",
  "taxes",
  "professional_limits",
]);

export class ApiMentorError extends Error {
  constructor(public readonly reason: MentorFallbackReason) {
    super("Mentor API request failed");
    this.name = "ApiMentorError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFallbackReason(value: unknown): value is MentorFallbackReason {
  return (
    typeof value === "string" &&
    FALLBACK_REASONS.has(value as MentorFallbackReason)
  );
}

function parseDiagnostics(
  value: unknown,
): MentorResponseDiagnostics | undefined | null {
  if (value === undefined) return undefined;
  if (
    !isRecord(value) ||
    !Array.isArray(value.selectedTopics) ||
    !value.selectedTopics.every(
      (topic) => typeof topic === "string" && MENTOR_TOPICS.has(topic as MentorTopic),
    ) ||
    !Array.isArray(value.selectedFragmentIds) ||
    !value.selectedFragmentIds.every(
      (id) => typeof id === "string" && id.length <= 120,
    ) ||
    !isCommunicationTone(value.communicationTone) ||
    typeof value.managementLevel !== "string" ||
    !MANAGEMENT_LEVELS.has(value.managementLevel)
  ) {
    return null;
  }

  return {
    selectedTopics: value.selectedTopics as MentorTopic[],
    selectedFragmentIds: value.selectedFragmentIds,
    communicationTone: value.communicationTone,
    managementLevel: value.managementLevel as MentorResponseDiagnostics["managementLevel"],
  };
}

function parseMentorResponse(value: unknown): MentorResponse | null {
  if (
    !isRecord(value) ||
    typeof value.message !== "string" ||
    (value.source !== "ai" && value.source !== "fallback") ||
    typeof value.requestId !== "string" ||
    !value.requestId ||
    typeof value.durationMs !== "number" ||
    !Number.isFinite(value.durationMs) ||
    value.durationMs < 0
  ) {
    return null;
  }
  const messageValidation = validateMentorResponse(value.message);
  if (!messageValidation.valid) return null;

  if (value.model !== undefined && typeof value.model !== "string") return null;
  if (
    value.fallbackReason !== undefined &&
    !isFallbackReason(value.fallbackReason)
  ) {
    return null;
  }

  const diagnostics = parseDiagnostics(value.diagnostics);
  if (diagnostics === null) return null;

  return {
    message: messageValidation.message,
    source: value.source,
    requestId: value.requestId,
    durationMs: value.durationMs,
    ...(value.model ? { model: value.model } : {}),
    ...(value.fallbackReason
      ? { fallbackReason: value.fallbackReason }
      : {}),
    ...(diagnostics ? { diagnostics } : {}),
  };
}

function parseHealthResponse(value: unknown): MentorHealthResponse | null {
  if (
    !isRecord(value) ||
    typeof value.enabled !== "boolean" ||
    typeof value.configured !== "boolean" ||
    typeof value.model !== "string" ||
    !value.model ||
    value.fallbackAvailable !== true
  ) {
    return null;
  }

  return {
    enabled: value.enabled,
    configured: value.configured,
    model: value.model,
    fallbackAvailable: true,
  };
}

async function fetchWithTimeout(
  input: string,
  init: RequestInit,
  timeoutMs: number,
  externalSignal?: AbortSignal,
) {
  const controller = new AbortController();
  let timedOut = false;
  const abortFromExternalSignal = () => controller.abort();
  if (externalSignal?.aborted) {
    controller.abort();
  } else {
    externalSignal?.addEventListener("abort", abortFromExternalSignal, {
      once: true,
    });
  }
  const timeoutId = globalThis.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } catch {
    throw new ApiMentorError(timedOut ? "timeout" : "network");
  } finally {
    globalThis.clearTimeout(timeoutId);
    externalSignal?.removeEventListener("abort", abortFromExternalSignal);
  }
}

export class ApiMentorService implements MentorService {
  constructor(private readonly timeoutMs = DEFAULT_CLIENT_TIMEOUT_MS) {}

  async getResponse(
    request: MentorRequest,
    options?: MentorRequestOptions,
  ) {
    const response = await fetchWithTimeout(
      "/api/mentor",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(request),
        cache: "no-store",
      },
      this.timeoutMs,
      options?.signal,
    );

    if (!response.ok) {
      throw new ApiMentorError("network");
    }

    let body: unknown;
    try {
      body = await response.json();
    } catch {
      throw new ApiMentorError("invalid_response");
    }

    const parsed = parseMentorResponse(body);
    if (!parsed) throw new ApiMentorError("invalid_response");
    return parsed;
  }

  async getHealth() {
    const response = await fetchWithTimeout(
      "/api/mentor",
      { method: "GET", cache: "no-store" },
      this.timeoutMs,
    );
    if (!response.ok) throw new ApiMentorError("network");

    let body: unknown;
    try {
      body = await response.json();
    } catch {
      throw new ApiMentorError("invalid_response");
    }

    const parsed = parseHealthResponse(body);
    if (!parsed) throw new ApiMentorError("invalid_response");
    return parsed;
  }
}

export const apiMentorService = new ApiMentorService();
