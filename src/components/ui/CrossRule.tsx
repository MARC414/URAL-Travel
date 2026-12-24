/**
 * Design system v2 CrossRule (DESIGN.md -> Components -> Cross Rule and Next step).
 *
 * A 1px border-subtle full-width hairline broken near the left by a 14px red
 * cross. It marks the transition from "the answer" to the "Next step" block and
 * appears at most once per page. The break is two hairline spans with the cross
 * between them, so no surface-coloured mask is needed and it works on any
 * background. Purely decorative: aria-hidden.
 */

export type CrossRuleTone = "light" | "navy";

export interface CrossRuleProps {
  tone?: CrossRuleTone;
  className?: string;
}

export function CrossRule({ tone = "light", className = "" }: CrossRuleProps) {
  const line = tone === "navy" ? "bg-white/15" : "bg-border-subtle";
  const cross = tone === "navy" ? "text-brand-red-on-navy" : "text-brand-red";
  return (
    <div aria-hidden="true" className={`flex items-center gap-2 ${className}`}>
      <span className={`block h-px w-6 shrink-0 ${line}`} />
      <span className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center ${cross}`}>
        <svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true" focusable="false">
          <path d="M7 0.5V13.5M0.5 7H13.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="butt" />
        </svg>
      </span>
      <span className={`block h-px flex-1 ${line}`} />
    </div>
  );
}
