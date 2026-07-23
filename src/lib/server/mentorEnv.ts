import "server-only";

const DEFAULT_MODEL = "qwen/qwen3.6-flash";
const DEFAULT_APP_NAME = "Mizar";
const DEFAULT_TIMEOUT_MS = 8000;
const DEFAULT_MAX_OUTPUT_TOKENS = 350;

const MIN_TIMEOUT_MS = 1000;
const MAX_TIMEOUT_MS = 15000;
const MIN_OUTPUT_TOKENS = 100;
const MAX_OUTPUT_TOKENS = 600;

export interface MentorServerConfig {
  apiKey: string | undefined;
  model: string;
  siteUrl: string | undefined;
  appName: string;
  enabled: boolean;
  timeoutMs: number;
  maxOutputTokens: number;
}

function optionalString(value: string | undefined) {
  const normalized = value?.trim();
  return normalized || undefined;
}

function stringWithFallback(
  value: string | undefined,
  fallback: string,
) {
  return optionalString(value) ?? fallback;
}

function booleanWithFallback(value: string | undefined, fallback: boolean) {
  const normalized = value?.trim().toLocaleLowerCase("en");
  if (normalized === "true") return true;
  if (normalized === "false") return false;
  return fallback;
}

function integerInRange(
  value: string | undefined,
  minimum: number,
  maximum: number,
  fallback: number,
) {
  if (!value?.trim()) return fallback;

  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < minimum || parsed > maximum) {
    return fallback;
  }

  return parsed;
}

export function getMentorServerConfig(): MentorServerConfig {
  return {
    apiKey: optionalString(process.env.OPENROUTER_API_KEY),
    model: stringWithFallback(process.env.OPENROUTER_MODEL, DEFAULT_MODEL),
    siteUrl: optionalString(process.env.OPENROUTER_SITE_URL),
    appName: stringWithFallback(
      process.env.OPENROUTER_APP_NAME,
      DEFAULT_APP_NAME,
    ),
    enabled: booleanWithFallback(process.env.MENTOR_AI_ENABLED, true),
    timeoutMs: integerInRange(
      process.env.MENTOR_AI_TIMEOUT_MS,
      MIN_TIMEOUT_MS,
      MAX_TIMEOUT_MS,
      DEFAULT_TIMEOUT_MS,
    ),
    maxOutputTokens: integerInRange(
      process.env.MENTOR_AI_MAX_OUTPUT_TOKENS,
      MIN_OUTPUT_TOKENS,
      MAX_OUTPUT_TOKENS,
      DEFAULT_MAX_OUTPUT_TOKENS,
    ),
  };
}
