import React from "react";
import { ListChecks, LifeBuoy, Wallet, PlaneTakeoff } from "lucide-react";
import { ResponsiveImage } from "./ResponsiveImage";

export type EditorialCardVariant = "horizontal" | "vertical";
export type EditorialCardLang = "en" | "bn";
export interface EditorialCardImage {
  /** Any generated URL; `ResponsiveImage` normalises it to the 1200w canonical form. */
  src: string;
  alt: string;
}

export interface EditorialCardProps {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  lang?: EditorialCardLang;
  variant?: EditorialCardVariant;
  image?: EditorialCardImage;
  onNavigate?: (href: string) => void;
}

/**
 * Shared photographic card. One native anchor wraps the whole card; there is no
 * nested interactive element. Image branch uses `ResponsiveImage` (AVIF/WebP,
 * lazy, fixed dimensions, srcset). When no `image` is given, a decorative
 * silent placeholder keeps layout and never renders a broken `<img>`.
 * Branding/type/tokens are inherited; no new type scale, no `transition-all`,
 * no `100vw`.
 */
export function EditorialCard({
  eyebrow,
  title,
  description,
  ctaLabel,
  href,
  lang = "en",
  variant = "horizontal",
  image,
  onNavigate,
}: EditorialCardProps) {
  const isBn = lang === "bn";
  const layout =
    variant === "horizontal"
      ? "flex flex-row"
      : "flex flex-col";

  const sizes =
    variant === "horizontal"
      ? "(min-width: 1280px) 240px, (min-width: 1024px) 20vw, (min-width: 640px) 112px, 88px"
      : "(min-width: 1024px) 25vw, 92vw";

  const Icon = href.endsWith("visa-assistance") ? LifeBuoy : href.endsWith("costs") ? Wallet : href.endsWith("flights") ? PlaneTakeoff : ListChecks;
  const mediaClass = variant === "horizontal"
    ? "relative m-3 mr-0 aspect-[4/3] w-[88px] shrink-0 self-start overflow-hidden rounded-card bg-slate-50 sm:m-4 sm:mr-0 sm:w-28 lg:m-0 lg:aspect-auto lg:w-2/5 lg:self-stretch lg:rounded-none"
    : "relative aspect-[4/3] w-full overflow-hidden bg-slate-50";

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Preserve normal link behaviour; only intercept plain left-clicks when a
    // client-side navigator is supplied and no modifier keys are pressed.
    if (!onNavigate) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`ural-card group block h-full overflow-hidden rounded-panel border border-border-subtle bg-white no-underline hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy ${layout}`}
      data-editorial-card=""
      data-variant={variant}
    >
      <div className={mediaClass}>
        {image ? (
          <ResponsiveImage
            src={image.src}
            alt={image.alt}
            sizes={sizes}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            data-editorial-card-placeholder
            className="flex h-full w-full items-center justify-center border-b border-border-subtle bg-gradient-to-br from-brand-navy to-slate-800"
          >
            <span className="text-2xl font-bold text-amber-200" aria-hidden="true">
              {eyebrow.slice(0, 1)}
            </span>
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2 p-4 sm:p-5">
        <p className={`flex items-center gap-2 text-xs font-semibold text-amber-800 ${isBn ? "" : "tracking-wide"}`}>
          <Icon size={14} strokeWidth={1.9} className="shrink-0 text-brand-emerald" aria-hidden="true" />
          {eyebrow}
        </p>
        <h3 className="font-serif text-lg font-black leading-snug text-brand-navy">{title}</h3>
        <p className="text-sm leading-relaxed text-slate-600">{description}</p>
        <span className="mt-auto inline-flex min-h-[44px] items-center gap-1 pt-2 text-sm font-semibold text-brand-emerald">
          {ctaLabel}
          <span aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5 motion-reduce:transition-none">→</span>
        </span>
      </div>
    </a>
  );
}
