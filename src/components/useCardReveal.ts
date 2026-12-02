import { useEffect, useRef } from "react";

/** Progressive enhancement: links remain visible without JS or observer support. */
export function useCardReveal() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (motion?.matches) return;
    const cards = [...root.querySelectorAll<HTMLElement>("[data-editorial-card]")];
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        // Never animate a link that currently contains keyboard focus.
        if (!entry.target.contains(document.activeElement)) {
          (entry.target as HTMLElement).dataset.cardRevealed = "true";
        }
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    cards.forEach(card => observer.observe(card));
    const stop = () => {
      if (!motion?.matches) return;
      observer.disconnect();
      cards.forEach(card => delete card.dataset.cardRevealed);
    };
    motion?.addEventListener?.("change", stop);
    return () => { observer.disconnect(); motion?.removeEventListener?.("change", stop); };
  }, []);
  return ref;
}
