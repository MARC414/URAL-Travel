import React from "react";
import { ExternalLink } from "lucide-react";

import { getBlogHotelAffiliatePlacement } from "../utils/affiliatePlacement";
import { withSubId } from "../utils/affiliateLinks";

import {
  AFFILIATE_LINKS,
  AFFILIATE_OFFER_REGISTRY,
  resolvePartnerUrl,
} from "./AffiliatePartners";

/**
 * Klook hotel-offer content.
 *
 * Deep-link helpers, hotel picks and the blog callout stay OUTSIDE
 * `AffiliatePartners.tsx`, which is part of the eager homepage entry graph.
 * Hotel, blog, attraction and experience routes load these helpers lazily.
 * `verify:build` checks both the homepage gzip budget and this module's absence
 * from its eager chunks. The registry itself (`AFFILIATE_LINKS`,
 * `AFFILIATE_OFFER_REGISTRY`, `KLOOK_PROMO`) stays in AffiliatePartners.
 */

/**
 * Evergreen Klook hotel disclosure. This exact wording is what the prerendered
 * HTML carries, because a static file built during the promotion would otherwise
 * keep an expired rate claim in cached HTML after December 31, 2026.
 */
export const KLOOK_HOTEL_COMMISSION_NOTE = {
  en: "Commission note: URAL may earn a commission on qualifying Klook hotel bookings. That is our revenue, not a traveller discount — you pay the price Klook shows.",
  bn: "কমিশন নোট: যোগ্য Klook হোটেল বুকিংয়ে URAL কমিশন পেতে পারে। এটি আমাদের আয়, ভ্রমণকারীর জন্য ছাড় নয়—আপনি Klook-এ যে দাম দেখবেন সেটাই দেবেন।",
} as const;

/**
 * Hosts a Klook deep link may point at.
 *
 * The `?u=` forwarding parameter tells the Travelpayouts short link where to
 * send the reader, so an unchecked value would turn our tracked affiliate link
 * into an open redirect. Only Klook's own HTTPS hosts are accepted; anything
 * else falls back to the plain partner link instead of forwarding.
 */
export const KLOOK_DEEP_LINK_HOSTS = ["klook.com"] as const;

export function isAllowedKlookTarget(targetUrl: string): boolean {
  let parsed: URL;
  try {
    parsed = new URL(targetUrl.trim());
  } catch {
    return false;
  }
  if (parsed.protocol !== "https:") return false;
  const host = parsed.hostname.toLowerCase();
  return KLOOK_DEEP_LINK_HOSTS.some(
    (allowed) => host === allowed || host.endsWith(`.${allowed}`)
  );
}

/**
 * Builds a tracked Klook affiliate deep link using the `.tpo.li` short-link
 * forwarding parameter (`?u=<encoded-klook-url>&sub_id=<placementId>`),
 * while preserving the registry's pause/fallback direction.
 * A programme pause overrides an active hotel-link entry. A paused link gets
 * a clean fallback without Klook parameters; no active fallback returns "".
 */
export function buildKlookDeepLink(
  targetUrl: string,
  subId?: string,
  partnerKey: "klookHotels" | "klook" = "klookHotels"
): string {
  const programme = AFFILIATE_OFFER_REGISTRY.klook;
  if (programme.status === "paused") {
    const fallback = AFFILIATE_OFFER_REGISTRY[programme.fallbackPartner];
    return fallback?.status === "active"
      ? resolvePartnerUrl(AFFILIATE_LINKS.klook)
      : "";
  }
  const base = resolvePartnerUrl(AFFILIATE_LINKS[partnerKey]);
  if (AFFILIATE_OFFER_REGISTRY[partnerKey].status === "paused") {
    return base;
  }
  if (!isAllowedKlookTarget(targetUrl)) return base;
  const encodedTarget = encodeURIComponent(targetUrl.trim());
  return subId
    ? `${base}?u=${encodedTarget}&sub_id=${encodeURIComponent(subId.trim())}`
    : `${base}?u=${encodedTarget}`;
}

/**
 * Builds a tracked Klook hotel detail URL (`https://www.klook.com/hotels/detail/<id>`)
 * routed through `AFFILIATE_LINKS.klookHotels` with an optional Travelpayouts `sub_id`.
 */
export function buildKlookHotelDetailLink(
  hotelId: string | number,
  subId?: string
): string {
  return buildKlookDeepLink(
    `https://www.klook.com/hotels/detail/${String(hotelId).trim()}`,
    subId,
    "klookHotels"
  );
}

/**
 * Builds a tracked Klook search deep link for tours, tickets and activities.
 *
 * URAL does not maintain a Klook product-id catalogue, so the honest target is
 * Klook's own search results for the named attraction or city rather than a
 * guessed product page. Tours use `klook`; hotels use `klookHotels`.
 * A deep link preserves intent, not a promise of commission: qualifying
 * bookings and the account's current programme terms determine earnings.
 */
export function buildKlookSearchLink(
  query: string,
  subId?: string,
  locale: "en-US" | "en-GB" = "en-US"
): string {
  const trimmed = query.trim();
  if (!trimmed) return buildKlookDeepLink("", undefined, "klook");
  return buildKlookDeepLink(
    `https://www.klook.com/${locale}/search/result/?query=${encodeURIComponent(trimmed)}`,
    subId,
    "klook"
  );
}

export type KlookPickSignal = "popular" | "value" | "rising";

/**
 * The partner feed labels a hotel "Hot selling", "Great prices" or "High growth".
 * Those are Klook's booking signals, not an independent quality or price audit,
 * so the reader-facing labels say who said it instead of repeating the claim.
 */
export const KLOOK_PICK_SIGNALS: Record<KlookPickSignal, { en: string; bn: string }> = {
  popular: { en: "Frequently booked on Klook", bn: "Klook-এ বেশি বুকিং" },
  value: { en: "Klook flags it for value", bn: "Klook-এ ভ্যালু হিসেবে চিহ্নিত" },
  rising: { en: "Rising demand on Klook", bn: "Klook-এ চাহিদা বাড়ছে" },
};

/** The date the partner feed was read. Update it when the picks are re-checked. */
export const KLOOK_PICKS_CHECKED_AT = {
  en: "4 November 2026",
  bn: "৪ নভেম্বর ২০২৬",
} as const;

/**
 * Why the picks exist at all, in one sentence a reader can check us against.
 * The feed does not include rates, room types or inspection notes, so the page
 * cannot claim any of them.
 */
export const KLOOK_PICKS_PROVENANCE = {
  en: "Source: the Klook partner hotel feed, checked 4 November 2026. URAL has not inspected these properties or verified their rates. The signals are Klook booking labels, not URAL ratings.",
  bn: "সূত্র: Klook পার্টনার হোটেল ফিড, ৪ নভেম্বর ২০২৬-এ যাচাই করা। URAL এই হোটেলগুলো নিজে পরিদর্শন করেনি বা রেট যাচাই করেনি। সংকেতগুলো Klook-এর বুকিং লেবেল, URAL-এর রেটিং নয়।",
} as const;

export interface KlookCuratedHotelPick {
  hotelId: string;
  name: string;
  areaEn: string;
  areaBn: string;
  /** Area-fit framing, not a property claim. */
  bestForEn: string;
  bestForBn: string;
  signal: KlookPickSignal;
  subId: string;
}

/** Preserves the editorial order of the picks while grouping them by area. */
export function groupKlookPicksByArea(picks: readonly KlookCuratedHotelPick[]) {
  const groups: { areaEn: string; areaBn: string; picks: KlookCuratedHotelPick[] }[] = [];
  for (const pick of picks) {
    const group = groups.find((entry) => entry.areaEn === pick.areaEn);
    if (group) group.picks.push(pick);
    else groups.push({ areaEn: pick.areaEn, areaBn: pick.areaBn, picks: [pick] });
  }
  return groups;
}

/**
 * Curated Klook hotel picks from the Travelpayouts/Klook partner feed for
 * URAL's Bangkok and Kuala Lumpur hotel guides. Each card links to the property
 * page on Klook (`?u=https://www.klook.com/hotels/detail/<id>&sub_id=...`) so
 * readers can inspect live dates, room terms and final checkout totals directly.
 */
export const KLOOK_CURATED_HOTEL_PICKS: Record<string, readonly KlookCuratedHotelPick[]> = {
  "bangkok-hotels": [
    {
      hotelId: "279724",
      name: "Vince Hotel Pratunam",
      areaEn: "Pratunam",
      areaBn: "প্রাতুনাম",
      bestForEn: "Market and mall days on foot in Pratunam",
      bestForBn: "প্রাতুনামে হেঁটেই মার্কেট ও মল",
      signal: "value",
      subId: "hotel_bkk_pratunam_vince",
    },
    {
      hotelId: "427421",
      name: "Grand Diamond Suites Hotel",
      areaEn: "Pratunam",
      areaBn: "প্রাতুনাম",
      bestForEn: "A Pratunam base that keeps the shopping cluster close",
      bestForBn: "শপিং এলাকার কাছে থেকে প্রাতুনামে ওঠা",
      signal: "popular",
      subId: "hotel_bkk_pratunam_diamond",
    },
    {
      hotelId: "278632",
      name: "Grande Centre Point Terminal 21",
      areaEn: "Sukhumvit (Asok)",
      areaBn: "সুখুম্ভিত (আসোক)",
      bestForEn: "Asok transport and the Terminal 21 mall next door",
      bestForBn: "আসোকের যাতায়াত ও পাশের টার্মিনাল ২১ মল",
      signal: "popular",
      subId: "hotel_bkk_sukhumvit_terminal21",
    },
    {
      hotelId: "285240",
      name: "Carlton Hotel Bangkok Sukhumvit",
      areaEn: "Sukhumvit",
      areaBn: "সুখুম্ভিত",
      bestForEn: "Sukhumvit nights without the Pratunam crowds",
      bestForBn: "প্রাতুনামের ভিড় এড়িয়ে সুখুম্ভিতে থাকা",
      signal: "value",
      subId: "hotel_bkk_sukhumvit_carlton",
    },
    {
      hotelId: "1085275",
      name: "Chatrium Grand Bangkok",
      areaEn: "Siam",
      areaBn: "সিয়াম",
      bestForEn: "Siam shopping and BTS connections",
      bestForBn: "সিয়ামের শপিং ও বিটিএস সংযোগ",
      signal: "popular",
      subId: "hotel_bkk_siam_chatrium",
    },
    {
      hotelId: "442026",
      name: "Chatrium Hotel Riverside Bangkok",
      areaEn: "Riverside",
      areaBn: "রিভারসাইড",
      bestForEn: "A riverside base instead of a mall-side one",
      bestForBn: "মলের পাশে নয়, নদীর ধারে ওঠা",
      signal: "popular",
      subId: "hotel_bkk_riverside_chatrium",
    },
  ],
  "kuala-lumpur-hotels": [
    {
      hotelId: "1233964",
      name: "Sleeping Lion Suites",
      areaEn: "Bukit Bintang",
      areaBn: "বুকিত বিনতাং",
      bestForEn: "Bukit Bintang food and shopping on foot",
      bestForBn: "বুকিত বিনতাংয়ে হেঁটেই খাবার ও শপিং",
      signal: "value",
      subId: "hotel_kl_bb_sleeping_lion",
    },
    {
      hotelId: "1284910",
      name: "Hotel Royal Signature",
      areaEn: "Bukit Bintang",
      areaBn: "বুকিত বিনতাং",
      bestForEn: "A central Bukit Bintang base for a short trip",
      bestForBn: "ছোট ভ্রমণে বুকিত বিনতাংয়ের কেন্দ্রে ওঠা",
      signal: "popular",
      subId: "hotel_kl_bb_royal_signature",
    },
    {
      hotelId: "1422152",
      name: "Imperial Lexis Kuala Lumpur",
      areaEn: "KLCC",
      areaBn: "কেএলসিসি (KLCC)",
      bestForEn: "KLCC skyline stays close to the park",
      bestForBn: "পার্কের কাছে কেএলসিসি এলাকায় ওঠা",
      signal: "rising",
      subId: "hotel_kl_klcc_imperial_lexis",
    },
    {
      hotelId: "7961",
      name: "THE FACE Style Hotel",
      areaEn: "KLCC / City Centre",
      areaBn: "কেএলসিসি / সিটি সেন্টার",
      bestForEn: "Between KLCC and the city centre, walkable to both",
      bestForBn: "কেএলসিসি ও সিটি সেন্টারের মাঝখানে, দুটোই হাঁটার দূরত্বে",
      signal: "rising",
      subId: "hotel_kl_klcc_face_style",
    },
    {
      hotelId: "449088",
      name: "Cititel Mid Valley",
      areaEn: "Mid Valley / KL Sentral link",
      areaBn: "মিড ভ্যালি / কেএল সেন্ট্রাল সংযোগ",
      bestForEn: "Mid Valley shopping with the KL Sentral rail link",
      bestForBn: "মিড ভ্যালি শপিং ও কেএল সেন্ট্রাল রেল সংযোগ",
      signal: "value",
      subId: "hotel_kl_midvalley_cititel",
    },
    {
      hotelId: "427403",
      name: "Sunway Pyramid Hotel",
      areaEn: "Sunway City (Family Resort)",
      areaBn: "সানওয়ে সিটি (ফ্যামিলি রিসোর্ট)",
      bestForEn: "Families basing the trip at Sunway City",
      bestForBn: "পরিবার নিয়ে সানওয়ে সিটিকে ঘিরে ভ্রমণ",
      signal: "popular",
      subId: "hotel_kl_sunway_pyramid",
    },
  ],
  "shanghai-hotels": [
    {
      hotelId: "73993",
      name: "Artyzen Habitat Hongqiao Shanghai",
      areaEn: "Hongqiao",
      areaBn: "হংচিয়াও",
      bestForEn: "Hongqiao rail hub and the exhibition centre on foot",
      bestForBn: "হংচিয়াও রেল হাব ও এক্সবিজিশন সেন্টার হেঁটেই",
      signal: "value",
      subId: "hotel_shanghai_hongqiao_artyzen_habitat",
    },
    {
      hotelId: "73261",
      name: "Artyzen Habitat Qiantan Shanghai",
      areaEn: "Qiantan / Downtown",
      areaBn: "চিয়ানতান / ডাউনটাউন",
      bestForEn: "A quieter riverside base north of the old Bund core",
      bestForBn: "পুরানো বান্ডের উত্তরে নীরব নদীতীরে থাকা",
      signal: "value",
      subId: "hotel_shanghai_qiantan_artyzen_habitat",
    },
    {
      hotelId: "1288162",
      name: "Artyzen NEW BUND 31 Shanghai",
      areaEn: "The Bund",
      areaBn: "বান্ড",
      bestForEn: "The Bund waterfront and Yu Garden old town on foot",
      bestForBn: "বান্ড প্রমোনাদের ও ইউ গার্ডেনের কাছে থাকা",
      signal: "value",
      subId: "hotel_shanghai_bund_artyzen_new_bund",
    },
    {
      hotelId: "620004",
      name: "City Hotel（Shanghai）",
      areaEn: "City / other",
      areaBn: "সিটি / অন্যান্য",
      bestForEn: "A central Shanghai base between the two riverside districts",
      bestForBn: "দুটি নদীতীর এলাকার মাঝের কেন্দ্রীয় শাংহাইয়ে থাকা",
      signal: "value",
      subId: "hotel_shanghai_city_city_hotel",
    },
    {
      hotelId: "1503767",
      name: "Crystal Hotel Shanghai North Sichuan Rd",
      areaEn: "North Sichuan Road / Xintiandi",
      areaBn: "উত্তর সিকিয়ান রোড / সিনটিয়ান্ডি",
      bestForEn: "Xintiandi's shikumen lanes and the North Sichuan Road metro line",
      bestForBn: "সিনটিয়ান্ডির শিকমেন গলি ও উত্তর সিকিয়ান রোড মেট্রো",
      signal: "value",
      subId: "hotel_shanghai_northsichuan_crystal",
    },
    {
      hotelId: "114013",
      name: "Dorsett Shanghai",
      areaEn: "The Bund",
      areaBn: "বান্ড",
      bestForEn: "A Bund base close to the waterfront promenade",
      bestForBn: "বান্ড প্রমোনাদের কাছে থাকা",
      signal: "popular",
      subId: "hotel_shanghai_bund_dorsett",
    },
    {
      hotelId: "178907",
      name: "Green Court Residence Jinqiao Diamond Shanghai",
      areaEn: "Jinqiao / North Pudong",
      areaBn: "জিনচিয়াও / উত্তর পুদং",
      bestForEn: "North Pudong living with easy metro access into the city",
      bestForBn: "কেন্দ্রের দিকে সহজ মেট্রো সহ উত্তর পুদংয়ে থাকা",
      signal: "value",
      subId: "hotel_shanghai_jinqiao_green_court",
    },
    {
      hotelId: "1282996",
      name: "Kimpton Qiantan Shanghai by IHG",
      areaEn: "Qiantan / Downtown",
      areaBn: "চিয়ানতান / ডাউনটাউন",
      bestForEn: "Riverside Qiantan stays between the old town and Pudong",
      bestForBn: "পুরানো শহর ও পুদংয়ের মাঝের নদীতীরে থাকা",
      signal: "value",
      subId: "hotel_shanghai_qiantan_kimpton",
    },
    {
      hotelId: "621139",
      name: "Melia Shanghai Parkside",
      areaEn: "Pudong",
      areaBn: "পুদং",
      bestForEn: "A Pudong base near the Expo and the eastern riverfront",
      bestForBn: "এক্সপো ও পূর্ব দিকে নদীতীরের কাছে পুদংয়ে থাকা",
      signal: "value",
      subId: "hotel_shanghai_pudong_melia_parkside",
    },
    {
      hotelId: "2230923",
      name: "Moller Villa Hotel Shanghai",
      areaEn: "City / other",
      areaBn: "সিটি / অন্যান্য",
      bestForEn: "A calm inner-city base away from the main shopping streets",
      bestForBn: "প্রধান শপিং স্ট্রিট থেকে দূরে নীরব কেন্দ্রীয় থাকা",
      signal: "popular",
      subId: "hotel_shanghai_city_moller_villa",
    },
    {
      hotelId: "1763468",
      name: "Novotel Shanghai Chuansha",
      areaEn: "Chuansha / Pudong",
      areaBn: "চুয়াংশা / পুদং",
      bestForEn: "A quieter Pudong stay across the river from the Bund",
      bestForBn: "বান্ডের উল্টো পাশের নীরব পুদংয়ে থাকা",
      signal: "value",
      subId: "hotel_shanghai_chuansha_novotel",
    },
    {
      hotelId: "1297031",
      name: "OPARTMENT The Far Eastern Hotel - People's Square",
      areaEn: "People's Square / City",
      areaBn: "পিপলস স্কয়ার / সিটি",
      bestForEn: "People's Square metro hub and the classic Shanghai shopping streets",
      bestForBn: "পিপলস স্কয়ার মেট্রো হাব ও শাংহাইয়ের ক্লাসিক শপিং স্ট্রিট",
      signal: "value",
      subId: "hotel_shanghai_peoplesquare_far_eastern",
    },
    {
      hotelId: "618429",
      name: "Pullman Shanghai Central-in XinTianDi & Yu Garden Area",
      areaEn: "North Sichuan Road / Xintiandi",
      areaBn: "উত্তর সিকিয়ান রোড / সিনটিয়ান্ডি",
      bestForEn: "Xintiandi's lanes and Yu Garden in one walkable patch",
      bestForBn: "সিনটিয়ান্ডির গলি ও ইউ গার্ডেন একই হাঁটার এলাকায়",
      signal: "popular",
      subId: "hotel_shanghai_xintiandi_pullman",
    },
    {
      hotelId: "1434532",
      name: "Shanghai Hyakumangoku Onsen Hotel",
      areaEn: "City / other",
      areaBn: "সিটি / অন্যান্য",
      bestForEn: "An onsen-style base for a slower Shanghai stay",
      bestForBn: "ধীর পেশে থাকা জল-থেরাপি ধাঁচের স্থানে",
      signal: "popular",
      subId: "hotel_shanghai_city_hyakumangoku_onsen",
    },
    {
      hotelId: "621420",
      name: "The Eton Hotel",
      areaEn: "City / other",
      areaBn: "সিটি / অন্যান্য",
      bestForEn: "A leafy Jing'an base close to the city's parks",
      bestForBn: "শহরের পার্কের কাছে সবুজ জিংআনে থাকা",
      signal: "popular",
      subId: "hotel_shanghai_city_the_eton",
    },
    {
      hotelId: "254598",
      name: "THE ONE Shanghai Downtown, Vignette Collection by IHG",
      areaEn: "Qiantan / Downtown",
      areaBn: "চিয়ানতান / ডাউনটাউন",
      bestForEn: "A modern riverside stay on the Downtown side of the Bund",
      bestForBn: "বান্ডের ডাউনটাউন পাশের আধুনিক নদীতীরে থাকা",
      signal: "value",
      subId: "hotel_shanghai_downtown_the_one",
    },
    {
      hotelId: "771875",
      name: "The Shàng by Artyzen Qiantan Shanghai",
      areaEn: "Qiantan / Downtown",
      areaBn: "চিয়ানতান / ডাউনটাউন",
      bestForEn: "A riverside Qiantan base near the metro and the water",
      bestForBn: "মেট্রো ও নদীর কাছে নদীতীরে থাকা",
      signal: "value",
      subId: "hotel_shanghai_qiantan_the_shang",
    },
    {
      hotelId: "73990",
      name: "YaTi by Artyzen Hongqiao Shanghai",
      areaEn: "Hongqiao",
      areaBn: "হংচিয়াও",
      bestForEn: "Hongqiao rail access for an early or late connection",
      bestForBn: "সকাল বা দেরি হওয়া সংযোগের জন্য হংচিয়াও রেল",
      signal: "value",
      subId: "hotel_shanghai_hongqiao_yati",
    },
    {
      hotelId: "76334",
      name: "Novotel Shanghai Lingang",
      areaEn: "Lingang / Dishui Lake",
      areaBn: "লিঙ্গাং / ডিশুই লেক",
      bestForEn: "The far-eastern Lingang waterfront for a longer, slower stay",
      bestForBn: "দীর্ঘ, ধীর পেশের জন্য সর্ব-পূর্বের লিঙ্গাং নদীতীরে",
      signal: "value",
      subId: "hotel_shanghai_lingang_novotel",
    },
  ],
  "beijing-hotels": [
    {
      hotelId: "620476",
      name: "Artyzen Habitat Dongzhimen Beijing",
      areaEn: "Dongzhimen",
      areaBn: "ডংঝিমেন",
      bestForEn: "North-east stays near the airport-metro line and Dongzhimen",
      bestForBn: "এয়ারপোর্ট-মেট্রো লাইন ও ডংঝিমেনের কাছে উত্তর-পূবের স্থানে",
      signal: "value",
      subId: "hotel_beijing_dongzhimen_artyzen_habitat",
    },
    {
      hotelId: "2015124",
      name: "CitiGO Hotel Beijing Qianmen Street Tiananmen Square",
      areaEn: "Qianmen / Tiananmen",
      areaBn: "চিয়ানমেন / টিয়ানআনমেন",
      bestForEn: "Qianmen Street and the old-centre sights on foot",
      bestForBn: "চিয়ানমেন স্ট্রিট ও পুরানো-শহরের দৃশ্য হেঁটেই",
      signal: "value",
      subId: "hotel_beijing_qianmen_citigo",
    },
    {
      hotelId: "495187",
      name: "Guo Ji Yi Yuan Hotel",
      areaEn: "City / other",
      areaBn: "সিটি / অন্যান্য",
      bestForEn: "A central Beijing base close to the classic sights",
      bestForBn: "ক্লাসিক দৃশ্যের কাছে কেন্দ্রীয় বেইজিংয়ে থাকা",
      signal: "rising",
      subId: "hotel_beijing_city_guo_ji_yi_yuan",
    },
    {
      hotelId: "622739",
      name: "HanTing Hotel (Beijing Qianmen)",
      areaEn: "Qianmen / Tiananmen",
      areaBn: "চিয়ানমেন / টিয়ানআনমেন",
      bestForEn: "An old-centre stay near Qianmen and the Forbidden City",
      bestForBn: "চিয়ানমেন ও নিষিদ্ধ শহরের কাছে পুরানো-শহরের স্থানে",
      signal: "value",
      subId: "hotel_beijing_qianmen_hanting",
    },
    {
      hotelId: "631756",
      name: "Hanting Hotel Beijing Wangfujing",
      areaEn: "Wangfujing",
      areaBn: "ওয়াংফুজিং",
      bestForEn: "Wangfujing's shopping and food streets on foot",
      bestForBn: "ওয়াংফুজিংয়ের শপিং ও খাবারের স্ট্রিট হেঁটেই",
      signal: "value",
      subId: "hotel_beijing_wangfujing_hanting",
    },
    {
      hotelId: "1996388",
      name: "Ibis Hotel (Beijing Tiananmen Square Branch)",
      areaEn: "Qianmen / Tiananmen",
      areaBn: "চিয়ানমেন / টিয়ানআনমেন",
      bestForEn: "Tiananmen Square and the old centre close by",
      bestForBn: "টিয়ানআনমেন স্কয়ার ও পুরানো শহর কাছাকাছি",
      signal: "value",
      subId: "hotel_beijing_tiananmen_ibis",
    },
    {
      hotelId: "623612",
      name: "JI Hotel (Beijing Daxing Greenland Binfencheng)",
      areaEn: "Daxing / South",
      areaBn: "ডাক্সিং / দক্ষিণ",
      bestForEn: "A south-west base closer to Daxing airport",
      bestForBn: "ডাক্সিং এয়ারপোর্টের কাছে দক্ষিণ-পশ্চিমের স্থানে",
      signal: "value",
      subId: "hotel_beijing_daxing_ji_hotel",
    },
    {
      hotelId: "1413759",
      name: "LiveFortuna Hotel",
      areaEn: "City / other",
      areaBn: "সিটি / অন্যান্য",
      bestForEn: "A quieter inner-city base between the two ring roads",
      bestForBn: "দুটি রিং রোডের মাঝে নীরব কেন্দ্রীয় স্থানে",
      signal: "rising",
      subId: "hotel_beijing_city_livafortuna",
    },
    {
      hotelId: "1223866",
      name: "Mercure Beijing City Center",
      areaEn: "Wangfujing / City Center",
      areaBn: "ওয়াংফুজিং / সিটি সেন্টার",
      bestForEn: "City-centre shopping and transit connections close together",
      bestForBn: "কেন্দ্রের শপিং ও ট্রানজিট সংযোগ কাছাকাছি",
      signal: "value",
      subId: "hotel_beijing_citycenter_mercure",
    },
    {
      hotelId: "89068",
      name: "SSAW Garden Hotel Beijing",
      areaEn: "City / other",
      areaBn: "সিটি / অন্যান্য",
      bestForEn: "A garden-style central Beijing base",
      bestForBn: "গার্ডেন-স্টাইলের কেন্দ্রীয় বেইজিংয়ে স্থানে",
      signal: "value",
      subId: "hotel_beijing_city_ssaw_garden",
    },
  ],
  "shenzhen-hotels": [
    {
      hotelId: "382905",
      name: "Genplan Hotel Shenzhen Nanshan",
      areaEn: "Nanshan",
      areaBn: "নানশান",
      bestForEn: "Nanshan tech district and the Shenzhen Bay promenade on foot",
      bestForBn: "নানশান টেক এলাকা ও শেনজেন বে প্রমোনাদ হেঁটেই",
      signal: "popular",
      subId: "hotel_shenzhen_nanshan_genplan",
    },
    {
      hotelId: "249255",
      name: "Grand Skylight Hotel Shenzhen Zhonghang",
      areaEn: "Zhonghang",
      areaBn: "ঝংহং",
      bestForEn: "The Zhonghang creative quarter with easy metro access",
      bestForBn: "ঝংহং ক্রিয়েটিভ এলাকা, সহজ মেট্রো অ্যাক্সেস",
      signal: "value",
      subId: "hotel_shenzhen_zhonghang_grand_skylight",
    },
    {
      hotelId: "622518",
      name: "Hard Rock Hotel Shenzhen",
      areaEn: "Futian / CBD",
      areaBn: "ফুতিয়ান / সিবিডি",
      bestForEn: "A Futian base close to the high-speed rail station",
      bestForBn: "হার্ড-স্পিড রেল স্টেশনের কাছে ফুতিয়ান বেস",
      signal: "value",
      subId: "hotel_shenzhen_futian_hard_rock",
    },
    {
      hotelId: "1733712",
      name: "MGallery Shenzhen",
      areaEn: "Futian / CBD",
      areaBn: "ফুতিয়ান / সিবিডি",
      bestForEn: "A riverside Futian stay near the CBD and the bay",
      bestForBn: "সিবিডি ও বয়ের কাছে নদীতীরের ফুতিয়ান স্টে",
      signal: "popular",
      subId: "hotel_shenzhen_futian_mgallery",
    },
    {
      hotelId: "2021243",
      name: "SAVHE Hotel Binhe Times Shenzhen",
      areaEn: "Binhe",
      areaBn: "বিনহে",
      bestForEn: "The Binhe riverside with the metro line on hand",
      bestForBn: "বিনহে নদীতীর, পাশে মেট্রো লাইন",
      signal: "value",
      subId: "hotel_shenzhen_binhe_savhe",
    },
    {
      hotelId: "1049278",
      name: "Shenzhen Yinxiu Shanju Hotel",
      areaEn: "East",
      areaBn: "পূর্ব",
      bestForEn: "A calmer eastern base away from the CBD crowds",
      bestForBn: "সিবিডি ভিড় থেকে দূরে নীরব পূর্বের বেস",
      signal: "value",
      subId: "hotel_shenzhen_east_yinxiu_shanju",
    },
  ],
  "zhuhai-hotels": [
    {
      hotelId: "35642",
      name: "Artyzen Habitat Hengqin Zhuhai",
      areaEn: "Hengqin",
      areaBn: "হেংকিন",
      bestForEn: "Hengqin island near the Macau Lotus Bridge and the Chimelong parks",
      bestForBn: "মাকাও লটাস ব্রিজ ও চিমেলং পার্কের কাছে হেংকিন দ্বীপ",
      signal: "value",
      subId: "hotel_zhuhai_hengqin_artyzen_habitat",
    },
  ],
};

/**
 * Commission disclosure for the Klook hotel module. Travellers never see URAL's
 * publisher rate or the offer end date — those are internal deal terms
 * (`KLOOK_PROMO`, the `activeNote`s in `AFFILIATE_OFFER_REGISTRY`), not booking
 * information the reader can act on. This always returns the evergreen
 * sentence, so the live HTML and the prerendered cache match during the boost.
 */
export function getKlookHotelCommissionNote(lang: "en" | "bn" = "en"): string {
  return KLOOK_HOTEL_COMMISSION_NOTE[lang];
}

/**
 * The three comparison rules shown inside the Klook hotel module.
 *
 * They live here, once, because the hydrated component and the prerendered
 * static HTML both render them in both languages. Four hand-maintained copies
 * of the same bilingual list is how English and Bengali drift apart, and how a
 * static page keeps advice the component has already changed.
 */
export const KLOOK_HOTEL_CHECK_STEPS = {
  en: [
    {
      title: "Keep the area shortlist",
      body: "Pick two or three areas from the neighborhood comparison above before comparing prices.",
    },
    {
      title: "Match dates and guests",
      body: "A two-person room rate is not a family-room rate. Use the same nights and occupancy on both sites.",
    },
    {
      title: "Compare the checkout total",
      body: "Taxes, service charge, breakfast and the cancellation deadline change the real price.",
    },
  ],
  bn: [
    {
      title: "এলাকার শর্টলিস্ট ঠিক রাখুন",
      body: "দাম তুলনার আগে ওপরের এলাকা তুলনা থেকে দুই-তিনটি এলাকা বেছে নিন।",
    },
    {
      title: "তারিখ ও অতিথিসংখ্যা মিলান",
      body: "দুই জনের রুমের দাম পরিবারের রুমের দাম নয়। দুই সাইটেই একই রাত ও একই অতিথিসংখ্যা দিন।",
    },
    {
      title: "চূড়ান্ত মোট দাম মিলান",
      body: "ট্যাক্স, সার্ভিস চার্জ, ব্রেকফাস্ট ও বাতিলের শেষ সময় আসল দাম বদলে দেয়।",
    },
  ],
} as const;

/* -------------------------------------------------------------------------
   Klook hotel-collection placement
   -------------------------------------------------------------------------
   The partner provided a Travelpayouts-tracked deep link to Klook's curated
   Asia hotel collection. Hotel placements use that dedicated link; general
   Klook links remain separate for tours, activities and attractions. The copy
   treats Klook as a second quote, never as a discount for the traveller.
   --------------------------------------------------------------------------- */

export interface KlookHotelBlogPlacement {
  badgeEn: string;
  badgeBn: string;
  headlineEn: string;
  headlineBn: string;
  bodyEn: string;
  bodyBn: string;
  buttonEn: string;
  buttonBn: string;
}

export const KLOOK_HOTEL_BLOG_PLACEMENTS: Record<string, KlookHotelBlogPlacement> = {
  "hotel-savings-guide-bangkok-kl-dubai": {
    badgeEn: "🏨 PARTNER HOTEL COLLECTION · KLOOK",
    badgeBn: "🏨 পার্টনার হোটেল তালিকা · Klook",
    headlineEn: "Need current hotel options? Browse Klook’s collection",
    headlineBn: "বর্তমান হোটেল বিকল্প খুঁজছেন? Klook-এর তালিকা সার্চ করুন",
    bodyEn:
      "This tracked link opens Klook’s general Asia hotel collection, not a live quote for a selected property or your dates. Re-enter your destination, dates and guest count on Klook, then compare the same room basis and checkout total — including taxes, service charges, meals and cancellation terms. The collection reflects Klook’s own booking data, not an independent quality rating.",
    bodyBn:
      "এই ট্র্যাক করা লিংকটি Klook-এর সাধারণ এশিয়া হোটেল তালিকা খুলবে—নির্বাচিত হোটেল বা আপনার তারিখের লাইভ কোট নয়। Klook-এ গন্তব্য, তারিখ ও অতিথিসংখ্যা আবার দিয়ে একই রুমের শর্তে ট্যাক্স, সার্ভিস চার্জ, খাবার ও বাতিলের নিয়মসহ চূড়ান্ত মোট দাম তুলনা করুন। তালিকাটি Klook-এর নিজস্ব বুকিং ডেটার ভিত্তিতে, স্বতন্ত্র মানের রেটিং নয়।",
    buttonEn: "Browse Klook hotel collection",
    buttonBn: "Klook-এ হোটেল তালিকা দেখুন",
  },
  "bangkok-day-trips-attractions-bangladesh-guide": {
    badgeEn: "🏨 PARTNER HOTEL COLLECTION · KLOOK",
    badgeBn: "🏨 পার্টনার হোটেল তালিকা · Klook",
    headlineEn: "Basing your day trips in Bangkok? Browse Klook’s hotel collection",
    headlineBn: "ব্যাংককের ডে ট্রিপের বেস হিসেবে থাকছেন? Klook-এর হোটেল তালিকা দেখুন",
    bodyEn:
      "This tracked link opens Klook’s general Asia hotel collection, not a live quote for a selected property or your dates. Re-enter your Bangkok area, dates and guest count on Klook, then compare the same room basis and checkout total — including taxes, service charges, meals and cancellation terms. The collection reflects Klook’s own booking data, not an independent quality rating.",
    bodyBn:
      "এই ট্র্যাক করা লিংকটি Klook-এর সাধারণ এশিয়া হোটেল তালিকা খুলবে—নির্বাচিত হোটেল বা আপনার তারিখের লাইভ কোট নয়। Klook-এ আপনার পছন্দের ব্যাংকক এলাকা, তারিখ ও অতিথিসংখ্যা আবার দিয়ে একই রুমের শর্তে ট্যাক্স, সার্ভিস চার্জ, খাবার ও বাতিলের নিয়মসহ চূড়ান্ত মোট দাম তুলনা করুন। তালিকাটি Klook-এর নিজস্ব বুকিং ডেটার ভিত্তিতে, স্বতন্ত্র মানের রেটিং নয়।",
    buttonEn: "Browse Klook hotel collection",
    buttonBn: "Klook-এ হোটেল তালিকা দেখুন",
  },
};

export function KlookHotelBlogCallout({
  slug,
  lang = "en"
}: {
  slug: string;
  lang?: "en" | "bn";
}) {
  const placement = KLOOK_HOTEL_BLOG_PLACEMENTS[slug];
  if (!placement) return null;
  // If Klook is ever paused, resolvePartnerUrl would send readers to KKday while
  // this copy kept naming Klook. Hiding the placement is the honest failure mode.
  if (
    AFFILIATE_OFFER_REGISTRY.klook.status === "paused" ||
    AFFILIATE_OFFER_REGISTRY.klookHotels.status === "paused"
  ) return null;

  const isBn = lang === "bn";
  // The callout opens Klook's general Asia hotel collection, not a live quote,
  // but the collection handoff still gets its own per-article sub_id so the
  // Travelpayouts report can say which post's callout a click came from.
  const href = withSubId(
    resolvePartnerUrl(AFFILIATE_LINKS.klookHotels),
    `klook_blogcallout_${slug}`
  );

  return (
    <aside
      aria-label={isBn ? "Klook হোটেল পার্টনার সার্চ" : "Klook hotel partner search"}
      className="relative overflow-hidden rounded-2xl bg-brand-navy p-5 text-white shadow-lg sm:p-6 space-y-3 text-left"
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-gold via-[#FFD27A] to-brand-gold" />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-brand-gold text-brand-navy px-2.5 py-1 rounded-md">
          {isBn ? placement.badgeBn : placement.badgeEn}
        </span>
        <span className="text-[11px] font-mono text-slate-300">
          {isBn ? "নতুন ট্যাবে খুলবে" : "Opens in a new tab"}
        </span>
      </div>

      <h3 className="font-serif text-base sm:text-lg font-bold text-white leading-snug text-balance">
        {isBn ? placement.headlineBn : placement.headlineEn}
      </h3>

      <p className="text-xs sm:text-[13.5px] text-slate-200 leading-relaxed">
        {isBn ? placement.bodyBn : placement.bodyEn}
      </p>

      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <a
          href={href}
          data-affiliate-placement={getBlogHotelAffiliatePlacement(slug)}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-gold px-4 py-2.5 text-xs font-bold text-brand-navy transition-colors hover:bg-[#FFC654] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
        >
          {isBn ? placement.buttonBn : placement.buttonEn}
          <ExternalLink size={13} aria-hidden="true" />
        </a>
      </div>

      <p className="border-t border-white/10 pt-3 text-[11px] leading-5 text-slate-300">
        {getKlookHotelCommissionNote(lang)}
      </p>
    </aside>
  );
}
