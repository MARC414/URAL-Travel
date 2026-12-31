import { INTLROAM_OFFER, type AffiliatePartnerKey } from "../components/AffiliatePartners";

/**
 * Journey Help — stage-gated partner guidance.
 *
 * Contract: docs/growth/10-CONTENT-UPGRADE-STANDARD.md §4.4 (A2.2).
 *
 * WHY THIS IS NOT A GENERAL AD BLOCK
 * ----------------------------------
 * The reader of a Hajj or Umrah article is moving through a fixed sequence of
 * practical problems: visa → flight → arrival → connectivity → the rites →
 * customs on the way home. An article answers one of those and then leaves the
 * reader standing at the next one.
 *
 * The panel is chosen by STAGE, never by article topic. That is the whole
 * safety mechanism: an article cannot buy itself an airfare block by having
 * something to say about flights, because a `perform`-stage page is not offered
 * fares at all. If a stage has no partner that genuinely helps, the stage
 * carries fewer links — `perform` carries two, not three, and does not pad.
 *
 * HARD LIMITS (enforced by test, see scripts/test-journey-help.ts)
 * ---------------------------------------------------------------
 *  - 2–3 commercial links, never more.
 *  - Every link names the reader's actual next problem in one line (A4).
 *  - Approved AFFILIATE_LINKS keys only (A3) — no raw URLs, no .tpo.li literals.
 *  - No stage may offer a partner its own row forbids (A8).
 *  - Bengali copy is written, never machine-fallen-back.
 */

export type JourneyStage = "prepare" | "travel" | "perform" | "return";

export interface JourneyHelpLink {
  /** Key of AFFILIATE_LINKS. Typed, so a typo fails the build. */
  partner: AffiliatePartnerKey;
  /** Short action label on the button. */
  labelEn: string;
  labelBn: string;
  /** One line naming the reader's next problem — the reason this link is here. */
  reasonEn: string;
  reasonBn: string;
}

export interface JourneyStageConfig {
  /** Panel heading, localised. */
  headingEn: string;
  headingBn: string;
  /** One line placing the reader in their journey. */
  introEn: string;
  introBn: string;
  links: JourneyHelpLink[];
}

export const JOURNEY_HELP: Readonly<Record<JourneyStage, JourneyStageConfig>> = {
  prepare: {
    headingEn: "Before you start: the three things that block a booking",
    headingBn: "শুরু করার আগে: যে তিনটি জিনিস বুকিং আটকে দেয়",
    introEn:
      "You are at the stage where documents and connectivity cause more delays than money does.",
    introBn:
      "এই ধাপে টাকার চেয়ে বেশি ঝামেলা করে কাগজপত্র আর ফোনে ইন্টারনেট।",
    links: [
      {
        partner: "airalo",
        labelEn: "Check Saudi eSIM plans",
        labelBn: "সৌদি eSIM প্ল্যান দেখুন",
        reasonEn:
          "Nusuk and the Rawdah permit both need a working phone the moment you land, and airport SIM queues are the first hour you lose.",
        reasonBn:
          "নুসুক আর রাওদা পারমিট — দুটোরই কাজ শুরু হয় নামার পরেই, আর বিমানবন্দরের সিমের লাইনে প্রথম ঘণ্টাটা নষ্ট হয়।",
      },
      {
        partner: "kiwitaxi",
        labelEn: "Compare Jeddah arrival transfers",
        labelBn: "জেদ্দা আগমন ট্রান্সফার দেখুন",
        reasonEn:
          "The distance from Jeddah airport to Makkah is the one leg nobody prices before they land.",
        reasonBn:
          "জেদ্দা বিমানবন্দর থেকে মক্কার রাস্তাটাই সেই অংশ, যার দাম কেউ আগে দেখে না।",
      },
      {
        partner: "klookHotels",
        labelEn: "Search Makkah and Madinah hotels",
        labelBn: "মক্কা ও মদিনার হোটেল খুঁজুন",
        reasonEn:
          "Compare the same room type and dates, not the headline rate — the hotel guide explains what to check.",
        reasonBn:
          "একই ধরনের রুম আর একই তারিখে তুলনা করুন, শুধু বড় করে লেখা দাম নয় — কী যাচাই করবেন তা হোটেল গাইডে আছে।",
      },
    ],
  },

  travel: {
    headingEn: "Getting there: fares, arrival and a working phone",
    headingBn: "পৌঁছানো পর্যন্ত: ভাড়া, আগমন আর চালু ফোন",
    introEn:
      "You are choosing flights or standing at an airport. These are the three things that go wrong on this leg.",
    introBn:
      "আপনি এখন ফ্লাইট বাছছেন বা বিমানবন্দরে দাঁড়িয়ে আছেন। এই অংশে যে তিনটি জিনিস বেশি ভোগায়।",
    links: [
      {
        partner: "aviasales",
        labelEn: "Compare live Dhaka fares",
        labelBn: "ঢাকার লাইভ ভাড়া তুলনা করুন",
        reasonEn:
          "Fares from Dhaka move overnight; check the same date twice before you commit to a package price.",
        reasonBn:
          "ঢাকা থেকে ভাড়া রাতারাতি বদলায়; প্যাকেজের দামে রাজি হওয়ার আগে একই তারিখে দুবার দেখুন।",
      },
      {
        partner: "kiwitaxi",
        labelEn: "Check the airport pickup",
        labelBn: "বিমানবন্দরের পিকআপ দেখুন",
        reasonEn:
          "Landing in Ihram with family and luggage is not the moment to negotiate a fare at the kerb.",
        reasonBn:
          "পরিবার আর লাগেজ নিয়ে ইহরামে নামার সময় কার্বসাইডে ভাড়া দরাদরার সময় নয়।",
      },
      {
        partner: "airalo",
        labelEn: "Check travel eSIM plans",
        labelBn: "ট্রাভেল eSIM দেখুন",
        reasonEn:
          "Install it before you fly; roaming that only activates on landing leaves you without a map at the worst moment.",
        reasonBn:
          "উড়ার আগেই ইনস্টল করুন; যে রোমিং নামার পর চালু হয়, সেটি সবচেয়ে দরকারের সময় ম্যাপহীন করে রাখে।",
      },
    ],
  },

  perform: {
    headingEn: "While you are there: the two things that help inside the Haram",
    headingBn: "সেখানে থাকাকালীন: হারামের ভেতরে যে দুটি জিনিস কাজে লাগে",
    introEn:
      "You are inside the rites. This is deliberately two links, not three — nothing else here is worth your attention.",
    introBn:
      "আপনি এখন ইবাদতের ভেতরে। ইচ্ছে করেই দুটি লিংক, তিনটি নয় — এখানে বাকি কিছু আপনার মনোযোগের যোগ্য নয়।",
    links: [
      {
        partner: "airalo",
        labelEn: "Check Saudi eSIM plans",
        labelBn: "সৌদি eSIM প্ল্যান দেখুন",
        reasonEn:
          "Your Rawdah slot and your family's meeting point are both on the phone; a dead battery or a dead SIM strands the group.",
        reasonBn:
          "রাওদার স্লট আর পরিবারের মিলনস্থল — দুটোই ফোনে; ব্যাটারি বা সিম মরে গেলে দল আটকে যায়।",
      },
      {
        partner: "kiwitaxi",
        labelEn: "Check Makkah ⇄ Madinah transfers",
        labelBn: "মক্কা ⇄ মদিনা ট্রান্সফার দেখুন",
        reasonEn:
          "The intercity leg and the Mina transfer are priced per vehicle, not per person — compare before the group leader commits.",
        reasonBn:
          "শহরান্তরের রাস্তা আর মিনার ট্রান্সফার গাড়ি-প্রতি হিসাবে, জনপ্রতি নয় — দলনেতা রাজি হওয়ার আগে তুলনা করুন।",
      },
    ],
  },

  return: {
    headingEn: "Coming home: bags, delays and the last day",
    headingBn: "ফেরার পথে: লাগেজ, দেরি আর শেষ দিন",
    introEn:
      "The return leg has its own three failure points, and two of them cost money.",
    introBn:
      "ফেরার পথেও তিনটি জায়গায় সমস্যা হয়, আর তার দুটোতে টাকা লাগে।",
    links: [
      {
        partner: "airhelp",
        labelEn: "Check delay or baggage compensation",
        labelBn: "দেরি বা লাগেজের ক্ষতিপূরণ দেখুন",
        reasonEn:
          "If the flight home is delayed or a bag goes missing, the claim window is short and most pilgrims never open one.",
        reasonBn:
          "ফেরার ফ্লাইট দেরি হলে বা ব্যাগ হারালে দাবির সময়সীমা কম, আর বেশিরভাগ হাজি দাবিই করেন না।",
      },
      {
        partner: "kiwitaxi",
        labelEn: "Book the airport run",
        labelBn: "বিমানবন্দরের যাওয়ার গাড়ি দেখুন",
        reasonEn:
          "A group of ten with Zamzam and suitcases needs a vehicle size agreed the night before, not at the door.",
        reasonBn:
          "জমজম আর স্যুটকেস নিয়ে দশজনের দল — গাড়ির সাইজ আগের রাতেই ঠিক করা দরকার, দরজায় নয়।",
      },
      {
        partner: "radicalStorage",
        labelEn: "Find last-day luggage storage",
        labelBn: "শেষ দিনের লাগেজ রাখার জায়গা",
        reasonEn:
          "Late flights after checkout are the normal case, and hauling bags around the Haram is not.",
        reasonBn:
          "চেকআউটের পর রাতের ফ্লাইট সাধারণ ব্যাপার, আর হারামের চারপাশে ব্যাগ টেনে ঘোরা নয়।",
      },
    ],
  },
};

/**
 * Which eSIM partner owns the connectivity row.
 *
 * The row is chosen by stage, but WHICH provider suits the reader depends on the
 * market they start from, because the problem is different. A reader leaving
 * Dhaka needs a Saudi data plan that accepts a Bangladeshi card. A reader leaving
 * the UK already owns a UK number their bank texts and their Nusuk login run on,
 * so the real question is whether adding a data eSIM keeps that number alive —
 * and the answer is the reason the UK row exists at all.
 *
 * ONE OFFER PER PAGE
 * ------------------
 * A page that already renders the Airalo eSIM widget must not also hand off to a
 * second eSIM provider in this panel. Those pages are excluded here by construction
 * (`pageAlreadyOffersEsimBelow`), and `scripts/test-journey-help.ts` proves the
 * exclusion list is complete against BLOG_DATA — a new Airalo-widget page fails the
 * suite instead of quietly shipping two eSIM offers.
 *
 * `isUkReaderPost` deliberately mirrors `isUkHubPost` in UkHubView (same token
 * rule, same exclusions). The test asserts the two agree for every post, so the
 * copy cannot drift into a page that the UK hub does not claim.
 */
const UK_HUB_ALLOWLIST = new Set([
  "halal-london-city-guide",
  "umrah-with-young-children-family-trip-notes",
  // Mirrors UkHubView: /uk/umrah lists this UK eSIM signal test among its 12
  // guides, so the UK hub predicate must claim it too.
  "airalo-vs-stc-makkah-esim-test",
]);

export function isUkReaderPost(slug: string | undefined): boolean {
  if (!slug || slug.includes("bangladesh-guide") || slug.includes("uk-muslim-travellers")) return false;
  if (UK_HUB_ALLOWLIST.has(slug)) return true;
  return slug.split("-").includes("uk") || slug.includes("united-kingdom");
}

/**
 * Pages whose article-level call to action IS the eSIM. On those pages the panel
 * drops its connectivity row entirely: two eSIM buttons on one page ask the
 * reader to choose a partner before they have understood the choice, which is
 * the exact failure the one-offer rule exists to prevent.
 *
 * This list is a prediction, not a second source of truth — a slug belongs here
 * if and only if its `affiliateCtaProvider` is an eSIM partner.
 * `test:journey-help` derives that set from BLOG_DATA and fails with the missing
 * or extra slug, so publishing an eSIM-CTA article cannot quietly ship two
 * offers on one page.
 */
export const ESIM_OWNED_PAGES: ReadonlySet<string> = new Set<string>([
  // Pages whose article CTA is an Airalo eSIM, derived from BLOG_DATA on
  // 29 December 2026.
  "singapore-visa-guide-bangladesh-agents",
  "dhaka-airport-outbound-immigration-checklist-noc-go",
  "hajj-registration-bangladesh-government-vs-private-package-cost",
  "saudi-stopover-visa-96-hours-bangladesh-saudia-flynas-umrah",
  "nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit",
  "ramadan-umrah-itikaf-guide-bangladesh-booking-budget",
  "bangladeshi-halal-food-guide-makkah-madinah-budget-meals",
  "cash-sar-usd-vs-dual-currency-card-dcc-fee-money-exchange-guide",
  "best-travel-esim-and-schengen-travel-insurance-bangladesh-guide",
  "hajj-2027-uk-dates-nusuk-registration-cost",
  "gbp-budget-templates-uk-bangladesh-trips",
  // The UK connectivity decision page: its own CTA is the comparison.
  "uk-umrah-esim-keep-uk-number-saudi-data",
  // UK family experience guide: its own CTA is the eSIM comparison.
  "umrah-with-young-children-family-trip-notes",
  // UK eSIM signal test: its own CTA is the IntlRoam comparison.
  "airalo-vs-stc-makkah-esim-test",
]);

export type EsimRowDecision = "airalo" | "intlroam" | null;

/**
 * Which eSIM partner owns the connectivity row — or `null` when the page already
 * has an eSIM offer of its own and the row must not exist.
 */
export function esimRowPartnerForSlug(slug: string | undefined): EsimRowDecision {
  if (slug && ESIM_OWNED_PAGES.has(slug)) return null;
  if (!slug) return "airalo";
  return isUkReaderPost(slug) ? "intlroam" : "airalo";
}

/**
 * The UK connectivity row. Written for the four fears a UK reader actually has:
 * losing the UK number their bank uses, paying for roaming they already own,
 * installing at the wrong moment on a package trip, and the reverse Dhaka leg.
 * The code is named because a discount the reader cannot read is not an offer.
 */
const UK_ESIM_ROW = {
  partner: "intlroam",
  labelEn: "Get the Saudi eSIM on your UK phone",
  labelBn: "আপনার UK ফোনে সৌদি eSIM নিন",
  reasonEn: `Keep your UK SIM in the phone: the number stays reachable for bank codes and Nusuk logins while data comes from a Saudi plan. Code ${INTLROAM_OFFER.referralCode} takes ${INTLROAM_OFFER.readerDiscount} off.`,
  reasonBn: `UK সিম ফোনেই রাখুন — ব্যাংকের কোড আর নুসুক লগইনের জন্য নম্বরটি চালু থাকে, ডেটা আসে সৌদি প্ল্যান থেকে। ${INTLROAM_OFFER.referralCode} কোডে ${INTLROAM_OFFER.readerDiscountWording.bn}।`,
} as const satisfies JourneyHelpLink;

/**
 * Retarget or remove the connectivity row for this page.
 *
 * Removing it can leave a single link (`perform` has only the transfer row left),
 * which is deliberate: the contract is a maximum of three, never a quota that
 * must be filled with a partner the page already offers.
 */
function retargetEsimRow(
  config: JourneyStageConfig,
  slug: string | undefined,
): JourneyStageConfig {
  const owner = esimRowPartnerForSlug(slug);
  const index = config.links.findIndex((link) => link.partner === "airalo");
  if (index === -1) return config;
  if (owner === null) {
    return { ...config, links: config.links.filter((link) => link.partner !== "airalo") };
  }
  if (owner === "airalo") return config;
  const links = config.links.slice();
  links[index] = UK_ESIM_ROW;
  return { ...config, links };
}

/**
 * @param slug Article slug. It never changes whether the panel appears — only
 * which eSIM provider the connectivity row points at.
 */
export function getJourneyHelp(
  stage: JourneyStage | undefined,
  slug?: string,
): JourneyStageConfig | null {
  if (!stage) return null;
  const config = JOURNEY_HELP[stage] ?? null;
  return config ? retargetEsimRow(config, slug) : null;
}
