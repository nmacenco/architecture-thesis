import { getLandingSection, type LandingSectionId } from "@/content/landing-page";

export type PlaybillScenography = {
  names: string[];
  /** True when any listed reference still awaits verification. */
  pendingVerification: boolean;
};

/**
 * The reference names the playbill lists under "scenography". Entries without
 * a name are skipped; an empty catalog (English reserved) yields no names, so
 * the row is omitted instead of showing an empty value.
 */
export function getPlaybillScenography(value: unknown): PlaybillScenography {
  if (!Array.isArray(value)) return { names: [], pendingVerification: false };

  const entries = value.filter(
    (item): item is { name: string; verification?: unknown } =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as Record<string, unknown>).name === "string" &&
      ((item as Record<string, unknown>).name as string).trim().length > 0,
  );

  return {
    names: entries.map(({ name }) => name),
    pendingVerification: entries.some(({ verification }) => verification === "pending"),
  };
}

/**
 * The catalog key the playbill borrows from another section. The owner keeps
 * the copy and its verification markers; a disabled owner lends nothing.
 */
export function getBorrowedTextKey(sectionId: LandingSectionId, key: string): string | undefined {
  const owner = getLandingSection(sectionId);
  return owner.enabled ? owner.textKeys[key] : undefined;
}
