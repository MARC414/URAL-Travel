import React from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { KlookEmbed } from "./KlookEmbed";
import { KiwitaxiEmbed } from "./KiwitaxiEmbed";
import { AiraloEmbed } from "./AiraloEmbed";
import { SITE_ORIGIN } from "../utils/localeRoutes";

/* Single source of truth for the plain outbound URLs (used by
   PartnerLinkButton and any inline <a> tags). Do not edit these values. */
export const AFFILIATE_LINKS = {
  aviasales: "https://aviasales.tpo.li/8saJolX0",
  klook: "https://klook.tpo.li/IYOU76Bn",
  // Klook's campaign-specific tracked deep link to its curated Asia hotel collection.
  klookHotels: "https://klook.tpo.li/tnjuBwoy",
  tiqets: "https://tiqets.tpo.li/KSc4uyIB",
  airhelp: "https://airhelp.tpo.li/XS95LnEC",
  // Dedicated KKday hotel and accommodation page; keep `kkday` generic for tours/passes.
  kkdayHotels: "https://kkday.tpo.li/fyAFi2IO",
  kkday: "https://kkday.tpo.li/3Ecyxris",
  kiwitaxi: "https://kiwitaxi.tpo.li/GIhvhrtF",
  welcomePickups:
    "https://tp.media/r?marker=675992&trs=589561&p=8951&u=https%3A%2F%2Fwww.welcomepickups.com&campaign_id=627",
  airalo: "https://airalo.tpo.li/mV2QXsXK",
  // Direct affiliate (code TBZHRJQB). The `ref` parameter is the account-level
  // tag; per-surface attribution comes from separate codes, asked for on
  // 29 Dec 2026, because this partner documents no sub-id.
  intlroam: "https://intlroam.com/?ref=TBZHRJQB",
  qeeq: "https://qeeq.tpo.li/nooi5oSG",
  radicalStorage: "https://radicalstorage.tpo.li/7I3EWiUg",
  yesim: "https://yesim.tpo.li/O8Zvqr73",
  kiwi: "https://kiwi.tpo.li/9isVGzpF",
  getTransfer: "https://gettransfer.tpo.li/sekWRAM1",
  goCity: "https://gocity.tpo.li/rpHETE4N",
  // eVisas (operated by TravelRox, Inc.) — a PAID visa-application service, not a
  // government portal. This is the account-level link: it attributes every click
  // to the `uraltravel` partner code and lands on eVisas' destination chooser.
  // Destination campaigns live in src/data/evisaProgram.ts.
  evisas: "https://evisas.com/?ref=uraltravel"
};

export type AffiliatePartnerKey = keyof typeof AFFILIATE_LINKS;

/**
 * Travelpayouts CREATOR REFERRAL link (marker=675992).
 * ⚠️ This is NOT a travel-booking affiliate link. It refers other travel
 * creators/publishers to the Travelpayouts platform (referral program:
 * https://www.travelpayouts.com/?marker=675992). It must only appear inside the
 * transparent "For Travel Creators & Bloggers" block (see
 * TRAVELPAYOUTS_REFERRAL_BLOG_PLACEMENTS) — never disguised as a flight or
 * hotel booking link. Booking CTAs always use the partner URLs above.
 *
 * `marker` is the ACCOUNT-level partner id, so it survived the 2026 domain move
 * (unlike `trs`, the project id — see the TRS_ID comment in
 * TravelpayoutsCustomWidget.tsx).
 */
/**
 * The Travelpayouts account-level marker, shared by every tracked link URAL
 * publishes. Kept as a named constant because the live Klook smoke test reads
 * it back out of the redirect to prove our tracking survived the hop.
 */
export const TRAVELPAYOUTS_MARKER = "675992";

export const TRAVELPAYOUTS_REFERRAL_URL = `https://www.travelpayouts.com/?marker=${TRAVELPAYOUTS_MARKER}`;

/**
 * Per-placement SubID. Without one, all referral links are byte-identical and
 * the Travelpayouts "Referrals" report can never say which page produced a
 * signup. Values are short, lowercase and stable — never reuse one for a
 * different placement, or its history becomes unreadable.
 *
 * `post_bangkok_food`, `post_havana` and `post_chefchaouen` are RESERVED: those
 * placements were removed from destination/traveller guides because a creator
 * referral belongs in creator-focused content, not trip-planning advice. The ids
 * stay listed so a future re-opt-in reuses its own id instead of inheriting
 * another placement's statistics.
 */
export const TRAVELPAYOUTS_REFERRAL_SUB_IDS: Record<string, string> = {
  "travel-creator-resources": "creator_hub",
  "can-you-make-money-travel-affiliate-marketing-ural-experiment": "post_ural_experiment",
  "turn-travel-experience-into-income-without-a-website": "post_social_income",
  "halal-food-guide-bangkok-bangladesh": "post_bangkok_food", // reserved: no longer placed on a traveller guide
  "chefchaouen-morocco-travel-guide-bangladesh": "post_chefchaouen", // reserved
  "havana-cuba-travel-guide-bangladesh": "post_havana", // reserved
};

/** Referral URL for one placement; falls back to the bare link if untagged. */
export function buildTravelpayoutsReferralUrl(slug?: string): string {
  const subId = slug ? TRAVELPAYOUTS_REFERRAL_SUB_IDS[slug] : "";
  return subId
    ? `${TRAVELPAYOUTS_REFERRAL_URL}&sub_id=${encodeURIComponent(subId)}`
    : TRAVELPAYOUTS_REFERRAL_URL;
}

// Campaign URLs are separate from the evergreen partner links. Do not publish
// the AirHelp code: Travelpayouts requires its intermediate reveal page.
export const AIRHELP_PROMO = {
  affiliateUrl: "https://airhelp.tpo.li/kiYHVufj",
  startsAt: "2026-11-10",
  expiresAt: "2026-12-31",
  scriptSrc: "https://tpemd.com/content?promo_id=8679&campaign_id=120&powered_by=true&lang=en&shmarker=675992&trs=589561"
};
export const YESIM_PROMO = {
  affiliateUrl: "https://yesim.tpo.li/r76SUuQd",
  startsAt: "2026-11-11",
  expiresAt: "2027-02-28",
};

export const KKDAY_PROMO = {
  affiliateUrl: "https://kkday.tpo.li/3Ecyxris",
  campaignName: "KKday 10.10 Winter Travel Sale",
  discount: "30% OFF Flash Vouchers",
  codes: {
    tours: "1010TOURS",
    transportation: "1010MOVE",
    attractions: "1010TIX",
  },
  launchTime: "October 10, 2026 at 08:00 AM (UTC+8)",
  launchTimeBST: "October 10, 2026 at 06:00 AM BST",
  bookingWindow: "Oct 10 – Oct 31, 2026",
  expiresAt: "2026-10-31",
  travelWindow: "Oct 10, 2026 – March 31, 2027",
  categories: "Japan Ski & Snow Tours, Airport Trains & Express Passes, Theme Park Tickets",
};

const OFFER_MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/**
 * "2027-03-31" -> "March 31, 2027". No `Date` object, so there is no
 * time-zone drift, and the label is derived rather than typed twice.
 *
 * The structured `expiresAt` is the single source of truth for a dated offer.
 * A hand-typed twin is how the Go City boost stayed recorded as
 * "December 31, 2026" after Travelpayouts extended it to 31 March 2027
 * (partner email, 28 Dec 2026): the date moved in one string and not the other.
 * `npm run test:affiliate-offer-windows` now fails when the two disagree and
 * when a dated window has no row in
 * [docs/04-monetization/PARTNER-OFFER-WINDOWS.md](../../docs/04-monetization/PARTNER-OFFER-WINDOWS.md).
 */
export function formatOfferDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const monthName = OFFER_MONTH_NAMES[month - 1];
  if (!monthName || !Number.isInteger(day) || !Number.isInteger(year)) return isoDate;
  return `${monthName} ${day}, ${year}`;
}

/**
 * intlroam — the direct eSIM affiliate (applied 29 December 2026).
 *
 * Evergreen: no window, no end date, and the code never expires on the partner's
 * side. URAL's commission (15%, 18% above a monthly sales threshold on low-margin
 * plans excepted) is a deal term and never appears in reader copy; the 5% code
 * does appear, because that is a benefit the reader can use.
 *
 * Per-surface attribution: the partner documents no sub-id, so the measurement
 * plan is a code per surface (`INTLROAM_SURFACE_CODES`) requested on 29 Dec 2026.
 * Until those arrive every handoff carries the one code and the partner's
 * dashboard cannot say which page earned — the reason
 * docs/04-monetization/ESIM-PARTNERSHIP-PLAN.md gates the Saudi wave on it.
 */
export const INTLROAM_OFFER = {
  referralCode: "TBZHRJQB",
  readerDiscount: "5%",
  readerDiscountWording: {
    en: "5% off any eSIM with the code",
    bn: "কোড দিয়ে যেকোনো eSIM-এ ৫% ছাড়",
  },
  /** Surfaces that have their own code. Empty until the partner issues them. */
  surfaceCodes: {} as Record<string, string>,
} as const;

const RADICAL_STORAGE_BOOST_ENDED_ON = "2026-10-31";

export const RADICAL_STORAGE_PROMO = {
  affiliateUrl: "https://radicalstorage.tpo.li/7I3EWiUg",
  partnerName: "Radical Storage",
  commissionBoostRate: "15%",
  baseCommissionRate: "8%–10%",
  commissionBoostValidUntil: formatOfferDate(RADICAL_STORAGE_BOOST_ENDED_ON),
  expiresAt: RADICAL_STORAGE_BOOST_ENDED_ON,
  pricePerBag: "From ~€5 / $6 per bag/day (insured up to €3,000)"
};

const KLOOK_BOOST_ENDS_ON = "2026-12-31";

export const KLOOK_PROMO = {
  affiliateUrl: "https://klook.tpo.li/IYOU76Bn",
  partnerName: "Klook Hotels, Tours & Activities",
  toursAndActivitiesRate: "12%",
  hotelsRate: "8%",
  // Bengali twins of the two values above. Kept beside them so a rate or date
  // change cannot update the English disclosure and leave the Bengali stale.
  hotelsRateBn: "৮%",
  validUntil: formatOfferDate(KLOOK_BOOST_ENDS_ON),
  validUntilBn: "৩১ ডিসেম্বর ২০২৬",
  expiresAt: KLOOK_BOOST_ENDS_ON,
  categories: "Global Hotels & Resorts (8%), Tours & Sightseeing (12%), Activities & Experiences (12%)"
};

// Go City commission boost, extended by Travelpayouts from 31 Dec 2026 to
// 31 Mar 2027 (partner email, 28 Dec 2026). All-Inclusive (AI) and Explorer (EXP)
// earn 8.5%; Essential (ESS) and Single Sale (SS) earn 0% in the same window, so
// Go City placements stay on the multi-attraction AI/EXP passes and single-ticket
// intent keeps routing to Tiqets. These rates and the end date are URAL's deal
// terms: they are recorded here for lifecycle tracking and are never rendered into
// reader-facing copy (see DESIGN.md, "Disclosure is evergreen").
const GO_CITY_BOOST_ENDS_ON = "2027-03-31";

export const GO_CITY_PROMO = {
  affiliateUrl: "https://gocity.tpo.li/rpHETE4N",
  partnerName: "Go City All-Inclusive & Explorer Passes",
  allInclusiveRate: "8.5%",
  explorerRate: "8.5%",
  // Display label derived from the structured date, so a re-dated boost cannot
  // update `expiresAt` and leave "December 31, 2026" behind in the notes.
  validUntil: formatOfferDate(GO_CITY_BOOST_ENDS_ON),
  expiresAt: GO_CITY_BOOST_ENDS_ON,
  eligiblePasses: "All-Inclusive Pass (AI) & Explorer Pass (EXP)"
};

export interface AffiliateOfferLifecycleItem {
  id: AffiliatePartnerKey;
  partnerName: string;
  status: "active" | "paused";
  offerType: "evergreen" | "commission-boost" | "customer-promo";
  url: string;
  fallbackPartner: AffiliatePartnerKey;
  expiresAt?: string;
  promoCode?: string;
  activeNote: string;
  expiredFallbackBehavior: string;
}

/**
 * Central registry for all Travelpayouts partner programs & time-limited offers.
 * - If a partner program ever pauses/disconnects, flip `status: "paused"` here
 *   and every button/link across the site automatically redirects to `fallbackPartner`.
 * - If a customer promo passes `expiresAt`, `isPromoActive(expiresAt)` automatically
 *   hides the expired coupon/date and switches the UI to permanent evergreen copy.
 */
export const AFFILIATE_OFFER_REGISTRY: Record<AffiliatePartnerKey, AffiliateOfferLifecycleItem> = {
  aviasales: {
    id: "aviasales",
    partnerName: "Aviasales Flights",
    status: "active",
    offerType: "evergreen",
    url: AFFILIATE_LINKS.aviasales,
    fallbackPartner: "kiwi",
    activeNote: "Core flight metasearch engine (40% rev share, Web & App)",
    expiredFallbackBehavior: "Falls back to Kiwi.com if paused"
  },
  klook: {
    id: "klook",
    partnerName: "Klook Hotels, Tours & Activities",
    status: "active",
    offerType: "commission-boost",
    url: AFFILIATE_LINKS.klook,
    fallbackPartner: "kkday",
    expiresAt: KLOOK_PROMO.expiresAt,
    activeNote: `Boosted Q4 Commission through ${KLOOK_PROMO.validUntil}: ${KLOOK_PROMO.toursAndActivitiesRate} Tours/Activities + ${KLOOK_PROMO.hotelsRate} Hotels`,
    expiredFallbackBehavior: "Keeps Klook link live after Dec 31, 2026; falls back to KKday if paused"
  },
  klookHotels: {
    id: "klookHotels",
    partnerName: "Klook Curated Asia Hotels",
    status: "active",
    offerType: "commission-boost",
    url: AFFILIATE_LINKS.klookHotels,
    fallbackPartner: "klook",
    expiresAt: KLOOK_PROMO.expiresAt,
    activeNote: `Tracked deep link to Klook curated Asia hotels through ${KLOOK_PROMO.validUntil}`,
    expiredFallbackBehavior: "Keeps hotel link after boost ends; falls back to Klook/KKday if paused"
  },
  tiqets: {
    id: "tiqets",
    partnerName: "Tiqets Skip-the-Line Museums",
    status: "active",
    offerType: "evergreen",
    url: AFFILIATE_LINKS.tiqets,
    fallbackPartner: "goCity",
    activeNote: "Core Europe, UK & USA museum pass partner (Web & App)",
    expiredFallbackBehavior: "Falls back to Go City if paused"
  },
  airhelp: {
    id: "airhelp",
    partnerName: "AirHelp claims and TravelPass by AirHelp",
    status: "active",
    offerType: "customer-promo",
    url: AFFILIATE_LINKS.airhelp,
    fallbackPartner: "aviasales",
    expiresAt: AIRHELP_PROMO.expiresAt,
    activeNote: "TravelPass by AirHelp promotion: 9% off eligible plans through December 31, 2026",
    expiredFallbackBehavior: "Hides the promotion after expiry and keeps the permanent claims link"
  },
  kkday: {
    id: "kkday",
    partnerName: "KKday Tours, Rail & Activities",
    status: "active",
    offerType: "customer-promo",
    url: AFFILIATE_LINKS.kkday,
    fallbackPartner: "klook",
    expiresAt: KKDAY_PROMO.expiresAt,
    promoCode: "1010TOURS, 1010MOVE, 1010TIX",
    activeNote: "Evergreen partner placement remains active; the 10.10 customer voucher ended Oct 31, 2026",
    expiredFallbackBehavior: "Auto-switches banner to evergreen KKday Asian Tours & Rail Passes after Oct 31, 2026"
  },
  kkdayHotels: {
    id: "kkdayHotels",
    partnerName: "KKday Hotels & Stays",
    status: "active",
    offerType: "evergreen",
    url: AFFILIATE_LINKS.kkdayHotels,
    fallbackPartner: "kkday",
    activeNote: "Direct tracked link to KKday's hotel and accommodation page",
    expiredFallbackBehavior: "Falls back to the general KKday partner catalog if the hotel deep link is paused"
  },
  kiwitaxi: {
    id: "kiwitaxi",
    partnerName: "Kiwitaxi Airport Transfers",
    status: "active",
    offerType: "evergreen",
    url: AFFILIATE_LINKS.kiwitaxi,
    fallbackPartner: "getTransfer",
    activeNote: "Core private airport transfer partner (9–11% reward)",
    expiredFallbackBehavior: "Falls back to GetTransfer.com if ever paused"
  },
  welcomePickups: {
    id: "welcomePickups",
    partnerName: "Welcome Pickups",
    status: "active",
    offerType: "evergreen",
    url: AFFILIATE_LINKS.welcomePickups,
    fallbackPartner: "getTransfer",
    activeNote: "Meet-and-greet airport transfer partner (8–9% reward, 45d cookie)",
    expiredFallbackBehavior: "Falls back to GetTransfer.com if ever paused"
  },
  airalo: {
    id: "airalo",
    partnerName: "Airalo Travel eSIM",
    status: "active",
    offerType: "evergreen",
    url: AFFILIATE_LINKS.airalo,
    fallbackPartner: "yesim",
    activeNote: "Core 200+ country travel eSIM partner (12% reward)",
    expiredFallbackBehavior: "Falls back to Yesim eSIM if ever paused"
  },
  qeeq: {
    id: "qeeq",
    partnerName: "QEEQ Car Rental",
    status: "active",
    offerType: "evergreen",
    url: AFFILIATE_LINKS.qeeq,
    fallbackPartner: "getTransfer",
    activeNote: "International car rental comparison (5–10% reward)",
    expiredFallbackBehavior: "Falls back to GetTransfer.com if ever paused"
  },
  radicalStorage: {
    id: "radicalStorage",
    partnerName: "Radical Storage (Luggage Network)",
    status: "active",
    offerType: "commission-boost",
    url: AFFILIATE_LINKS.radicalStorage,
    fallbackPartner: "klook",
    expiresAt: RADICAL_STORAGE_PROMO.expiresAt,
    activeNote: `Boosted 15% partner commission through ${RADICAL_STORAGE_PROMO.commissionBoostValidUntil} (then 8%–10% base rate)`,
    expiredFallbackBehavior: "Keeps permanent link live at base 8%–10% commission; if paused, auto-swaps to Klook"
  },
  yesim: {
    id: "yesim",
    partnerName: "Yesim Travel eSIM (App + Web)",
    status: "active",
    offerType: "evergreen",
    url: AFFILIATE_LINKS.yesim,
    fallbackPartner: "airalo",
    activeNote: "18% commission · 90-day cookie · Tracks Mobile Web & App installs",
    expiredFallbackBehavior: "Falls back to Airalo eSIM if ever paused"
  },
  kiwi: {
    id: "kiwi",
    partnerName: "Kiwi.com Multi-City & Virtual Interlining",
    status: "active",
    offerType: "evergreen",
    url: AFFILIATE_LINKS.kiwi,
    fallbackPartner: "aviasales",
    activeNote: "3% commission · 30-day cookie · Multi-city & self-transfer flight hacks",
    expiredFallbackBehavior: "Falls back to Aviasales if ever paused"
  },
  getTransfer: {
    id: "getTransfer",
    partnerName: "GetTransfer.com Intercity Vans & Transfers",
    status: "active",
    offerType: "evergreen",
    url: AFFILIATE_LINKS.getTransfer,
    fallbackPartner: "kiwitaxi",
    activeNote: "4–25% commission · Tracks Mobile Web & App · Driver bidding for family vans",
    expiredFallbackBehavior: "Falls back to Kiwitaxi if ever paused"
  },
  goCity: {
    id: "goCity",
    partnerName: "Go City All-Inclusive & Explorer Passes",
    status: "active",
    offerType: "commission-boost",
    url: AFFILIATE_LINKS.goCity,
    fallbackPartner: "tiqets",
    expiresAt: GO_CITY_PROMO.expiresAt,
    activeNote: `Boosted ${GO_CITY_PROMO.allInclusiveRate}/${GO_CITY_PROMO.explorerRate} Commission on All-Inclusive & Explorer Passes through ${GO_CITY_PROMO.validUntil} · Essential & Single Sale 0% in the same window · 90-day cookie`,
    expiredFallbackBehavior: "Keeps permanent Go City All-Inclusive & Explorer Pass link live after Mar 31, 2027; falls back to Tiqets if ever paused"
  },
  intlroam: {
    id: "intlroam",
    partnerName: "intlroam eSIM (direct affiliate)",
    status: "active",
    offerType: "evergreen",
    url: AFFILIATE_LINKS.intlroam,
    fallbackPartner: "airalo",
    activeNote: `Direct eSIM affiliate with a ${INTLROAM_OFFER.readerDiscount} reader code (${INTLROAM_OFFER.referralCode}); 30-day link, code never expires, 24-month repeat earnings on the partner's side`,
    expiredFallbackBehavior: "Falls back to Airalo eSIM if ever paused"
  },
  evisas: {
    id: "evisas",
    partnerName: "eVisas (TravelRox, Inc.) Visa Application Service",
    status: "active",
    offerType: "evergreen",
    url: AFFILIATE_LINKS.evisas,
    // No equivalent visa-service fallback. The cycle resolves to "" on pause.
    fallbackPartner: "evisas",
    activeNote:
      "Private, paid visa application assistance. Check eligibility for your passport and residence on eVisas.",
    expiredFallbackBehavior:
      "Removes eVisas placements; each guide retains its separate official-source links"
  }
};

/**
 * Checks whether a YYYY-MM-DD expiry date is still active through the end of that
 * calendar day in Bangladesh Standard Time (UTC+06:00).
 */
export function isPromoActive(expiresAt?: string): boolean {
  if (!expiresAt) return true;
  const endOfDayBst = new Date(`${expiresAt}T23:59:59+06:00`).getTime();
  if (Number.isNaN(endOfDayBst)) return true;
  return Date.now() <= endOfDayBst;
}

/**
 * Returns remaining calendar days until `expiresAt` (negative if already expired).
 */
export function getPromoDaysRemaining(expiresAt?: string): number | null {
  if (!expiresAt) return null;
  const endOfDayBst = new Date(`${expiresAt}T23:59:59+06:00`).getTime();
  if (Number.isNaN(endOfDayBst)) return null;
  return Math.ceil((endOfDayBst - Date.now()) / (1000 * 60 * 60 * 24));
}

/**
 * Resolves a partner key or raw URL so that if a partner is ever marked `status: "paused"`
 * in `AFFILIATE_OFFER_REGISTRY`, it automatically substitutes the active `fallbackPartner` URL.
 * A general Klook programme pause also overrides `klookHotels`, and cyclic paused fallbacks
 * resolve to `""` rather than returning a paused partner link.
 */
export function resolvePartnerUrl(hrefOrKey: string): string {
  let current = Object.values(AFFILIATE_OFFER_REGISTRY).find(
    (entry) => entry.id === hrefOrKey || entry.url === hrefOrKey
  );
  if (!current) return hrefOrKey;
  const visited = new Set<string>();
  while (
    current &&
    (current.status === "paused" ||
      (current.id === "klookHotels" && AFFILIATE_OFFER_REGISTRY.klook.status === "paused"))
  ) {
    if (visited.has(current.id)) return "";
    visited.add(current.id);
    current = AFFILIATE_OFFER_REGISTRY[current.fallbackPartner];
  }
  return current ? current.url : "";
}



/**
 * A Go City handoff, tagged with the surface that produced it.
 *
 * Go City's boosted rate runs to 2027-03-31 and its review date is 2027-02-15
 * (docs/04-monetization/PARTNER-OFFER-WINDOWS.md). That review asks which surface
 * actually earns, and an untagged `.tpo.li` click cannot answer it: every panel,
 * card and article paragraph would collapse into one number. So each handoff
 * carries a `goCity_<surface>` `sub_id`; the partner reports against it, and
 * `sub_id` is a placement label, never a reader identifier.
 *
 * Resolution still goes through `resolvePartnerUrl`, so a paused programme falls
 * back to Tiqets instead of shipping a dead link. A `city` query parameter is
 * deliberately not appended: the tracked short link is not documented to filter
 * by city, so the fake parameter is gone and the surface tag replaced it.
 */
export function goCityPlacementUrl(surface: string): string {
  const url = resolvePartnerUrl(AFFILIATE_LINKS.goCity);
  if (!url) return "";
  const tag = `goCity_${surface}`.slice(0, 100);
  if (url.includes("sub_id=")) return url;
  // Go City's tracked short link carries no query string today, so the compact
  // form beats importing `withSubId`'s URL parsing into the entry chunk: that
  // import alone put eager JS 0.1 KB over its gzip budget. Providers whose links
  // do carry a query string keep using `withSubId` in `src/utils/subId.ts`.
  return `${url}${url.includes("?") ? "&" : "?"}sub_id=${encodeURIComponent(tag)}`;
}

/**
 * An intlroam handoff, tagged with the surface that produced it.
 *
 * The partner documents no `sub_id`, so nothing here can force per-placement
 * attribution: this helper exists so that (a) every surface goes through one
 * place, and (b) the day the partner issues per-surface codes, adding them to
 * `INTLROAM_OFFER.surfaceCodes` changes every handoff at once instead of
 * touching nine files. Until then the tag is carried as `utm_content`, which the
 * partner may or may not report — treat the code, not the URL, as the source of
 * truth, exactly as docs/04-monetization/ESIM-PARTNERSHIP-PLAN.md records.
 */
export function intlroamPlacementUrl(surface: string): string {
  const base = resolvePartnerUrl(AFFILIATE_LINKS.intlroam);
  if (!base) return "";
  const code = INTLROAM_OFFER.surfaceCodes[surface] || INTLROAM_OFFER.referralCode;
  try {
    const parsed = new URL(base);
    parsed.searchParams.set("ref", code);
    parsed.searchParams.set("utm_content", `ural_${surface}`.slice(0, 100));
    return parsed.toString();
  } catch {
    return base;
  }
}

/**
 * The eSIM handoff disclosure. Distinct from the other partner notes because the
 * reader here is better off than the list price: the code reduces their bill. The
 * sentence still never states URAL's rate and still says who sells the product.
 */
export const ESIM_PARTNER_DISCLOSURE = {
  en: "URAL may earn a commission if you buy through this link or use the code. The code reduces the price you pay, and the eSIM is sold and supported by the partner, not by URAL.",
  bn: "এই লিংক দিয়ে কিনলে বা কোড ব্যবহার করলে URAL কমিশন পেতে পারে। কোড আপনার পরিশোধযোগ্য দাম কমায়, আর eSIM বিক্রি ও সাপোর্ট করে পার্টনার — URAL নয়।",
} as const;

/**
 * Automatically strips or replaces time-bound KKday campaign references
 * inside blog body paragraphs and CTA headlines once their
 * `expiresAt` date has passed in Bangladesh Standard Time (UTC+06:00).
 */
export function sanitizeExpiredPromoText(text: string): string {
  let out = text;
  if (!isPromoActive(KKDAY_PROMO.expiresAt)) {
    out = out
      .replace(/\s*\(KKday 10\.10 Sale\)/gi, " (KKday Official Partner)")
      .replace(/\s*\(KKday 9\.9 Sale\)/gi, " (KKday Official Partner)")
      .replace(/Claim 30% OFF Flash Vouchers on/gi, "Book Discounted")
      .replace(/Claim 30% OFF \+ Buy 1 Get 1 on/gi, "Book Discounted")
      .replace(/৩০% ফ্ল্যাশ ভাউচার/g, "অনলাইন ডিসকাউন্ট")
      .replace(/৩০% ছাড় \+ Buy 1 Get 1/g, "অনলাইন ডিসকাউন্ট");
  }

  return out;
}

/**
 * Button wording for the article-level affiliate next step.
 *
 * That next step is rendered twice: by the React route after hydration, and by
 * `scripts/prerender.ts` into the crawlable HTML. Two hand-written copies of the
 * same sentence drift, and a drifted label is a broken promise — a "check hotel
 * rates" button that opens a flight search is exactly the kind of mismatch this
 * site exists not to ship. So the wording lives here once and both renderers
 * read it.
 *
 * The label names what the reader will actually see at the partner: live fares,
 * transfer quotes, eSIM plans. It deliberately never names a price, a discount
 * or an end date — those are the partner's numbers, not ours.
 */
const AFFILIATE_CTA_LABELS: Record<string, { en: string; bn: string }> = {
  aviasales: { en: "Compare Live Flight Fares", bn: "লাইভ বিমান ভাড়া তুলনা করুন" },
  tiqets: { en: "Check Skip-the-Line Passes", bn: "Skip-the-Line টিকিট দেখুন" },
  klook: { en: "Compare Tour & Attraction Passes", bn: "ট্যুর ও ডে-পাস ভাড়া দেখুন" },
  kkday: { en: "Compare Tour & Attraction Passes", bn: "ট্যুর ও ডে-পাস ভাড়া দেখুন" },
  kiwitaxi: { en: "Check Private Car & Pickup Rates", bn: "প্রাইভেট কার ও পিকআপ ভাড়া দেখুন" },
  welcomePickups: { en: "Check Private Car & Pickup Rates", bn: "প্রাইভেট কার ও পিকআপ ভাড়া দেখুন" },
  airalo: { en: "Check Travel eSIM Plans", bn: "Saudi / ট্রাভেল eSIM দেখুন" },
  // Same promise, different partner: the code is the reader's reason to pick this one.
  intlroam: { en: "Compare eSIM Plans (5% code)", bn: "eSIM প্ল্যান দেখুন (৫% কোড)" },
  airhelp: { en: "Check Flight Compensation Eligibility", bn: "ফ্লাইট ক্ষতিপূরণের যোগ্যতা দেখুন" },
  qeeq: { en: "Compare Car Rental Rates", bn: "গাড়ি ভাড়ার দাম তুলনা করুন" },
  klookHotels: { en: "Compare Hotel Rates & Availability", bn: "হোটেলের ভাড়া ও রুমের Availability দেখুন" },
  kkdayHotels: { en: "Compare Hotel Rates & Availability", bn: "হোটেলের ভাড়া ও রুমের Availability দেখুন" },
  // No price in the label: the destination page decides what it shows, and the
  // widget's filtering is unverified. Promise the check, not the number.
  evisas: { en: "Check Visa Eligibility", bn: "ভিসার যোগ্যতা যাচাই করুন" },
};

const AFFILIATE_CTA_FALLBACK_LABEL = {
  en: "Compare Live Prices & Availability",
  bn: "লাইভ ভাড়া ও অ্যাভেইলেবিলিটি দেখুন",
};

export function getAffiliateCtaButtonLabel(provider: string, lang: "en" | "bn" = "en"): string {
  const entry = AFFILIATE_CTA_LABELS[provider];
  return entry ? entry[lang] : AFFILIATE_CTA_FALLBACK_LABEL[lang];
}

/**
 * True when a resolved CTA target stays on URAL's own origin (such as
 * `/flights?fsrc=post_...#flight-search`). Same-origin pages are never marked
 * `rel="sponsored"` or forced into `target="_blank"`; external partner domains
 * (including the partner-hosted `flights.uraltravel.co.uk` subdomain) return
 * false and keep full `target="_blank" rel="noopener noreferrer sponsored"`.
 */
export function isSameOriginCtaHref(href: string): boolean {
  if (!href) return false;
  if (href.startsWith("/") && !href.startsWith("//") && !href.startsWith("/\\")) {
    return true;
  }
  return href === SITE_ORIGIN || href.startsWith(`${SITE_ORIGIN}/`);
}

/**
 * Evergreen commission disclosure for an article-level affiliate next step.
 *
 * States that URAL may earn a commission and that the reader's price does not
 * change. It never states URAL's commission rate or an offer end date: both are
 * commercial terms that go stale, and a reader-facing page is the wrong place to
 * carry them. Same rule the Klook hotel panel follows.
 */
export const BLOG_AFFILIATE_CTA_DISCLOSURE = {
  en: "Affiliate link: URAL may earn a commission if you book through this link. You pay the partner's price, not a marked-up one.",
  bn: "অ্যাফিলিয়েট লিংক: এই লিংক দিয়ে বুক করলে URAL কমিশন পেতে পারে। আপনি পার্টনারের দামই দেন, বাড়তি কিছু নয়।",
};

/**
 * First-party disclosure when an article CTA opens URAL's own `/flights` page
 * rather than an external partner URL directly.
 */
export const BLOG_FLIGHTS_PAGE_CTA_NOTE = {
  en: "Opens URAL's flight search page. Fare checks there continue to a partner-powered search, where URAL may earn a commission on qualifying bookings at no extra cost to you.",
  bn: "এটি URAL-এর নিজস্ব ফ্লাইট সার্চ পাতা খোলে। সেখান থেকে পার্টনার-চালিত ভাড়া অনুসন্ধানে গিয়ে যোগ্য বুকিং করলে আপনার অতিরিক্ত খরচ ছাড়াই URAL কমিশন পেতে পারে।",
};

export function getBlogCtaDisclosure(href: string, lang: "en" | "bn" = "en"): string {
  return isSameOriginCtaHref(href)
    ? BLOG_FLIGHTS_PAGE_CTA_NOTE[lang]
    : BLOG_AFFILIATE_CTA_DISCLOSURE[lang];
}

export interface RadicalStorageBlogPlacement {
  badgeEn: string;
  badgeBn: string;
  headlineEn: string;
  headlineBn: string;
  bodyBeforeAnchorEn: string;
  anchorTextEn: string;
  bodyAfterAnchorEn: string;
  bodyBeforeAnchorBn: string;
  anchorTextBn: string;
  bodyAfterAnchorBn: string;
  buttonLabelEn: string;
  buttonLabelBn: string;
}

export const RADICAL_STORAGE_BLOG_PLACEMENTS: Record<string, RadicalStorageBlogPlacement> = {
  "europe-uk-usa-sightseeing-skip-the-line-passes-bangladesh-guide": {
    badgeEn: "🧳 MUSEUM SECURITY & BAG-DROP RULE",
    badgeBn: "🧳 মিউজিয়াম সিকিউরিটি ও ব্যাগ স্টোরেজ নিয়ম",
    headlineEn: "Visiting the Louvre, Eiffel Tower, Colosseum, or London Eye Before Your Flight?",
    headlineBn: "ফ্লাইট বা ট্রেনের আগে লুভর, আইফেল টাওয়ার, কলোসিয়াম বা লন্ডন আই ঘুরছেন?",
    bodyBeforeAnchorEn:
      "Security checkpoints at major European, UK, and US landmarks strictly refuse entry to visitors carrying cabin suitcases or large backpacks—even with a pre-booked timed-entry pass. If you have checked out of your hotel or are sightseeing during a rail/airport transfer, ",
    anchorTextEn:
      "reserve a verified Radical Storage luggage drop point near Paris, London, Rome, Milan, or NYC stations",
    bodyAfterAnchorEn:
      " (from ~€5/day per bag with up to €3,000 security guarantee) so you never miss your timed entry slot.",
    bodyBeforeAnchorBn:
      "প্যারিসের লুভর, আইফেল টাওয়ার, রোমের কলোসিয়াম বা লন্ডনের প্রধান দর্শনীয় স্থানগুলোতে বড় ব্যাকপ্যাক বা কেবিন স্যুটকেস নিয়ে প্রবেশ সম্পূর্ণ নিষিদ্ধ। হোটেল চেক-আউটের পর বা ট্রানজিটের সময় ঘোরার আগে ",
    anchorTextBn:
      "Radical Storage-এর ভেরিফায়েড লাগেজ পয়েন্টে (~€5/দিন, €3,000 পর্যন্ত ইনস্যুরেন্সসহ) আপনার ব্যাগ জমা রাখুন",
    bodyAfterAnchorBn:
      " এবং নিশ্চিন্তে স্কিপ-দ্য-লাইন পাসে মিউজিয়ামে প্রবেশ করুন।",
    buttonLabelEn: "Find Luggage Storage Near Museums & Stations",
    buttonLabelBn: "মিউজিয়াম ও স্টেশনের কাছে লাগেজ স্টোরেজ খুঁজুন"
  },
  "hotel-savings-guide-bangkok-kl-dubai": {
    badgeEn: "🧳 12:00 PM CHECK-OUT VS. LATE-NIGHT DHAKA FLIGHT TIP",
    badgeBn: "🧳 দুপুর ১২টায় হোটেল চেক-আউট বনাম রাতের ঢাকা ফ্লাইট টিপস",
    headlineEn: "Staying in a KLCC Serviced Apartment or Budget Hotel Without a Bellhop?",
    headlineBn: "সার্ভিসড অ্যাপার্টমেন্ট বা বাজেট হোটেলে চেক-আউটের পর লাগেজ কোথায় রাখবেন?",
    bodyBeforeAnchorEn:
      "Most return flights to Dhaka (DAC) from Bangkok, Kuala Lumpur, and Dubai depart late at night (9:00 PM – 1:30 AM), while serviced apartments and budget hotels enforce a strict 11:00 AM–12:00 PM check-out and often do not store bags. Instead of paying for an extra hotel night just to hold suitcases, ",
    anchorTextEn:
      "drop your bags at an insured Radical Storage partner hotel or shop near Pratunam, Bukit Bintang, KL Sentral, or Dubai Metro",
    bodyAfterAnchorEn:
      " and enjoy 6–8 hours of hands-free final-day shopping and halal dining.",
    bodyBeforeAnchorBn:
      "ব্যাংকক, কুয়ালালামপুর ও দুবাই থেকে ঢাকার (DAC) অধিকাংশ ফিরতি ফ্লাইট ছাড়ে গভীর রাতে, অথচ সার্ভিসড অ্যাপার্টমেন্ট ও বাজেট হোটেলগুলোতে দুপুর ১২টায় চেক-আউটের পর ফ্রি লাগেজ রাখার ব্যবস্থা থাকে না। শুধু ব্যাগ রাখার জন্য অতিরিক্ত ১ রাতের হোটেল ভাড়া না দিয়ে ",
    anchorTextBn:
      "Pratunam, Bukit Bintang, KL Sentral বা Dubai Metro-এর পাশে Radical Storage-এ স্যুটকেস জমা রাখুন",
    bodyAfterAnchorBn:
      " এবং শেষ বিকেলে হাত খালি রেখে শপিং ও ডিনার শেষ করে এয়ারপোর্টে যান।",
    buttonLabelEn: "Check Luggage Storage in Bangkok, KL & Dubai",
    buttonLabelBn: "Bangkok, KL ও Dubai লাগেজ স্টোরেজ দেখুন"
  },
  "sri-lanka-maldives-combo-tour-from-bangladesh-eta-bdt-cost": {
    badgeEn: "🧳 COLOMBO TRANSIT LAYOVER & TRAIN BAGGAGE TIP",
    badgeBn: "🧳 কলম্বো ট্রানজিট ও ক্যান্ডি ট্রেন ভ্রমণে লাগেজ টিপস",
    headlineEn: "Sightseeing in Colombo on a Transit Layover or Boarding the Ella Scenic Train?",
    headlineBn: "কলম্বো ট্রানজিট লে-ওভারে বা ক্যান্ডি-এলা ট্রেনে ভ্রমণের সময় ভারী ব্যাগ কোথায় রাখবেন?",
    bodyBeforeAnchorEn:
      "Whether you have an 8-hour daytime transit layover in Colombo before flying to Malé/Dhaka or want to travel light on the crowded Kandy-to-Ella scenic mountain train, ",
    anchorTextEn:
      "store heavy suitcases safely with Radical Storage in Colombo or Kandy",
    bodyAfterAnchorEn:
      " and carry only a light daypack for your coastal or hill-country excursion.",
    bodyBeforeAnchorBn:
      "ঢাকা–মালে ফ্লাইটে কলম্বোতে ৮–১০ ঘণ্টার ট্রানজিট লে-ওভারে শহর ঘুরতে চাইলে কিংবা ভিড়যুক্ত ক্যান্ডি-টু-এলা পাহাড়ি ট্রেনে হালকা ব্যাগ নিয়ে উঠতে চাইলে ",
    anchorTextBn:
      "কলম্বো বা ক্যান্ডির ভেরিফায়েড Radical Storage পয়েন্টে বড় স্যুটকেস জমা রাখুন",
    bodyAfterAnchorBn:
      " এবং শুধু ছোট ডে-প্যাক সাথে নিয়ে স্বাচ্ছন্দ্যে ভ্রমণ করুন।",
    buttonLabelEn: "Check Luggage Storage in Colombo & Transit Cities",
    buttonLabelBn: "কলম্বো ও ট্রানজিট সিটিতে লাগেজ স্টোরেজ দেখুন"
  }
};

export function LoadingSkeleton({ minHeight = 220, label }: { minHeight?: number; label: string }) {
  return (
    <div
      className="w-full flex flex-col justify-between p-5 bg-slate-50/80 border border-slate-200/60 rounded-panel animate-pulse"
      style={{ minHeight }}
    >
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-card bg-slate-200" />
          <div className="h-4 bg-slate-200 rounded-chip w-1/3" />
        </div>
        <div className="space-y-2">
          <div className="h-3 bg-slate-200 rounded-chip w-5/6" />
          <div className="h-3 bg-slate-200 rounded-chip w-full" />
          <div className="h-3 bg-slate-200 rounded-chip w-2/3" />
        </div>
      </div>
      <div className="flex items-center gap-2 pt-4 border-t border-slate-200/40">
        <div className="w-3.5 h-3.5 border-2 border-slate-300 border-t-slate-500 rounded-full animate-spin" />
        <span className="text-xs font-mono font-medium text-slate-500">
          {label}
        </span>
      </div>
    </div>
  );
}

/* 02. Klook — Activities & Things To Do widget */
export function KlookActivitiesWidget() {
  return <KlookEmbed />;
}

/* 04. Kiwitaxi — Airport Transfers / Shuttles widget */
export function KiwitaxiTransferWidget() {
  return <KiwitaxiEmbed />;
}

/* 05. Airalo — eSIM / connectivity widget */
export function AiraloEsimWidget({ lang = "en" }: { lang?: "en" | "bn" }) {
  return <AiraloEmbed lang={lang} />;
}


/* Styled outbound link button — used for KKday, Radical Storage, and as a
   fallback/secondary CTA next to any widget above. Automatically resolves
   any paused partner URL to its active permanent fallback partner. */
export function PartnerLinkButton({
  href,
  label,
  variant = "light"
}: {
  href: string;
  label: string;
  variant?: "light" | "dark";
}) {
  const resolvedHref = resolvePartnerUrl(href);
  const sameOrigin = isSameOriginCtaHref(resolvedHref);

  // Development-only console trace. The dataLayer push that used to live here was
  // REMOVED on 2026-10-24: the delegated listener in src/utils/analytics.ts
  // (capture phase, document-level) already reports this exact click, so every
  // button press produced TWO `affiliate_partner_click` events - one with
  // `partner_label`/`partner_url` from here and one with `link_text`/
  // `outbound_url` from there. Two events, different key names, at most one
  // populated value per event. There is now one producer and one key name.
  const handleClick = () => {
    if (import.meta.env.DEV) {
      console.log(`[Affiliate Partner Click] Label: "${label}" | URL: ${resolvedHref} | Timestamp: ${new Date().toISOString()}`);
    }
  };

  return (
    <a
      href={resolvedHref}
      target={sameOrigin ? undefined : "_blank"}
      rel={sameOrigin ? undefined : "noopener noreferrer sponsored"}
      onClick={handleClick}
      className={
        variant === "dark"
          ? "inline-flex items-center gap-1.5 bg-[#F6B73C] text-brand-navy hover:bg-[#ffc654] font-bold text-xs px-4 py-2.5 rounded-card transition-colors cursor-pointer"
          : "inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-slate-200 hover:border-[#F6B73C] text-brand-navy font-semibold text-xs px-4 py-2.5 rounded-card transition-colors cursor-pointer"
      }
    >
      {label} {sameOrigin ? <ArrowRight size={12} /> : <ExternalLink size={12} />}
    </a>
  );
}

/**
 * Contextual Luggage Storage Callout for matching blog posts & attraction pages.
 * Includes both an inline keyword anchor link and a primary CTA button.
 * If `radicalStorage` is ever set to `status: "paused"` in `AFFILIATE_OFFER_REGISTRY`,
 * the anchor and button automatically fall back to the active permanent partner URL.
 */
export function RadicalStorageContextualCallout({
  slug,
  lang = "en"
}: {
  slug: string;
  lang?: "en" | "bn";
}) {
  const placement = RADICAL_STORAGE_BLOG_PLACEMENTS[slug];
  if (!placement) return null;

  const isBn = lang === "bn";
  const resolvedHref = resolvePartnerUrl(AFFILIATE_LINKS.radicalStorage);
  const isPaused = AFFILIATE_OFFER_REGISTRY.radicalStorage.status === "paused";

  return (
    <aside
      aria-label={isBn ? "লাগেজ স্টোরেজ ও চেক-আউট লজিস্টিকস টিপস" : "Luggage Storage & Check-Out Logistics Tip"}
      className="bg-amber-50/70 border border-amber-200/80 rounded-panel p-5 sm:p-6 space-y-3 text-left"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-mono font-bold bg-brand-navy text-[#F6B73C] px-2.5 py-1 rounded-control">
          {isBn ? placement.badgeBn : placement.badgeEn}
        </span>
        <span className="text-xs font-mono text-slate-500">
          {isBn ? "৩,০০০+ ভেরিফায়েড লাগেজ পয়েন্ট · €3,000 ইনস্যুরেন্স" : "Verified Bag Drop Network · Insured up to €3,000"}
        </span>
      </div>

      <h3 className="font-serif text-base sm:text-lg font-bold text-brand-navy leading-snug">
        {isBn ? placement.headlineBn : placement.headlineEn}
      </h3>

      <p className="text-xs sm:text-[13.5px] text-slate-700 leading-relaxed">
        {isBn ? placement.bodyBeforeAnchorBn : placement.bodyBeforeAnchorEn}
        {isPaused ? (
          <span className="font-semibold text-brand-navy">
            {isBn ? placement.anchorTextBn : placement.anchorTextEn}
          </span>
        ) : (
          <a
            href={resolvedHref}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="font-semibold text-brand-navy underline decoration-[#F6B73C] decoration-2 underline-offset-2 hover:text-amber-700"
          >
            {isBn ? placement.anchorTextBn : placement.anchorTextEn}
          </a>
        )}
        {isBn ? placement.bodyAfterAnchorBn : placement.bodyAfterAnchorEn}
      </p>

      <div className="pt-1 flex flex-wrap items-center gap-3">
        <PartnerLinkButton
          href={AFFILIATE_LINKS.radicalStorage}
          label={
            isPaused
              ? isBn
                ? "ট্যুর ও ট্রান্সফার পাস দেখুন"
                : "Browse City Passes & Transfers"
              : isBn
              ? placement.buttonLabelBn
              : placement.buttonLabelEn
          }
          variant="dark"
        />
        <span className="text-xs text-slate-500 font-mono">
          {isBn
            ? "ডুয়াল-কারেন্সি কার্ডে তাৎক্ষণিক অনলাইন বুকিং · ফ্রি ক্যান্সেলেশন"
            : "Instant online QR booking with BD Dual-Currency Card · Free cancellation"}
        </span>
      </div>
    </aside>
  );
}

export interface MultiPartnerBlogPlacement {
  primaryPartner: AffiliatePartnerKey;
  secondaryPartner?: AffiliatePartnerKey;
  badgeEn: string;
  badgeBn: string;
  headlineEn: string;
  headlineBn: string;
  bodyBeforeAnchorEn: string;
  anchorTextEn: string;
  bodyAfterAnchorEn: string;
  bodyBeforeAnchorBn: string;
  anchorTextBn: string;
  bodyAfterAnchorBn: string;
  primaryButtonEn: string;
  primaryButtonBn: string;
  secondaryButtonEn?: string;
  secondaryButtonBn?: string;
}

export const MULTI_PARTNER_BLOG_PLACEMENTS: Record<string, MultiPartnerBlogPlacement> = {
  "dual-currency-card-endorsement-bangladesh": {
    primaryPartner: "aviasales",
    secondaryPartner: "airalo",
    badgeEn: "✈️ PUT YOUR ENDORSED CARD TO WORK",
    badgeBn: "✈️ এনডোর্স করা কার্ড দিয়ে শুরু করুন",
    headlineEn: "Card Endorsed and Activated? Put It to Work on Your First Bookings",
    headlineBn: "কার্ড এনডোর্স ও চালু হয়েছে? এবার প্রথম বুকিংগুলো করুন",
    bodyBeforeAnchorEn:
      "Once your foreign-currency and e-commerce part is open, compare live flight fares from Dhaka via ",
    anchorTextEn: "our flight search page",
    bodyAfterAnchorEn:
      " and pay with your endorsed dual-currency card. A travel eSIM for your destination is another small first purchase that proves the card works before you travel — check coverage and price before buying.",
    bodyBeforeAnchorBn:
      "Foreign-currency ও e-commerce অংশ চালু হলে ঢাকা থেকে লাইভ ফ্লাইট ভাড়া তুলনা করুন ",
    anchorTextBn: "আমাদের ফ্লাইট সার্চ পাতায়",
    bodyAfterAnchorBn:
      " এবং এনডোর্স করা dual-currency card দিয়ে পেমেন্ট করুন। গন্তব্যের travel eSIM আরেকটি ছোট প্রথম কেনাকাটা, যা ভ্রমণের আগেই কার্ড কাজ করছে কিনা যাচাই করে — কেনার আগে coverage ও দাম দেখে নিন।",
    primaryButtonEn: "Compare Live Flight Fares",
    primaryButtonBn: "লাইভ ফ্লাইট ভাড়া দেখুন",
    secondaryButtonEn: "Check Airalo eSIM for Your Trip",
    secondaryButtonBn: "ভ্রমণের জন্য Airalo eSIM দেখুন"
  },
  "makkah-madinah-badr-taif-historical-ziyarah-taxi-guide": {
    primaryPartner: "getTransfer",
    secondaryPartner: "yesim",
    badgeEn: "🚐 PRIVATE ZIYARAH VAN BIDDING & SAUDI ESIM",
    badgeBn: "🚐 প্রাইভেট জিয়ারাহ ভ্যান (GetTransfer) ও সৌদি eSIM",
    headlineEn: "Compare Local Driver Bids for Makkah, Madinah, Badr & Taif Ziyarah Tours",
    headlineBn: "মক্কা, মদিনা, বদর ও তায়েফ জিয়ারাহর জন্য প্রাইভেট Camry, Staria ও HiAce ভাড়া তুলনা করুন",
    bodyBeforeAnchorEn:
      "Instead of haggling with street taxis outside the Clock Tower in 40°C heat, ",
    anchorTextEn:
      "request competitive driver bids for a private sedan, Hyundai Staria, or Toyota HiAce on GetTransfer.com",
    bodyAfterAnchorEn:
      " with vehicle photos and ratings upfront—and stay connected on WhatsApp with a Yesim Saudi Arabia eSIM.",
    bodyBeforeAnchorBn:
      "মক্কা ক্লক টাওয়ারের বাইরে রোদে দাঁড়িয়ে ট্যাক্সি চালকদের সাথে দরদাম না করে ",
    anchorTextBn:
      "GetTransfer.com-এ গাড়ির ছবি ও ড্রাইভার রেটিং দেখে প্রাইভেট জিয়ারাহ ভ্যান বা কার বুক করুন",
    bodyAfterAnchorBn:
      " এবং ড্রাইভারের সাথে WhatsApp-এ যোগাযোগ রাখতে Yesim Saudi eSIM ব্যবহার করুন।",
    primaryButtonEn: "Compare Ziyarah Van Bids on GetTransfer",
    primaryButtonBn: "GetTransfer-এ জিয়ারাহ গাড়ির ভাড়া দেখুন",
    secondaryButtonEn: "Get Yesim Saudi Arabia eSIM",
    secondaryButtonBn: "Yesim সৌদি eSIM নিন"
  },
  "makkah-madinah-hotel-zones-haramain-train-guide-bangladesh": {
    primaryPartner: "getTransfer",
    badgeEn: "🚐 JEDDAH AIRPORT TO MAKKAH HOTEL DOOR TRANSFER",
    badgeBn: "🚐 জেদ্দা এয়ারপোর্ট থেকে মক্কা হোটেল প্রাইভেট ট্রান্সফার",
    headlineEn: "Arriving at Jeddah Terminal 1 or North Terminal with Family Luggage?",
    headlineBn: "পরিবার ও বড় লাগেজ নিয়ে জেদ্দা এয়ারপোর্টে নামছেন?",
    bodyBeforeAnchorEn:
      "Haramain High-Speed Train strictly limits suitcase dimensions. If your family is carrying 4–6 large suitcases and Zamzam cartons, ",
    anchorTextEn:
      "compare private GMC Yukon, Hyundai Staria, and HiAce transfers from Jeddah Airport to your Makkah hotel on GetTransfer",
    bodyAfterAnchorEn:
      " for seamless door-to-door pickup.",
    bodyBeforeAnchorBn:
      "হারামাইন ট্রেনে বড় স্যুটকেস নেওয়ার কড়াকড়ি রয়েছে। পরিবারের সবার লাগেজ নিয়ে নির্বিঘ্নে মক্কার হোটেলে পৌঁছাতে ",
    anchorTextBn:
      "GetTransfer-এ জেদ্দা এয়ারপোর্ট থেকে মক্কা ও মদিনার প্রাইভেট ভ্যান/কার ভাড়া তুলনা করুন",
    bodyAfterAnchorBn:
      " এবং সরাসরি হোটেলের গেটে নামুন।",
    primaryButtonEn: "Book Private Haramain Transfer (GetTransfer)",
    primaryButtonBn: "GetTransfer প্রাইভেট ট্রান্সফার বুক করুন",
  },
  "umrah-dubai-10-day-combo-trip-dhaka-multi-city-guide": {
    primaryPartner: "kiwi",
    secondaryPartner: "goCity",
    badgeEn: "✈️ MULTI-CITY FLIGHT HACK + DUBAI ALL-INCLUSIVE & EXPLORER PASS",
    badgeBn: "✈️ মাল্টি-সিটি ফ্লাইট (Kiwi.com) + দুবাই পাস (Go City)",
    headlineEn: "Stitch Dhaka → Jeddah → Dubai → Dhaka Multi-City Fares & Save up to 50% with Go City All-Inclusive or Explorer Pass",
    headlineBn: "ঢাকা → জেদ্দা → দুবাই → ঢাকা মাল্টি-সিটি টিকিট ও Go City Dubai All-Inclusive/Explorer Pass-এ সাশ্রয় করুন",
    bodyBeforeAnchorEn:
      "Alongside Aviasales, use ",
    anchorTextEn:
      "Kiwi.com's Nomad & Multi-City virtual interlining engine to combine Saudi and UAE carriers on one itinerary",
    bodyAfterAnchorEn:
      "—and unlock Burj Khalifa, Desert Safari, and Louvre Abu Dhabi with a single Go City Dubai All-Inclusive or Explorer Pass.",
    bodyBeforeAnchorBn:
      "Aviasales-এর পাশাপাশি ",
    anchorTextBn:
      "Kiwi.com-এর Multi-City সার্চে ঢাকা → জেদ্দা → দুবাই → ঢাকা রুটের সবচেয়ে সাশ্রয়ী কম্বো টিকিট খুঁজুন",
    bodyAfterAnchorBn:
      " এবং দুবাইয়ের প্রধান আকর্ষণগুলোতে ৫০% পর্যন্ত বাঁচাতে Go City Dubai All-Inclusive বা Explorer Pass নিন।",
    primaryButtonEn: "Search Multi-City Combo on Kiwi.com",
    primaryButtonBn: "Kiwi.com-এ মাল্টি-সিটি ফ্লাইট খুঁজুন",
    secondaryButtonEn: "Get Go City Dubai All-Inclusive / Explorer Pass",
    secondaryButtonBn: "Go City Dubai All-Inclusive Pass দেখুন"
  },
  "sri-lanka-maldives-combo-tour-from-bangladesh-eta-bdt-cost": {
    primaryPartner: "kiwi",
    secondaryPartner: "getTransfer",
    badgeEn: "✈️ MULTI-CITY COMBO FLIGHTS + SRI LANKA PRIVATE CAR",
    badgeBn: "✈️ মাল্টি-সিটি ফ্লাইট (Kiwi.com) + শ্রীলঙ্কা প্রাইভেট কার",
    headlineEn: "Compare Dhaka → Colombo → Malé → Dhaka Combo Tickets & Private Kandy/Nuwara Eliya Drivers",
    headlineBn: "ঢাকা → কলম্বো → মালে কম্বো ফ্লাইট এবং কলম্বো-ক্যান্ডি প্রাইভেট গাড়ি বুক করুন",
    bodyBeforeAnchorEn:
      "Check ",
    anchorTextEn:
      "Kiwi.com's Multi-City search to combine SriLankan Airlines, Biman, and US-Bangla segments on a single trip",
    bodyAfterAnchorEn:
      ", and book your air-conditioned Colombo → Kandy → Nuwara Eliya car or family van via GetTransfer.",
    bodyBeforeAnchorBn:
      "সাশ্রয়ী ভাড়ায় ২ দেশ ভ্রমণের জন্য ",
    anchorTextBn:
      "Kiwi.com-এ ঢাকা → কলম্বো → মালে → ঢাকা মাল্টি-সিটি ফ্লাইট তুলনা করুন",
    bodyAfterAnchorBn:
      " এবং কলম্বো থেকে ক্যান্ডি ও নুয়ারা এলিয়া ঘোরার প্রাইভেট গাড়ি GetTransfer-এ বুক করুন।",
    primaryButtonEn: "Search Combo Flights on Kiwi.com",
    primaryButtonBn: "Kiwi.com-এ কম্বো ফ্লাইট খুঁজুন",
    secondaryButtonEn: "Book Sri Lanka Car on GetTransfer",
    secondaryButtonBn: "GetTransfer-এ শ্রীলঙ্কা প্রাইভেট গাড়ি"
  },
  "dhaka-to-jeddah-madinah-open-jaw-flight-strategy-biman-saudia": {
    primaryPartner: "kiwi",
    secondaryPartner: "getTransfer",
    badgeEn: "✈️ OPEN-JAW FLIGHT COMBINATIONS + HARAMAIN TRANSFERS",
    badgeBn: "✈️ ওপেন-জ ফ্লাইট সার্চ (Kiwi.com) ও প্রাইভেট ট্রান্সফার",
    headlineEn: "Compare Open-Jaw (Land Jeddah, Return Madinah) Combinations Across All Airlines",
    headlineBn: "জেদ্দায় নেমে মদিনা থেকে ফেরার (Open-Jaw) সেরা ফ্লাইট কম্বিনেশন খুঁজুন",
    bodyBeforeAnchorEn:
      "When single-airline return tickets are sold out, ",
    anchorTextEn:
      "search Kiwi.com to mix and match outbound Dhaka → Jeddah and return Madinah → Dhaka fares",
    bodyAfterAnchorEn:
      " and pre-book your private airport-to-Haram transfer on GetTransfer.",
    bodyBeforeAnchorBn:
      "একই এয়ারলাইন্সে সিট না পেলে ",
    anchorTextBn:
      "Kiwi.com-এ ঢাকা → জেদ্দা এবং মদিনা → ঢাকা ওপেন-জ ফ্লাইট কম্বিনেশন চেক করুন",
    bodyAfterAnchorBn:
      " এবং এয়ারপোর্ট থেকে হোটেলের প্রাইভেট গাড়ি GetTransfer-এ বুক করুন।",
    primaryButtonEn: "Search Open-Jaw Fares on Kiwi.com",
    primaryButtonBn: "Kiwi.com-এ ওপেন-জ ফ্লাইট দেখুন",
    secondaryButtonEn: "Compare Airport Transfers (GetTransfer)",
    secondaryButtonBn: "GetTransfer এয়ারপোর্ট পিকআপ"
  },
  "cheap-flight-booking-hacks-dhaka": {
    primaryPartner: "kiwi",
    badgeEn: "✈️ VIRTUAL INTERLINING & SELF-TRANSFER FLIGHT HACKS",
    badgeBn: "✈️ মাল্টি-এয়ারলাইন কম্বো ফ্লাইট হ্যাক (Kiwi.com)",
    headlineEn: "Unlock Hidden Self-Transfer & Multi-Airline Combos from Dhaka on Kiwi.com",
    headlineBn: "Kiwi.com-এর মাধ্যমে ঢাকা থেকে লুকানো মাল্টি-এয়ারলাইন ও ট্রানজিট ডিল খুঁজুন",
    bodyBeforeAnchorEn:
      "In addition to checking Aviasales, smart Bangladeshi travelers ",
    anchorTextEn:
      "compare virtual-interlined and multi-city routes on Kiwi.com",
    bodyAfterAnchorEn:
      " to pair low-cost regional carriers with full-service airlines on a single itinerary.",
    bodyBeforeAnchorBn:
      "Aviasales-এ ভাড়া দেখার পাশাপাশি ",
    anchorTextBn:
      "Kiwi.com-এ ভিন্ন দুটি এয়ারলাইন্সের কানেক্টিং ও মাল্টি-সিটি ভাড়া তুলনা করুন",
    bodyAfterAnchorBn:
      " এবং সাশ্রয়ী কম্বো রুটের বিকল্প দেখে নিন।",
    primaryButtonEn: "Compare Flight Hacks on Kiwi.com",
    primaryButtonBn: "Kiwi.com-এ সস্তা ফ্লাইট খুঁজুন",
  },
  "europe-uk-usa-sightseeing-skip-the-line-passes-bangladesh-guide": {
    primaryPartner: "goCity",
    badgeEn: "🎟️ ALL-INCLUSIVE MULTI-ATTRACTION PASS (GO CITY)",
    badgeBn: "🎟️ অল-ইনক্লুসিভ সিটি পাস (Go City)",
    headlineEn: "Visiting 3+ Landmarks in London, Paris, Rome, or New York? Save up to 50% with Go City",
    headlineBn: "লন্ডন, প্যারিস, রোম বা নিউ ইয়র্কে ৩টির বেশি দর্শনীয় স্থান ঘুরবেন? Go City Pass নিন",
    bodyBeforeAnchorEn:
      "While Tiqets is best for single museum tickets, travelers visiting multiple attractions in London, Paris, Rome, or New York can ",
    anchorTextEn:
      "bundle 3 to 10+ top landmarks on one Go City All-Inclusive or Explorer Pass to save up to 50%",
    bodyAfterAnchorEn:
      ".",
    bodyBeforeAnchorBn:
      "একক টিকিটের জন্য Tiqets সেরা হলেও লন্ডন, প্যারিস, রোম বা নিউ ইয়র্কে একাধিক জায়গা ঘুরতে ",
    anchorTextBn:
      "Go City All-Inclusive বা Explorer Pass নিয়ে এক পাসে ৫০% পর্যন্ত সাশ্রয় করুন",
    bodyAfterAnchorBn:
      "।",
    primaryButtonEn: "Explore Go City All-Inclusive Passes",
    primaryButtonBn: "Go City অল-ইনক্লুসিভ পাস দেখুন",
  },

};

export function MultiPartnerBlogCallout({
  slug,
  lang = "en",
  primaryHrefOverride,
}: {
  slug: string;
  lang?: "en" | "bn";
  /**
   * Caller-supplied primary CTA URL. Article pages pass the white-label flight
   * URL here so a flight partner never bounces the reader to the
   * Aviasales-branded site; the component itself stays free of the
   * flight-search import so the entry chunk keeps its budget.
   */
  primaryHrefOverride?: string;
}) {
  const placement = MULTI_PARTNER_BLOG_PLACEMENTS[slug];
  if (!placement) return null;

  const isBn = lang === "bn";
  const primaryHref =
    primaryHrefOverride ||
    (placement.primaryPartner === "goCity"
      ? goCityPlacementUrl(`blogcallout_${slug}_primary`)
      : resolvePartnerUrl(AFFILIATE_LINKS[placement.primaryPartner]));
  const primaryIsSameOrigin = isSameOriginCtaHref(primaryHref);
  const secondaryHref = placement.secondaryPartner
    ? placement.secondaryPartner === "goCity"
      ? goCityPlacementUrl(`blogcallout_${slug}_secondary`)
      : resolvePartnerUrl(AFFILIATE_LINKS[placement.secondaryPartner])
    : undefined;

  return (
    <aside
      aria-label={
        primaryIsSameOrigin
          ? isBn
            ? "ফ্লাইট সার্চ ও পার্টনার ট্রাভেল টুলস"
            : "Flight Search & Partner Travel Tools"
          : isBn
            ? "পার্টনার ট্রাভেল টুলস ও ডিসকাউন্ট"
            : "Recommended Partner Travel Tools"
      }
      className="bg-emerald-50/60 border border-emerald-200/80 rounded-panel p-5 sm:p-6 space-y-3 text-left"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-mono font-bold bg-brand-navy text-[#F6B73C] px-2.5 py-1 rounded-control">
          {isBn ? placement.badgeBn : placement.badgeEn}
        </span>
        <span className="text-xs font-mono text-slate-500">
          {primaryIsSameOrigin
            ? isBn
              ? "URAL ফ্লাইট সার্চ · ভেরিফায়েড পার্টনার টুলস"
              : "URAL Flight Search · Verified Partner Tools"
            : isBn
              ? "ভেরিফায়েড অফিশিয়াল পার্টনার · ডুয়াল-কারেন্সি কার্ড সাপোর্টেড"
              : "Verified Official Partner · Instant Online Confirmation"}
        </span>
      </div>

      <h3 className="font-serif text-base sm:text-lg font-bold text-brand-navy leading-snug">
        {isBn ? placement.headlineBn : placement.headlineEn}
      </h3>

      <p className="text-xs sm:text-[13.5px] text-slate-700 leading-relaxed">
        {isBn ? placement.bodyBeforeAnchorBn : placement.bodyBeforeAnchorEn}
        <a
          href={primaryHref}
          target={primaryIsSameOrigin ? undefined : "_blank"}
          rel={primaryIsSameOrigin ? undefined : "noopener noreferrer sponsored"}
          className="font-semibold text-brand-navy underline decoration-[#F6B73C] decoration-2 underline-offset-2 hover:text-emerald-800"
        >
          {isBn ? placement.anchorTextBn : placement.anchorTextEn}
        </a>
        {isBn ? placement.bodyAfterAnchorBn : placement.bodyAfterAnchorEn}
      </p>

      <div className="pt-1 flex flex-wrap items-center gap-2.5">
        <PartnerLinkButton
          href={primaryHref}
          label={isBn ? placement.primaryButtonBn : placement.primaryButtonEn}
          variant="dark"
        />
        {placement.secondaryPartner && secondaryHref && (
          <PartnerLinkButton
            href={AFFILIATE_LINKS[placement.secondaryPartner]}
            label={isBn ? placement.secondaryButtonBn || "" : placement.secondaryButtonEn || ""}
            variant="light"
          />
        )}
      </div>
    </aside>
  );
}

/* -------------------------------------------------------------------------
   Travelpayouts creator-referral placement ("For Travel Creators & Bloggers")
   -------------------------------------------------------------------------
   One transparent referral placement per opted-in blog post. The link is a
   CREATOR REFERRAL link (TRAVELPAYOUTS_REFERRAL_URL): it invites other travel
   bloggers/creators to the Travelpayouts platform — it is deliberately NOT
   framed as a booking tool. Copy is value-first, bonus-second, with a full
   disclosure line, per Travelpayouts' official referral-promo guidance.
   Placement counts toward Pin & Win "referral placement" submissions; do not
   repeat it more than once per page.
   --------------------------------------------------------------------------- */

export interface TravelpayoutsReferralBlogPlacement {
  badgeEn: string;
  badgeBn: string;
  headlineEn: string;
  headlineBn: string;
  bodyBeforeAnchorEn: string;
  anchorTextEn: string;
  bodyAfterAnchorEn: string;
  bodyBeforeAnchorBn: string;
  anchorTextBn: string;
  bodyAfterAnchorBn: string;
  buttonLabelEn: string;
  buttonLabelBn: string;
  disclosureEn: string;
  disclosureBn: string;
}

export const TRAVELPAYOUTS_REFERRAL_BLOG_PLACEMENTS: Record<string, TravelpayoutsReferralBlogPlacement> = {
  "turn-travel-experience-into-income-without-a-website": {
    badgeEn: "✈️ FOR TRAVELLERS WHO ALREADY SHARE",
    badgeBn: "✈️ যাঁরা ইতিমধ্যেই ভ্রমণের কথা শেয়ার করেন",
    headlineEn: "Want to turn your travel experiences into a small travel income stream?",
    headlineBn: "আপনার ভ্রমণের অভিজ্ঞতাকে কি ছোট একটি আয়ের পথে বদলাতে চান?",
    bodyBeforeAnchorEn:
      "If you are already sharing travel photos, videos, stories or recommendations, you can judge for yourself whether Travelpayouts' affiliate tools fit what you publish. You can ",
    anchorTextEn: "join Travelpayouts through my referral link here",
    bodyAfterAnchorEn:
      ", after reading the programme terms. Remember that rewards depend on the programme and on the booking actually confirming - nothing here is guaranteed.",
    bodyBeforeAnchorBn:
      "আপনি যদি ইতিমধ্যেই ভ্রমণের ছবি, ভিডিও, গল্প বা সুপারিশ শেয়ার করেন, তাহলে নিজেই বিচার করতে পারেন Travelpayouts-এর অ্যাফিলিয়েট টুলগুলো আপনার প্রকাশের সঙ্গে মানায় কি না। আপনি ",
    anchorTextBn: "এখান থেকে আমার রেফারেল লিংকে Travelpayouts-এ যোগ দিতে পারেন",
    bodyAfterAnchorBn:
      ", তবে আগে প্রোগ্রামের শর্তাবলি পড়ে নিন। মনে রাখুন - পুরস্কার নির্ভর করে প্রোগ্রাম এবং বুকিং সত্যিই নিশ্চিত হওয়ার ওপর; এখানে কিছুই নিশ্চিত নয়।",
    buttonLabelEn: "Explore Travelpayouts",
    buttonLabelBn: "Travelpayouts দেখুন",
    disclosureEn:
      "Transparency: this is my referral link. If you join through it and later meet the programme's conditions, Travelpayouts may pay me a referral reward at no extra cost to you. It does not reduce your own earnings.",
    disclosureBn:
      "স্বচ্ছতার জন্য: এটি আমার রেফারেল লিংক। এই লিংক দিয়ে যোগ দিয়ে পরে প্রোগ্রামের শর্ত পূরণ করলে Travelpayouts আমাকে একটি রেফারেল পুরস্কার দিতে পারে - আপনার কোনো অতিরিক্ত খরচ ছাড়াই। এতে আপনার নিজের আয় কমে না।",
  },
  "travel-creator-resources": {
    badgeEn: "✈️ FOR TRAVEL CREATORS & BLOGGERS",
    badgeBn: "✈️ ট্রাভেল ক্রিয়েটর ও ব্লগারদের জন্য",
    headlineEn: "Building a Travel Blog, Channel, or Destination Site of Your Own?",
    headlineBn: "নিজের ট্রাভেল ব্লগ, ইউটিউব চ্যানেল বা ডেস্টিনেশন সাইট গড়ছেন?",
    bodyBeforeAnchorEn:
      "A note for travel publishers: our site uses Travelpayouts for tracked links to several travel partners. If you are building a travel blog, YouTube channel or destination website, review the current terms and check partner availability, approval and payout options for your market. You can ",
    anchorTextEn: "explore Travelpayouts and its creator tools here",
    bodyAfterAnchorEn:
      " - it is one of the affiliate tools we use. Participating partners, eligibility and rewards can change; joining does not guarantee commissions.",
    bodyBeforeAnchorBn:
      "ট্রাভেল কনটেন্ট প্রকাশকদের জন্য একটি কথা: আমাদের সাইটে কয়েকটি ট্রাভেল পার্টনারের ট্র্যাক করা লিংকের জন্য Travelpayouts ব্যবহার করি। আপনি যদি ট্রাভেল ব্লগ, ইউটিউব চ্যানেল বা ডেস্টিনেশন ওয়েবসাইট তৈরি করেন, বর্তমান শর্ত পড়ুন এবং আপনার বাজারে পার্টনারের প্রাপ্যতা, অনুমোদন ও পেআউটের সুযোগ যাচাই করুন। আপনি ",
    anchorTextBn: "এখান থেকে Travelpayouts ও এর ক্রিয়েটর টুলগুলো দেখে নিন",
    bodyAfterAnchorBn:
      " - এটি আমাদের ব্যবহৃত অ্যাফিলিয়েট টুলগুলোর একটি। পার্টনার, যোগ্যতা ও পুরস্কারের শর্ত বদলাতে পারে; যোগ দিলেই কমিশন নিশ্চিত হয় না।",
    buttonLabelEn: "Explore Travelpayouts for Creators",
    buttonLabelBn: "ক্রিয়েটরদের জন্য Travelpayouts দেখুন",
    disclosureEn:
      "Transparency: this is my referral link. Travelpayouts may reward me if you join through it and meet its current qualifying conditions. It does not add a fee or reduce your commission.",
    disclosureBn:
      "স্বচ্ছতার জন্য: এটি আমার রেফারেল লিংক। এই লিংক দিয়ে যোগ দিয়ে বর্তমান যোগ্যতার শর্ত পূরণ করলে Travelpayouts আমাকে পুরস্কার দিতে পারে। এতে আপনার কোনো অতিরিক্ত ফি যোগ হয় না বা আপনার কমিশন কমে না।",
  },
  // The article that documents this site's own experiment with the model. The
  // placement belongs here because the reader has just read what the work
  // involves; it is deliberately worded as "the platform this experiment runs
  // on", never as an income promise, and it points back at the article's own
  // caution rather than at the third-party reports quoted inside it.
  "can-you-make-money-travel-affiliate-marketing-ural-experiment": {
    badgeEn: "✈️ THE PLATFORM THIS EXPERIMENT RUNS ON",
    badgeBn: "✈️ এই পরীক্ষাটি যে প্ল্যাটফর্মে চলছে",
    headlineEn: "If you want to test the same model on your own site",
    headlineBn: "আপনি যদি নিজের সাইটেই একই মডেল পরীক্ষা করতে চান",
    bodyBeforeAnchorEn:
      "Ural Travel's tracked partner links run through Travelpayouts. If you want to run a similar test yourself, you can ",
    anchorTextEn: "join Travelpayouts through my referral link here",
    bodyAfterAnchorEn:
      " and read the programme terms before deciding. Judge it against what your own publishing can support — the income reports quoted above belong to other publishers, and joining guarantees nothing.",
    bodyBeforeAnchorBn:
      "Ural Travel-এর ট্র্যাক করা পার্টনার লিংকগুলো Travelpayouts দিয়ে চলে। আপনি যদি নিজেও এমন একটি পরীক্ষা চালাতে চান, তাহলে ",
    anchorTextBn: "এখান থেকে আমার রেফারেল লিংকে Travelpayouts-এ যোগ দিতে পারেন",
    bodyAfterAnchorBn:
      " — তবে সিদ্ধান্তের আগে প্রোগ্রামের শর্ত পড়ে নিন। আপনার নিজের প্রকাশ কতটা সামলাতে পারবে, সেটা দিয়ে বিচার করুন — উপরে উল্লেখ করা আয়ের রিপোর্টগুলো অন্য প্রকাশকদের, আর যোগ দিলে কিছুই নিশ্চিত হয় না।",
    buttonLabelEn: "Explore Travelpayouts",
    buttonLabelBn: "Travelpayouts দেখুন",
    disclosureEn:
      "Transparency: this is my referral link. If you join through it and meet the programme's conditions, Travelpayouts may pay me a referral reward at no extra cost to you. It does not reduce your own earnings and it does not promise you any income.",
    disclosureBn:
      "স্বচ্ছতার জন্য: এটি আমার রেফারেল লিংক। এই লিংক দিয়ে যোগ দিয়ে প্রোগ্রামের শর্ত পূরণ করলে Travelpayouts আমাকে একটি রেফারেল পুরস্কার দিতে পারে — আপনার কোনো অতিরিক্ত খরচ ছাড়াই। এতে আপনার নিজের আয় কমে না, আর আপনার কোনো আয়ের নিশ্চয়তাও এটি দেয় না।",
  },
};

export function TravelpayoutsReferralCallout({
  slug,
  lang = "en"
}: {
  slug: string;
  lang?: "en" | "bn";
}) {
  const placement = TRAVELPAYOUTS_REFERRAL_BLOG_PLACEMENTS[slug];
  if (!placement) return null;

  const isBn = lang === "bn";
  const href = buildTravelpayoutsReferralUrl(slug);

  return (
    <aside
      aria-label={isBn ? "ট্রাভেল ক্রিয়েটরদের জন্য Travelpayouts রেফারেল" : "Travelpayouts referral for travel creators"}
      className="bg-sky-50/70 border border-sky-200/80 rounded-panel p-5 sm:p-6 space-y-3 text-left"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-mono font-bold bg-brand-navy text-[#F6B73C] px-2.5 py-1 rounded-control">
          {isBn ? placement.badgeBn : placement.badgeEn}
        </span>
      </div>
      <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-navy leading-snug">
        {isBn ? placement.headlineBn : placement.headlineEn}
      </h3>
      <p className="text-sm text-slate-700 leading-relaxed">
        {isBn ? placement.bodyBeforeAnchorBn : placement.bodyBeforeAnchorEn}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="text-brand-navy font-semibold underline decoration-[#F6B73C] decoration-2 underline-offset-2 hover:text-[#F6B73C]"
        >
          {isBn ? placement.anchorTextBn : placement.anchorTextEn}
        </a>
        {isBn ? placement.bodyAfterAnchorBn : placement.bodyAfterAnchorEn}
      </p>
      <div className="pt-1">
        <PartnerLinkButton
          href={href}
          label={isBn ? placement.buttonLabelBn : placement.buttonLabelEn}
          variant="dark"
        />
      </div>
      <p className="text-xs text-slate-500 leading-relaxed">
        {isBn ? placement.disclosureBn : placement.disclosureEn}
      </p>
    </aside>
  );
}
