import { toIsoDate } from "./schema";

/**
 * Date-only editorial dates have no known publication time. Represent them as
 * the start of the Dhaka calendar day, rather than inventing a future 09:00.
 * Scheduled posts really are released at 09:00 Dhaka; preserve that instant.
 * Explicit timestamps are also preserved rather than silently rounded-chip.
 */
export function rssPublicationDate(date: string, scheduled: boolean): string {
  const iso = toIsoDate(date);
  const hasExplicitTime = /^\d{4}-\d{2}-\d{2}T/.test(date.trim());
  const instant = scheduled || hasExplicitTime ? iso : `${iso.slice(0, 10)}T00:00:00+06:00`;
  return new Date(instant).toUTCString();
}
