import type { ProfileSource } from "@/types";

export const DEMO_FULL_NAME = "Lucía Fernández";
export const DEMO_FIRST_NAME = "Lucía";
export const DEMO_INITIALS = "LF";

function normalizeFullName(fullName: string | null | undefined) {
  return fullName?.trim().replace(/\s+/g, " ") ?? "";
}

export function getDisplayName(
  fullName: string | null | undefined,
  profileSource: ProfileSource = "user",
) {
  const normalized = normalizeFullName(fullName);
  if (normalized) return normalized;
  return profileSource === "demo" ? DEMO_FULL_NAME : "";
}

export function getFirstName(
  fullName: string | null | undefined,
  profileSource: ProfileSource = "user",
) {
  const displayName = getDisplayName(fullName, profileSource);
  return displayName.split(" ")[0] ?? "";
}

export function getInitials(
  fullName: string | null | undefined,
  profileSource: ProfileSource = "user",
) {
  const displayName = getDisplayName(fullName, profileSource);
  if (!displayName) return "";

  return displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toLocaleUpperCase("es"))
    .join("");
}
