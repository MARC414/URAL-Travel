import type { ReactNode } from "react";
import { CalendarDays } from "lucide-react";

/**
 * Design system v2 DeadlineStrip (DESIGN.md -> Components -> Deadline strip).
 *
 * `red-soft` surface, a 2px red TOP rule (never a left stripe), a small
 * calendar mark and red-ink 14px/600 text in the shape
 * "eVisa required · apply 7 days before departure".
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
      className={`flex items-start gap-2.5 rounded-control border-t-2 border-brand-red bg-brand-red-soft px-4 py-3 text-sm font-semibold leading-normal tracking-normal text-brand-red-ink ${className}`}
    >
      <span className="mt-0.5 inline-flex shrink-0" aria-hidden="true">
        {icon ?? <CalendarDays size={16} strokeWidth={2} />}
      </span>
      <span>{children}</span>
    </div>
  );
}
