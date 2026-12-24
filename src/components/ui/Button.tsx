import type { ButtonHTMLAttributes } from "react";

/**
 * Design system v2 Button (DESIGN.md -> Components -> Buttons).
 *
 * One primary action per screen: `primary` is the only gold-filled button in
 * the first viewport. Everything else is `secondary` (outlined) or `text`
 * (a 44px tap target with no fill). Radius 12px on the primary action, 10px
 * on secondary per the Shapes scale; min-height 48px on the primary hero action
 * and 44px on mobile. Motion names its properties and stays within 200ms.
 *
 * No raw hex: every colour is a token utility from src/index.css.
 */

export type ButtonVariant = "primary" | "secondary" | "text";
export type ButtonTone = "light" | "navy";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  /** Surface the button sits on; switches focus-ring offset and outline colours. */
  tone?: ButtonTone;
  /** Stretch to the host column width. */
  block?: boolean;
}

const BASE =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm tracking-normal " +
  "transition-[background-color,border-color,color,box-shadow] duration-150 ease-out-soft " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 " +
  "disabled:pointer-events-none disabled:opacity-60";

const VARIANT: Record<ButtonVariant, Record<ButtonTone, string>> = {
  primary: {
    light:
      "min-h-11 sm:min-h-12 rounded-action bg-brand-gold px-5 text-brand-navy font-bold " +
      "hover:bg-brand-gold-dark hover:shadow-float active:bg-brand-gold-dark " +
      "focus-visible:ring-brand-gold-dark focus-visible:ring-offset-bg-white",
    navy:
      "min-h-11 sm:min-h-12 rounded-action bg-brand-gold px-5 text-brand-navy font-bold " +
      "hover:bg-brand-gold-dark hover:shadow-float active:bg-brand-gold-dark " +
      "focus-visible:ring-brand-gold focus-visible:ring-offset-brand-navy",
  },
  secondary: {
    light:
      "min-h-11 rounded-control border border-border-default bg-bg-white px-5 text-brand-navy font-semibold " +
      "hover:bg-bg-subtle active:bg-surface-soft " +
      "focus-visible:ring-brand-gold-dark focus-visible:ring-offset-bg-white",
    navy:
      "min-h-11 rounded-control border border-white/30 bg-white/10 px-5 text-white font-semibold " +
      "hover:bg-white/15 active:bg-white/20 " +
      "focus-visible:ring-brand-gold focus-visible:ring-offset-brand-navy",
  },
  text: {
    light:
      "min-h-11 rounded-control px-2 font-semibold text-brand-navy underline decoration-2 underline-offset-4 " +
      "hover:text-brand-navy/80 active:text-brand-navy " +
      "focus-visible:ring-brand-gold-dark focus-visible:ring-offset-bg-white",
    navy:
      "min-h-11 rounded-control px-2 font-semibold text-brand-gold-bright underline decoration-2 underline-offset-4 " +
      "hover:text-white active:text-white " +
      "focus-visible:ring-brand-gold focus-visible:ring-offset-brand-navy",
  },
};

/** Shared class builder so anchor elements can adopt the same button look. */
export function buttonClassName({
  variant = "primary",
  tone = "light",
  block = false,
  className = "",
}: {
  variant?: ButtonVariant;
  tone?: ButtonTone;
  block?: boolean;
  className?: string;
} = {}): string {
  return [BASE, VARIANT[variant][tone], block ? "w-full" : "", className].filter(Boolean).join(" ");
}

export function Button({
  variant = "primary",
  tone = "light",
  block = false,
  className = "",
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName({ variant, tone, block, className })}
      {...rest}
    />
  );
}
