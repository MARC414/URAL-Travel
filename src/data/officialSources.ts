/**
 * Official sources registry — one categorised list of every official website
 * URAL already cites.
 *
 * Nothing in this file invents a link. The list comes from the three places
 * the site already records its sources, plus the links the owner checked by hand:
 *   - article references        (`references` on each published blog post)
 *   - visa guide official links (`VISA_OFFICIAL_SOURCES`)
 *   - destination guide links   (`DESTINATION_OFFICIAL_SOURCES`)
 *   - owner-supplied links      (`OWNER_SUPPLIED_SOURCES`, each with a checked date)
 *
 * A link is listed only when its host belongs to an organisation named in
 * `OFFICIAL_ORGANISATIONS` below: a government body, an official state portal,
 * an international organisation, or an airline / airport / transport operator's
 * own site. News sites, agencies, booking platforms, blogs and encyclopaedias
 * are never listed. Every other cited host must be named in
 * `NON_OFFICIAL_HOSTS`, so a newly cited website can never slip through
 * unclassified — `npm run test:official-sources` (also run inside
 * `verify:build`) fails until it is placed in one list or the other.
 *
 * One exception is labelled as such: a `community` organisation is a
 * recognised community body, not an official source. Its links appear only when
 * the owner supplies them, and the page shows them apart from the official list.
 *
 * Consumers: the public `/resources` page (React + prerender).
 */
import { getLocalizedBlogs } from "./bengaliContent";
import { DESTINATION_OFFICIAL_SOURCES } from "./destinationOfficialSources";
import { OWNER_SUPPLIED_SOURCES } from "./ownerSuppliedSources";
import { VISA_OFFICIAL_SOURCES } from "./visaOfficialSources";

export type OfficialSourceSector =
  | "visa"
  | "pilgrimage"
  | "aviation"
  | "airlines"
  | "transport"
  | "money"
  | "health"
  | "consumer"
  | "tourism"
  | "government";

export type OfficialSourceCountry =
  | "BD" | "SA" | "AE" | "TH" | "MY" | "SG" | "MV" | "KE" | "LK" | "NP" | "IN" | "PK"
  | "GB" | "EU" | "DE" | "FR" | "IT" | "TR" | "US" | "INTL" | "JP" | "CN";

/** Who publishes the website. Shown as the badge on each organisation card. */
export type OfficialSourceKind = "government" | "press" | "international" | "portal" | "operator" | "community";

export const OFFICIAL_SOURCE_KINDS: Readonly<Record<OfficialSourceKind, { en: string; bn: string }>> = {
  government: { en: "Government", bn: "সরকারি" },
  press: { en: "Government news agency", bn: "সরকারি সংবাদ সংস্থা" },
  international: { en: "International body", bn: "আন্তর্জাতিক সংস্থা" },
  portal: { en: "Official portal", bn: "অফিসিয়াল পোর্টাল" },
  operator: { en: "Official operator", bn: "অফিসিয়াল অপারেটর" },
  community: { en: "Community body, not official", bn: "কমিউনিটি সংস্থা, অফিসিয়াল নয়" },
};

/** False only for a community body, which the page lists apart from the official sources. */
export function isOfficialKind(kind: OfficialSourceKind): boolean {
  return kind !== "community";
}

export interface OfficialSourceEntry {
  url: string;
  host: string;
  /** Id of the publishing organisation in `OFFICIAL_ORGANISATIONS`. */
  org: string;
  /** Short page title for the directory (the organisation is shown separately). */
  titleEn: string;
  titleBn: string;
  /** The full citation label exactly as the citing guide words it. */
  nameEn: string;
  nameBn: string;
  /** The citing guide marks this page as a past announcement, kept for the record. */
  historical: boolean;
  sector: OfficialSourceSector;
  country: OfficialSourceCountry;
  /** English paths of the URAL pages that cite this link, in first-seen order. */
  pages: string[];
  /** ISO date the owner last checked the page by hand; absent when never checked by hand. */
  checked?: string;
  /** One plain line on what the page covers; owner-checked links only. */
  aboutEn?: string;
  aboutBn?: string;
  /** The link opens a PDF file on the publisher's own site. */
  pdf: boolean;
}

/** Display order and labels. The order is the order of the page sections. */
export const OFFICIAL_SOURCE_SECTORS: readonly {
  id: OfficialSourceSector;
  en: string;
  bn: string;
  /** Lower-case words that signal this sector in a visitor's question. */
  keywords: readonly string[];
}[] = [
  {
    id: "visa",
    en: "Visa, entry and immigration",
    bn: "ভিসা, প্রবেশ ও ইমিগ্রেশন",
    keywords: ["visa", "evisa", "entry", "immigration", "embassy", "passport", "arrival", "ভিসা", "ইমিগ্রেশন", "দূতাবাস", "পাসপোর্ট", "প্রবেশ"],
  },
  {
    id: "pilgrimage",
    en: "Umrah and Hajj authorities",
    bn: "ওমরাহ ও হজ কর্তৃপক্ষ",
    keywords: ["umrah", "omra", "omrah", "umra", "hajj", "haj", "nusuk", "rawdah", "haram", "makkah", "madinah", "ওমরা", "ওমরাহ", "উমরাহ", "উমরা", "হজ", "হজ্জ", "নুসুক", "মক্কা", "মদিনা"],
  },
  {
    id: "aviation",
    en: "Airports and aviation regulators",
    bn: "বিমানবন্দর ও বিমান চলাচল কর্তৃপক্ষ",
    keywords: ["airport", "aviation", "terminal", "baggage", "customs", "বিমানবন্দর", "এয়ারপোর্ট", "টার্মিনাল"],
  },
  {
    id: "airlines",
    en: "Airlines",
    bn: "এয়ারলাইন",
    keywords: ["airline", "airlines", "flight", "flights", "ticket", "baggage", "stopover", "transit", "এয়ারলাইন", "ফ্লাইট", "টিকিট", "ব্যাগেজ", "স্টপওভার", "ট্রানজিট"],
  },
  {
    id: "transport",
    en: "Rail, bus, land ports and city transport",
    bn: "রেল, বাস, স্থলবন্দর ও শহরের পরিবহন",
    keywords: ["train", "rail", "railway", "bus", "metro", "transport", "port", "ট্রেন", "রেল", "বাস", "মেট্রো", "পরিবহন", "স্থলবন্দর"],
  },
  {
    id: "money",
    en: "Banking, foreign exchange and customs",
    bn: "ব্যাংকিং, विदेशী মুদ্রা ও কাস্টমস",
    keywords: ["bank", "banking", "dollar", "endorsement", "forex", "currency", "customs", "duty", "ব্যাংক", "ডলার", "এন্ডোর্সমেন্ট", "ফরেক্স", "মুদ্রা", "কাস্টমস", "শুল্ক"],
  },
  {
    id: "health",
    en: "Health requirements",
    bn: "স্বাস্থ্য-সংক্রান্ত শর্ত",
    keywords: ["health", "vaccine", "vaccination", "medical", "food", "স্বাস্থ্য", "টিকা", "ভ্যাকসিন"],
  },
  {
    id: "consumer",
    en: "Passenger rights and consumer protection",
    bn: "যাত্রী অধিকার ও ভোক্তা সুরক্ষা",
    keywords: ["delay", "cancelled", "compensation", "refund", "rights", "atol", "claim", "বিলম্ব", "ক্ষতিপূরণ", "রিফান্ড", "অধিকার"],
  },
  {
    id: "tourism",
    en: "Official tourism boards",
    bn: "সরকারি পর্যটন বোর্ড",
    keywords: ["tourism", "tourist", "attractions", "visit", "পর্যটন", "ভ্রমণ"],
  },
  {
    id: "government",
    en: "Other government sources",
    bn: "অন্যান্য সরকারি সূত্র",
    keywords: ["government", "notice", "announcement", "weather", "সরকার", "সরকারি", "বিজ্ঞপ্তি", "আবহাওয়া"],
  },
];
