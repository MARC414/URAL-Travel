/**
 * GENERATED FILE -- do not edit by hand.
 *
 * Source: Klook affiliate partner workbooks held in `data/partners/klook/` (gitignored, never
 * served). Regenerate with `python scripts/klook/parse-workbook.py`, then run
 * `npm run verify:klook`.
 *
 * Snapshot checked on 2026-12-02. Every window below was live on that date; rows that had
 * already expired, or that gave no end date, were dropped at generation time rather than shipped
 * and hidden at render time.
 *
 * Nothing imports this module yet. Stage 2 work units E1-E9 decide what a page shows; these files
 * only record what the partner actually supplied.
 */


import type { KlookDestinationId, KlookMarketRule } from "./types";

/**
 * OWNER DECISION REQUIRED BEFORE THIS RENDERS ANYWHERE.
 *
 * The partner supplied these codes inside a promotion pack. Nothing yet confirms that an
 * affiliate may republish them. Until `KLOOK_PROMO_CODES_CLEARED` is true, no page may
 * import this module -- `npm run verify:klook` fails if one does.
 */
export const KLOOK_PROMO_CODES_CLEARED = false;

export interface KlookPromoCode {
  readonly code: string;
  /** Null where the pack scopes the code to more than one destination. */
  readonly destination: KlookDestinationId | null;
  readonly countryLabel: string;
  readonly discount: string;
  /** Parsed only when the cell is exactly 'N% OFF'. Ranking only, never a claim. */
  readonly discountPercent: number | null;
  readonly startsOn: string;
  readonly endsOn: string;
  readonly marketRule: KlookMarketRule;
  /** Klook activity ids the pack scopes this code to. Not every product qualifies. */
  readonly aids: readonly string[];
}

export const KLOOK_PROMO_CODES: readonly KlookPromoCode[] = [
  {code: "TNA2026JPKRWINTER15OFF", destination: null, countryLabel: "Japan, South Korea", discount: "15% OFF", discountPercent: 15, startsOn: "2026-10-12", endsOn: "2027-02-28", marketRule: { type: "all" }, aids: ["37"]},
  {code: "YEARENDCNATT5", destination: "china", countryLabel: "Mainland China", discount: "5% OFF", discountPercent: 5, startsOn: "2026-11-09", endsOn: "2026-12-31", marketRule: { type: "all" }, aids: ["101803", "123296", "132505", "4333", "6613"]},
  {code: "EUATT5OFF1022", destination: "europe", countryLabel: "Europe", discount: "5% OFF", discountPercent: 5, startsOn: "2026-11-09", endsOn: "2026-12-31", marketRule: { type: "all" }, aids: ["110216", "41627", "89968"]},
  {code: "YEARENDHKMOATT5", destination: "hong-kong-macau", countryLabel: "HK & Macau", discount: "5% OFF", discountPercent: 5, startsOn: "2026-11-09", endsOn: "2026-12-31", marketRule: { type: "all" }, aids: ["23", "45", "77795"]},
  {code: "YEARENDIDATT5", destination: "indonesia", countryLabel: "Indonesia", discount: "5% OFF", discountPercent: 5, startsOn: "2026-11-09", endsOn: "2026-12-31", marketRule: { type: "all" }, aids: ["99048"]},
  {code: "OAP5OFFYEAREND", destination: "japan", countryLabel: "Japan", discount: "5% OFF", discountPercent: 5, startsOn: "2026-11-09", endsOn: "2026-12-31", marketRule: { type: "exclude", codes: ["KR"] }, aids: ["82312"]},
  {code: "YEARENDJPATT5", destination: "japan", countryLabel: "Japan", discount: "5% OFF", discountPercent: 5, startsOn: "2026-11-09", endsOn: "2026-12-31", marketRule: { type: "all" }, aids: ["15334", "20707", "221924", "2276", "2424", "25300", "41174", "44688", "48327", "59360", "70672", "7254", "84374"]},
  {code: "YEARENDMYATT5", destination: "malaysia", countryLabel: "Malaysia", discount: "5% OFF", discountPercent: 5, startsOn: "2026-11-09", endsOn: "2026-12-31", marketRule: { type: "all" }, aids: ["1303"]},
  {code: "YEARENDANZATT5", destination: "oceania", countryLabel: "Oceania", discount: "5% OFF", discountPercent: 5, startsOn: "2026-11-09", endsOn: "2026-12-31", marketRule: { type: "all" }, aids: ["12089", "1784", "2766"]},
  {code: "YEARENDSGATT5", destination: "singapore", countryLabel: "Singapore", discount: "5% OFF", discountPercent: 5, startsOn: "2026-11-09", endsOn: "2026-12-31", marketRule: { type: "all" }, aids: ["119", "120", "123", "124", "141", "142887"]},
  {code: "YEARENDTWATT5", destination: "taiwan", countryLabel: "Taiwan", discount: "5% OFF", discountPercent: 5, startsOn: "2026-11-09", endsOn: "2026-12-31", marketRule: { type: "all" }, aids: ["8302"]},
  {code: "YEARENDTHATT5", destination: "thailand", countryLabel: "Thailand", discount: "5% OFF", discountPercent: 5, startsOn: "2026-11-09", endsOn: "2026-12-31", marketRule: { type: "all" }, aids: ["16870", "357", "365", "92826"]},
  {code: "YEARENDMEATT5", destination: "uae", countryLabel: "Middle East", discount: "5% OFF", discountPercent: 5, startsOn: "2026-11-09", endsOn: "2026-12-31", marketRule: { type: "all" }, aids: ["11522", "12532", "2155", "88219"]},
  {code: "YEARENDUKATT5", destination: "uk", countryLabel: "United Kingdom", discount: "5% OFF", discountPercent: 5, startsOn: "2026-11-09", endsOn: "2026-12-31", marketRule: { type: "all" }, aids: ["95658"]},
];

export function getPromoCode(code: string): KlookPromoCode | undefined {
  return KLOOK_PROMO_CODES.find((entry) => entry.code === code);
}
