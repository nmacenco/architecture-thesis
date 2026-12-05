export type BeatCopy = { title: string; body: string };

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

/**
 * Reads one beat (`{title, body}`) from a section's `narrative` catalog object.
 * The Act IV scenes reuse the spatial-narrative beats as scene copy; a missing
 * or incomplete beat returns undefined so its scene shows no partial text.
 */
export function getBeatCopy(narrative: unknown, key: string): BeatCopy | undefined {
  if (typeof narrative !== "object" || narrative === null) return undefined;
  const beat = (narrative as Record<string, unknown>)[key];
  if (typeof beat !== "object" || beat === null) return undefined;
  const { title, body } = beat as Record<string, unknown>;
  const copy = { title: text(title), body: text(body) };
  return copy.title && copy.body ? copy : undefined;
}
