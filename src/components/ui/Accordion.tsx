import type { ReactNode } from "react";
import { Plus } from "lucide-react";

/**
 * Design system v2 Accordion (DESIGN.md -> Components -> FAQ / Callouts).
 *
 * A shared native <details>/<summary> accordion so answers work without
 * JavaScript. The summary is a 48px touch target, the plus mark rotates to a
 * close cross when open, and the focus ring is the gold-dark 2px ring.
 * Supplying `groupName` sets the HTML `name` attribute so browsers that support
 * exclusive accordions close the sibling automatically; elsewhere several items
 * may be open at once.
 *
 * This is the component the deferred blog-body FAQ pass will adopt; nothing on
 * public pages consumes it yet.
 */

export interface AccordionItem {
  id: string;
  question: ReactNode;
  answer: ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** Exclusive group name (optional; progressive enhancement only). */
  groupName?: string;
  className?: string;
}

export function Accordion({ items, groupName, className = "" }: AccordionProps) {
  return (
    <div className={`ural-accordion ${className}`}>
      {items.map((item) => (
        <details key={item.id} id={item.id} name={groupName} className="ural-accordion__item">
          <summary className="ural-accordion__summary text-text-primary">
            <span className="text-base font-semibold leading-snug tracking-normal">{item.question}</span>
            <span
              className="ural-accordion__mark inline-flex h-5 w-5 shrink-0 items-center justify-center text-text-muted"
              aria-hidden="true"
            >
              <Plus size={18} strokeWidth={2} />
            </span>
          </summary>
          <div className="pb-4 text-sm font-normal leading-normal text-text-secondary">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
