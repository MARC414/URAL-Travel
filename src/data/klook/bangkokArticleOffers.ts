/**
 * The four Klook deals the Bangkok article puts in its comparison table, and the
 * one place that decides whether each is still true today.
 *
 * The article used to hardcode `valid through 2026-12-31` into its markdown, in
 * both locales. That is a promise with an expiry date written in prose: on
 * 1 January 2027 the page would still claim a deal that had ended, and nothing in
 * the build could notice. The partner workbook already knows the real window
 * (`THAILAND_OFFERS`), so the copy asks it instead of repeating it.
 *
 * Copy owns the wording ("30% OFF + free eSIM"); the workbook owns the end date.
 * When a window closes, the claim disappears rather than going stale: the row
 * falls back to "check the live price", which is always true.
 */
import { THAILAND_OFFERS } from "./inventory/thailand";
import { isOfferLive } from "./types";

/**
 * The article table's four rows, in reading order: the aid links the row to the
 * partner workbook, and the two labels are the copy's own wording (the workbook
 * says `30% OFF`; the article sells `30% OFF + free eSIM`, which the partner's
 * product name also states).
 */
export const BANGKOK_ARTICLE_OFFER_ROWS: ReadonlyArray<{
  aid: string;
  discountEn: string;
  discountBn: string;
}> = [
  { aid: "16870", discountEn: "5% OFF", discountBn: "৫% OFF" },
  { aid: "361", discountEn: "B1G1", discountBn: "B1G1 (একটি কিনলে একটি ফ্রি)" },
  { aid: "49271", discountEn: "30% OFF + free eSIM", discountBn: "৩০% OFF + ফ্রি eSIM" },
  { aid: "66894", discountEn: "30% OFF", discountBn: "৩০% OFF" },
];

export const BANGKOK_ARTICLE_OFFER_AIDS = BANGKOK_ARTICLE_OFFER_ROWS.map((row) => row.aid);

const EN_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const BN_MONTHS = [
  "জানুয়ারি",
  "ফেব্রুয়ারি",
  "মার্চ",
  "এপ্রিল",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টেম্বর",
  "অক্টোবর",
  "নভেম্বর",
  "ডিসেম্বর",
];

const toBengaliDigits = (value: string) => value.replace(/[0-9]/g, (digit) => "০১২৩৪৫৬৭৮৯"[Number(digit)]);

/** `2026-12-31` → `31 Dec 2026` / `৩১ ডিসেম্বর ২০২৬`. */
function formatEndDate(iso: string, lang: "en" | "bn"): string {
  const [year, month, day] = iso.split("-");
  const monthIndex = Number(month) - 1;
  if (lang === "bn") return `${toBengaliDigits(String(Number(day)))} ${BN_MONTHS[monthIndex]} ${toBengaliDigits(year)}`;
  return `${Number(day)} ${EN_MONTHS[monthIndex]} ${year}`;
}

/** Fallback wording when there is no live deal to point at. */
export function fallbackOfferLabel(lang: "en" | "bn"): string {
  return lang === "bn" ? "সর্বশেষ দাম Klook-এ দেখুন" : "check the live Klook price";
}

export type OfferSuffix = {
  /** True when the partner window still covers `today`. */
  live: boolean;
  /** Discount wording from the copy, localised. */
  discount: string;
  /** Human end date, or null when the offer is dead or open-ended. */
  endsOn: string | null;
  /** The full cell text: `<discount> · <end date>` or the safe fallback. */
  text: string;
};

/**
 * The suffix for one row, resolved against the partner workbook.
 *
 * An aid that is not in the workbook resolves to the fallback: the copy must not
 * advertise a deal the partner never confirmed.
 */
export function resolveOfferSuffix(
  aid: string,
  lang: "en" | "bn",
  options: { today?: string | Date } = {},
): OfferSuffix {
  const offer = THAILAND_OFFERS.find((item) => item.aid === aid);
  if (!offer) {
    return { live: false, discount: "", endsOn: null, text: fallbackOfferLabel(lang) };
  }
  // Copy owns the wording; the workbook owns the window. A row whose aid is not
  // in the table falls back to the partner's own label.
  const row = BANGKOK_ARTICLE_OFFER_ROWS.find((item) => item.aid === aid);
  const discount = row ? (lang === "bn" ? row.discountBn : row.discountEn) : offer.discount;
  const live = isOfferLive(offer, options.today);
  if (!live) {
    return { live: false, discount, endsOn: null, text: fallbackOfferLabel(lang) };
  }
  if (offer.endsOn === "ongoing") {
    return { live: true, discount, endsOn: null, text: discount };
  }
  const endsOn = formatEndDate(offer.endsOn, lang);
  const separator = lang === "bn" ? " · " : " · valid through ";
  return { live: true, discount, endsOn, text: `${discount}${separator}${endsOn}` };
}

/** Marker used in article copy: `{{klook-offer:16870}}`. */
export const OFFER_TOKEN_PATTERN = /\{\{klook-offer:([a-z0-9]+)\}\}/gi;

/**
 * Replace every offer token in a body with today's wording.
 *
 * Runs in both renderers (React route and prerenderer). `scripts/test-bangkok-offers.ts`
 * fails the build if a token survives into the output, so a renderer that forgets
 * to call this cannot ship raw markers.
 */
export function resolveOfferTokens(
  text: string,
  lang: "en" | "bn",
  options: { today?: string | Date } = {},
): string {
  return text.replace(OFFER_TOKEN_PATTERN, (_match, aid: string) => resolveOfferSuffix(aid, lang, options).text);
}

/** Every aid the given copy refers to, in order of first appearance. */
export function offerAidsIn(text: string): string[] {
  return [...text.matchAll(OFFER_TOKEN_PATTERN)].map((match) => match[1]);
}
