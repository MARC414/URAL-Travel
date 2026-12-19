import { PromoCard } from "../components/PromoCard";
import { TravellerCheckNote } from "../components/TravellerCheckNote";
import { getTravellerCheck } from "../utils/travellerChecks";
import { buildShareCaption } from "../utils/shareCaption";
import {
  INLINE_CITATION_PATTERN,
  resolveCitation,
  citationAnchorId,
  CITATION_LINK_CLASS,
} from "../utils/citations";
import React from "react";

import { BLOG_DATA } from "../constants";

import { ChevronLeft, ExternalLink, Link2, ArrowRight, Lightbulb, KeyRound, TriangleAlert, Telescope } from "lucide-react";

import { ResponsiveImage } from "../components/ResponsiveImage";
import { BlogArticleHeader } from "../components/BlogArticleHeader";
import { BlogPlanningLinks, BlogPlanningHubs, BlogRelatedArticles } from "../components/BlogArticleNavigation";
import { getBlogAeoPanel, isUkAudiencePost } from "../utils/blogAeoPanel";

import { TiqetsEmbedWidget } from "../components/TiqetsEmbedWidget";

import { TravelIntelligence } from "../components/AeoInspector";

import { SITE_ORIGIN } from "../utils/localeRoutes";
import { outboundLinkRel, withSubId } from "../utils/affiliateLinks";
import { resolveOfferTokens } from "../data/klook/bangkokArticleOffers";
import { toIsoDate } from "../utils/schema";

import { getAuthorProfile } from "../data/authorProfiles";

import { getArticleRelatedPosts } from "../utils/blogPresentation";
import JourneyHelpPanel from "../components/JourneyHelpPanel";

import { getVisibleBlogFaqSection } from "../utils/blogStructuredData";
import { getBlogCoverImage as defaultGetBlogCoverImage } from "../utils/blogCoverImages";
import { getBlogAeoSnippet50Words as defaultGetBlogAeoSnippet50Words } from "../utils/blogSnippets";

import { resolveBookingCtaUrl } from "../utils/bookingCta";
import { sanitizeExpiredPromoText, PartnerLinkButton, resolvePartnerUrl, AFFILIATE_LINKS, RadicalStorageContextualCallout, MultiPartnerBlogCallout, MULTI_PARTNER_BLOG_PLACEMENTS, TravelpayoutsReferralCallout, KlookActivitiesWidget, KiwitaxiTransferWidget, AiraloEsimWidget, getAffiliateCtaButtonLabel, getBlogCtaDisclosure } from "../components/AffiliatePartners";
import { QeeqEmbed } from "../components/QeeqEmbed";
import { KlookHotelBlogCallout } from "../components/KlookHotelOffers";
import { EvisaArticleCta, EvisaBlogBanner, EvisaBlogContextLink } from "../components/EvisaPanels";
import { EVISAS_BLOG_PLACEMENTS } from "../data/evisaProgram";
import { resolveBlogAffiliateUrl } from "../utils/blogAffiliate";



type RouteViewProps = { context: Record<string, any> };



const UMRAH_GUIDE_SLUG = "umrah-hajj-guide-bangladesh-nusuk-bdt-cost";
const NUSUK_GUIDE_SLUG = "nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit";
const UMRAH_BUDGET_TABLE_MARKER = "[[UMRAH_BUDGET_TABLE]]";
const HAJJ_RESOURCE_DOWNLOAD_MARKER = "[[HAJJ_RESOURCE_DOWNLOAD]]";
const HAJJ_RESOURCE_DOWNLOAD_SLUG = "hajj-registration-bangladesh-government-vs-private-package-cost";

function formatReferenceNumber(index: number, isBengali: boolean): string {
  const number = String(index + 1);
  return isBengali
    ? number.replace(/[0-9]/g, (digit) => "০১২৩৪৫৬৭৮৯"[Number(digit)])
    : number;
}

function formatArticleDate(isoDate: string, isBengali: boolean) {

  return new Intl.DateTimeFormat(isBengali ? "bn-BD" : "en-BD", {

    day: "numeric",

    month: "short",

    year: "numeric",

    timeZone: "Asia/Dhaka",

  }).format(new Date(`${isoDate}T12:00:00+06:00`));

}

function HajjResourceDownloadCard({ isBengali }: { isBengali: boolean }) {
  return (
    <section
      className="my-5 rounded-2xl border border-emerald-300 bg-emerald-50 p-5 shadow-sm"
      aria-label={isBengali ? "হজ প্রস্তুতির ডাউনলোড" : "Hajj preparation download"}
    >
      <p className="mb-1 text-xs font-bold uppercase tracking-wide text-emerald-900">
        {isBengali ? "ডাউনলোড রিসোর্স · ইংরেজি PDF" : "Download resource · English PDF"}
      </p>
      <h2 className="ural-section-title font-serif text-lg font-bold leading-snug text-brand-navy">
        {isBengali
          ? "URAL-এর Hajj প্রস্তুতি চেকলিস্ট"
          : "URAL’s Hajj preparation checklist"}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-700">
        {isBengali
          ? "২ পৃষ্ঠার সহায়ক চেকলিস্ট। এটি URAL-এর সম্পাদনামূলক রিসোর্স—সরকারি ফর্ম নয়। মৌসুমভিত্তিক নিয়ম, দাম ও স্বাস্থ্য-নির্দেশনা hajj.gov.bd এবং সংশ্লিষ্ট সরকারি নোটিশে মিলিয়ে নিন।"
          : "A two-page planning aid. This is a URAL editorial resource, not a government form. Confirm season-specific rules, prices and health requirements against hajj.gov.bd and the relevant official notices."}
      </p>
      <a
        href="/downloads/ural-hajj-preparation-checklist-2027-en.pdf"
        download="ural-hajj-preparation-checklist-2027-en.pdf"
        className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-navy px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-emerald focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
      >
        {isBengali ? "PDF ডাউনলোড করুন" : "Download the PDF"}
      </a>
    </section>
  );
}

function UmrahBudgetTable({ isBengali }: { isBengali: boolean }) {
  return (
    <section className="my-2 space-y-3" aria-labelledby="umrah-budget-table-heading">
      <h2 id="umrah-budget-table-heading" className="ural-section-title font-serif text-lg font-bold text-brand-navy">
        {isBengali ? "১০ দিনের DIY Umrah পরিকল্পনা-হিসাব" : "10-day DIY Umrah planning estimate"}
      </h2>
      <p className="text-sm leading-relaxed text-slate-700">
        {isBengali
          ? "১৪ অক্টোবর ২০২৬-এ রাখা চারজনের পরিবারের রুম-শেয়ারের পুরোনো reference বহাল আছে; ১৯ অক্টোবর ২০২৬-এ নতুন দাম যাচাই করা হয়নি।"
          : "The family-of-four-sharing reference carried forward on 14 October 2026 is retained; it was not re-priced on 19 October 2026."}
      </p>
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="min-w-[42rem] w-full border-collapse text-left text-sm">
          <caption className="sr-only">
            {isBengali
              ? "আগের প্রকাশিত ১০ দিনের Umrah পরিকল্পনা-হিসাব ও quote তুলনার সীমাবদ্ধতা"
              : "Previously published 10-day Umrah estimate and comparison limitation"}
          </caption>
          <thead className="bg-slate-100 text-brand-navy">
            <tr>
              <th scope="col" className="border-b border-slate-200 px-4 py-3 font-semibold">
                {isBengali ? "পরিকল্পনার বিষয়" : "Planning item"}
              </th>
              <th scope="col" className="border-b border-slate-200 px-4 py-3 font-semibold">
                {isBengali ? "প্রকাশিত অঙ্ক / অবস্থা" : "Published figure / status"}
              </th>
              <th scope="col" className="border-b border-slate-200 px-4 py-3 font-semibold">
                {isBengali ? "ভিত্তি ও সীমাবদ্ধতা" : "Basis and limitation"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <th scope="row" className="px-4 py-3 font-semibold text-slate-800">
                {isBengali ? "DIY Umrah মোট (জনপ্রতি)" : "DIY Umrah total (per person)"}
              </th>
              <td className="px-4 py-3 font-semibold text-brand-navy">BDT 1,16,000–1,32,000</td>
              <td className="px-4 py-3 text-slate-700">
                {isBengali
                  ? "১০ দিন; চারজনের পরিবারের রুম-শেয়ার। আগের পরিকল্পনা-হিসাব; live quote নয়।"
                  : "10 days; family of four sharing. Inherited planning estimate, not a live quote."}
              </td>
            </tr>
            <tr>
              <th scope="row" className="px-4 py-3 font-semibold text-slate-800">
                {isBengali ? "এজেন্সি package-এর সঙ্গে তুলনা" : "Comparison with an agency package"}
              </th>
              <td className="px-4 py-3 text-slate-700">
                {isBengali ? "একই ভিত্তির quote পাওয়া যায়নি" : "No matched quote captured"}
              </td>
              <td className="px-4 py-3 text-slate-700">
                {isBengali
                  ? "একই তারিখ, সময়কাল, room occupancy, flight ও অন্তর্ভুক্ত সেবা ধরে itemized quote ছাড়া সাশ্রয় অনুমান করা যাবে না।"
                  : "Do not infer savings without an itemized quote on the same dates, duration, room occupancy, flight and inclusions."}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}


/**
 * Markdown tables in a blog body.
 *
 * Every block used to render as a paragraph, so authored pipe tables reached
 * readers as literal `| Item | Source |` text. A real <table> is what the
 * content standard requires (and what AI extractors can read as rows).
 */
const MD_TABLE_SEPARATOR = /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?$/;

function parseMarkdownTableBlock(block: string): { header: string[]; rows: string[][] } | null {
  const lines = block
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (lines.length < 2) return null;
  if (!lines.every((line) => line.startsWith("|"))) return null;
  if (!MD_TABLE_SEPARATOR.test(lines[1])) return null;
  const cells = (line: string) =>
    line
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((cell) => cell.trim());
  const [header, , ...rest] = lines;
  return { header: cells(header), rows: rest.map(cells) };
}

export default function BlogPostRouteView({ context }: RouteViewProps) {

  const { AuthorBioCard, blogBodies, getBlogAeoSnippet50Words = defaultGetBlogAeoSnippet50Words, getBlogCoverImage = defaultGetBlogCoverImage, getLocalizedRouteHref, isBn, isLanding, lang, localizedBlogs, localizedHajjFaqs, navigateTo, parameterId, section, setAffiliateToast } = context;

  return (

          <div className="space-y-8 animate-fade-in">

            {(() => {

              const activePost = localizedBlogs.find((p) => p.slug === parameterId) || localizedBlogs[0];

              const affiliateCtaHref = resolveBlogAffiliateUrl(activePost.affiliateCTA, {
                slug: activePost.slug,
                locale: isBn ? "bn" : "en",
              });
              const evisaPlacement = EVISAS_BLOG_PLACEMENTS[activePost.slug];

              const isCoxsBazarFlightGuide =
                activePost.slug === "kathmandu-to-coxs-bazar-flights-route-status-booking";

              const canonicalPost = BLOG_DATA.find((post) => post.slug === activePost.slug);

              const updatedAt = canonicalPost?.updatedAt || activePost.updatedAt;
              const updatedDateLabel = updatedAt ? formatArticleDate(updatedAt, isBn) : null;

              // Body text: Bengali posts carry it inline in BLOG_DATA, English posts

              // get it from the lazily loaded ./data/blogContent module (see the

              // effect near the top of the component). Empty until that module

              // resolves — the placeholder above covers that window.

              const articleBody = activePost.content ?? blogBodies?.[activePost.slug] ?? "";

              const articleBlocks = articleBody

                ? resolveOfferTokens(sanitizeExpiredPromoText(articleBody), isBn ? "bn" : "en").split("\n\n")

                : [];

              const isStandaloneHeading = (block: string) => {

                const trimmed = block.trim();

                if (trimmed.split("\n").length > 1) return false;

                return (

                  /^([0-9]+|[০-৯]+)\.\s+/.test(trimmed) ||

                  /^(Step|Option|Tier|Zone|Route|Phase|Tip|Rule|Pathway|Scenario|ধাপ|অপশন|রুট|টিপস|নিয়ম|জোন|দৃশ্যপট)\s+/i.test(trimmed) ||

                  (trimmed.endsWith(":") && trimmed.length < 125) ||

                  (trimmed.length < 125 && /^[A-Z0-9&/ .,'’()–—-]+$/.test(trimmed))

                );

              };

              const canPlaceContextualCalloutAfter = (block: string, blockIndex: number) => {

                const trimmed = block.trim();

                return Boolean(

                  trimmed &&

                    trimmed !== "[[figure]]" &&

                    !activePost.callouts?.some((callout) => callout.blockIdx === blockIndex) &&

                    !getVisibleBlogFaqSection(activePost.slug, trimmed, isBn ? "bn" : "en") &&

                    !isStandaloneHeading(trimmed)

                );

              };

              const calloutTargetIndex = Math.max(

                Math.min(4, Math.max(0, articleBlocks.length - 1)),

                Math.floor(articleBlocks.length * 0.4)

              );

              const laterCalloutIndex = articleBlocks.findIndex(

                (block, blockIndex) =>

                  blockIndex >= calloutTargetIndex &&

                  canPlaceContextualCalloutAfter(block, blockIndex)

              );

              const contextualLinkInsertionIndex =

                laterCalloutIndex >= 0

                  ? laterCalloutIndex

                  : articleBlocks.findIndex(canPlaceContextualCalloutAfter);

              const canonicalAuthorRaw =

                BLOG_DATA.find((post) => post.slug === activePost.slug)?.author ||

                activePost.author;

              const activeCoverImg = getBlogCoverImage(activePost.slug);

              const aeoPanel = getBlogAeoPanel(activePost.slug);

              const isUkAudience = isUkAudiencePost(activePost.slug);

              const relatedPosts = getArticleRelatedPosts(activePost.slug, BLOG_DATA, localizedBlogs);



              // First-Occurrence Semantic Contextual Internal Linker (Nathan Gotch / Koray Tugberk Silo Rule)

              // Ensures each target URL is linked at most ONCE inside the article body (no spammy duplicate links, no self-links)

              const usedInternalPaths = new Set<string>();

              const currentBlogPath = `/blog/${activePost.slug}`;



              const CONTEXTUAL_INTERNAL_LINK_RULES: { pattern: RegExp; path: string; title: string }[] = [

                {

                  pattern: /(?:Nepal itinerary guide for Bangladeshi travelers|বাংলাদেশি ভ্রমণকারীদের জন্য নেপাল itinerary গাইড)/i,

                  path: "/blog/nepal-pokhara-itinerary-bangladesh",

                  title: "Nepal itinerary for Bangladeshi travelers (the reverse direction)",

                },

                {

                  pattern: /(?:Compare live international fares|লাইভ ফ্লাইট ভাড়া তুলনা করুন)/i,

                  path: "/flights",

                  title: "Search live flight options and compare fares",

                },


                {

                  pattern: /\b(Nusuk App|Nusuk portal|Rawdah Shareef permit|Riyazul Jannah|রিয়াজুল জান্নাত|Nusuk অ্যাপ)\b/i,

                  path: "/blog/nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit",

                  title: "Nusuk App & Rawdah Shareef Permit Step-by-Step Guide",

                },

                {

                  pattern: /\b(96-Hour Saudi Stopover Visa|Saudi Stopover Visa|৯৬ ঘণ্টার Saudi Stopover Visa|স্টপওভার ভিসা)\b/i,

                  path: "/blog/saudi-stopover-visa-96-hours-bangladesh-saudia-flynas-umrah",

                  title: "96-Hour Saudi Stopover Visa Guide for Bangladeshis",

                },

                {

                  pattern: /\b(Haramain Bullet Train|Haramain High-Speed Train|Jabal Omar|Mahbas Al Jin|হারামাইন বুলেট ট্রেন)\b/i,

                  path: "/blog/makkah-madinah-hotel-zones-haramain-train-guide-bangladesh",

                  title: "Makkah & Madinah Hotel Zones & Haramain Bullet Train Guide",

                },

                {

                  pattern: /\b(Open-Jaw|Multi-City ticket|মাল্টি-সিটি টিকিট|Open-Jaw Flight)\b/i,

                  path: "/blog/dhaka-to-jeddah-madinah-open-jaw-flight-strategy-biman-saudia",

                  title: "Dhaka to Jeddah & Madinah Open-Jaw Flight Strategy",

                },

                {

                  pattern: /\b(Dual-Currency Card|passport dollar endorsement|\$18,000 annual travel quota|\$12,000 annual travel quota|ডুয়াল-কারেন্সি কার্ড|ডলার এনডোর্সমেন্ট)\b/i,

                  path: "/blog/dual-currency-card-endorsement-bangladesh",

                  title: "Dual-Currency Card & $18,000 Passport Endorsement Guide",

                },

                {

                  pattern: /\\b(elderly parents|wheelchair assistance|electric cart|golf cart|বয়স্ক মা-বাবা|ইলেকট্রিক কার্ট|গলফ কার্ট)\\b/i,

                  path: "/blog/umrah-with-elderly-parents-bangladesh-wheelchair-medical-guide",

                  title: "Performing Umrah with Elderly Parents from Bangladesh",

                },

                {

                  pattern: /\b(Ladies' Gates 25–29|Northern Gates 25 to 29|without a male Mahram|মাহরাম ছাড়া)\b/i,

                  path: "/blog/umrah-rules-for-women-bangladesh-mahram-visa-ladies-gates",

                  title: "Umrah Rules for Bangladeshi Women & Ladies' Gates 25–29",

                },

                {

                  pattern: /\b(Miqat Qarn al-Manazil|wear Ihram|ইহরাম বাঁধার নিয়ম|মিকাত)\b/i,

                  path: "/blog/wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules",

                  title: "Wearing Ihram from Dhaka Airport vs. Transit Flight Miqat Guide",

                },

                {

                  pattern: /\b(5-liter sealed Zamzam|Zamzam carton|Ajwa dates|জমজম বক্স|আজওয়া খেজুর)\b/i,

                  path: "/blog/official-zamzam-water-dates-gold-customs-rules-jeddah-dhaka-airport",

                  title: "Official Zamzam Water, Dates & Gold Customs Rules",

                },

                {

                  pattern: /\b(Masjid Quba|Mount Uhud|Taif day trip|Hira Cultural District|মসজিদে কুবা|তায়েফ ডে-ট্রিপ)\b/i,

                  path: "/blog/makkah-madinah-badr-taif-historical-ziyarah-taxi-guide",

                  title: "Complete Makkah, Madinah, Badr & Taif Ziyarah Guide",

                },

                {

                  pattern: /\b(Sheikh Zayed Grand Mosque|Qasr Al Watan|শেখ জায়েদ গ্র্যান্ড মসজিদ)\b/i,

                  path: "/blog/abu-dhabi-sheikh-zayed-mosque-day-trip-from-dubai-guide",

                  title: "Abu Dhabi Sheikh Zayed Mosque & Qasr Al Watan Day Trip Guide",

                },

                {

                  pattern: /\b(Putrajaya Pink Mosque|Masjid Putra|Islamic Arts Museum Malaysia|পুত্রজায়া পিঙ্ক মসজিদ)\b/i,

                  path: "/blog/malaysia-islamic-heritage-putrajaya-halal-family-tour-guide",

                  title: "Malaysia Islamic Heritage & Putrajaya Halal Family Guide",

                },

                {

                  pattern: /\b(Skip-the-Line|Louvre Museum|Colosseum|স্কিপ-দ্য-লাইন)\b/i,

                  path: "/blog/europe-uk-usa-sightseeing-skip-the-line-passes-bangladesh-guide",

                  title: "Europe, UK & USA Sightseeing Skip-the-Line & Stopover Umrah Guide",

                },

                {

                  pattern: /\b(Islamic Dual-Currency|Shariah-Compliant|Khidmah Card|Riba-Free|ইসলামিক ডুয়াল-কারেন্সি|শরীয়াহ-সম্মত)\b/i,

                  path: "/blog/shariah-compliant-islamic-dual-currency-cards-bangladesh-umrah",

                  title: "Best Shariah-Compliant Islamic Dual-Currency Cards in Bangladesh",

                },

                {

                  pattern: /\b(RFCD Account|Resident Foreign Currency Deposit|\$300 single-transaction|RFCD একাউন্ট|\$300 ক্যাপ)\b/i,

                  path: "/blog/rfcd-account-vs-travel-quota-bangladesh-300-dollar-limit-fix",

                  title: "RFCD Account vs. Travel Quota (the $300 online-payment rule)",

                },

                

                {

                  pattern: /\b(Dynamic Currency Conversion|5% DCC|SuperRich|ডাবল কনভার্সন|DCC চার্জ)\b/i,

                  path: "/blog/cash-sar-usd-vs-dual-currency-card-dcc-fee-money-exchange-guide",

                  title: "Cash SAR / USD vs. Dual-Currency Card & Avoiding 5% DCC Fees",

                },

                {

                  pattern: /\b(thaievisa\.go\.th|Thailand e-Visa|Thailand Tourist Visa|থাইল্যান্ড ই-ভিসা)\b/i,

                  path: "/blog/thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide",

                  title: "Thailand Official e-Visa Guide from Bangladesh (thaievisa.go.th)",

                },

                {

                  pattern: /\b(Malaysia Digital Arrival Card|MDAC|malaysiavisa\.imi\.gov\.my|মালয়েশিয়া ই-ভিসা)\b/i,

                  path: "/blog/malaysia-evisa-mdac-arrival-card-guide-bangladesh-klia-immigration",

                  title: "Malaysia Online e-Visa & Free MDAC Arrival Card Guide",

                },

                {

                  pattern: /\b(Form V39A|Letter of Introduction|Authorized Visa Agent|সিঙ্গাপুর ভিসা)\b/i,

                  path: "/blog/singapore-visa-guide-bangladesh-agents",

                  title: "Singapore Tourist Visa Guide from Bangladesh (LOI Form V39A)",

                },

                {

                  pattern: /\b(Travel History Ladder|Fresh Passport|blank passport|নতুন পাসপোর্টে|ট্রাভেল হিস্ট্রি)\b/i,

                  path: "/blog/fresh-bangladeshi-passport-travel-history-ladder-nepal-maldives-malaysia",

                  title: "First International Trip on a Fresh Bangladeshi Passport (3-Step Ladder)",

                },

                {

                  pattern: /\b(SimplyGo|Mustafa Centre|Gardens by the Bay|Sentosa|সিঙ্গাপুর MRT)\b/i,

                  path: "/blog/singapore-4-day-budget-itinerary-mrt-simplygo-mustafa-halal-guide",

                  title: "Singapore 4-Day Budget Itinerary from Dhaka (MRT SimplyGo & Halal Food)",

                },

                {

                  pattern: /\b(Bumrungrad|Bangkok Hospital|Samitivej|Medical Check-Up|বামরুনগ্রাদ|মেডিকেল ভিসা)\b/i,

                  path: "/blog/bumrungrad-bangkok-hospital-medical-checkup-visa-guide-bangladesh",

                  title: "Bangkok Medical Check-Up & Hospital Guide from Bangladesh (Bumrungrad & Bangkok Hospital)",

                },

                {

                  pattern: /\b(Airalo|Travel eSIM|Schengen Travel Insurance|ট্রাভেল ই-সিম|ট্রাভেল ইন্স্যুরেন্স)\b/i,

                  path: "/blog/best-travel-esim-and-schengen-travel-insurance-bangladesh-guide",

                  title: "Best Travel eSIM (Airalo) & Overseas Medical Insurance from Bangladesh",

                },

                {

                  pattern: /\b(Sri Lanka ETA|Nine Arch Bridge|Nuwara Eliya|শ্রীলঙ্কা ভ্রমণ|শ্রীলঙ্কা ভিসা)\b/i,

                  path: "/blog/sri-lanka-maldives-combo-tour-from-bangladesh-eta-bdt-cost",

                  title: "Sri Lanka 6-Day Budget Tour from Bangladesh (ETA Visa, Kandy & Ella Train)",

                },

                {

                  pattern: /\b(epassport\.gov\.bd|e-Passport Renewal|Super Express Passport|ই-পাসপোর্ট রিনিউ|৬৪ পৃষ্ঠার পাসপোর্ট)\b/i,

                  path: "/blog/bangladesh-epassport-application-renewal-64-districts-fee-guide",

                  title: "Bangladesh e-Passport Application & Urgent Renewal Guide (All 64 Districts)",

                },

                {

                  pattern: /\b(AirHelp|EC 261\/2004|PIR Report|Flight Delay Compensation|ফ্লাইট ডিলে ক্ষতিপূরণ)\b/i,

                  path: "/blog/flight-delay-cancellation-lost-baggage-compensation-bangladesh-airhelp",

                  title: "Flight Delay, Cancellation & Lost Baggage Compensation Guide for Bangladeshis",

                },

                {

                  pattern: /\b(Biman vs\.? Saudia|46kg Baggage|২x২৩ কেজি|বিমান বনাম সৌদিয়া)\b/i,

                  path: "/blog/top-airlines-from-dhaka-baggage-rules-biman-saudia-emirates-qatar-us-bangla",

                  title: "Best Airlines Flying from Dhaka Compared (Biman, Saudia, Emirates, Qatar & Baggage Rules)",

                },

                {

                  pattern: /\b(Dhaka Airport emigration|NOC|Government Order|ইমিগ্রেশন)\b/i,

                  path: "/blog/dhaka-airport-outbound-immigration-checklist-noc-go",

                  title: "Dhaka Airport Outbound Immigration Checklist (NOC & GO Rules)",

                },

                {

                  pattern: /\b(DIY Umrah|10-day DIY Umrah|নিজে নিজে ওমরাহ)\b/i,

                  path: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost",

                  title: "DIY Umrah & Hajj Preparation from Bangladesh (10-Day BDT Budget)",

                },

              ];



              const injectContextualInternalLink = (textSegment: string, keyPrefix: string): React.ReactNode => {

                if (usedInternalPaths.size >= 6) return textSegment;

                for (const rule of CONTEXTUAL_INTERNAL_LINK_RULES) {

                  if (rule.path === currentBlogPath || usedInternalPaths.has(rule.path)) continue;

                  const match = rule.pattern.exec(textSegment);

                  if (match && match.index !== undefined) {

                    const matchedWord = match[0];

                    const before = textSegment.slice(0, match.index);

                    const after = textSegment.slice(match.index + matchedWord.length);

                    usedInternalPaths.add(rule.path);

                    return (

                      <React.Fragment key={keyPrefix}>

                        {before}

                        <a

                          href={getLocalizedRouteHref(rule.path)}

                          title={rule.title}

                          onClick={(e) => {

                            e.preventDefault();

                            navigateTo(rule.path);

                          }}

                          className="text-brand-navy font-semibold underline decoration-[#D4941A] decoration-2 underline-offset-3 hover:text-brand-emerald transition-colors cursor-pointer"

                        >

                          {matchedWord}

                        </a>

                        {after}

                      </React.Fragment>

                    );

                  }

                }

                return textSegment;

              };



              const renderFormattedText = (rawText: string) => {

                const renderInlineLinks = (text: string, keyPrefix: string): React.ReactNode => {
                  // Inline `[1]` citation markers jump to the sources block. Split on
                  // them first, then run the markdown-link pass on each remaining
                  // segment, because `[1]` and `[text](url)` share the same opening
                  // bracket and would otherwise compete for the same characters.
                  // The shared pattern carries the `(?!\()` guard that keeps a
                  // numbered markdown link out of this pass.
                  const citationParts: React.ReactNode[] = [];
                  let citationCursor = 0;
                  let citationMatch: RegExpExecArray | null;
                  let citationIndex = 0;
                  INLINE_CITATION_PATTERN.lastIndex = 0;
                  while ((citationMatch = INLINE_CITATION_PATTERN.exec(text)) !== null) {
                    const resolved = resolveCitation(citationMatch[1], activePost.references?.length ?? 0);
                    if (resolved === null) continue;
                    if (citationMatch.index > citationCursor) {
                      citationParts.push(
                        <React.Fragment key={`${keyPrefix}-cite-before-${citationIndex}`}>
                          {renderInlineMarkdownLinks(text.slice(citationCursor, citationMatch.index), `${keyPrefix}-cite-pre-${citationIndex}`)}
                        </React.Fragment>
                      );
                    }
                    citationParts.push(
                      <a
                        key={`${keyPrefix}-cite-${citationIndex}`}
                        href={`#${citationAnchorId(resolved)}`}
                        className={`${CITATION_LINK_CLASS} cursor-pointer`}
                      >
                        [{citationMatch[1]}]
                      </a>
                    );
                    citationCursor = citationMatch.index + citationMatch[0].length;
                    citationIndex += 1;
                  }
                  if (!citationIndex) return renderInlineMarkdownLinks(text, keyPrefix);
                  if (citationCursor < text.length) {
                    citationParts.push(
                      <React.Fragment key={`${keyPrefix}-cite-after`}>
                        {renderInlineMarkdownLinks(text.slice(citationCursor), `${keyPrefix}-cite-post`)}
                      </React.Fragment>
                    );
                  }
                  return <React.Fragment key={`${keyPrefix}-cites`}>{citationParts}</React.Fragment>;
                };

                const renderInlineMarkdownLinks = (text: string, keyPrefix: string): React.ReactNode => {
                  // House content links internal routes relatively (`/blog/…`, `/umrah`).
                  // Those must render as locale-aware in-app anchors — not raw markdown
                  // text (the old `https://`-only pattern never matched them) and not
                  // external `target="_blank"` hops. Absolute `https://` URLs stay external.
                  const pattern = /\[([^\]]+)\]\((https:\/\/[^\s)]+|\/[^\s)]+)\)/g;
                  const nodes: React.ReactNode[] = [];
                  let cursor = 0;
                  let match: RegExpExecArray | null;
                  let index = 0;
                  while ((match = pattern.exec(text)) !== null) {
                    if (match.index > cursor) nodes.push(injectContextualInternalLink(text.slice(cursor, match.index), `${keyPrefix}-before-${index}`));
                    const target = match[2];
                    if (target.startsWith("/")) {
                      const pathKey = target.split(/[?#]/, 1)[0];
                      if (pathKey !== currentBlogPath) usedInternalPaths.add(pathKey);
                      nodes.push(<a key={`${keyPrefix}-link-${index}`} href={getLocalizedRouteHref(target)} onClick={(e) => { e.preventDefault(); navigateTo(target); }} className="text-brand-navy font-semibold underline decoration-[#D4941A] decoration-2 underline-offset-3 hover:text-brand-emerald transition-colors cursor-pointer">{match[1]}</a>);
                    } else {
                      nodes.push(<a key={`${keyPrefix}-link-${index}`} href={target} target="_blank" rel={outboundLinkRel(target)} className="text-brand-navy font-semibold underline decoration-[#D4941A] decoration-2 underline-offset-3 hover:text-brand-emerald transition-colors">{match[1]}</a>);
                    }
                    cursor = match.index + match[0].length;
                    index += 1;
                  }
                  if (!index) return injectContextualInternalLink(text, keyPrefix);
                  if (cursor < text.length) nodes.push(injectContextualInternalLink(text.slice(cursor), `${keyPrefix}-after`));
                  return <React.Fragment key={keyPrefix}>{nodes}</React.Fragment>;
                };

                const parts = rawText.split(/(\*\*[^*]+\*\*)/g);

                return parts.map((part, pIdx) => {

                  if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {

                    const boldInner = part.slice(2, -2);

                    return (

                      <strong key={pIdx} className="font-semibold text-brand-navy">

                        {renderInlineLinks(boldInner, `bold-${pIdx}`)}

                      </strong>

                    );

                  }

                  return <React.Fragment key={pIdx}>{renderInlineLinks(part, `txt-${pIdx}`)}</React.Fragment>;

                });

              };


              const hasArticleSpecificSources = Boolean(activePost.references?.length);

              const officialGovSources = hasArticleSpecificSources

                ? activePost.references.map((reference) => ({

                    name: isBn ? (reference.nameBn || reference.name) : reference.name,

                    url: reference.url,

                  }))

                : activePost.category === "Hajj & Umrah" || activePost.category === "Ziyarah & Stopovers"

                  ? [

                      {

                        name: isBn ? "ধর্ম মন্ত্রণালয় বাংলাদেশ (hajj.gov.bd)" : "BD Ministry of Religious Affairs (hajj.gov.bd)",

                        url: "https://www.hajj.gov.bd",

                      },

                      {

                        name: isBn ? "অফিশিয়াল Nusuk পোর্টাল (nusuk.sa)" : "Official Saudi Nusuk Portal (nusuk.sa)",

                        url: "https://www.nusuk.sa",

                      },

                      {

                        name: isBn ? "সৌদি হজ ও ওমরাহ মন্ত্রণালয় (haj.gov.sa)" : "Saudi Ministry of Hajj & Umrah (haj.gov.sa)",

                        url: "https://www.haj.gov.sa",

                      },

                      {

                        name: isBn ? "সৌদি ই-ভিসা পোর্টাল (ksavisa.sa)" : "Saudi Unified Visa Platform (ksavisa.sa)",

                        url: "https://ksavisa.sa",

                      },

                      {

                        name: isBn ? "হারামাইন বুলেট ট্রেন (sar.hhr.sa)" : "Haramain High-Speed Railway (sar.hhr.sa)",

                        url: "https://sar.hhr.sa",

                      },

                      {

                        name: isBn ? "UAE পোর্টাল (u.ae) ও JAKIM (islam.gov.my)" : "UAE Official Portal (u.ae) & Malaysia JAKIM (islam.gov.my)",

                        url: "https://u.ae",

                      },

                    ]

                  : [

                      {

                        name: isBn ? "বাংলাদেশ ই-পাসপোর্ট পোর্টাল (epassport.gov.bd)" : "BD e-Passport Portal (epassport.gov.bd)",

                        url: "https://www.epassport.gov.bd",

                      },

                      {

                        name: isBn ? "বাংলাদেশ ব্যাংক ট্রাভেল কোটা (bb.org.bd)" : "Bangladesh Bank FX Rules (bb.org.bd)",

                        url: "https://www.bb.org.bd",

                      },

                      {

                        name: isBn ? "জাতীয় রাজস্ব বোর্ড কাস্টমস (nbr.gov.bd)" : "Bangladesh Customs NBR (nbr.gov.bd)",

                        url: "https://nbr.gov.bd",

                      },

                      {

                        name: isBn ? "থাইল্যান্ড ই-ভিসা (thaievisa.go.th)" : "Official Thai e-Visa (thaievisa.go.th)",

                        url: "https://www.thaievisa.go.th",

                      },

                      {

                        name: isBn ? "মালয়েশিয়া ই-ভিসা ও MDAC (imi.gov.my)" : "Malaysia Immigration & MDAC (imi.gov.my)",

                        url: "https://malaysiavisa.imi.gov.my",

                      },

                      {

                        name: isBn ? "সিঙ্গাপুর ICA (ica.gov.sg)" : "Singapore ICA Portal (ica.gov.sg)",

                        url: "https://www.ica.gov.sg",

                      },

                    ];



              return (

                <>

                  {/* Keep the breadcrumb trail and the blog-index link in one compact row. */}
                  <nav
                    data-blog-breadcrumb
                    aria-label={isBn ? "ব্রেডক্রাম্ব" : "Breadcrumb"}
                    className="-mt-10 sm:-mt-12 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-slate-200 py-3"
                  >
                    <ol className="flex min-w-0 flex-1 flex-wrap items-center gap-x-1.5 text-xs text-slate-600">
                      <li>
                        <a
                          data-blog-breadcrumb-item
                          href={getLocalizedRouteHref("/")}
                          onClick={(e) => { e.preventDefault(); navigateTo("/"); }}
                          className="whitespace-nowrap hover:text-brand-navy transition-colors"
                        >
                          {isBn ? "হোম" : "Home"}
                        </a>
                      </li>
                      <li aria-hidden="true" className="text-slate-300 select-none">/</li>
                      <li>
                        <a
                          data-blog-breadcrumb-item
                          href={getLocalizedRouteHref("/blog")}
                          onClick={(e) => { e.preventDefault(); navigateTo("/blog"); }}
                          className="whitespace-nowrap hover:text-brand-navy transition-colors"
                        >
                          {isBn ? "ট্রাভেল গাইড" : "Travel Guides"}
                        </a>
                      </li>
                      <li aria-hidden="true" className="text-slate-300 select-none">/</li>
                      <li className="min-w-0 max-w-[5.5rem] sm:max-w-[24rem]">
                        <span
                          data-blog-breadcrumb-item
                          aria-current="page"
                          title={activePost.title}
                          className="block truncate whitespace-nowrap text-slate-700"
                        >
                          {activePost.title}
                        </span>
                      </li>
                    </ol>
                    <a
                      href={getLocalizedRouteHref("/blog")}
                      onClick={(e) => { e.preventDefault(); navigateTo("/blog"); }}
                      className="inline-flex shrink-0 items-center whitespace-nowrap text-xs font-semibold text-brand-navy hover:text-slate-900 transition-colors"
                    >
                      {isBn
                        ? "সব গাইড →"
                        : "All guides →"}
                    </a>
                  </nav>

                  {/* Main Article 2-Column Layout (Content + Sticky Trip Planner Sidebar) */}

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Left Column: Full Article Content (8 Cols) with Dark H1 / H2 / H3 Hierarchy */}

                    <article className="lg:col-span-8 space-y-7 bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs">

                      <BlogArticleHeader
                        post={activePost}
                        canonicalPost={canonicalPost || activePost}
                        locale={isBn ? "bn" : "en"}
                        coverImage={activeCoverImg}
                      />



                      {/* Full Long-Form Verified Guide Content with Dark H2 (24px–26px), Dark H3 (19px–21px) & 16px Body */}

                      <div className="mx-auto w-full max-w-[68ch] text-slate-800 leading-[1.8] space-y-6 text-[16px] sm:text-[17px] font-sans">

                        {!articleBody && (

                          // The body module is a separate chunk. On a cold article load it is

                          // already being fetched (prerender injects a modulepreload for blog

                          // routes), so this placeholder is normally invisible; it exists so a

                          // slow connection never renders an empty article.

                          <div className="space-y-4" aria-hidden="true" data-blog-body-placeholder>

                            {[0, 1, 2, 3, 4].map((i) => (

                              <div

                                key={i}

                                className={`h-4 rounded bg-slate-200 ${i % 3 === 2 ? "w-2/3" : "w-full"}`}

                              />

                            ))}

                            <span className="sr-only">

                              {isBn ? "গাইড লোড হচ্ছে…" : "Loading the guide…"}

                            </span>

                          </div>

                        )}

                        {articleBody && articleBlocks.map((block, bIdx) => {

                          const trimmed = block.trim();

                          if (!trimmed) return null;

                          const markdownTable = parseMarkdownTableBlock(trimmed);
                          if (markdownTable) {
                            const [head, ...bodyRows] = [markdownTable.header, ...markdownTable.rows];
                            return (
                              <div
                                key={bIdx}
                                className="my-6 overflow-x-auto rounded-xl border border-slate-200"
                              >
                                <table className="min-w-[36rem] w-full border-collapse text-left text-sm">
                                  <thead className="bg-slate-100 text-brand-navy">
                                    <tr>
                                      {head.map((cell, cellIndex) => (
                                        <th
                                          key={`th-${cellIndex}`}
                                          scope="col"
                                          className="border-b border-slate-200 px-4 py-3 align-top font-semibold"
                                        >
                                          {renderFormattedText(cell)}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {bodyRows.map((row, rowIndex) => (
                                      <tr key={`tr-${rowIndex}`} className="border-b border-slate-100 last:border-0">
                                        {row.map((cell, cellIndex) =>
                                          cellIndex === 0 ? (
                                            <th
                                              key={`rh-${cellIndex}`}
                                              scope="row"
                                              className="px-4 py-3 align-top font-semibold text-slate-800"
                                            >
                                              {renderFormattedText(cell)}
                                            </th>
                                          ) : (
                                            <td
                                              key={`td-${cellIndex}`}
                                              className="px-4 py-3 align-top text-slate-700"
                                            >
                                              {renderFormattedText(cell)}
                                            </td>
                                          )
                                        )}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            );
                          }

                          if (
                            trimmed === UMRAH_BUDGET_TABLE_MARKER &&
                            activePost.slug === UMRAH_GUIDE_SLUG
                          ) {
                            return <UmrahBudgetTable key={bIdx} isBengali={isBn} />;
                          }

                          if (
                            trimmed === HAJJ_RESOURCE_DOWNLOAD_MARKER &&
                            activePost.slug === HAJJ_RESOURCE_DOWNLOAD_SLUG
                          ) {
                            return <HajjResourceDownloadCard key={bIdx} isBengali={isBn} />;
                          }



                          if (getTravellerCheck(trimmed)) {
                            return <TravellerCheckNote key={bIdx} paragraph={trimmed} />;
                          }

                          // In-article editorial figure (opt-in via post.inlineFigure)

                          if (trimmed === "[[figure]]") {

                            const fig = activePost.inlineFigure;

                            if (!fig) return null;

                            return (

                              <figure key={bIdx} className="my-6">

                                <ResponsiveImage

                                  src={fig.imageSrc}

                                  alt={isBn ? fig.altBn : fig.altEn}

                                  sizes="(max-width: 767px) 100vw, 840px"

                                  className="w-full h-auto rounded-2xl"

                                  loading="lazy"

                                />

                                <figcaption className="mt-2 text-xs text-slate-500 leading-relaxed">

                                  {isBn ? fig.captionBn : fig.captionEn}

                                </figcaption>

                              </figure>

                            );

                          }



                          const faqSection = getVisibleBlogFaqSection(

                            activePost.slug,

                            trimmed,

                            isBn ? "bn" : "en"

                          );

                          if (faqSection) {

                            return (

                              <section

                                key={bIdx}

                                aria-labelledby="blog-article-faq-heading"

                                className="space-y-4 pt-5"

                              >

                                <h2

                                  id="blog-article-faq-heading"

                                  className="ural-section-title font-serif text-[22px] sm:text-[26px] font-bold text-brand-navy leading-[1.3] pb-2 border-b border-slate-200"

                                >

                                  {faqSection.heading}

                                </h2>

                                <div className="space-y-4">

                                  {faqSection.questions.map((faq, faqIdx) => (

                                    <div key={faqIdx} className="space-y-1.5">

                                      <h3 className="ural-card-title font-serif font-semibold text-brand-navy leading-[1.5]">

                                        {faq.question}

                                      </h3>

                                      <p className="leading-[1.8] text-slate-800">

                                        {faq.answer}

                                      </p>

                                    </div>

                                  ))}

                                </div>

                              </section>

                            );

                          }



                          // In-article callout box — matches any callout whose blockIdx lands on this paragraph

                          {

                            const callout = activePost.callouts?.find((c) => c.blockIdx === bIdx);

                            if (callout) {

                              const styles = {

                                "pro-tip": { wrapper: "bg-emerald-50 border border-emerald-300", Icon: Lightbulb, label: isBn ? "প্রো টিপ" : "Pro Tip", labelCls: "text-emerald-800", bodyCls: "text-emerald-900" },

                                "key-fact": { wrapper: "bg-sky-50 border border-sky-300", Icon: KeyRound, label: isBn ? "মূল তথ্য" : "Key Fact",  labelCls: "text-sky-800",    bodyCls: "text-sky-900" },

                                warning:     { wrapper: "bg-amber-50 border border-amber-300", Icon: TriangleAlert, label: isBn ? "সতর্কতা" : "Heads Up",   labelCls: "text-amber-800",  bodyCls: "text-amber-900" },

                                insider:    { wrapper: "bg-violet-50 border border-violet-300", Icon: Telescope, label: isBn ? "ইনসাইডার তথ্য" : "Insider Insight", labelCls: "text-violet-800", bodyCls: "text-violet-900" },

                              }[callout.type];

                              return (

                                <div

                                  key={`callout-${bIdx}`}

                                  role="note"

                                  className={`my-6 rounded-2xl ${styles.wrapper} p-5`}

                                >

                                  <div className={`flex items-center gap-2 mb-2 text-sm font-bold ${styles.labelCls}`}>

                                    <styles.Icon size={14} aria-hidden="true" className="shrink-0" />

                                    <span>{styles.label}</span>

                                  </div>

                                  <p className={`text-base leading-[1.75] ${styles.bodyCls}`}>{callout.text}</p>

                                  {callout.note && (

                                    <p className={`mt-2 text-sm leading-relaxed opacity-70 ${styles.bodyCls}`}>

                                      {callout.note}

                                    </p>

                                  )}

                                </div>

                              );

                            }

                          }



                          // Standalone markdown image: ![alt](src) or ![alt](src "caption")
                          {
                            const mdImageMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/);
                            if (mdImageMatch) {
                              const [, altText, src, caption] = mdImageMatch;
                              const safeSrc = src.trim();
                              const isAllowedSrc = safeSrc.startsWith("/") || safeSrc.startsWith("https://");
                              if (isAllowedSrc) {
                                return (
                                  <figure key={bIdx} className="my-6">
                                    <img
                                      src={safeSrc}
                                      alt={altText}
                                      loading="lazy"
                                      decoding="async"
                                      className="w-full h-auto rounded-2xl border border-slate-200"
                                    />
                                    {caption ? (
                                      <figcaption className="mt-2 text-xs text-slate-500 leading-relaxed">
                                        {caption}
                                      </figcaption>
                                    ) : null}
                                  </figure>
                                );
                              }
                            }
                          }

                          // Explicit Markdown headings preserve the author-defined outline.
                          // H1 is the page title; article sections are H2 and nested topics are H3.
                          if (/^##\s+/.test(trimmed) && trimmed.length < 200 && !trimmed.includes("\n")) {
                            return (
                              <h2
                                key={bIdx}
                                className="ural-section-title font-serif text-[22px] sm:text-[26px] font-bold text-brand-navy leading-[1.3] pt-5 pb-2 border-b border-slate-200"
                              >
                                {renderFormattedText(trimmed.replace(/^##\s+/, ""))}
                              </h2>
                            );
                          }

                          if (/^###\s+/.test(trimmed) && trimmed.length < 180 && !trimmed.includes("\n")) {
                            return (
                              <h3
                                key={bIdx}
                                className="ural-card-title font-serif text-[18px] sm:text-[21px] font-bold text-brand-navy leading-[1.35] pt-3"
                              >
                                {renderFormattedText(trimmed.replace(/^###\s+/, ""))}
                              </h3>
                            );
                          }

                          // Major numbered section heading -> Semantic H2 (Dark #0B1426, 22px–26px)

                          if (/^([0-9]+|[০-৯]+)\.\s+/.test(trimmed) && trimmed.length < 170 && !trimmed.includes("\n")) {

                            return (

                              <h2

                                key={bIdx}

                                className="ural-section-title font-serif text-[22px] sm:text-[26px] font-bold text-brand-navy leading-[1.3] pt-5 pb-2 border-b border-slate-200"

                              >

                                {trimmed.replace(/\*\*/g, "")}

                              </h2>

                            );

                          }



                          // Sub-heading -> Semantic H3 (Dark #0B1426, 18px–21px)

                          if (

                            (/^(Step|Option|Tier|Zone|Route|Phase|Tip|Rule|Pathway|Scenario|ধাপ|অপশন|রুট|টিপস|নিয়ম|জোন|দৃশ্যপট)\s+/i.test(trimmed) ||

                              (trimmed.endsWith(":") && trimmed.length < 120)) &&

                            !trimmed.includes("\n")

                          ) {

                            return (

                              <h3

                                key={bIdx}

                                className="ural-card-title font-serif text-[18px] sm:text-[21px] font-bold text-brand-navy leading-[1.35] pt-3"

                              >

                                {trimmed.replace(/\*\*/g, "")}

                              </h3>

                            );

                          }



                          // Multi-line block where the first line is a numbered H2 heading followed by body/bullets/H3s

                          const lines = trimmed.split("\n");

                          const firstLine = lines[0].trim();

                          const isFirstLineH2 =

                            /^([0-9]+|[০-৯]+)\.\s+/.test(firstLine) && firstLine.length < 170;

                          const isFirstLineH3 =

                            !isFirstLineH2 &&

                            lines.length > 1 &&

                            firstLine.length < 125 &&

                            (firstLine.endsWith(":") ||

                              /^(Step|Option|Tier|Zone|Route|Phase|Tip|Rule|Pathway|Scenario|ধাপ|অপশন|রুট|টিপস|নিয়ম|জোন|দৃশ্যপট)\s+/i.test(firstLine));



                          const remainingLines =

                            isFirstLineH2 || isFirstLineH3 ? lines.slice(1) : lines;



                          return (

                            <React.Fragment key={bIdx}>

                              <div className="space-y-3.5">

                                {isFirstLineH2 && (

                                <h2 className="ural-section-title font-serif text-[22px] sm:text-[26px] font-bold text-brand-navy leading-[1.3] pt-5 pb-2 border-b border-slate-200">

                                  {firstLine.replace(/\*\*/g, "")}

                                </h2>

                              )}

                              {isFirstLineH3 && (

                                <h3 className="ural-card-title font-serif text-[18px] sm:text-[21px] font-bold text-brand-navy leading-[1.35] pt-3">

                                  {firstLine.replace(/\*\*/g, "")}

                                </h3>

                              )}

                              {remainingLines.map((line, lIdx) => {

                                const cleanLine = line.trim();

                                if (!cleanLine) return null;



                                // Check if an inner line is an H3 sub-heading (e.g., Step 1:, Rule 1:, Zone 1:, ধাপ ১:, নিয়ম ১:)

                                if (

                                  !/^(-|•|\*)\s+/.test(cleanLine) &&

                                  cleanLine.length < 125 &&

                                  (cleanLine.endsWith(":") ||

                                    /^(Step|Option|Tier|Zone|Route|Phase|Tip|Rule|Pathway|Scenario|ধাপ|অপশন|রুট|টিপস|নিয়ম|জোন|দৃশ্যপট)\s+/i.test(cleanLine))

                                ) {

                                  return (

                                    <h3

                                      key={lIdx}

                                      className="ural-card-title font-serif text-[18px] sm:text-[21px] font-bold text-brand-navy leading-[1.35] pt-3"

                                    >

                                      {cleanLine.replace(/\*\*/g, "")}

                                    </h3>

                                  );

                                }



                                if (/^(-|•|\*)\s+/.test(cleanLine)) {

                                  const bulletText = cleanLine.replace(/^(-|•|\*)\s+/, "");

                                  return (

                                    <div

                                      key={lIdx}

                                      className="flex items-start gap-3 pl-2 text-slate-800"

                                    >

                                      <span className="text-brand-navy font-bold mt-1 shrink-0">•</span>

                                      <span className="leading-[1.8]">

                                        {renderFormattedText(bulletText)}

                                      </span>

                                    </div>

                                  );

                                }

                                return (

                                  <p key={lIdx} className="leading-[1.8] text-slate-800">

                                    {renderFormattedText(cleanLine)}

                                  </p>

                                );

                              })}

                              </div>



                              {/* Mid-Article Contextual Internal Link + Native Content-Analyzed Travelpayouts & BDT Hotel Conversion Card (Zero-CLS Native Replacement for Travelpayouts Drive) */}

                              {!isCoxsBazarFlightGuide && bIdx === contextualLinkInsertionIndex && activePost.internalLinks[0] && (

                                <div className="my-6 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3.5">

                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">

                                    <div className="space-y-0.5">

                                      <span className="text-[11px] font-bold text-brand-navy uppercase tracking-wider block">

                                        {isBn ? "সংশ্লিষ্ট পরবর্তী ধাপ (Recommended Next Guide)" : "Recommended Next Step in This Topic"}

                                      </span>

                                      <a

                                        href={getLocalizedRouteHref(activePost.internalLinks[0].path)}

                                        onClick={(e) => { e.preventDefault(); navigateTo(activePost.internalLinks[0].path); }}

                                        className="text-left font-serif font-bold text-[16px] text-brand-navy hover:text-brand-emerald underline decoration-[#D4941A] decoration-2 underline-offset-3"

                                      >

                                        {activePost.internalLinks[0].text} →

                                      </a>

                                    </div>

                                    <a

                                      href={getLocalizedRouteHref("/umrah")}

                                      onClick={(e) => { e.preventDefault(); navigateTo("/umrah"); }}

                                      className="self-start sm:self-center text-xs font-semibold text-brand-navy bg-white border border-slate-200 hover:border-brand-navy px-3 py-1.5 rounded-lg shrink-0"

                                    >

                                      {isBn ? "Umrah ক্যালকুলেটর" : "Open Umrah Calculator"}

                                    </a>

                                  </div>



                                  {activePost.affiliateCTA?.provider !== "evisas" && (
                                  <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">

                                    <div className="text-xs text-slate-700 max-w-xl">

                                      {isBn

                                        ? "নিজে ডুয়াল-কারেন্সি কার্ডে অনলাইনে ফ্লাইট, পিকআপ ও ট্যুর পাস বুক করুন—অথবা কার্ড না থাকলে BDT-তে পেমেন্টের পথ ও কী যাচাই করবেন তা পড়ুন:"

                                        : "Book flights, airport transfers, or attraction passes online with your card—or read how to pay in BDT without one, and what to verify before you do:"}

                                    </div>

                                    <div className="flex flex-wrap items-center gap-2">

                                      <PartnerLinkButton

                                        href={
                                          resolveBookingCtaUrl(
                                            activePost.affiliateCTA?.provider ?? "aviasales",
                                            { slug: activePost.slug, locale: isBn ? "bn" : "en" }
                                          )
                                        }

                                        label={

                                          activePost.affiliateCTA?.provider === "tiqets"

                                            ? isBn

                                              ? "Skip-the-Line টিকিট দেখুন"

                                              : "Check Skip-the-Line Passes"

                                            : activePost.affiliateCTA?.provider === "klook" ||

                                              activePost.affiliateCTA?.provider === "kkday"

                                            ? isBn

                                              ? "ট্যুর ও ডে-পাস ভাড়া দেখুন"

                                              : "Compare Tour & Attraction Passes"

                                            : activePost.affiliateCTA?.provider === "kiwitaxi" ||

                                              activePost.affiliateCTA?.provider === "welcomePickups"

                                            ? isBn

                                              ? "প্রাইভেট কার ও পিকআপ ভাড়া দেখুন"

                                              : "Check Private Car & Pickup Rates"

                                            : activePost.affiliateCTA?.provider === "airalo"

                                            ? isBn

                                              ? "Saudi / ট্রাভেল eSIM দেখুন"

                                              : "Check Travel eSIM Plans"

                                            : isBn

                                            ? "লাইভ বিমান ভাড়া তুলনা করুন"

                                            : "Compare Live Flight Fares"

                                        }

                                        variant="dark"

                                      />

                                      <a

                                        href={`https://wa.me/8801784385335?text=${encodeURIComponent(

                                          `Assalamu Alaikum URAL, I was reading "${activePost.title}" and have a question about paying in BDT.`

                                        )}`}

                                        target="_blank"

                                        rel="noopener noreferrer"

                                        className="inline-flex items-center gap-1.5 bg-brand-navy hover:bg-slate-800 text-white font-semibold text-xs px-3.5 py-2.5 rounded-lg transition-colors"

                                      >

                                        <span>{isBn ? "হোটেল ও টিকিট বুকিং (WhatsApp)" : "Book Hotel & Flight (WhatsApp)"}</span>

                                      </a>

                                    </div>

                                  </div>
                                  )}

                                </div>

                              )}

                            </React.Fragment>

                          );

                        })}

                      </div>



                      {/* Article-specific references where available; otherwise clearly labeled category-level portals. */}

                      <section

                        aria-labelledby="article-reference-links-heading"

                        className="bg-emerald-50/60 border border-emerald-200/80 rounded-xl p-4 sm:p-5 space-y-3"

                      >

                        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">

                          <h2

                            id="article-reference-links-heading"

                            className="ural-section-title font-serif text-sm font-bold text-brand-navy"

                          >

                            {hasArticleSpecificSources

                              ? isBn

                                ? "এই গাইডের তথ্যসূত্র"

                                : "Sources for this guide"

                              : isBn

                                ? "ভ্রমণের আগে যাচাইয়ের জন্য অফিশিয়াল পোর্টাল"

                                : "Official portals to check before travel"}

                          </h2>

                          {hasArticleSpecificSources && updatedAt && (

                            <time

                              dateTime={toIsoDate(updatedAt)}

                              className="text-[11px] font-mono font-semibold text-emerald-800"

                            >

                              {isBn

                                ? `তথ্যসূত্র দেখা হয়েছে: ${updatedDateLabel}`

                                : `References checked: ${updatedDateLabel}`}

                            </time>

                          )}

                        </div>

                        <p className="text-xs leading-relaxed text-slate-600">

                          {hasArticleSpecificSources
                            ? activePost.slug === UMRAH_GUIDE_SLUG
                              ? isBn
                                ? "নিচে গাইডে উদ্ধৃত সরকারি/operator সূত্রের পাশাপাশি application, booking ও একটি সাধারণ regional portal আছে; প্রতিটি link সব দাবির প্রমাণ নয়। নিয়ম বদলাতে পারে—আবেদন বা বুকিংয়ের আগে live নির্দেশনা মিলিয়ে নিন।"
                                : "The list combines government/operator sources cited in the guide with application and booking portals plus one general regional portal; not every link supports every claim. Requirements can change, so confirm live instructions before applying or booking."
                              : isBn
                                ? "গাইড হালনাগাদের সময় এই তথ্যসূত্রগুলো দেখা হয়েছে। নিয়ম বদলাতে পারে—ভ্রমণ, আবেদন বা বুকিংয়ের আগে সংশ্লিষ্ট কর্তৃপক্ষ ও এয়ারলাইন্সের live নির্দেশনা মিলিয়ে নিন।"
                                : "These sources were reviewed while this guide was updated. Details can change; confirm live requirements with the relevant authority and airline before travel, application or booking."
                            : isBn
                              ? "এগুলো ক্যাটাগরি-ভিত্তিক সাধারণ reference link—সবগুলো এই নির্দিষ্ট লেখার উদ্ধৃত উৎস নয়। সংশ্লিষ্ট কর্তৃপক্ষের সর্বশেষ নিয়ম যাচাই করুন।"
                              : "These are general category-level reference links, not citations for every statement in this article. Confirm current details with the relevant authority."}

                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">

                          {officialGovSources.map((src, sIdx) => (

                            <a

                              key={sIdx}

                              id={citationAnchorId(sIdx + 1)}

                              href={src.url}

                              target="_blank"

                              rel="noopener noreferrer"

                              className="min-w-0 flex items-center justify-between gap-3 rounded-lg border border-emerald-200/80 bg-white/80 px-3.5 py-3 text-xs font-medium text-brand-navy hover:border-brand-emerald hover:bg-white transition-colors"

                            >

                              <span className="min-w-0 break-words">
                                {hasArticleSpecificSources && (
                                  <span className="mr-1 font-semibold text-emerald-800">[
                                    {formatReferenceNumber(sIdx, isBn)}
                                  ]</span>
                                )}
                                {src.name}
                              </span>

                              <ExternalLink size={13} className="shrink-0 text-emerald-700" />

                            </a>

                          ))}

                        </div>

                      </section>



                      <EvisaBlogContextLink slug={activePost.slug} lang={isBn ? "bn" : "en"} />

                      {/* Contextual Luggage Storage Offer Callout (Radical Storage on matching travel guides) */}

                      <RadicalStorageContextualCallout slug={activePost.slug} lang={lang} />



                      {/* Contextual Multi-Partner Callout (Yesim eSIM, Kiwi.com Multi-City, GetTransfer Vans & Go City Passes) */}

                      <MultiPartnerBlogCallout
                        slug={activePost.slug}
                        lang={lang}
                        primaryHrefOverride={
                          MULTI_PARTNER_BLOG_PLACEMENTS[activePost.slug]
                            ? resolveBookingCtaUrl(
                                MULTI_PARTNER_BLOG_PLACEMENTS[activePost.slug].primaryPartner,
                                { slug: activePost.slug, locale: isBn ? "bn" : "en" }
                              )
                            : undefined
                        }
                      />



                      {/* Klook hotel second-quote callout (hotel-comparison guides only) */}

                      <KlookHotelBlogCallout slug={activePost.slug} lang={lang} />



                      {/* Travelpayouts creator-referral callout (transparent "For Travel Creators & Bloggers" placement) */}

                      <TravelpayoutsReferralCallout slug={activePost.slug} lang={lang} />



                      {activePost.slug === "flight-delay-cancellation-lost-baggage-compensation-bangladesh-airhelp" && <PromoCard partner="airhelp" lang={lang} />}
                      {activePost.affiliateCTA?.provider === "yesim" && <PromoCard partner="yesim" lang={lang} />}

                      {/* Contextual Affiliate Widget */}

                      {activePost.affiliateCTA && affiliateCtaHref && (activePost.affiliateCTA.provider === "evisas" ? (
                        <EvisaArticleCta cta={activePost.affiliateCTA} lang={isBn ? "bn" : "en"} />
                      ) : (

                        <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-3 text-left">

                          <h3 className="ural-card-title font-serif text-xs font-bold text-brand-navy">

                            {sanitizeExpiredPromoText(activePost.affiliateCTA.headline)}

                          </h3>

                          <p className="text-xs text-slate-600">

                            {sanitizeExpiredPromoText(activePost.affiliateCTA.body)}

                          </p>

                          {activePost.affiliateCTA.provider === "klook" ? (

                            <KlookActivitiesWidget />

                          ) : activePost.affiliateCTA.provider === "tiqets" ? (

                            <TiqetsEmbedWidget

                              lang={lang}

                              currency="USD"

                              layout="horizontal"

                              cityName={activePost.title.includes("Paris") ? "Paris" : activePost.title.includes("London") ? "London" : "Rome, Paris & London"}

                              headline={

                                isBn

                                  ? "Tiqets লাইভ মিউজিয়াম ও স্কাইলাইন টিকিট সার্চ"

                                  : "Tiqets Live Skip-the-Line Museum & Attraction Search"

                              }

                              subheadline={

                                isBn

                                  ? "ভ্রমণের তারিখ ও পাস নির্বাচন করে নিশ্চিত কিউআর মোবাইল টিকিট সংগ্রহ করুন।"

                                  : "Select date & attraction to reserve instant mobile QR entry."

                              }

                            />

                          ) : activePost.affiliateCTA.provider === "kiwitaxi" ? (

                            <KiwitaxiTransferWidget />

                          ) : activePost.affiliateCTA.provider === "airalo" ? (

                            <AiraloEsimWidget lang={lang} />

                          ) : activePost.affiliateCTA.provider === "qeeq" ? (

                            <QeeqEmbed />

                          ) : (

                            <PartnerLinkButton

                              href={affiliateCtaHref}

                              label={getAffiliateCtaButtonLabel(
                                activePost.affiliateCTA.provider,
                                isBn ? "bn" : "en"
                              )}

                              variant="dark"

                            />

                          )}

                          <p className="text-[11px] leading-relaxed text-slate-500">
                            {getBlogCtaDisclosure(affiliateCtaHref, isBn ? "bn" : "en")}
                          </p>

                        </div>

                      ))}



                      {/* Author Bio — E-E-A-T signal at end of article content */}

                      {isCoxsBazarFlightGuide ? (
                        <aside
                          aria-labelledby="blog-author-bio-heading"
                          className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6"
                        >
                          <h2
                            id="blog-author-bio-heading"
                            className="ural-section-title font-serif text-lg font-bold text-brand-navy"
                          >
                            {isBn ? "লেখক সম্পর্কে" : "About the author"}
                          </h2>
                          <p className="mt-2 text-sm leading-7 text-slate-700">
                            {isBn
                              ? "ফারহান মোমেন URAL Travel-এর প্রতিষ্ঠাতা ও ট্রাভেল এডিটর। বাংলাদেশের ডিজিটাল কনটেন্ট ও SEO খাতে তাঁর ১৫ বছরের বেশি অভিজ্ঞতা রয়েছে; প্রকাশের আগে ভাড়া, ফি ও নিয়ম অফিশিয়াল সূত্রে যাচাই করেন।"
                              : "Farhan Momen is URAL Travel's Founder and Travel Editor. He has 15+ years of experience in Bangladesh's digital content and SEO industry and verifies fares, fees and rules against official sources before publication."}
                          </p>
                          <a
                            href={getLocalizedRouteHref("/about")}
                            onClick={(e) => { e.preventDefault(); navigateTo("/about"); }}
                            className="mt-3 inline-flex text-sm font-semibold text-brand-navy underline decoration-[#D4941A] decoration-2 underline-offset-3 hover:text-brand-emerald"
                          >
                            {isBn ? "সম্পূর্ণ বায়ো →" : "Full bio →"}
                          </a>
                        </aside>
                      ) : (
                        <AuthorBioCard authorRaw={canonicalAuthorRaw} isBengali={isBn} isUkAudience={isUkAudience} />
                      )}

                      {isCoxsBazarFlightGuide && (
                        <section
                          aria-labelledby="cxb-bdt-booking-heading"
                          className="mt-6 rounded-2xl border border-brand-navy bg-brand-navy p-5 text-white sm:p-6"
                        >
                          <h2
                            id="cxb-bdt-booking-heading"
                            className="ural-section-title font-serif text-lg font-bold text-[#F6B73C]"
                          >
                            {isBn
                              ? "আন্তর্জাতিক কার্ড ছাড়াই ভ্রমণ করছেন?"
                              : "Travelling without an international card?"}
                          </h2>
                          <p className="mt-2 text-sm leading-6 text-slate-200">
                            {isBn
                              ? "BDT দামের জন্য এয়ারলাইন্স বা হোটেলের নিজের checkout মিলিয়ে দেখুন, আর কাউকে টাকা দেওয়ার আগে fare rule পড়ে নিন। কোনো ধাপ অস্পষ্ট হলে WhatsApp-এ আমাদের প্রশ্ন করুন।"
                              : "For the BDT price, compare the airline's or hotel's own checkout, and confirm the fare rules before you pay anyone. Ask us on WhatsApp if a step is unclear."}
                          </p>
                          <a
                            href={`https://wa.me/8801784385335?text=${encodeURIComponent(
                              isBn
                                ? "আসসালামু আলাইকুম URAL, আন্তর্জাতিক কার্ড ছাড়া কক্সবাজার ভ্রমণ নিয়ে একটি প্রশ্ন আছে।"
                                : "Hello URAL, I have a question about travelling to Cox's Bazar without an international card."
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex items-center rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-brand-navy underline decoration-[#D4941A] decoration-2 underline-offset-3 hover:bg-[#F6B73C]"
                          >
                            {isBn
                              ? "WhatsApp-এ প্রশ্ন করুন →"
                              : "Ask a question on WhatsApp →"}
                          </a>
                        </section>
                      )}

                      {/* Page-specific Essential Travel Insights. Rendered only when the
                          article declares its own dated aeoSummary + aeoFacts in frontmatter;
                          there is deliberately no shared fallback block, because the old one
                          printed Bangladesh visa, BDT and Dhaka advice on UK articles. */}
                      {aeoPanel && (
                        <TravelIntelligence
                          pageTitle={activePost.title}
                          quickAnswer={isBn ? (aeoPanel.summary.bn ?? aeoPanel.summary.en) : aeoPanel.summary.en}
                          keyFacts={isBn ? aeoPanel.facts.bn : aeoPanel.facts.en}
                          audience={aeoPanel.audience}
                          audienceLabel={aeoPanel.audienceLabel.en}
                          audienceLabelBn={aeoPanel.audienceLabel.bn}
                          lang={isBn ? "bn" : "en"}
                        />
                      )}



                    </article>



                    {/* Right Column: Sticky Trip Planning & BDT Support Sidebar (4 Cols) */}

                    <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">



                      <EvisaBlogBanner slug={activePost.slug} lang={isBn ? "bn" : "en"} />
                      {/* Saudi eSIM offers are hidden on this Nepal–Bangladesh route guide. */}

                      {!isCoxsBazarFlightGuide && !evisaPlacement && activePost.affiliateCTA?.provider !== "evisas" && (
                        <div className="bg-brand-navy text-white rounded-2xl p-5 space-y-3.5 shadow-sm">

                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#F6B73C]">

                          {isBn ? "সৌদি আরবে সংযুক্ত থাকুন" : "Stay Connected in Saudi Arabia"}

                        </div>

                        <p className="text-[13px] text-slate-200 leading-relaxed">

                          {activePost.slug === NUSUK_GUIDE_SLUG
                            ? isBn
                              ? "মানচিত্র ও মেসেজের জন্য ডেটা প্ল্যান ঐচ্ছিক; এটি Nusuk পারমিটের শর্ত নয়। ফোন, provider coverage, activation ও নিজের নেটওয়ার্কে অ্যাপ চলছে কি না যাচাই করুন।"
                              : "A data plan is optional for maps and messages, not a Nusuk permit requirement. Check phone compatibility, provider coverage and activation, and test app access on your actual network."
                            : activePost.slug === UMRAH_GUIDE_SLUG
                            ? isBn
                              ? "কেনার আগে Saudi eSIM provider-এর coverage, data, validity, device compatibility ও activation নিয়ম যাচাই করুন। Nusuk permit ও booking-এর তথ্য offline কপিও রাখুন।"
                              : "Before buying a Saudi eSIM, check the provider's coverage, data, validity, device compatibility and activation terms. Keep offline copies of Nusuk permits and booking details too."
                            : isUkAudience
                              ? isBn
                                ? "যুক্তরাজ্য থেকে রওনা হওয়ার আগেই সৌদি আরবের 4G/5G eSIM ইনস্টল করে রাখুন, যাতে জেদ্দায় নামার পরই নুসুক রওদা পারমিটের QR, হারামাইন ট্রেনের টিকিট ও Uber/Careem কাজ করে।"
                                : "Install a Saudi Arabia 4G/5G eSIM before you leave the UK so your Nusuk Rawdah permit QR code, Haramain train ticket and Uber/Careem work the moment you land at Jeddah."
                              : isBn
                              ? "ঢাকা থেকে উড়ে নামার সাথে সাথেই আপনার Nusuk Rawdah পারমিট QR, Haramain ট্রেন টিকিট এবং Uber/Careem কাজ করবে — সৌদি আরব 4G/5G eSIM আগেই ইনস্টল করে রাখুন।"
                              : "Install a Saudi Arabia 4G/5G eSIM before flying from Dhaka so your Nusuk Rawdah permit QR code, Haramain train ticket, and Uber/Careem work the moment you land at Jeddah Airport."}

                        </p>

                        <div className="space-y-2">

                          <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wide">

                            {isBn ? "Travel eSIM প্ল্যান" : "Travel eSIM Plans"}

                          </div>

                          <div className="flex gap-2">

                            <a

                              href={AFFILIATE_LINKS.airalo}

                              target="_blank"

                              rel="noopener noreferrer sponsored"

                              className="flex-1 bg-white text-brand-navy font-bold text-[12px] py-2.5 px-3 rounded-xl text-center hover:bg-[#F6B73C] hover:text-brand-navy transition-colors"

                            >

                              Airalo

                            </a>

                            <a

                              href={AFFILIATE_LINKS.yesim}

                              target="_blank"

                              rel="noopener noreferrer sponsored"

                              className="flex-1 bg-white text-brand-navy font-bold text-[12px] py-2.5 px-3 rounded-xl text-center hover:bg-[#F6B73C] hover:text-brand-navy transition-colors"

                            >

                              Yesim

                            </a>

                          </div>

                        </div>

                        <p className="text-[11px] text-slate-400 leading-relaxed">

                          {isBn
                            ? (isUkAudience
                              ? "গন্তব্য, ডেটা, মেয়াদ ও ডিভাইস সাপোর্ট প্রভাইডারের সাইটে চেক করুন। OTP-এর জন্য যুক্তরাজ্যের SIM রাখা ফোন, অপারেটর ও রোমিং সেটিংসের উপর নির্ভর করে।"
                              : "গন্তব্য, ডেটা, মেয়াদ ও ডিভাইস সাপোর্ট প্রভাইডারের সাইটে চেক করুন। OTPs-এর জন্য বাংলাদেশি SIM রাখা কার্ডওয়াইজ, অপারেটর ও রোমিং সেটিংসের উপর নির্ভর করে।")
                            : (isUkAudience
                              ? "Choose the destination and plan on the provider's site. Check coverage, data allowance, validity, device compatibility, activation rules and current price before you buy. Keeping your UK SIM for bank OTPs depends on your phone, operator and roaming settings."
                              : "Choose destination & plan on the provider's site. Check coverage, data allowance, validity, device compatibility, activation rules, and current price before you buy. Keeping a Bangladesh SIM for OTPs depends on your phone, operator, and roaming settings.")}

                        </p>

                        </div>
                      )}



                      {/* 2. Share This Guide */}

                      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">

                        <div className="text-[11px] font-bold uppercase tracking-wider text-brand-navy">

                          {isBn ? "গাইডটি শেয়ার করুন" : "Share This Guide"}

                        </div>

                        <div className="flex gap-2">

                          <a

                            href={`https://wa.me/?text=${encodeURIComponent(`${activePost.title}\n\n${getBlogAeoSnippet50Words(activePost.slug, isBn, activePost.summary)}\n\nRead Full Guide on URAL: ${SITE_ORIGIN}${isBn ? "/bn" : ""}/blog/${activePost.slug}`)}`}

                            target="_blank"

                            rel="noopener noreferrer"

                            className="flex-1 bg-brand-navy hover:bg-slate-800 text-white font-semibold text-[12px] py-2.5 px-3 rounded-xl text-center transition-colors flex items-center justify-center gap-1.5"

                          >

                            <span>{isBn ? "WhatsApp" : "WhatsApp"}</span>

                          </a>

                          <a

                            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${SITE_ORIGIN}${isBn ? "/bn" : ""}/blog/${activePost.slug}`)}`}

                            target="_blank"

                            rel="noopener noreferrer"

                            className="flex-1 bg-white hover:bg-slate-100 text-brand-navy border border-slate-300 font-semibold text-[12px] py-2.5 px-3 rounded-xl text-center transition-colors flex items-center justify-center gap-1.5"

                          >

                            <span>{isBn ? "Facebook" : "Facebook"}</span>

                          </a>

                          {/* LinkedIn builds its card from the og:image family on the
                              page, so the button itself only needs the canonical URL. */}
                          <a

                            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${SITE_ORIGIN}${isBn ? "/bn" : ""}/blog/${activePost.slug}`)}`}

                            target="_blank"

                            rel="noopener noreferrer"

                            className="flex-1 bg-white hover:bg-slate-100 text-brand-navy border border-slate-300 font-semibold text-[12px] py-2.5 px-3 rounded-xl text-center transition-colors flex items-center justify-center gap-1.5"

                          >

                            <span>LinkedIn</span>

                          </a>

                          <button

                            type="button"

                            onClick={() => {

                              const caption = isBn

                                ? buildShareCaption({ title: activePost.title, snippet: getBlogAeoSnippet50Words(activePost.slug, true, activePost.summary), slug: activePost.slug, isBn: true })

                                : buildShareCaption({ title: activePost.title, snippet: getBlogAeoSnippet50Words(activePost.slug, false, activePost.summary), slug: activePost.slug, isBn: false });

                              navigator.clipboard?.writeText(caption);

                              setAffiliateToast(isBn ? "কপি হয়েছে! এখন পেস্ট করুন।" : "Copied! Paste it anywhere.");

                            }}

                            className="flex-1 bg-brand-gold hover:bg-brand-gold-dark text-brand-navy font-bold text-[12px] py-2.5 px-3 rounded-xl text-center transition-colors cursor-pointer"

                          >

                            {isBn ? "কপি করুন" : "Copy Post"}

                          </button>

                        </div>

                      </div>



                      {/* 3. About the Author (compact sidebar version) */}

                      {(() => {

                        const profile = getAuthorProfile(canonicalAuthorRaw);

                        if (isCoxsBazarFlightGuide || !profile) return null;

                        return (

                          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2.5">

                            <div className="text-[11px] font-bold uppercase tracking-wider text-brand-navy">

                              {isBn ? "লেখক সম্পর্কে" : "About the Author"}

                            </div>

                            <div className="flex items-start gap-3">

                              <div className="w-9 h-9 rounded-full bg-brand-navy flex items-center justify-center shrink-0">

                                <span className="text-white text-sm font-bold">{profile.name.split(" ").map((n) => n[0]).join("")}</span>

                              </div>

                              <div className="space-y-1 min-w-0">

                                <div className="text-[13px] font-bold text-brand-navy">{profile.name}</div>

                                <div className="text-[11px] text-slate-600 font-medium">Founder & Travel Editor, URAL</div>

                              </div>

                            </div>

                            <p className="text-[12px] text-slate-700 leading-relaxed line-clamp-4">

                              {isBn ? profile.bioBn : isUkAudience ? profile.bioEnUk : profile.bioEn}

                            </p>

                            {profile.portfolioUrl && (

                              <a

                                href={profile.portfolioUrl}

                                target="_blank"

                                rel="noopener noreferrer"

                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-navy underline decoration-brand-gold underline-offset-2 hover:text-brand-emerald"

                              >

                                {isBn ? "পেশাগত পোর্টফোলিও দেখুন" : "View Portfolio"}

                                <ExternalLink size={10} aria-hidden="true" />

                              </a>

                            )}

                          </div>

                        );

                      })()}



                      {/* Generic tours and eSIM links are hidden for this route guide. */}

                      {!isCoxsBazarFlightGuide && (
                        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-2.5">

                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600">

                          {isBn ? "দ্রুত অনলাইন বুকিং" : "Quick Booking Links"}

                        </div>

                        <PartnerLinkButton href={AFFILIATE_LINKS.aviasales} label={isUkAudience ? (isBn ? "যুক্তরাজ্যের ফ্লাইটের ভাড়া তুলনা করুন" : "Compare fares from UK airports") : isBn ? "Flight ভাড়া তুলনা করুন" : "Compare Flights from Dhaka"} variant="dark" />

                        <PartnerLinkButton href={withSubId(resolvePartnerUrl(AFFILIATE_LINKS.klook), `klook_blog_${activePost.slug}_cta`)} label={isBn ? "Tours ও টিকিট বুক করুন" : "Book Tours & Attractions"} variant="dark" />

                        <PartnerLinkButton href={AFFILIATE_LINKS.airalo} label={isBn ? "Saudi / Travel eSIM নিন" : "Get Travel eSIM"} variant="dark" />

                        </div>
                      )}



                      {/* Journey Help — stage-gated partner guidance.
                          docs/growth/10-CONTENT-UPGRADE-STANDARD.md §4.4.
                          Placed after the body and before related links: the
                          reader has just finished the job, so this is where the
                          next problem is actually on their mind. */}
                      <JourneyHelpPanel stage={activePost.journeyStage} isBn={isBn} slug={activePost.slug} />

                      <BlogPlanningLinks post={activePost} locale={isBn ? "bn" : "en"} navigate={navigateTo} />



                      {/* The route-specific "ask before you pay" panel is placed after the article, not in the sidebar. */}

                      {!isCoxsBazarFlightGuide && (
                        <div className="bg-brand-navy text-white rounded-2xl p-5 space-y-3 shadow-sm">

                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#F6B73C]">

                          {isBn ? "কার্ড ছাড়া ভ্রমণে প্রশ্ন আছে?" : "Travelling Without a Card? Ask Before You Pay"}

                        </div>

                        <p className="text-[12px] text-slate-300 leading-relaxed">

                          {isBn

                            ? "URAL চেকলিস্ট প্রকাশ করে। বুক করার আগে এয়ারলাইন্স, হোটেল বা অফিশিয়াল পোর্টালের নিজের checkout-এ সর্বমোট BDT অঙ্ক মিলিয়ে দেখুন।"

                            : isUkAudience

                              ? "URAL publishes the checklist. Compare the all-in total on the airline's, hotel's or official portal's own checkout before you book."

                              : "URAL publishes the checklist. Compare the all-in BDT amount on the airline's, hotel's or official portal's own checkout before you book."}

                        </p>

                        <a

                          href="https://wa.me/8801784385335?text=Hi%20URAL%2C%20I%20was%20reading%20your%20travel%20guide%20and%20need%20help%20planning%20my%20trip!"

                          target="_blank"

                          rel="noopener noreferrer"

                          className="w-full bg-brand-emerald hover:bg-emerald-600 text-white font-bold text-[12px] py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"

                        >

                          <span>{isBn ? "WhatsApp-এ প্রশ্ন করুন" : "Ask a question on WhatsApp (+8801784385335)"}</span>

                        </a>

                        </div>
                      )}



                    </aside>

                  </div>



                  <BlogRelatedArticles
                    posts={relatedPosts}
                    locale={isBn ? "bn" : "en"}
                    getCoverImage={getBlogCoverImage}
                    getSnippet={getBlogAeoSnippet50Words}
                    navigate={navigateTo}
                    audience={isUkAudience ? "uk" : "bd"}
                  />
                  <BlogPlanningHubs locale={isBn ? "bn" : "en"} navigate={navigateTo} audience={isUkAudience ? "uk" : "bd"} />

                </>

              );

            })()}

          </div>

        );

}
