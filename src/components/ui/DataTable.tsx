import type { ReactNode } from "react";

/**
 * Design system v2 DataTable (DESIGN.md -> Components -> Tables).
 *
 * The wrapper keeps the call site to one component while the table element
 * defaults (12px/600 header, `bg-bg-subtle` head, 1px hairline rows, horizontal
 * scroll on narrow screens) live in src/styles/ui.css. Ready for the deferred
 * blog-body table pass; nothing on public pages consumes it yet.
 */

export interface DataTableProps {
  children: ReactNode;
  caption?: ReactNode;
  /** Visually hide the caption while keeping it for assistive technology. */
  hideCaption?: boolean;
  className?: string;
}

export function DataTable({ children, caption, hideCaption = false, className = "" }: DataTableProps) {
  return (
    <div className={`ural-table-wrap my-6 rounded-card border border-border-subtle bg-bg-white text-text-primary ${className}`}>
      <table className="ural-table">
        {caption ? (
          <caption className={hideCaption ? "sr-only" : undefined}>{caption}</caption>
        ) : null}
        {children}
      </table>
    </div>
  );
}
