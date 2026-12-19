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


import type { KlookDestinationId, KlookTier } from "./types";

export const KLOOK_DATA_CHECKED_ON = "2026-12-02";

export interface KlookDestinationRecord {
  readonly id: KlookDestinationId;
  readonly label: string;
  /** Build order from docs/04-monetization/STAGE-2-EXPANSION-PLAN.md. */
  readonly tier: KlookTier;
  /** Verified against src/App.tsx; null means this destination would be a new page. */
  readonly destinationPage: string | null;
  /** Verified against src/data/hotelGuideDestinations.ts; null means no hotel guide. */
  readonly hotelGuidePage: string | null;
  /** True only where src/data/evisaProgram.ts has a commercial campaign. */
  readonly hasEvisasCampaign: boolean;
  readonly attractionCount: number;
  readonly tourCount: number;
  readonly transferCount: number;
  readonly otherOfferCount: number;
  readonly offerCount: number;
  readonly curatedHotelCount: number;
  readonly dealHotelCount: number;
  readonly hotelCount: number;
  /** Latest live deal end date across this destination, or null. */
  readonly latestDealEnd: string | null;
}

export const KLOOK_DESTINATIONS: readonly KlookDestinationRecord[] = [
  {id: "thailand", label: "Thailand", tier: "primary", destinationPage: "/destinations/thailand-guide", hotelGuidePage: "/hotels/bangkok-hotels", hasEvisasCampaign: true, attractionCount: 8, tourCount: 206, transferCount: 0, otherOfferCount: 3, offerCount: 217, curatedHotelCount: 100, dealHotelCount: 0, hotelCount: 100, latestDealEnd: "2027-01-31"},
  {id: "singapore", label: "Singapore", tier: "primary", destinationPage: "/destinations/singapore-guide", hotelGuidePage: "/hotels/singapore-hotels", hasEvisasCampaign: false, attractionCount: 14, tourCount: 18, transferCount: 0, otherOfferCount: 0, offerCount: 32, curatedHotelCount: 0, dealHotelCount: 4, hotelCount: 4, latestDealEnd: "2027-07-31"},
  {id: "malaysia", label: "Malaysia", tier: "primary", destinationPage: "/destinations/malaysia-guide", hotelGuidePage: "/hotels/kuala-lumpur-hotels", hasEvisasCampaign: false, attractionCount: 1, tourCount: 27, transferCount: 0, otherOfferCount: 0, offerCount: 28, curatedHotelCount: 99, dealHotelCount: 2, hotelCount: 101, latestDealEnd: "2026-12-31"},
  {id: "uk", label: "United Kingdom", tier: "primary", destinationPage: "/destinations/london-guide", hotelGuidePage: null, hasEvisasCampaign: false, attractionCount: 0, tourCount: 26, transferCount: 0, otherOfferCount: 0, offerCount: 26, curatedHotelCount: 0, dealHotelCount: 0, hotelCount: 0, latestDealEnd: "2026-12-31"},
  {id: "uae", label: "United Arab Emirates", tier: "primary", destinationPage: "/destinations/dubai-guide", hotelGuidePage: "/hotels/dubai-hotels", hasEvisasCampaign: true, attractionCount: 4, tourCount: 0, transferCount: 0, otherOfferCount: 0, offerCount: 4, curatedHotelCount: 0, dealHotelCount: 0, hotelCount: 0, latestDealEnd: null},
  {id: "china", label: "Mainland China", tier: "secondary", destinationPage: null, hotelGuidePage: null, hasEvisasCampaign: false, attractionCount: 29, tourCount: 307, transferCount: 0, otherOfferCount: 0, offerCount: 336, curatedHotelCount: 89, dealHotelCount: 36, hotelCount: 125, latestDealEnd: "2026-12-31"},
  {id: "japan", label: "Japan", tier: "tertiary", destinationPage: null, hotelGuidePage: null, hasEvisasCampaign: false, attractionCount: 29, tourCount: 884, transferCount: 0, otherOfferCount: 1, offerCount: 914, curatedHotelCount: 67, dealHotelCount: 101, hotelCount: 168, latestDealEnd: "2028-03-31"},
  {id: "indonesia", label: "Indonesia", tier: "tertiary", destinationPage: null, hotelGuidePage: null, hasEvisasCampaign: false, attractionCount: 1, tourCount: 82, transferCount: 0, otherOfferCount: 0, offerCount: 83, curatedHotelCount: 0, dealHotelCount: 0, hotelCount: 0, latestDealEnd: "2026-12-31"},
  {id: "vietnam", label: "Vietnam", tier: "tertiary", destinationPage: null, hotelGuidePage: null, hasEvisasCampaign: false, attractionCount: 9, tourCount: 67, transferCount: 0, otherOfferCount: 0, offerCount: 76, curatedHotelCount: 0, dealHotelCount: 0, hotelCount: 0, latestDealEnd: "2027-01-03"},
  {id: "europe", label: "Europe", tier: "quaternary", destinationPage: null, hotelGuidePage: null, hasEvisasCampaign: false, attractionCount: 5, tourCount: 196, transferCount: 0, otherOfferCount: 0, offerCount: 201, curatedHotelCount: 0, dealHotelCount: 0, hotelCount: 0, latestDealEnd: "2026-12-31"},
  {id: "south-korea", label: "South Korea", tier: "quaternary", destinationPage: null, hotelGuidePage: null, hasEvisasCampaign: false, attractionCount: 6, tourCount: 142, transferCount: 13, otherOfferCount: 0, offerCount: 161, curatedHotelCount: 0, dealHotelCount: 0, hotelCount: 0, latestDealEnd: "2026-12-31"},
  {id: "taiwan", label: "Taiwan", tier: "quaternary", destinationPage: null, hotelGuidePage: null, hasEvisasCampaign: false, attractionCount: 11, tourCount: 116, transferCount: 1, otherOfferCount: 1, offerCount: 129, curatedHotelCount: 94, dealHotelCount: 17, hotelCount: 111, latestDealEnd: "2026-12-31"},
  {id: "oceania", label: "Oceania", tier: "quaternary", destinationPage: null, hotelGuidePage: null, hasEvisasCampaign: false, attractionCount: 3, tourCount: 122, transferCount: 0, otherOfferCount: 0, offerCount: 125, curatedHotelCount: 0, dealHotelCount: 0, hotelCount: 0, latestDealEnd: "2026-12-31"},
  {id: "india-south-asia", label: "India & South Asia", tier: "quaternary", destinationPage: null, hotelGuidePage: null, hasEvisasCampaign: false, attractionCount: 0, tourCount: 120, transferCount: 0, otherOfferCount: 0, offerCount: 120, curatedHotelCount: 0, dealHotelCount: 0, hotelCount: 0, latestDealEnd: "2026-12-31"},
  {id: "rest-of-world", label: "Rest of world", tier: "quaternary", destinationPage: null, hotelGuidePage: null, hasEvisasCampaign: false, attractionCount: 0, tourCount: 120, transferCount: 0, otherOfferCount: 0, offerCount: 120, curatedHotelCount: 0, dealHotelCount: 0, hotelCount: 0, latestDealEnd: "2026-12-31"},
  {id: "americas", label: "Americas", tier: "quaternary", destinationPage: null, hotelGuidePage: null, hasEvisasCampaign: false, attractionCount: 8, tourCount: 106, transferCount: 0, otherOfferCount: 0, offerCount: 114, curatedHotelCount: 20, dealHotelCount: 0, hotelCount: 20, latestDealEnd: "2027-05-17"},
  {id: "hong-kong-macau", label: "Hong Kong & Macau", tier: "quaternary", destinationPage: null, hotelGuidePage: null, hasEvisasCampaign: false, attractionCount: 6, tourCount: 17, transferCount: 0, otherOfferCount: 1, offerCount: 24, curatedHotelCount: 100, dealHotelCount: 0, hotelCount: 100, latestDealEnd: "2026-12-31"},
  {id: "turkey", label: "Türkiye", tier: "quaternary", destinationPage: null, hotelGuidePage: null, hasEvisasCampaign: false, attractionCount: 0, tourCount: 9, transferCount: 0, otherOfferCount: 0, offerCount: 9, curatedHotelCount: 0, dealHotelCount: 0, hotelCount: 0, latestDealEnd: "2026-12-31"},
  {id: "philippines", label: "Philippines", tier: "quaternary", destinationPage: null, hotelGuidePage: null, hasEvisasCampaign: false, attractionCount: 0, tourCount: 1, transferCount: 0, otherOfferCount: 0, offerCount: 1, curatedHotelCount: 100, dealHotelCount: 2, hotelCount: 102, latestDealEnd: "2026-12-31"},
];

/**
 * Row census per source sheet, so the register can show how much of the pack was
 * already dead on the snapshot date. Expired rows are dropped, not shipped.
 */
export interface KlookCampaignCensus {
  readonly id: string;
  readonly sheet: string;
  readonly rows: number;
  readonly live: number;
  readonly expired: number;
  readonly noEndDate: number;
  /** Rows with an id but no product name: they cannot be listed honestly. */
  readonly noName: number;
}

export const KLOOK_CAMPAIGN_CENSUS: readonly KlookCampaignCensus[] = [
  {id: "eleven-eleven", sheet: "🛒 11.11 Deals (Nov 9-11)", rows: 704, live: 0, expired: 704, noEndDate: 0, noName: 0},
  {id: "bfcm", sheet: "🖤 BFCM (Nov 26 onwards)", rows: 624, live: 42, expired: 581, noEndDate: 1, noName: 0},
  {id: "winter-ski", sheet: "🎿 Winter & Ski", rows: 360, live: 165, expired: 195, noEndDate: 0, noName: 0},
  {id: "year-end-attractions", sheet: "🎢 Attractions", rows: 187, live: 162, expired: 24, noEndDate: 1, noName: 0},
  {id: "year-end-tours", sheet: "🧭 Tours & Activities", rows: 2551, live: 2506, expired: 41, noEndDate: 4, noName: 0},
  {id: "year-end-transport", sheet: "🚆 Transport", rows: 8, live: 3, expired: 1, noEndDate: 4, noName: 0},
  {id: "year-end-transfers", sheet: "🚗 Car & Transfers", rows: 277, live: 14, expired: 51, noEndDate: 0, noName: 212},
  {id: "year-end-convenience", sheet: "🧳 Travel Convenience", rows: 10, live: 3, expired: 7, noEndDate: 0, noName: 0},
];

export const KLOOK_PROMO_CODE_CENSUS = { rows: 47, codes: 14 } as const;

export function getDestinationRecord(id: KlookDestinationId): KlookDestinationRecord | undefined {
  return KLOOK_DESTINATIONS.find((record) => record.id === id);
}

/** Destinations that already have a URAL page, in plan order. */
export function getDestinationsWithPages(): readonly KlookDestinationRecord[] {
  return KLOOK_DESTINATIONS.filter((record) => record.destinationPage !== null);
}
