/**
 * Shared types and helpers for the Klook partner data.
 *
 * Hand-written. The generated modules (`registry.ts`, `promo-codes.ts`, `inventory/*.ts`) import
 * from here, so this file is the one place a shape change is made. `npm run verify:klook` asserts
 * that `KlookDestinationId` below still matches the destination ids the generator emits.
 *
 * WHY THE RUNTIME GUARDS EXIST
 * ----------------------------
 * The generator drops rows that were already expired on its snapshot date, so the committed data
 * is clean *at generation time*. It is not clean at render time: most of this pack ends on
 * 2026-12-31, and the site may well be built afterwards without regenerating. A page that trusts
 * the data to still be live would show a discount that has expired. Every render path therefore
 * filters through `isOfferLive` / `isHotelStayLive` as well.
 */

export type KlookTier = "primary" | "secondary" | "tertiary" | "quaternary";

/** Every destination id the generator can emit. Must match `KLOOK_DESTINATIONS`. */
export type KlookDestinationId =
  | "thailand"
  | "singapore"
  | "malaysia"
  | "uae"
  | "uk"
  | "china"
  | "japan"
  | "vietnam"
  | "indonesia"
  | "turkey"
  | "taiwan"
  | "hong-kong-macau"
  | "south-korea"
  | "philippines"
  | "europe"
  | "oceania"
  | "americas"
  | "india-south-asia"
  | "rest-of-world";

export type KlookOfferKind = "attraction" | "tour" | "transport" | "transfer" | "convenience";

export type KlookCampaignId =
  | "year-end-attractions"
  | "year-end-tours"
  | "year-end-transport"
  | "year-end-transfers"
  | "year-end-convenience"
  | "bfcm"
  | "winter-ski"
  | "eleven-eleven";

/**
 * Which reader-origin markets a campaign is open to, as the partner states it.
 *
 * Deliberately not a "Bangladesh yes/no" flag: the site is read worldwide and a surface must not
 * address one passport as its only reader.
 */
export type KlookMarketRule =
  | { readonly type: "all" }
  | { readonly type: "exclude"; readonly codes: readonly string[] }
  | { readonly type: "only"; readonly codes: readonly string[] };

export interface KlookOffer {
  /** Klook activity id. A numeric string; never a float, never padded. */
  readonly aid: string;
  readonly name: string;
  readonly destination: KlookDestinationId;
  readonly city: string;
  readonly kind: KlookOfferKind;
  /** The campaign this record's chosen placement belongs to. */
  readonly campaign: KlookCampaignId;
  /** The partner's own wording, verbatim. This is what may be shown. */
  readonly discount: string;
  /**
   * Parsed only when the partner wrote exactly `N% OFF`. Used for ordering, never rendered as a
   * claim -- "Up to 50% OFF" and "50% OFF 3rd/4th guest" both stay `null` on purpose.
   */
  readonly discountPercent: number | null;
  /** ISO date, or `"ongoing"` when the partner gave no end date. */
  readonly startsOn: string;
  readonly endsOn: string;
  readonly marketRule: KlookMarketRule;
  /** Canonical `klook.com/activity/<aid>` path. Not an affiliate link -- see `buildKlookDeepLink`. */
  readonly url: string;
  /** Other live campaigns the same product also appears in. Provenance, not a recommendation. */
  readonly otherCampaigns: readonly KlookCampaignId[];
  /** How many live placements the workbook held for this product before collapsing. */
  readonly placementCount: number;
}

export interface KlookHotel {
  readonly hotelId: string;
  readonly name: string;
  readonly destination: KlookDestinationId;
  readonly city: string;
  /** The partner's own demand tag. Never republish this as a URAL verdict. */
  readonly signal: "hot-selling" | "high-growth" | "great-prices" | "";
  /** The partner's own promotion wording, verbatim. */
  readonly promotion: string;
  /** Stay window, not a booking window. `"now"` when the pack says the stay can start now. */
  readonly stayStart: string;
  /** ISO date, or empty when the pack states no end. Empty is unknown, not evergreen. */
  readonly stayEnd: string;
  readonly minStayNights: number | null;
  readonly marketRule: KlookMarketRule;
  readonly url: string;
  readonly source: "curated-picks" | "hotel-deals" | "year-end-deals";
}

/**
 * Country codes the partner uses that differ from ISO 3166-1 alpha-2.
 * `UK` is not an ISO code (`GB` is) and `ANZ` is a region, not a country.
 */
export const KLOOK_MARKET_ALIASES: Readonly<Record<string, string>> = {
  UK: "GB",
  ANZ: "AU",
};

function normalizeMarketCode(countryCode: string): string {
  const upper = countryCode.trim().toUpperCase();
  return KLOOK_MARKET_ALIASES[upper] ?? upper;
}

/**
 * Is a campaign open to a reader browsing from `countryCode`?
 *
 * Pass the reader's own country, not a fixed value. The caller decides what that is.
 */
export function isOpenToMarket(rule: KlookMarketRule, countryCode: string): boolean {
  const code = normalizeMarketCode(countryCode);
  if (rule.type === "all") return true;
  if (rule.type === "exclude") return !rule.codes.includes(code);
  return rule.codes.includes(code);
}

function todayIso(today?: string | Date): string {
  if (typeof today === "string") return today.slice(0, 10);
  const date = today ?? new Date();
  return date.toISOString().slice(0, 10);
}

/**
 * Is this offer still inside its window on `today`?
 *
 * Call this at render time. Generation-time filtering is not enough -- see the file header.
 */
export function isOfferLive(offer: KlookOffer, today?: string | Date): boolean {
  if (offer.endsOn === "ongoing") return true;
  return offer.endsOn >= todayIso(today);
}

/**
 * Is this hotel deal still bookable for a stay on `today`?
 *
 * A hotel record with no `stayEnd` is a curated pick with no stated deal window, so it is shown as
 * a plain pick. A record with a `stayEnd` in the past is a dead deal and must not render.
 */
export function isHotelStayLive(hotel: KlookHotel, today?: string | Date): boolean {
  if (!hotel.stayEnd) return true;
  return hotel.stayEnd >= todayIso(today);
}

/** Live offers for one destination, newest campaign first, then by name. */
export function liveOffers(
  offers: readonly KlookOffer[],
  options: { today?: string | Date; countryCode?: string } = {},
): readonly KlookOffer[] {
  const { today, countryCode } = options;
  return offers.filter(
    (offer) =>
      isOfferLive(offer, today) && (countryCode === undefined || isOpenToMarket(offer.marketRule, countryCode)),
  );
}

/** Live hotel records for one destination: curated picks and still-bookable deals. */
export function liveHotels(
  hotels: readonly KlookHotel[],
  options: { today?: string | Date; countryCode?: string } = {},
): readonly KlookHotel[] {
  const { today, countryCode } = options;
  return hotels.filter(
    (hotel) =>
      isHotelStayLive(hotel, today) && (countryCode === undefined || isOpenToMarket(hotel.marketRule, countryCode)),
  );
}
