import { useId, useState } from "react";
import { ChevronRight } from "lucide-react";

/**
 * Design system v2 CheckedStamp (DESIGN.md -> Components -> The Checked Stamp).
 *
 * The signature element: a 28px square with a 1.5px brand-red border and a
 * 14px St George cross in --color-brand-red, beside a 12px/600 sentence-case
 * line such as "Checked 24 November 2026 · 3 sources" in navy text. On navy:
 * gold border, the same red cross (a shape) and ivory text.
 *
 * Red is a shape only: the square border and the cross use brand-red, the
 * label never does (owner's one-red-token ruling, 24 December 2026).
 *
 * DATA RULE, enforced in code:
 *  - no real `updatedAt` date (missing or unparseable) -> render nothing;
 *  - the count is the page's real reference count; zero or absent omits it,
 *    and a number is never invented;
 *  - the date is read in UTC so a `YYYY-MM-DD` string cannot drift a day.
 *
 * Behaviour: a button with aria-expanded that reveals the source list when
 * `sources` are supplied, an anchor to the sources section when `sourceHref`
 * is supplied, otherwise a static stamp (still requires the real date).
 * One stamp per page.
 */

export type CheckedStampTone = "light" | "navy";
export type CheckedStampLocale = "en" | "bn";

export interface CheckedSource {
  label: string;
  href?: string;
}

export interface CheckedStampProps {
  /** The page's real updatedAt (ISO date or timestamp). Missing -> renders nothing. */
  updatedAt?: string | null;
  /** The page's real reference count. Zero, negative or absent -> omitted. */
  sourceCount?: number;
  /** Reveals a source list in an aria-expanded button. */
  sources?: CheckedSource[];
  /** Anchor to the sources section where one exists. */
  sourceHref?: string;
  tone?: CheckedStampTone;
  locale?: CheckedStampLocale;
  className?: string;
}

function formatCheckedDate(iso: string, locale: CheckedStampLocale): string | null {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  try {
    return new Intl.DateTimeFormat(locale === "bn" ? "bn-BD" : "en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(date);
  } catch {
    return null;
  }
}

function stampVerb(locale: CheckedStampLocale): string {
  return locale === "bn" ? "যাচাই করা হয়েছে" : "Checked";
}

function sourceText(count: number, locale: CheckedStampLocale): string {
  if (locale === "bn") return `${count}টি সূত্র`;
  return count === 1 ? "1 source" : `${count} sources`;
}

export function CheckedStamp({
  updatedAt,
  sourceCount,
  sources,
  sourceHref,
  tone = "light",
  locale = "en",
  className = "",
}: CheckedStampProps) {
  const listId = useId();
  const [expanded, setExpanded] = useState(false);

  if (!updatedAt) return null;
  const formatted = formatCheckedDate(updatedAt, locale);
  if (!formatted) return null;

  const hasCount = typeof sourceCount === "number" && Number.isFinite(sourceCount) && sourceCount > 0;
  const label = hasCount
    ? `${stampVerb(locale)} ${formatted} · ${sourceText(sourceCount, locale)}`
    : `${stampVerb(locale)} ${formatted}`;

  const isNavy = tone === "navy";
  const boxClass = isNavy
    ? "flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] border-[1.5px] border-brand-gold text-brand-red"
    : "flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] border-[1.5px] border-brand-red text-brand-red";
  const textClass = isNavy ? "text-xs font-semibold leading-snug tracking-normal text-brand-ivory" : "text-xs font-semibold leading-snug tracking-normal text-text-primary";
  const controlBase =
    "inline-flex min-h-8 items-center gap-2 rounded-control text-left transition-[opacity,color] duration-150 ease-out-soft hover:underline hover:underline-offset-4 active:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
  const focusClass = isNavy
    ? "focus-visible:ring-brand-gold focus-visible:ring-offset-brand-navy"
    : "focus-visible:ring-brand-gold-dark focus-visible:ring-offset-bg-white";

  const mark = (
    <span className={boxClass} aria-hidden="true">
      <svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true" focusable="false">
        <path d="M7 1.25V12.75M1.25 7H12.75" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="butt" />
      </svg>
    </span>
  );

  if (sources && sources.length > 0) {
    const listText = isNavy ? "text-brand-ivory/85" : "text-text-secondary";
    return (
      <div className={`inline-flex flex-col items-start ${className}`}>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((open) => !open)}
          className={`${controlBase} ${textClass} ${focusClass}`}
        >
          {mark}
          <span>{label}</span>
        </button>
        <ul id={listId} hidden={!expanded} className={`mt-2 space-y-1 pl-9 text-xs leading-normal ${listText}`}>
          {sources.map((source) => (
            <li key={source.label}>
              {source.href ? (
                <a
                  href={source.href}
                  className={`${isNavy ? "text-brand-gold-bright" : "ural-prose-link"} text-xs`}
                >
                  {source.label}
                </a>
              ) : (
                source.label
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (sourceHref) {
    return (
      <a href={sourceHref} className={`${controlBase} ${textClass} ${focusClass} ${className}`}>
        {mark}
        <span>{label}</span>
      </a>
    );
  }

  return (
    <span className={`inline-flex min-h-8 items-center gap-2 ${className}`}>
      {mark}
      <span className={textClass}>{label}</span>
    </span>
  );
}

/** Small helper for consumers that conditionally render around the stamp. */
export function hasCheckedStampData(updatedAt?: string | null): boolean {
  if (!updatedAt) return false;
  return !Number.isNaN(new Date(updatedAt).getTime());
}
