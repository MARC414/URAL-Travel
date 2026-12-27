import type { KeyFact } from "../types";

interface VisaDeadlineRecord {
  id: string;
  keyFacts: KeyFact[];
}

/**
 * Select an existing, localized key fact for the red Deadline Strip.
 *
 * The Maldives guide already carries the sourced 96-hour IMUGA rule in both
 * locale records. Reusing that fact keeps the visual accent from becoming a
 * second, independently editable claim. No other visa route gets a deadline
 * strip without an equally explicit sourced value.
 */
export function getVisaDeadlineFact(visa: VisaDeadlineRecord): KeyFact | undefined {
  if (visa.id !== "maldives-visa") return undefined;
  return visa.keyFacts.find((fact) => fact.label === "Traveller Declaration");
}
