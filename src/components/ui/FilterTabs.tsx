import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { ChevronRight } from "lucide-react";

/**
 * Design system v2 FilterTabs (DESIGN.md -> Components -> FilterTabs).
 *
 * One component for every filter strip. Container: one row, gap 4px, padding
 * 4px, radius 12px, `surface-soft` fill, 1px `border-subtle` hairline, no
 * shadow. Tab: 36px high (40px when `mainNav`), padding 0 14px, 13px/600
 * sentence case, tracking 0, radius 8px. Active is navy with white text;
 * focus is the 2px gold-dark ring with 2px offset; pressed is navy/90.
 *
 * Overflow is mandatory and never hidden: the edge fades 32px into the
 * container and a 32px "More topics" chevron (hover-capable pointers only)
 * scrolls one tab width; both disappear at the end. Touch devices get the edge
 * fade and `scroll-snap-type: x proximity` instead of the chevron (see
 * src/styles/ui.css).
 *
 * Markup is role=tablist / role=tab with aria-selected and aria-controls;
 * roving tabindex; ArrowLeft/ArrowRight wrap, Home/End jump. The host renders
 * the `role="tabpanel"` element with the matching `panelId` and `tabIndex={0}`.
 */

export interface FilterTab {
  id: string;
  label: string;
  count?: number;
}

/** Stable HTML id: ids such as "Hajj & Umrah" must not leak spaces into the DOM. */
function tabDomId(idPrefix: string, id: string): string {
  const slug = id
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${idPrefix}-tab-${slug || "tab"}`;
}

export interface FilterTabsProps {
  tabs: FilterTab[];
  activeId: string;
  onChange: (id: string) => void;
  /** Accessible name for the tablist, e.g. "Filter guides by topic". */
  label: string;
  /** id of the host's role="tabpanel" element; tabs set aria-controls to it. */
  panelId?: string;
  /** Base for tab ids; must be unique on the page. */
  idPrefix?: string;
  /** Use 40px tabs when this is the page's main navigation. */
  mainNav?: boolean;
  /** Accessible label for the overflow chevron button (localise on Bengali pages). */
  moreLabel?: string;
  className?: string;
}

export function FilterTabs({
  tabs,
  activeId,
  onChange,
  label,
  panelId,
  idPrefix = "filter-tabs",
  mainNav = false,
  moreLabel = "More topics",
  className = "",
}: FilterTabsProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [edges, setEdges] = useState({ left: false, right: false });
  const domIds = (() => {
    const seen = new Map<string, number>();
    return tabs.map((tab) => {
      const base = tabDomId(idPrefix, tab.id);
      const seenCount = seen.get(base) ?? 0;
      seen.set(base, seenCount + 1);
      return seenCount === 0 ? base : `${base}-${seenCount + 1}`;
    });
  })();

  const updateEdges = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const nextLeft = el.scrollLeft > 2;
    const nextRight = max > 2 && el.scrollLeft < max - 2;
    setEdges((prev) => (prev.left === nextLeft && prev.right === nextRight ? prev : { left: nextLeft, right: nextRight }));
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateEdges();
    el.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateEdges) : null;
    observer?.observe(el);
    Array.from(el.children).forEach((child) => observer?.observe(child));
    if (document.fonts?.ready) {
      document.fonts.ready.then(updateEdges).catch(() => undefined);
    }
    return () => {
      el.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
      observer?.disconnect();
    };
  }, [updateEdges, tabs]);

  const scrollMore = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const first = el.querySelector<HTMLElement>('[role="tab"]');
    const step = (first?.offsetWidth ?? 140) + 4;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    el.scrollBy({ left: step, behavior: reduce ? "auto" : "smooth" });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (tabs.length === 0) return;
    let next = -1;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    event.preventDefault();
    onChange(tabs[next].id);
    const target = tabRefs.current[next];
    target?.focus();
    target?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  return (
    <div
      className={`ural-filter-tabs relative rounded-action border border-border-subtle bg-surface-soft p-1 ${className}`}
    >
      <div
        ref={scrollerRef}
        role="tablist"
        aria-label={label}
        className="ural-filter-tabs__scroller"
      >
        {tabs.map((tab, index) => {
          const active = tab.id === activeId;
          return (
            <button
              key={tab.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={domIds[index]}
              aria-selected={active}
              aria-controls={panelId}
              tabIndex={active ? 0 : -1}
              onClick={() => onChange(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={[
                "ural-filter-tabs__tab inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[8px] px-3.5",
                "text-[13px] font-semibold leading-none tracking-normal",
                "transition-colors duration-150 ease-out-soft",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface-soft",
                mainNav ? "h-10" : "h-9",
                active
                  ? "bg-brand-navy text-white active:bg-brand-navy/90"
                  : "bg-transparent text-text-secondary hover:bg-bg-white hover:text-brand-navy active:bg-bg-subtle",
              ].join(" ")}
            >
              <span>{tab.label}</span>
              {typeof tab.count === "number" ? (
                <span className="text-xs font-medium tabular-nums opacity-80">{tab.count}</span>
              ) : null}
            </button>
          );
        })}
      </div>

      {edges.left ? (
        <span aria-hidden="true" className="ural-filter-tabs__fade ural-filter-tabs__fade--left" />
      ) : null}

      {edges.right ? (
        <span aria-hidden="true" className="ural-filter-tabs__fade ural-filter-tabs__fade--right" />
      ) : null}

      <button
        type="button"
        aria-label={moreLabel}
        disabled={!edges.right}
        tabIndex={edges.right ? 0 : -1}
        onClick={scrollMore}
        className={[
          "ural-filter-tabs__more absolute right-1 top-1/2 z-10 h-8 w-8 -translate-y-1/2 rounded-full",
          "border border-border-subtle bg-bg-white text-brand-navy",
          "transition-opacity duration-150 ease-out-soft",
          "active:bg-bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface-soft",
          edges.right ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
      >
        <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  );
}
