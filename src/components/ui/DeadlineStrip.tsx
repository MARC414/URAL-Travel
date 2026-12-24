import type { ReactNode } from "react";
import { CalendarDays } from "lucide-react";

/**
 * Design system v2 DeadlineStrip (DESIGN.md -> Components -> Deadline strip).
 *
 * `bg-bg-subtle` surface, a 2px brand-red TOP rule (never a left stripe), a
 * small brand-red calendar mark and navy 14px/600 text in the shape
 * "eVisa required · apply 7 days before departure".
 *
 * Red is a shape only: the top rule and the calendar mark; the text stays
 * navy (owner's one-red-token ruling, 24 December 2026).
 *
 * Use only where a sourced, dated rule genuinely constrains action, and never
 * on the same viewport as the Checked Stamp or the Cross Rule.
 */

export interface DeadlineStripProps {
  children: ReactNode;
  /** Optional icon override; defaults to the calendar mark. */
  icon?: ReactNode;
  className?: string;
}

export function DeadlineStrip({ children, icon, className = "" }: DeadlineStripProps) {
  return (
    <div
      role="note"
      className={`flex items-start gap-2.5 rounded-control border-t-2 border-brand-red bg-bg-subtle px-4 py-3 text-sm font-semibold leading-normal tracking-normal text-text-primary ${className}`}
    >
      <span className="mt-0.5 inline-flex shrink-0 text-brand-red" aria-hidden="true">
        {icon ?? <CalendarDays size={16} strokeWidth={2} />}
      </span>
      <span>{children}</span>
    </div>
  );
}
