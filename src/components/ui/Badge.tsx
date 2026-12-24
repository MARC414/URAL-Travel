import type { ReactNode } from "react";

/**
 * Design system v2 Badge (DESIGN.md -> Components -> Chips / Badges).
 *
 * Labels, not sentences — keep them under six words. `rounded-full`, 12px/600,
 * tracking 0.12em only when uppercase (never on Bengali). `gold-light` on light
 * surfaces, `gold/15` on navy. Status badges are the one place `rounded-full`
 * is used, apart from this label role.
 */

export type BadgeTone = "gold" | "neutral" | "navy";

export interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  uppercase?: boolean;
  className?: string;
}

const TONE: Record<BadgeTone, string> = {
  gold: "bg-brand-gold-light text-brand-gold-ink",
  neutral: "border border-border-subtle bg-surface-soft text-text-secondary",
  navy: "bg-brand-gold/15 text-brand-gold-bright",
};

export function Badge({ children, tone = "gold", uppercase = false, className = "" }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-3 py-0.5 text-xs font-semibold leading-normal tracking-normal",
        uppercase ? "uppercase tracking-[0.12em]" : "",
        TONE[tone],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </span>
  );
}
