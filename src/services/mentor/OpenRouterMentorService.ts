import "server-only";

import type { MentorServerConfig } from "@/lib/server/mentorEnv";
import { buildMentorMessages } from "@/services/mentor/buildMentorPrompt";
import { prepareMentorInputs } from "@/services/mentor/prepareMentorInputs";
import { validateMentorResponse } from "@/services/mentor/validateMentorResponse";
import type {
  MentorFallbackReason,
  MentorRequest,
  MentorResponseInputs,
} from "@/types/mentor";

const OPENROUTER_CHAT_COMPLETIONS_URL =
  "https://openrouter.ai/api/v1/chat/completions";

interface OpenRouterMentorResult {
  message: string;
  model: string;
  externalStatus: number;
}

export class OpenRouterMentorError extends Error {
  constructor(
    public readonly reason: MentorFallbackReason,
    public readonly externalStatus?: number,
  ) {
    super("OpenRouter mentor request failed");
    this.name = "OpenRouterMentorError";
  }
}

function fallbackReasonForStatus(status: number): MentorFallbackReason {
  if (status === 401) return "authentication";
  if (status === 402) return "credits";
  if (status === 429) return "rate_limit";
  return "provider";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function extractMessage(value: unknown) {
  if (!isRecord(value) || !Array.isArray(value.choices)) return null;

  const choice = value.choices[0];
  if (!isRecord(choice) || !isRecord(choice.message)) return null;

  const content = choice.message.content;
  if (typeof content !== "string") return null;

  const message = content.trim();
  return message || null;
}

export class OpenRouterMentorService {
  constructor(private readonly config: MentorServerConfig) {}

  async getResponse(
    request: MentorRequest,
    preparedInputs: MentorResponseInputs = prepareMentorInputs(request),
  ): Promise<OpenRouterMentorResult> {
    if (!this.config.apiKey) {
      throw new OpenRouterMentorError("not_configured");
    }

    const controller = new AbortController();
    let timedOut = false;
    const timeoutId = globalThis.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, this.config.timeoutMs);

    const headers = new Headers({
      Authorization: `Bearer ${this.config.apiKey}`,
      "Content-Type": "application/json",
    });
    if (this.config.siteUrl) {
      headers.set("HTTP-Referer", this.config.siteUrl);
    }
    if (this.config.appName) {
      headers.set("X-OpenRouter-Title", this.config.appName);
    }

    try {
      const response = await fetch(OPENROUTER_CHAT_COMPLETIONS_URL, {
        method: "POST",
        headers,
        body: JSON.stringify({
          model: this.config.model,
          stream: false,
          temperature: 0.35,
          max_tokens: this.config.maxOutputTokens,
          reasoning: {
            effort: "none",
            exclude: true,
          },
          messages: buildMentorMessages(request, preparedInputs),
        }),
        cache: "no-store",
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new OpenRouterMentorError(
          fallbackReasonForStatus(response.status),
          response.status,
        );
      }

      let responseBody: unknown;
      try {
        responseBody = await response.json();
      } catch {
        throw new OpenRouterMentorError(
          "invalid_response",
          response.status,
        );
      }

      const extractedMessage = extractMessage(responseBody);
      const validation = validateMentorResponse(extractedMessage);
      if (!validation.valid) {
        throw new OpenRouterMentorError(
          "invalid_response",
          response.status,
        );
      }

      return {
        message: validation.message,
        model: this.config.model,
        externalStatus: response.status,
      };
    } catch (error) {
      if (error instanceof OpenRouterMentorError) throw error;
      if (timedOut) throw new OpenRouterMentorError("timeout");
      throw new OpenRouterMentorError("network");
    } finally {
      globalThis.clearTimeout(timeoutId);
    }
  }
}
