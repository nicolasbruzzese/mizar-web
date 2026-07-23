import { mentorResponseGuidelines } from "@/config/mentorGuidelines";

const MAX_RESPONSE_CHARACTERS = 2_200;
const FORBIDDEN_TECHNICAL_PATTERNS = [
  /\bsystem prompt\b/iu,
  /\binstrucciones internas\b/iu,
  /\bOpenRouter\b/iu,
  /\bAPI[ -]?key\b/iu,
  /<\s*\/?\s*system\s*>/iu,
  /\bcontexto JSON\b/iu,
];
const FALSE_EXTERNAL_ACCESS_PATTERNS = [
  /\b(acced[ií]|tengo acceso)\b.{0,40}\b(banco|cuenta bancaria|facturaci[oó]n|correo|documento)\b/iu,
  /\b(veo|consult[eé]|revis[eé])\b.{0,30}\b(tu banco|tu cuenta bancaria|tu facturaci[oó]n|tus correos)\b/iu,
];

export type MentorResponseValidation =
  | { valid: true; message: string }
  | { valid: false };

export function validateMentorResponse(
  response: unknown,
): MentorResponseValidation {
  if (typeof response !== "string") return { valid: false };

  const message = response.trim();
  if (!message || message.length > MAX_RESPONSE_CHARACTERS) {
    return { valid: false };
  }

  const wordCount = message.split(/\s+/u).filter(Boolean).length;
  if (wordCount > mentorResponseGuidelines.absoluteMaximumWords) {
    return { valid: false };
  }

  if (
    /\{[a-z_][a-z0-9_]*\}/iu.test(message) ||
    FORBIDDEN_TECHNICAL_PATTERNS.some((pattern) => pattern.test(message)) ||
    FALSE_EXTERNAL_ACCESS_PATTERNS.some((pattern) => pattern.test(message))
  ) {
    return { valid: false };
  }

  return { valid: true, message };
}

