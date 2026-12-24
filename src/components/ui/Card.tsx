import type { ReactNode } from "react";

/**
 * Design system v2 Card (DESIGN.md -> Components -> Cards / Containers).
 *
 * Flat at rest: a 1px `border-subtle` edge and no shadow. Interactive cards
 * lift 2px with the one `shadow-float` on hover. Radius 16px (`rounded-card`)
 * or 24px (`rounded-panel`). Padding 16px mobile / 20px card / 24px panel.
 *
 * The contents run in order: meta row (12px, sentence case) -> title (20px,
 * 2-line clamp) -> excerpt (14px, 2-line clamp). CardMeta, CardTitle and
 * CardExcerpt encode that order; each clamps so neighbours differ by no more
 * than one text line.
 */

export interface CardProps {
  children: ReactNode;
  size?: "card" | "panel";
  /** Adds the hover lift; use only when the whole card is a link or action. */
  interactive?: boolean;
  className?: string;
}

export function Card({ children, size = "card", interactive = false, className = "" }: CardProps) {
  return (
    <div
      className={[
        "relative border border-border-subtle bg-bg-white text-text-primary",
        size === "panel" ? "rounded-panel p-5 sm:p-6" : "rounded-card p-4 sm:p-5",
        interactive
          ? "transition-[transform,box-shadow] duration-200 ease-out-soft hover:-translate-y-0.5 hover:shadow-float"
          : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}

export function CardMeta({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold leading-normal text-text-muted tabular-nums ${className}`}>
      {children}
    </p>
  );
}

export function CardTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h3 className={`mt-2 line-clamp-2 text-xl font-bold leading-snug tracking-normal text-text-primary ${className}`}>
      {children}
    </h3>
  );
}

export function CardExcerpt({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`mt-2 line-clamp-2 text-sm font-normal leading-normal text-text-secondary ${className}`}>
      {children}
    </p>
  );
}
