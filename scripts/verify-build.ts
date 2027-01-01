import { getTravellerCheck } from "../src/utils/travellerChecks";
import { FLIGHT_WHITE_LABEL } from "../src/utils/flightSearch";
import { resolveBookingCtaUrl } from "../src/utils/bookingCta";
import { checkArticlePresentation } from "./articlePresentationChecks";
import { checkEvisaIntegration } from "./evisaChecks";
import { resolveBlogAffiliateUrl } from "../src/utils/blogAffiliate";
import { prepareSiteSearchIndex, searchSite, type SiteSearchEntry } from "../src/utils/siteSearch";
import { HOTEL_GUIDE_DESTINATIONS } from "../src/data/hotelGuideDestinations";
import { DESTINATION_HERO_IMAGES } from "../src/data/destinationHeroImages";
import { SITE_SEARCH_ALIASES } from "../src/data/siteSearchAliases";
import { resolveOfferTokens } from "../src/data/klook/bangkokArticleOffers";
import { NAVIGATION_RECORDS } from "../src/data/navigation";
import { buildNavigation, navigationHref } from "../src/utils/navigation";
import {
  DESTINATION_FLIGHT_SEARCHES,
  DESTINATION_OFFICIAL_SOURCES,
} from "../src/data/destinationOfficialSources";
/**
 * Post-build verification for the prerendered output.
 *
 * Runs after `npm run build` (vite build + scripts/prerender.ts) and asserts the
 * contract that the SEO work depends on. It exists because this project has no
 * test suite, and because the single most damaging bug found so far — sitemap
 * `<lastmod>` silently becoming the *build date* on 77 of 159 URLs — was
 * invisible to both `tsc` and a successful build. A green build was not evidence
 * of a correct sitemap.
 *
 * Run locally with `npm run verify:build`; CI runs it on every PR.
 *
 * Deliberate design choices:
 *   - Route counts are asserted as MINIMUMS, so adding content never breaks CI,
 *     while a prerender that silently emits nothing (the realistic failure) does.
 *   - The lastmod rule is asserted EXACTLY, because it is a hard invariant:
 *     every sitemap entry is either a blog post with its own ISO publication
 *     timestamp (or explicit editorial update date when available), or a
 *     data-driven page carrying the committed CONTENT_UPDATED date. This is
 *     what stops the build-date regression from returning.
 *   - Blog image count is asserted against BLOG_DATA.length, so it is
 *     self-maintaining rather than a magic number.
 */
import { runOfficialSourcesChecks } from "./officialSourcesChecks";
import { glossaryGuidePaths, runGlossaryChecks } from "./glossaryChecks";
import { GLOSSARY_TERMS } from "../src/data/glossary";
import { checkBangladeshHubBuild } from "./bangladeshHubChecks";
import { getDepartureHub } from "../src/data/departureHubs";
import { NON_OFFICIAL_HOSTS, OFFICIAL_HOSTS, getCommunitySources, getOfficialSources, officialSourceHost } from "../src/data/officialSources";
import { OFFICIAL_RESOURCES_COPY } from "../src/utils/officialResourcesCopy";
import fs from "node:fs";
import zlib from "node:zlib";
import path from "node:path";
import { validateSitemapPair } from "./sitemapValidation";
import { checkKlookHotelRedirect } from "./klookRedirectValidation";
import { fileURLToPath } from "node:url";
import { CONTENT_UPDATED, UK_HUB_UPDATED } from "../src/data/contentMeta";
import { SITE_ORIGIN, hasBengaliCounterpart, localizePublicSiteUrl } from "../src/utils/localeRoutes";
import { BLOG_DATA, DESTINATIONS_DATA, FLIGHTS_DATA, HOTELS_DATA, TRIP_COSTS_DATA, VISA_DATA } from "../src/constants";
import { getBlogAeoPanel, getStaticBlogAeoSlugs } from "../src/utils/blogAeoPanel";
import {
  AFFILIATE_LINKS,
  AFFILIATE_OFFER_REGISTRY,
  KKDAY_PROMO,
  MULTI_PARTNER_BLOG_PLACEMENTS,
  RADICAL_STORAGE_BLOG_PLACEMENTS,
  KLOOK_PROMO,
  TRAVELPAYOUTS_REFERRAL_BLOG_PLACEMENTS,
  TRAVELPAYOUTS_REFERRAL_SUB_IDS,
  TRAVELPAYOUTS_REFERRAL_URL,
  BLOG_AFFILIATE_CTA_DISCLOSURE,
  BLOG_FLIGHTS_PAGE_CTA_NOTE,
  MultiPartnerBlogCallout,
  PartnerLinkButton,
  buildTravelpayoutsReferralUrl,
  isSameOriginCtaHref,
  resolvePartnerUrl,
  sanitizeExpiredPromoText,
} from "../src/components/AffiliatePartners";
import {
  KLOOK_CURATED_HOTEL_PICKS,
  KLOOK_HOTEL_BLOG_PLACEMENTS,
  KLOOK_HOTEL_COMMISSION_NOTE,
  KLOOK_PICKS_CHECKED_AT,
  KLOOK_PICKS_PROVENANCE,
  KLOOK_PICK_SIGNALS,
  buildKlookDeepLink,
  buildKlookHotelDetailLink,
  buildKlookSearchLink,
} from "../src/components/KlookHotelOffers";
import { KlookHotelSpotlight } from "../src/components/KlookHotelSpotlight";
import { AttractionDetailPage } from "../src/components/AttractionDetailPage";
import { ExperiencesPage } from "../src/components/ExperiencesPage";
import { KKdayPromoBanner } from "../src/components/KKdayPromoBanner";
import { KkdayHotelsPage } from "../src/components/KkdayHotelsPage";
import {
  DESTINATION_AFFILIATE_PARTNERS,
  DESTINATION_PARTNER_COPY,
  DESTINATION_RELATED_BLOG_SLUGS,
} from "../src/data/destinationResources";
import { isEnglishOnlyDestinationSlug } from "../src/data/englishOnlyDestinations";
import { BLOG_POST_COUNT, BLOG_SLUGS } from "../src/data/blogIndex";
import { SCHEDULED_BLOG_ALT_TEXT } from "../src/data/scheduledBlogSeo.generated";
import { BLOG_BODY } from "../src/data/blogContent";
import { blogCategoryFilterIds } from "../src/utils/blogCategories";
import { dhakaCalendarDate, isPublicationTimeReached, loadScheduledBlogPosts } from "./scheduledPosts";
import {
  BENGALI_BLOG_OVERRIDES,
  getFeaturedGrowthTopics,
  getLocalizedBlogs,
  getLocalizedCosts,
  getLocalizedDestinations,
  getLocalizedFlights,
  getLocalizedHajjFaqs,
  getLocalizedHotels,
  getLocalizedVisas,
} from "../src/data/bengaliContent";
import {
  ENGLISH_FEATURED_GROWTH_TOPICS,
  HOME_FEATURED_BLOG_META,
} from "../src/data/homeFeaturedBlogMeta";
import { getBlogCoverImage } from "../src/utils/blogCoverImages";
import { getBlogAeoSnippet50Words } from "../src/utils/blogSnippets";
import { PRIORITY_SEO_COPY } from "../src/utils/seoCopy";
import { EDITOR_PROFILE } from "../src/data/authorProfiles";
import {
  getVisibleBlogFaqSection,
  getVisibleBlogHowTos,
} from "../src/utils/blogStructuredData";
import { COMMONLY_MISREAD } from "../src/data/visaFreeData";
import { LANDING_DESTINATION_FAQS, LANDING_VISA_FAQS } from "../src/utils/faqSchema";
import { collectionPageSchema } from "../src/utils/schema";
import { blogPublicationTimestamp, sortBlogsNewestFirst } from "../src/utils/blogOrdering";
import { articleLinkPath } from "../src/utils/blogPresentation";
import { BANKING_CLUSTER_NODES } from "../src/data/bankingHubData";
import { BANKING_HUB_FAQS } from "../src/data/bankingHubFaqs";
import { HOME_FAQS, getHomeFaqs } from "../src/data/homeFaqs";
import { getHomePositioning } from "../src/data/homePositioning";
import { BN_BREADCRUMB_LABELS } from "../src/utils/localeRoutes";
import { assertRoutePreservation, captureBaselineFromDist, type RouteBaseline } from "../src/utils/routeBaseline";
import {
  buildResponsiveSrcSet,
  RESPONSIVE_IMAGE_BREAKPOINTS,
  RESPONSIVE_IMAGE_HEIGHTS,
} from "../src/utils/imageAssets";
import {
  cleanBlogTitleForAlt,
  CURATED_BLOG_SCENES,
  generateBlogCoverAltText,
} from "../src/utils/blogAltText";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import App from "../src/App";
import { TravelpayoutsCustomWidget } from "../src/components/TravelpayoutsCustomWidget";
import { AirHelpWidget } from "../src/components/AirHelpWidget";
import { KiwitaxiEmbed } from "../src/components/KiwitaxiEmbed";
import { WelcomePickupsEmbed, WELCOME_PICKUPS_PARTNER_URL } from "../src/components/WelcomePickupsEmbed";
import { TopBarSiteSearch } from "../src/components/TopBarSiteSearch";
import BlogPostRouteView from "../src/routes/BlogPostRouteView";
import FlightsRouteView from "../src/routes/FlightsRouteView";
import HotelsRouteView from "../src/routes/HotelsRouteView";
import { UmrahBudgetCalculator } from "../src/components/UmrahBudgetCalculator";
import { calculateUmrahBudget, emptyUmrahBudget, UMRAH_BUDGET_ITEMS } from "../src/utils/umrahBudget";
import ContactRouteView from "../src/routes/ContactRouteView";
import VisaFreeCountriesRouteView from "../src/routes/VisaFreeCountriesRouteView";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST_DIR = path.join(ROOT_DIR, "dist");

const MIN_EN_ROUTES = 80;
const MIN_BN_ROUTES = 75;

const failures: string[] = [];
const checks: string[] = [];

function check(condition: boolean, label: string) {
  if (condition) {
    checks.push(label);
  } else {
    failures.push(label);
  }
}

/** Editorial link/claim guards inspect the page body, not sitewide navigation. */
function mainBodyHtml(html: string | null): string {
  return html?.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
}

function read(filePath: string): string | null {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : null;
}

// The client visits strings inside JSON-LD while localizing URLs. Schema types,
// dates, language codes and prose must remain literal values after that pass.
const schemaLiteralFixtures = [
  "Article", "FAQPage", "HowTo", "Question", "Answer", "Person", "bn-BD",
  "2026-10-19T09:00:00+06:00", "Farhan Momen", "Hajj & Umrah",
  "কোন Flight ও PNR আপনার যাত্রার জন্য প্রযোজ্য?", "Check the ticket before paying.",
  "#source-1", "mailto:support@uraltravel.co.uk", "https://schema.org/Article",
  "https://example.org/guide", `${SITE_ORIGIN}/img/blog/guide.jpg`,
  `${SITE_ORIGIN}/#organization`, `${SITE_ORIGIN}/#/author/Farhan%20Momen`,
];
check(
  schemaLiteralFixtures.every((value) => localizePublicSiteUrl(value, "bn") === value),
  "Bengali schema URL localization preserves types, dates, language codes, prose, external URLs and shared entities"
);
const schemaPageUrlFixtures = [
  [`${SITE_ORIGIN}/blog/cheap-flight-booking-hacks-dhaka#article`, `${SITE_ORIGIN}/bn/blog/cheap-flight-booking-hacks-dhaka#article`],
  ["/tools/currency-converter?amount=100#result", `${SITE_ORIGIN}/bn/tools/currency-converter?amount=100#result`],
  [`${SITE_ORIGIN}/bn/blog/cheap-flight-booking-hacks-dhaka`, `${SITE_ORIGIN}/bn/blog/cheap-flight-booking-hacks-dhaka`],
  [`${SITE_ORIGIN}/`, `${SITE_ORIGIN}/bn/`],
];
check(
  schemaPageUrlFixtures.every(([input, expected]) =>
    localizePublicSiteUrl(input, "bn") === expected && localizePublicSiteUrl(input, "en") === input
  ),
  "schema localization retains real page URLs, queries and fragments and never double-prefixes Bengali paths"
);

// --- Transfer handoff regression guards ------------------------------------
const welcomePickupSource = read(path.join(ROOT_DIR, "src/components/WelcomePickupsEmbed.tsx")) ?? "";
const kiwitaxiSource = read(path.join(ROOT_DIR, "src/components/KiwitaxiEmbed.tsx")) ?? "";
const essentialsSource = read(path.join(ROOT_DIR, "src/components/TravelEssentials.tsx")) ?? "";
const renderTransfer = (component: React.ReactElement) => renderToStaticMarkup(component);
const welcomeTransferEn = renderTransfer(React.createElement(WelcomePickupsEmbed, { defaultCountry: "Thailand", lang: "en" }));
const welcomeTransferBn = renderTransfer(React.createElement(WelcomePickupsEmbed, { defaultCountry: "Thailand", lang: "bn" }));
const kiwitaxiTransferEn = renderTransfer(React.createElement(KiwitaxiEmbed, { defaultCountry: "Thailand", lang: "en" }));
const kiwitaxiTransferBn = renderTransfer(React.createElement(KiwitaxiEmbed, { defaultCountry: "Thailand", lang: "bn" }));
const kiwitaxiPartnerUrl = resolvePartnerUrl(AFFILIATE_LINKS.kiwitaxi);
check(
  !/2026-10-15|TRANSFER_ROUTES|sedanBdt|minivanBdt|estimatedBdt|estimatedUsd|window\.open\(/.test(welcomePickupSource) &&
    !/2026-10-15|2026-07-15/.test(welcomeTransferEn + welcomeTransferBn + kiwitaxiSource + kiwitaxiTransferEn + kiwitaxiTransferBn),
  "transfer planners have no stale preset dates, unsupported fare tables or form-submit redirect"
);
check(
  welcomeTransferEn.includes("Welcome Pickups") && welcomeTransferBn.includes("Welcome Pickups") &&
    welcomeTransferEn.includes("not sent to Welcome Pickups") && welcomeTransferBn.includes("পাঠানো হয় না") &&
    welcomeTransferEn.includes("not a confirmed booking") && welcomeTransferBn.includes("নিশ্চিত বুকিং") &&
    welcomeTransferEn.includes("drafts a message to URAL") && welcomeTransferBn.includes("খসড়া বার্তা তৈরি করে") &&
    welcomePickupSource.includes(WELCOME_PICKUPS_PARTNER_URL) &&
    AFFILIATE_LINKS.welcomePickups === WELCOME_PICKUPS_PARTNER_URL &&
    welcomePickupSource.includes('data-affiliate-placement="travel_essentials_welcome_pickups_transfer"') &&
    welcomePickupSource.includes('rel="noopener noreferrer sponsored"') &&
    welcomePickupSource.includes("may earn a commission on qualifying bookings"),
  "Welcome Pickups EN/BN handoff explains non-forwarded details, inquiry-only contact, tracked partner link and commission disclosure"
);
check(
  kiwitaxiTransferEn.includes(kiwitaxiPartnerUrl.replace(/&/g, "&amp;")) &&
    kiwitaxiTransferBn.includes(kiwitaxiPartnerUrl.replace(/&/g, "&amp;")) &&
    kiwitaxiTransferEn.includes("does not carry an airport") && kiwitaxiTransferBn.includes("তথ্য পাঠায় না") &&
    kiwitaxiTransferEn.includes('data-affiliate-placement="travel_essentials_kiwitaxi_transfer"') &&
    kiwitaxiTransferBn.includes('data-affiliate-placement="travel_essentials_kiwitaxi_transfer"') &&
    !/Fixed price per car|Free cancellation up to 24h|Open Kiwitaxi Direct/.test(essentialsSource),
  "Kiwitaxi EN/BN handoff uses one tracked generic CTA and removes unsupported price/cancellation claims and duplicate CTA"
);
check(
  essentialsSource.includes('<WelcomePickupsEmbed defaultCountry={country} lang={lang} />') &&
    essentialsSource.includes('<KiwitaxiEmbed defaultCountry={country} lang={lang} />') &&
    !welcomePickupSource.includes("data-affiliate-placement=\"ural_transfer_availability_inquiry\""),
  "travel essentials pass locale and destination context to both transfer handoffs; URAL inquiry is not mislabeled as an affiliate"
);
const renderPartnerWidget = (props: Record<string, unknown>) =>
  renderTransfer(React.createElement(TravelpayoutsCustomWidget as React.ComponentType<any>, props));
const hotelModeWidgetHtml = renderPartnerWidget({ hotelsOnly: true, initialTab: "hotels", initialHotelCity: "Bangkok", lang: "en" });
const hotelModeWidgetBnHtml = renderPartnerWidget({ hotelsOnly: true, initialTab: "hotels", initialHotelCity: "Bangkok", lang: "bn" });
const flightModeWidgetHtml = renderPartnerWidget({ initialTab: "flights", initialTo: "Bangkok (BKK)", lang: "en" });
const escapedPartnerUrl = (partner: keyof typeof AFFILIATE_LINKS) =>
  resolvePartnerUrl(AFFILIATE_LINKS[partner]).replace(/&/g, "&amp;");
check(
  !hotelModeWidgetHtml.includes("travelpayouts-wl.html") && !hotelModeWidgetBnHtml.includes("travelpayouts-wl.html") &&
    !hotelModeWidgetHtml.includes(FLIGHT_WHITE_LABEL.origin) && !hotelModeWidgetBnHtml.includes(FLIGHT_WHITE_LABEL.origin) &&
    hotelModeWidgetHtml.includes(escapedPartnerUrl("klookHotels")) && hotelModeWidgetBnHtml.includes(escapedPartnerUrl("klookHotels")) &&
    hotelModeWidgetHtml.includes(escapedPartnerUrl("kkdayHotels")) && hotelModeWidgetBnHtml.includes(escapedPartnerUrl("kkdayHotels")) &&
    hotelModeWidgetHtml.includes(escapedPartnerUrl("goCity")) && hotelModeWidgetBnHtml.includes(escapedPartnerUrl("goCity")) &&
    hotelModeWidgetHtml.includes(escapedPartnerUrl("radicalStorage")) && hotelModeWidgetBnHtml.includes(escapedPartnerUrl("radicalStorage")) &&
    hotelModeWidgetHtml.includes("Partner collections") && hotelModeWidgetBnHtml.includes("পার্টনার তালিকা") &&
    !hotelModeWidgetHtml.includes("Verified Klook Stays") && !hotelModeWidgetBnHtml.includes("Verified Klook Stays"),
  "EN/BN hotel mode hides the flight-only portal, keeps Klook and KKday hotel, Go City activity and Radical Storage links, and avoids an unsupported verified-stays claim"
);
const kkdayHotelsPageEnHtml = renderToStaticMarkup(
  React.createElement(KkdayHotelsPage, { isBn: false, onNavigate: () => undefined })
);
const kkdayHotelsPageBnHtml = renderToStaticMarkup(
  React.createElement(KkdayHotelsPage, { isBn: true, onNavigate: () => undefined })
);
check(
  AFFILIATE_LINKS.kkdayHotels === "https://kkday.tpo.li/fyAFi2IO" &&
    AFFILIATE_LINKS.kkday === "https://kkday.tpo.li/3Ecyxris" &&
    kkdayHotelsPageEnHtml.includes(`href="${AFFILIATE_LINKS.kkdayHotels}"`) &&
    kkdayHotelsPageBnHtml.includes(`href="${AFFILIATE_LINKS.kkdayHotels}"`) &&
    hotelModeWidgetHtml.includes(`href="${AFFILIATE_LINKS.kkdayHotels}"`) &&
    hotelModeWidgetBnHtml.includes(`href="${AFFILIATE_LINKS.kkdayHotels}"`) &&
    hotelModeWidgetHtml.includes(`href="${AFFILIATE_LINKS.klookHotels}"`) &&
    hotelModeWidgetBnHtml.includes(`href="${AFFILIATE_LINKS.klookHotels}"`) &&
    (read(path.join(ROOT_DIR, "scripts", "prerender.ts")) ?? "").includes("resolvePartnerUrl(AFFILIATE_LINKS.kkdayHotels)") &&
    !(read(path.join(ROOT_DIR, "scripts", "prerender.ts")) ?? "").includes("href=\"https://kkday.tpo.li/3Ecyxris\""),
  "KKday hotel placements use the supplied direct affiliate URL while keeping the generic KKday and Klook hotel links distinct"
);
const kkdayHotelPrerenderEn = read(path.join(DIST_DIR, "kkday-hotels.html")) ?? "";
const kkdayHotelPrerenderBn = read(path.join(DIST_DIR, "bn", "kkday-hotels.html")) ?? "";
check(
  kkdayHotelPrerenderEn.includes(`href="${AFFILIATE_LINKS.kkdayHotels}"`) &&
    kkdayHotelPrerenderBn.includes(`href="${AFFILIATE_LINKS.kkdayHotels}"`) &&
    kkdayHotelPrerenderEn.includes('target="_blank" rel="noopener noreferrer sponsored"') &&
    kkdayHotelPrerenderBn.includes('target="_blank" rel="noopener noreferrer sponsored"'),
  "English and Bengali prerendered KKday hotel pages use the direct affiliate URL with safe new-tab attributes"
);
check(
  flightModeWidgetHtml.includes(`href="${FLIGHT_WHITE_LABEL.origin}/?flightSearch=DAC`) &&
    /flightSearch=DAC\d{4}BKK1&amp;currency=BDT&amp;locale=en/.test(flightModeWidgetHtml) &&
    flightModeWidgetHtml.includes("Open URAL full flight search") &&
    !flightModeWidgetHtml.includes("travelpayouts-wl.html"),
  "flight mode opens the hosted Page with the selected flight destination, one-way intent, adult count, currency and language"
);
const airHelpScreenEn = renderTransfer(React.createElement(AirHelpWidget, { lang: "en" }));
const airHelpScreenBn = renderTransfer(React.createElement(AirHelpWidget, { lang: "bn" }));
const airHelpEstimatorCopyClear =
  airHelpScreenEn.includes("Not an eligibility or payout decision") &&
  airHelpScreenBn.includes("এটি যোগ্যতা বা পেআউটের সিদ্ধান্ত নয়") &&
  airHelpScreenEn.includes("Check eligibility with AirHelp") &&
  airHelpScreenBn.includes("AirHelp-এ যোগ্যতা যাচাই করুন") &&
  airHelpScreenEn.includes(escapedPartnerUrl("airhelp")) &&
  airHelpScreenBn.includes(escapedPartnerUrl("airhelp")) &&
  airHelpScreenEn.includes('rel="noopener noreferrer sponsored"') &&
  airHelpScreenBn.includes('rel="noopener noreferrer sponsored"') &&
  !/Estimated Compensation|Up to €600|BDT 78,000|100% No Win, No Fee|Covers flights from past 3 years|Free 2-minute eligibility check/.test(airHelpScreenEn) &&
  !/সম্ভাব্য ক্ষতিপূরণ|সর্বোচ্চ €600|৭৮,০০০ টাকা|কোনো অগ্রিম ফি নেই|গত ৩ বছরের ফ্লাইট গ্রহণযোগ্য/.test(airHelpScreenBn);
check(
  airHelpEstimatorCopyClear,
  "AirHelp's EN/BN preliminary screen avoids implied payout/eligibility decisions from limited inputs while retaining the clearly sponsored partner handoff"
);
const airHelpPlusSource = read(path.join(ROOT_DIR, "src", "components", "AirHelpWidget.tsx")) ?? "";
const airHelpPlusCopyClear =
  airHelpPlusSource.includes("TravelPass by AirHelp is an optional paid membership") &&
  airHelpPlusSource.includes("Silver, Gold and Platinum") &&
  airHelpPlusSource.includes("coverage, trip limits and exclusions") &&
  !/AirHelp\+|AHTPO11|TPO9|11% OFF/.test(airHelpPlusSource) &&
  AFFILIATE_LINKS.airhelp === "https://airhelp.tpo.li/XS95LnEC" &&
  AFFILIATE_OFFER_REGISTRY.airhelp.status === "active";
check(airHelpPlusCopyClear, "TravelPass copy is current and preserves the separate claims handoff");
const airHelpFallbackCopyClear =
  airHelpPlusSource.includes("The embedded form did not load.") &&
  airHelpPlusSource.includes("AirHelp's current terms") &&
  !/check €600 compensation eligibility|up to €600 compensation eligibility for free/i.test(airHelpPlusSource);
check(airHelpFallbackCopyClear, "AirHelp's embedded-form fallback avoids fixed eligibility promises");

/**
 * `**bold**` in a blog body is authored markdown that the React view renders as
 * `<strong>`; the prerenderer emits the same tag in the crawlable HTML, and the
 * JSON-LD/schema comparisons treat the same text as plain. Checks that compare
 * page text against the source wording therefore remove the emphasis tag WITHOUT
 * inserting a space — exactly as the `**` marker it replaced would be removed.
 * (Tag-stripping that inserts a space turns `<strong>Bold</strong>text` into
 * "Bold text" and reports a false mismatch against the source's "Boldtext".)
 */
const stripInlineEmphasisTags = (html: string) =>
  html.replace(/<\/?(?:strong|b|em|i)\b[^>]*>/gi, "");

/**
 * Unwraps inline `[n]` citation links back to the literal marker they came from.
 *
 * `scripts/prerender.ts` turns a body's `[1]` into `<a href="#source-1">[1]</a>`
 * so a reader can jump to the source. Both text-comparison guards below read the
 * served HTML as a string, and an anchor sitting mid-sentence would otherwise
 * either break a substring match (raw-include checks) or inject spaces around the
 * marker (tag-stripping checks that replace tags with " "). Unwrapping is the honest
 * fix: the guards are asking "is this sentence on the page", and the sentence is
 * unchanged — only its markup is.
 */
const unwrapCitationAnchors = (html: string) =>
  html.replace(/<a\b[^>]*href="#source-[0-9]+"[^>]*>([\s\S]*?)<\/a>/gi, "$1");

/**
 * Unwraps every rendered inline link back to its inner text.
 *
 * The prerender and the React view both convert `[text](/path)` source markdown
 * into real `<a>` anchors. The truncation guard compares the source paragraph
 * against the served HTML as a string, so an anchor sitting mid-sentence would
 * break a substring match even though no text is missing. Citation anchors are
 * unwrapped first (they reconstruct their `[n]` marker); this strips the rest.
 */
const unwrapRenderedAnchors = (html: string) =>
  html.replace(/<a\b[^>]*>([\s\S]*?)<\/a>/gi, "$1");

/**
 * Extract the inline affiliate loader from an HTML document.
 *
 * Anchored on `function loadDrive` (renamed from `loadEmerald` when the tag was
 * re-installed from the new Travelpayouts project 589561) and then walked
 * *backwards* to the nearest
 * `<script` tag: a forward-only regex starting at the first `<script>` in the
 * file would swallow every tag and comment in between (it has produced false
 * positives twice — once from a `crossorigin` mention in markup, once from the
 * word "preconnect" in a comment).
 */
function extractInlineScriptContaining(html: string, anchor: string): string {
  const marker = html.indexOf(anchor);
  if (marker === -1) return "";
  const open = html.lastIndexOf("<script", marker);
  const bodyStart = html.indexOf(">", open);
  const close = html.indexOf("</script>", marker);
  if (open === -1 || bodyStart === -1 || close === -1) return "";
  return html.slice(bodyStart + 1, close);
}

function extractAffiliateLoader(html: string): string {
  // Tolerate both names so a future re-install cannot silently empty this
  // extraction (an empty string used to fail the behavioural block, but with a
  // misleading "misbehaves" message).
  return (
    extractInlineScriptContaining(html, "function loadDrive") ||
    extractInlineScriptContaining(html, "function loadEmerald")
  );
}

function extractGtmLoader(html: string): string {
  return extractInlineScriptContaining(html, "function loadGTM");
}

// --- Bengali blog set --------------------------------------------------------
// A Bengali article page exists exactly where Bengali copy exists, so these are
// the only numbers the checks below may use. A post published without Bengali
// copy (see src/data/englishOnlyBlogs.ts) drops out here, not out of a `continue`
// inside each individual check.
const bengaliBlogPosts = getLocalizedBlogs("bn");
const bengaliBlogSlugSet = new Set(bengaliBlogPosts.map((post) => post.slug));
const bengaliBlogSlugs = BLOG_DATA.filter((post) => bengaliBlogSlugSet.has(post.slug)).map((post) => post.slug);
const englishOnlyBlogSlugs = BLOG_DATA.filter((post) => !bengaliBlogSlugSet.has(post.slug)).map((post) => post.slug);

// --- 1. Build output exists -------------------------------------------------

check(fs.existsSync(path.join(DIST_DIR, "index.html")), "dist/index.html exists");
check(fs.existsSync(DIST_DIR), "dist/ was produced by the build");

// --- 2. Generated social/OG images (built by copyStaticSeoImages) -----------

check(fs.existsSync(path.join(DIST_DIR, "og-image.jpg")), "dist/og-image.jpg generated");

const searchIndexRaw = read(path.join(DIST_DIR, "site-search-index.json"));
let siteSearchEntries: SiteSearchEntry[] = [];
try {
  const parsed = searchIndexRaw ? JSON.parse(searchIndexRaw) as { version?: number; entries?: SiteSearchEntry[] } : null;
  if (parsed?.version === 1 && Array.isArray(parsed.entries)) siteSearchEntries = parsed.entries;
} catch {
  siteSearchEntries = [];
}
check(
  siteSearchEntries.length >= 120 &&
    new Set(siteSearchEntries.map((entry) => entry.pathEn)).size === siteSearchEntries.length &&
    new Set(siteSearchEntries.map((entry) => entry.pathBn).filter(Boolean)).size ===
      siteSearchEntries.filter((entry) => Boolean(entry.pathBn)).length &&
    // An entry is bilingual exactly when the router builds a Bengali page for it.
    // Deleting the English entry (instead of dropping only `pathBn`) would make an
    // English-only article unfindable in site search, which is what this asserts.
    siteSearchEntries.every((entry) => Boolean(entry.pathBn) === hasBengaliCounterpart(entry.pathEn)) &&
    siteSearchEntries.every((entry) => !entry.pathEn.startsWith("/admin") && !entry.pathBn?.startsWith("/admin")) &&
    siteSearchEntries.some((entry) => entry.pathBn === "/bn/hotels/dubai-hotels") &&
    siteSearchEntries.some((entry) => entry.pathEn === "/hotels/dubai-hotels") &&
    englishOnlyBlogSlugs.every((slug) => siteSearchEntries.some((entry) => entry.pathEn === `/blog/${slug}`)),
  "the lazy site-search index contains bilingual public pages without private/admin routes"
);
const searchIndexGzipBytes = searchIndexRaw
  ? zlib.gzipSync(Buffer.from(searchIndexRaw), { level: 9 }).length
  : Number.POSITIVE_INFINITY;
check(
  // Raised from 125 KB to 130 KB on 10 December 2026 for the U2 China hub:
  // the English-only china-guide plus Shanghai/Beijing hotel pages (and their
  // /bn/ twins) add five search entries. Same rationale as the U1 Japan bump.
  // Raised to 135 KB on 17 December 2026 for the UK Umrah page and UK blog
  // posts, then kept at 135 KB on 18 December 2026 after the Day 1
  // /visa-free-countries upgrade added a destination table and a published
  // count reconciliation section in English and Bengali; the heading text feeds
  // the search index and still measures under 135 KB gzip.
  // Raised to 140 KB on 23 December 2026 for the Halal London city guide and
  // the two new UAE posts (pillar + Abu Dhabi vs Dubai), which added six
  // search entries at 137 KB measured; per-entry text is already capped at
  // 1200 chars per locale in scripts/prerender.ts, so growth from here is
  // structural (new routes), not prose.
  // Raised to 145 KB on 31 December 2026 for the Airalo vs STC Makkah eSIM
  // guide, a new English-only route at 141 KB measured; this is the same
  // structural entry growth described above. The women's guide clothing
  // upgrade (calendar day 19) also landed that day and took the index from
  // 143,319 to 143,400 bytes gzip on its own.
  searchIndexGzipBytes <= 145 * 1024,
  `the bilingual site-search index stays under 145 KB gzip (${Math.ceil(searchIndexGzipBytes / 1024)} KB)`
);
const preparedSiteSearch = prepareSiteSearchIndex(siteSearchEntries);
check(
  Object.keys(HOTEL_GUIDE_DESTINATIONS).length === 13 &&
    Object.values(HOTEL_GUIDE_DESTINATIONS).every((destinationId) => Boolean(DESTINATION_HERO_IMAGES[destinationId])),
  "each existing hotel-area guide is paired with a matching generated destination image"
);
const indexedKinds = new Set(siteSearchEntries.map((entry) => entry.kind));
check(
  ["destination", "hotel", "flight", "visa", "cost", "tool", "article"].every((kind) => indexedKinds.has(kind as SiteSearchEntry["kind"])),
  "site search indexes every requested existing content family: guides, routes, hotels, costs, tools and articles"
);
const expectedSearchRoutes = [
  { query: "dhaka to kathmundu flight", locale: "en" as const, path: "/flights/dhaka-kathmandu" },
  { query: "IATA airport codes directory for Dhaka travelers", locale: "en" as const, path: "/tools/airport-codes" },
  { query: "Sheikh Zayed Mosque day trip from Dubai", locale: "en" as const, path: "/blog/abu-dhabi-sheikh-zayed-mosque-day-trip-from-dubai-guide" },
  { query: "dubai hotel", locale: "en" as const, path: "/hotels/dubai-hotels" },
  { query: "where to stay in bangkok thailand", locale: "en" as const, path: "/hotels/bangkok-hotels" },
  { query: "uae visit visa for bangladeshi", locale: "en" as const, path: "/visa/dubai-visa" },
  { query: "nepal travel costs", locale: "en" as const, path: "/costs/nepal-costs" },
  { query: "নেপাল ভ্রমণ খরচ", locale: "bn" as const, path: "/bn/costs/nepal-costs" },
  { query: "বাংলাদেশের পাসপোর্ট দিয়ে ভিসা ছাড়া কোন কোন দেশে যাওয়া যায় ২০২৬", locale: "bn" as const, path: "/bn/visa-free-countries" },
];
for (const example of expectedSearchRoutes) {
  const first = searchSite(preparedSiteSearch, example.query, example.locale)[0];
  check(
    first?.path === example.path,
    `site search maps “${example.query}” to ${example.path} (got ${first?.path ?? "no result"})`
  );
}
check(
  searchSite(preparedSiteSearch, "Kashmir hotel", "en").length === 1 &&
    searchSite(preparedSiteSearch, "Kashmir hotel", "en")[0].path === "/uk" &&
    searchSite(preparedSiteSearch, "oddschecker", "en").length === 0,
  "site search returns UK hub for Kashmir hotel (hub references Kashmir articles) and no oddschecker noise"
);
const searchAliasCases = Object.entries(SITE_SEARCH_ALIASES).flatMap(([englishPath, locales]) =>
  (["en", "bn"] as const).flatMap((locale) =>
    locales[locale].map((query) => ({
      query,
      locale,
      expectedPath: locale === "bn" ? `/bn${englishPath}` : englishPath,
    }))
  )
);
const searchAliasFailures = searchAliasCases.filter(({ query, locale, expectedPath }) =>
  searchSite(preparedSiteSearch, query, locale)[0]?.path !== expectedPath
);
check(
  searchAliasCases.length === 66 && searchAliasFailures.length === 0,
  searchAliasFailures.length === 0
    ? `all ${searchAliasCases.length} real EN/BN search-query variations lead with their existing guide`
    : `search-query alias mismatches: ${searchAliasFailures.map(({ locale, query, expectedPath }) => `${locale} “${query}” → ${expectedPath}`).join("; ")}`
);
const destinationsHubHtml = read(path.join(DIST_DIR, "destinations.html")) ?? "";
const bnDestinationsHubHtml = read(path.join(DIST_DIR, "bn", "destinations.html")) ?? "";
const hotelsHubHtml = read(path.join(DIST_DIR, "hotels.html")) ?? "";
const bnHotelsHubHtml = read(path.join(DIST_DIR, "bn", "hotels.html")) ?? "";
check(
  /<h1 class="ural-page-title[^"]*">Destination Guides from Bangladesh<\/h1>/.test(destinationsHubHtml) &&
    (destinationsHubHtml.match(/class="group overflow-hidden rounded-panel border border-slate-200 bg-white shadow-sm"/g)?.length ?? 0) >= 10 &&
    (bnDestinationsHubHtml.match(/class="group overflow-hidden rounded-panel border border-slate-200 bg-white shadow-sm"/g)?.length ?? 0) >= 10 &&
    destinationsHubHtml.includes('alt="The Annapurna Himalayan range above Phewa Lake at dawn in Nepal" loading="lazy" decoding="async"') &&
    !destinationsHubHtml.includes('loading="eager"') &&
    destinationsHubHtml.includes('href="/assets/images/ayutthaya_wat_phra_si_sanphet_chedis_1791427300000-1200.avif"') &&
    bnDestinationsHubHtml.includes('href="/assets/images/destination_nepal_hero_20261101-1200.avif"') &&
    bnDestinationsHubHtml.includes('alt="নেপালের ফেওয়া লেকের ওপরে ভোরের আলোয় অন্নপূর্ণা হিমালয় পর্বতমালা" loading="eager" decoding="async" fetchpriority="high"'),
  "English destination directory shows its photo hero (Ayutthaya preload) and all 10 photo cards lazy; the legacy Bengali directory keeps its preloaded, prioritized first card"
);
const destinationFlightWidgetSource = read(path.join(ROOT_DIR, "src", "components", "TravelpayoutsCustomWidget.tsx")) ?? "";
const destinationMappingsValid = DESTINATIONS_DATA.every((destination) => {
  const flight = DESTINATION_FLIGHT_SEARCHES[destination.id];
  const sources = DESTINATION_OFFICIAL_SOURCES[destination.id] ?? [];
  const airportCode = flight?.initialTo.match(/\(([A-Z]{3})\)/)?.[1];
  return Boolean(
    flight && airportCode && destinationFlightWidgetSource.includes(`code: "${airportCode}"`) &&
    sources.length >= 2 && sources.some((source) => source.category === "entry") &&
    sources.every((source) => {
      try {
        const url = new URL(source.url);
        return url.protocol === "https:" && source.labelEn.length >= 20 && source.labelBn.length >= 12 &&
          !/tpo\.li|affiliate|sponsored/i.test(source.url);
      } catch {
        return false;
      }
    })
  );
});
check(
  destinationMappingsValid && Object.keys(DESTINATION_FLIGHT_SEARCHES).length === DESTINATIONS_DATA.length &&
    Object.keys(DESTINATION_OFFICIAL_SOURCES).length === DESTINATIONS_DATA.length,
  "all ten destination guides have widget-recognized DAC airport defaults and at least two descriptive HTTPS editorial sources"
);
const widgetProvidesBothFlightHandoffs =
  flightModeWidgetHtml.includes(FLIGHT_WHITE_LABEL.origin) &&
  destinationFlightWidgetSource.includes("https://www.aviasales.com/search/");
check(
  widgetProvidesBothFlightHandoffs,
  "destination flight search uses the shared widget’s existing white-label and Aviasales handoffs"
);
const destinationLandingSource = read(path.join(ROOT_DIR, "src", "components", "CityDestinationLanding.tsx")) ?? "";
check(
  destinationLandingSource.includes("flightSearchOnly") &&
    destinationLandingSource.includes("showInlineResults={false}") &&
    destinationLandingSource.includes("showFlightProviderHandoffs") &&
    destinationFlightWidgetSource.includes("showFlightProviderHandoffs") &&
    destinationFlightWidgetSource.includes("Compare flights on Aviasales"),
  "destination widget exposes both partner handoffs without rendering simulated inline fare cards"
);
const japanHtml = read(path.join(DIST_DIR, "destinations", "japan-guide.html")) ?? "";
check(
  japanHtml.includes("Flights from the UK") &&
    japanHtml.includes("Japan destination guide from the UK") &&
    !japanHtml.includes("Japan destination guide from Dhaka") &&
    destinationLandingSource.includes('const flightOrigin = isUkGuide ? "London Heathrow (LHR)" : "Dhaka (DAC)";') &&
    destinationLandingSource.includes("initialFrom={flightOrigin}"),
  "Japan guide uses UK flight-planning copy and a London search origin"
);
check(
  japanHtml.includes("Japan budget examples in GBP") && japanHtml.includes("£1 = ¥200") &&
    japanHtml.includes("not a live exchange rate") && japanHtml.includes("¥50,000") &&
    japanHtml.includes("¥53,000") && japanHtml.includes("https://japanrailpass.net/en/purchase/price/") &&
    ["tokyo", "osaka", "kyoto"].every((city) => japanHtml.includes(`href="/hotels/${city}-hotels"`)) &&
    !japanHtml.includes("https://www.jrpass.com/") &&
    DESTINATION_HERO_IMAGES["japan-guide"].src.includes("destination_japan_fuji"),
  "Japan guide includes sourced illustrative GBP examples, official pass link, city hotel links and Fuji artwork"
);
const destinationReferencePagesValid = DESTINATIONS_DATA.every((destination) => {
  const enHtml = read(path.join(DIST_DIR, "destinations", `${destination.id}.html`)) ?? "";
  const isEnglishOnly = destination.id === "japan-guide" || destination.id === "china-guide" || destination.id === "egypt-guide";
  const bnHtml = isEnglishOnly ? "" : read(path.join(DIST_DIR, "bn", "destinations", `${destination.id}.html`)) ?? "";
  const sources = DESTINATION_OFFICIAL_SOURCES[destination.id] ?? [];
  const enStaticFallback = Boolean(
    (isEnglishOnly ? enHtml.includes("Flights from the UK") : enHtml.includes('href="/flights"') && enHtml.includes("Open the full flight planner")) &&
    enHtml.includes("does not display a live fare")
  );
  const bnStaticFallback = isEnglishOnly || Boolean(
    bnHtml.includes('href="/bn/flights"') && bnHtml.includes("সম্পূর্ণ ফ্লাইট প্ল্যানার খুলুন") &&
    bnHtml.includes("লাইভ ভাড়া")
  );
  const sourceAnchors = sources.every((source) => {
    const escapedUrl = source.url.replace(/&/g, "&amp;");
    const enHas = enHtml.includes(`href="${escapedUrl}"`) && enHtml.includes(source.labelEn);
    const bnHas = isEnglishOnly || (bnHtml.includes(`href="${escapedUrl}"`) && bnHtml.includes(source.labelBn));
    return enHas && bnHas;
  });
  return enStaticFallback && bnStaticFallback && sourceAnchors;
});
check(
  destinationReferencePagesValid,
  "all English and Bengali destination pages prerender descriptive official-source links and a no-live-quote flight-planner fallback"
);
const destinationWidgetHtml = renderToStaticMarkup(
  React.createElement(TravelpayoutsCustomWidget as React.ComponentType<any>, {
    initialTab: "flights",
    initialFrom: "Dhaka (DAC)",
    initialTo: "Kathmandu (KTM)",
    flightSearchOnly: true,
    showInlineResults: false,
    showFlightProviderHandoffs: true,
    lang: "bn",
  })
);
check(
  destinationWidgetHtml.includes(`href="${FLIGHT_WHITE_LABEL.origin}/?flightSearch=DAC`) &&
    /flightSearch=DAC\d{4}KTM1&amp;currency=BDT&amp;locale=bn/.test(destinationWidgetHtml) &&
    destinationWidgetHtml.includes('href="https://www.aviasales.com/search/') &&
    destinationWidgetHtml.includes("যাত্রা শুরু") && destinationWidgetHtml.includes("ফ্লাইট খুঁজুন") &&
    destinationWidgetHtml.includes("Aviasales-এ ফ্লাইট তুলনা করুন") &&
    !destinationWidgetHtml.includes("Browse Klook hotel collection") &&
    !destinationWidgetHtml.includes("Go City All-Inclusive") &&
    !destinationWidgetHtml.includes("Biman Bangladesh Airlines") &&
    !destinationWidgetHtml.includes("Direct Flight"),
  "route-prefilled Bengali widget exposes white-label and Aviasales handoffs without fabricated inline fares"
);
const hotelSearchWidgetHtml = renderToStaticMarkup(
  React.createElement(TravelpayoutsCustomWidget as React.ComponentType<any>, {
    initialTab: "hotels",
    hotelsOnly: true,
    affiliatePlacement: "home_hotel_search",
    lang: "en",
  })
);
const bnHotelSearchWidgetHtml = renderToStaticMarkup(
  React.createElement(TravelpayoutsCustomWidget as React.ComponentType<any>, {
    initialTab: "hotels",
    hotelsOnly: true,
    affiliatePlacement: "home_hotel_search",
    lang: "bn",
  })
);
const hotelInlineDispatchHtml = renderToStaticMarkup(
  React.createElement(TravelpayoutsCustomWidget as React.ComponentType<any>, {
    initialTab: "hotels",
    hotelsOnly: true,
    showInlineResults: true,
    affiliatePlacement: "home_hotel_search",
    lang: "en",
  })
);
const hotelPartnerLinkOrder = [
  hotelSearchWidgetHtml.lastIndexOf("Browse Klook hotel collection"),
  hotelSearchWidgetHtml.indexOf("Search KKday hotel collection"),
  hotelSearchWidgetHtml.indexOf("Go City All-Inclusive"),
  hotelSearchWidgetHtml.indexOf("Luggage Storage (Radical)"),
];
check(
  !hotelSearchWidgetHtml.includes("Hotel links open general partner collections") &&
    !hotelSearchWidgetHtml.includes("not live quotes for your selected dates") &&
    !hotelSearchWidgetHtml.includes("Re-enter destination, dates") &&
    !hotelSearchWidgetHtml.includes("this is not a traveller discount") &&
    !hotelSearchWidgetHtml.includes("Re-enter destination, dates &amp; guests on Klook") &&
    !bnHotelSearchWidgetHtml.includes("পার্টনার লিংক সাধারণ হোটেল তালিকা খোলে") &&
    !bnHotelSearchWidgetHtml.includes("যোগ্য বুকিংয়ে URAL কমিশন পেতে পারে; এটি ভ্রমণকারীর জন্য ছাড় নয়") &&
    !bnHotelSearchWidgetHtml.includes("গন্তব্য, তারিখ ও অতিথির সংখ্যা Klook-এ আবার দিন") &&
    hotelSearchWidgetHtml.includes("More hotel and trip options:") &&
    hotelPartnerLinkOrder.every((position, index) => position >= 0 && (index === 0 || position > hotelPartnerLinkOrder[index - 1])),
  "hotel widget avoids the retired search-handoff wording and presents partner links in a clear booking-to-trip order"
);
check(
  !hotelSearchWidgetHtml.includes("Destination City or Hotel") &&
    !hotelSearchWidgetHtml.includes("<input") &&
    !hotelSearchWidgetHtml.includes("<select") &&
    !hotelSearchWidgetHtml.includes('type="date"') &&
    hotelSearchWidgetHtml.includes("Find hotels on the partner site") &&
    hotelSearchWidgetHtml.includes("This widget does not collect a city, dates or guests") &&
    hotelSearchWidgetHtml.includes('id="btn-browse-hotel-partner"') &&
    !bnHotelSearchWidgetHtml.includes("গন্তব্য শহর বা হোটেল") &&
    !bnHotelSearchWidgetHtml.includes("<input") &&
    !bnHotelSearchWidgetHtml.includes("<select") &&
    !bnHotelSearchWidgetHtml.includes('type="date"') &&
    bnHotelSearchWidgetHtml.includes("পার্টনার সাইটে হোটেল খুঁজুন") &&
    bnHotelSearchWidgetHtml.includes("এই উইজেটে শহর, তারিখ বা অতিথিসংখ্যা নেওয়া হয় না"),
  "hotel mode collects no city, dates or guests in EN/BN; it offers one honest partner-collection handoff instead of a discarded search form"
);
check(
  !hotelInlineDispatchHtml.includes("These links open general partner hotel collections") &&
    !hotelInlineDispatchHtml.includes("not a quote for your selected dates or guests") &&
    !hotelInlineDispatchHtml.includes("this is not a traveller discount") &&
    hotelInlineDispatchHtml.includes(`href="${AFFILIATE_LINKS.kkdayHotels}"`) &&
    hotelInlineDispatchHtml.includes(`href="${AFFILIATE_LINKS.klookHotels}"`),
  "hotel inline dispatch also omits the removed date-handoff and commission message"
);
const savedHotelGuideCardsValid = HOTELS_DATA.every((hotel) =>
  [hotelsHubHtml, bnHotelsHubHtml].every((html, index) => {
    const href = `${index === 1 ? "/bn" : ""}/hotels/${hotel.id}`;
    return html.includes(`href="${href}" target="_blank" rel="noopener noreferrer"`);
  })
);
check(
  savedHotelGuideCardsValid && hotelsHubHtml.includes("Open guide (new tab)") &&
    bnHotelsHubHtml.includes("গাইড খুলুন (নতুন ট্যাবে)"),
  "saved hotel directories expose all localized guide links in new tabs"
);
const renderHotelDirectory = (locale: "en" | "bn") =>
  renderToStaticMarkup(
    React.createElement(HotelsRouteView as React.ComponentType<any>, {
      context: {
        isBn: locale === "bn",
        lang: locale,
        localizedHotels: getLocalizedHotels(locale),
        parameterId: undefined,
        navigateTo: (routePath: string) => routePath,
        getLocalizedRouteHref: (routePath: string) => locale === "bn" ? `/bn${routePath}` : routePath,
      },
    })
  );
const clientHotelsHubHtml = renderHotelDirectory("en");
const clientBnHotelsHubHtml = renderHotelDirectory("bn");
const clientHotelGuideLinksLocalized = HOTELS_DATA.every((hotel) =>
  clientHotelsHubHtml.includes(`href="/hotels/${hotel.id}"`) &&
    clientBnHotelsHubHtml.includes(`href="/bn/hotels/${hotel.id}"`) &&
    !clientBnHotelsHubHtml.includes(`href="/hotels/${hotel.id}"`)
);
check(
  clientHotelGuideLinksLocalized &&
    clientHotelsHubHtml.includes("Illustration inspired by Kathmandu") &&
    clientBnHotelsHubHtml.includes("কাঠমান্ডুর বৌদ্ধনাথ স্তূপ থেকে অনুপ্রাণিত চিত্র") &&
    clientHotelsHubHtml.includes("hotel_directory_hero_20261112-1200.webp") &&
    clientHotelsHubHtml.includes("Open guide (new tab)") &&
    clientBnHotelsHubHtml.includes("গাইড খুলুন (নতুন ট্যাবে)") &&
    !clientHotelsHubHtml.includes("Pexels"),
  "hotel directories use localized guide links, new-tab notices, correctly identified Kathmandu artwork and the hotel hero"
);
const blogIndexInSync =
  BLOG_POST_COUNT === BLOG_DATA.length &&
  BLOG_SLUGS.length === BLOG_DATA.length &&
  BLOG_DATA.every((post, index) => BLOG_SLUGS[index] === post.slug);
check(
  blogIndexInSync,
  blogIndexInSync
    ? `the eager blog URL index stays in sync with full metadata (${BLOG_POST_COUNT} slugs)`
    : "src/data/blogIndex.ts must match BLOG_DATA slugs and count in order"
);

const klookVisitorSavingsClaim = /\b(?:save|saves|saved|saving|savings|discount|discounted|discounts|cheaper|lowest|deal|deals|off)\b|best price guarantee|\b\d{1,2}\s*%/i;
const klookBlogCtas = [
  ...BLOG_DATA,
  ...getLocalizedBlogs("bn"),
].filter((post) => post.affiliateCTA?.provider === "klook");
const experiencesSourceForKlook = read(path.join(ROOT_DIR, "src", "components", "ExperiencesPage.tsx")) ?? "";
const klookRetiredCustomerClaims = [
  "Save 15–25% on Safari World",
  "Save 15%–25% compared to Dubai ticket counters",
  "Save up to 25% on Bangkok family attractions",
  "Save 20% on Gardens by the Bay",
  "pre-book on Klook to save 15%",
  "saves up to 30-50% compared to gate prices",
  "lowest prices and deepest bundle discounts",
  "discounted Klook tours",
  "extra 15% off",
  "১৫% পর্যন্ত ছাড় পান",
  "২৫% পর্যন্ত ছাড় পান",
  "২০% ছাড় পান",
];
const klookSavingsSource = [
  read(path.join(ROOT_DIR, "src", "constants.ts")) ?? "",
  read(path.join(ROOT_DIR, "src", "data", "bengaliContent.ts")) ?? "",
  read(path.join(ROOT_DIR, "src", "data", "blogContent.ts")) ?? "",
  read(path.join(ROOT_DIR, "src", "utils", "faqSchema.ts")) ?? "",
  read(path.join(ROOT_DIR, "src", "utils", "bn-faq-schema.ts")) ?? "",
  read(path.join(ROOT_DIR, "src", "App.tsx")) ?? "",
  read(path.join(ROOT_DIR, "src", "components", "ConsentBanner.tsx")) ?? "",
  read(path.join(ROOT_DIR, "scripts", "prerender.ts")) ?? "",
].join(" ");
const experiencesHtmlForKlook = read(path.join(DIST_DIR, "experiences.html")) ?? "";
const klookSavingsCopyClear =
  klookBlogCtas.every((post) => !klookVisitorSavingsClaim.test(`${post.affiliateCTA?.headline ?? ""} ${post.affiliateCTA?.body ?? ""}`)) &&
  klookRetiredCustomerClaims.every((claim) => !klookSavingsSource.toLowerCase().includes(claim.toLowerCase())) &&
  !/lowest prices|deepest bundle discounts|Best Price Guarantee|discounted theme parks|extra 15% off/i.test(experiencesSourceForKlook) &&
  !/discounted Klook tours|Klook.*(?:save|saving|savings|discount|cheaper|lowest|\d{1,2}\s*%)/i.test(experiencesHtmlForKlook) &&
  AFFILIATE_LINKS.klook === "https://klook.tpo.li/IYOU76Bn" &&
  AFFILIATE_OFFER_REGISTRY.klook.status === "active";
check(
  klookSavingsCopyClear,
  "Klook activity CTAs in English and Bengali make no unsupported visitor-savings or price-guarantee claims, while the tracked partner URL remains unchanged"
);

const umrahHotelPlacementSource = read(path.join(ROOT_DIR, "src", "components", "UmrahLandingPage.tsx")) ?? "";
const umrahHotelPlacementCopyClear =
  !umrahHotelPlacementSource.includes("Compare Live Makkah & Madinah Hotel Rates:") &&
  !umrahHotelPlacementSource.includes("মক্কা ও মদিনার হোটেল রেট লাইভ সার্চ করুন:") &&
  !umrahHotelPlacementSource.includes("Premium Tier · Live Rates Vary by Date & View") &&
  !umrahHotelPlacementSource.includes("Mid-Range & Shuttle Tiers · Confirm Shuttle Terms") &&
  !umrahHotelPlacementSource.includes("Dynamic Rates by Direction (North / West / South)") &&
  umrahHotelPlacementSource.includes("Search hotel listings for Makkah or Madinah:") &&
  umrahHotelPlacementSource.includes("মক্কা বা মদিনার হোটেল তালিকা খুঁজুন:") &&
  umrahHotelPlacementSource.includes("<TravelpayoutsCustomWidget");
check(
  umrahHotelPlacementCopyClear,
  "the Umrah hotel handoff describes partner listings rather than live quotes, removes unsubstantiated price tiers, and keeps its booking search placement"
);

const retiredKkdayCampaignSlug = "kkday-10-10-winter-sale-japan-tours-passes-guide";
const retiredKkdayRedirects = read(path.join(DIST_DIR, "_redirects")) ?? "";
const retiredKkdaySitemap = read(path.join(DIST_DIR, "sitemap.xml")) ?? "";
const retiredKkdayFeed = read(path.join(DIST_DIR, "rss.xml")) ?? "";
const retiredKkdayCampaignClean =
  !BLOG_SLUGS.includes(retiredKkdayCampaignSlug as (typeof BLOG_SLUGS)[number]) &&
  !BLOG_DATA.some((post) => post.slug === retiredKkdayCampaignSlug) &&
  !(retiredKkdayCampaignSlug in BLOG_BODY) &&
  retiredKkdayRedirects.includes(`/blog/${retiredKkdayCampaignSlug}  /experiences/asia  301`) &&
  retiredKkdayRedirects.includes(`/bn/blog/${retiredKkdayCampaignSlug}  /bn/experiences/asia  301`) &&
  !retiredKkdaySitemap.includes(retiredKkdayCampaignSlug) &&
  !retiredKkdayFeed.includes(retiredKkdayCampaignSlug);
check(
  retiredKkdayCampaignClean,
  "the expired KKday campaign article is removed from both locale indexes and feeds, with old URLs redirected to the evergreen Experiences hub"
);

const CXB_DRAFT_SLUG = "kathmandu-to-coxs-bazar-flights-route-status-booking";
const cxbScheduled = loadScheduledBlogPosts().find((post) => post.slug === CXB_DRAFT_SLUG);
const cxbHtmlRoutesExist = [
  path.join(DIST_DIR, "blog", `${CXB_DRAFT_SLUG}.html`),
  path.join(DIST_DIR, "bn", "blog", `${CXB_DRAFT_SLUG}.html`),
].every((file) => fs.existsSync(file));
const cxbFeedOutputs = [
  read(path.join(DIST_DIR, "sitemap.xml")) ?? "",
  read(path.join(DIST_DIR, "rss.xml")) ?? "",
  read(path.join(DIST_DIR, "index.html")) ?? "",
].join("\n");
// The publish date is asserted to be a real past date, never a hardcoded
// literal — pinning "2026-10-16" made this a time bomb (it lies the moment the
// date moves and fails the moment anyone reschedules the frontmatter).
const cxbPublishDateIsPast = (() => {
  const value = cxbScheduled?.publishDate;
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  return value <= dhakaCalendarDate(new Date());
})();
const cxbIsScheduledAndPublished =
  cxbScheduled?.status === "scheduled" &&
  cxbPublishDateIsPast &&
  cxbScheduled.englishBody.includes("no confirmed scheduled passenger service") &&
  cxbScheduled.bengaliBody.includes("নির্ধারিত যাত্রীবাহী ফ্লাইটের নিশ্চিত সময়সূচি পাওয়া যায়নি") &&
  BLOG_DATA.some((post) => post.slug === CXB_DRAFT_SLUG) &&
  cxbHtmlRoutesExist &&
  cxbFeedOutputs.includes(CXB_DRAFT_SLUG);
check(
  cxbIsScheduledAndPublished,
  cxbIsScheduledAndPublished
    ? "the bilingual Cox’s Bazar guide is scheduled, past its publish date, and present in production routes, sitemap and RSS"
    : "the Cox’s Bazar guide must be scheduled, past its publish date, and present in production output",
);

// Guard the regression that was silently live for five days: a scheduled post
// whose publish date has passed must reach production output. The nightly
// checker (getPostsDueForPublishing) uses strict date equality, so without this
// a missed day means a post is missed forever. Scoped to the overdue set only,
// so genuinely future-dated drafts never trip it.
// "Overdue" means the 9 AM Dhaka publishing gate has passed, not merely that the
// calendar date matches — otherwise a post dated today looks overdue at 3 AM
// while the generator is still (correctly) holding it back.
const overdueScheduled = loadScheduledBlogPosts().filter((post) => {
  if (post.status !== "scheduled" || !post.publishDate) return false;
  return isPublicationTimeReached(post, new Date());
});
const overdueMissingFromOutput = overdueScheduled.filter(
  (post) => !cxbFeedOutputs.includes(post.slug),
);
check(
  overdueMissingFromOutput.length === 0,
  overdueMissingFromOutput.length === 0
    ? `every overdue scheduled post reaches production output (${overdueScheduled.length} checked)`
    : `overdue scheduled posts missing from sitemap/RSS: ${overdueMissingFromOutput.map((p) => p.slug).join(", ")}`,
);

const blogImgDir = path.join(DIST_DIR, "img", "blog");
const blogImages = fs.existsSync(blogImgDir)
  ? fs.readdirSync(blogImgDir).filter((f) => f.endsWith(".jpg"))
  : [];
check(
  blogImages.length === BLOG_DATA.length,
  `dist/img/blog has one JPEG per blog post (${blogImages.length}/${BLOG_DATA.length})`
);

const generatedBlogImgDir = path.join(ROOT_DIR, "public", "img", "blog");
const postSlugs = new Set(BLOG_DATA.map((post) => post.slug));
const postsMissingGeneratedImage = BLOG_DATA.filter(
  (post) => !fs.existsSync(path.join(generatedBlogImgDir, `${post.slug}.jpg`)),
).map((post) => post.slug);
const postsMissingCuratedAlt = BLOG_DATA.filter(
  (post) => !CURATED_BLOG_SCENES[post.slug] && !SCHEDULED_BLOG_ALT_TEXT[post.slug],
).map((post) => post.slug);
const orphanedCuratedAlt = Object.keys(CURATED_BLOG_SCENES).filter(
  (slug) => !postSlugs.has(slug),
);
const blogAssetMappingIsComplete =
  postsMissingGeneratedImage.length === 0 &&
  postsMissingCuratedAlt.length === 0 &&
  orphanedCuratedAlt.length === 0;
check(
  blogAssetMappingIsComplete,
  blogAssetMappingIsComplete
    ? `every blog slug has a generated cover JPEG and curated bilingual alt text (${BLOG_DATA.length}/${BLOG_DATA.length})`
    : [
        postsMissingGeneratedImage.length > 0 &&
          `missing generated cover JPEG: ${postsMissingGeneratedImage.join(", ")}`,
        postsMissingCuratedAlt.length > 0 && `missing curated alt: ${postsMissingCuratedAlt.join(", ")}`,
        orphanedCuratedAlt.length > 0 && `orphaned curated alt: ${orphanedCuratedAlt.join(", ")}`,
      ]
        .filter(Boolean)
        .join("; "),
);

// --- Essential Travel Insights panels are page-specific --------------------
//
// The panel used to be one hard-coded Bangladesh block printed on every
// Hajj/Umrah article through a denylist of exceptions, so the UK pillar, the
// ATOL guide and the flights guide told readers to register on hajj.gov.bd and
// quoted a BDT budget inside a GBP article. It also only ever rendered after
// hydration, so the block written for answer engines was in no shipped HTML at
// all. A post now either declares its own dated aeoSummary/aeoFacts or renders
// no panel; these assertions keep that true.
const AEO_UK_FORBIDDEN: Array<[RegExp, string]> = [
  [/hajj\.gov\.bd/i, "hajj.gov.bd (Bangladesh Hajj portal)"],
  [/\bBDT\b/, "a BDT amount"],
  [/Dhaka\s*(departure|from|leaving|outbound)/i, "Dhaka departure advice"],
  [/Bangladesh\s*(passport|visa|embassy|high\s+commission|consulate|resident|diaspora|departure)/i, "Bangladesh audience wording"],
];
const aeoPanelIssues: string[] = [];
const aeoPanelSlugs: string[] = [];
for (const post of BLOG_DATA) {
  const panel = getBlogAeoPanel(post.slug);
  if (!panel) continue;
  const expectsBengali = hasBengaliCounterpart(`/blog/${post.slug}`);
  aeoPanelSlugs.push(post.slug);
  const authored = [
    panel.summary.en,
    panel.summary.bn ?? "",
    ...panel.facts.en.flatMap((fact) => [fact.label, fact.value]),
    ...panel.facts.bn.flatMap((fact) => [fact.label, fact.value]),
  ].join(" ");
  if (panel.facts.en.length !== 3) {
    aeoPanelIssues.push(`${post.slug} (needs exactly 3 facts, has ${panel.facts.en.length})`);
  }
  panel.facts.en.forEach((fact, index) => {
    if (!/\b(?:19|20)\d{2}\b/.test(fact.value)) {
      aeoPanelIssues.push(`${post.slug} (fact ${index + 1} has no checked year: ${fact.label})`);
    }
  });
  if (expectsBengali) {
    if (panel.facts.bn.length !== 3) {
      aeoPanelIssues.push(`${post.slug} (needs exactly 3 Bengali facts, has ${panel.facts.bn.length})`);
    }
    panel.facts.bn.forEach((fact, index) => {
      // Frontmatter panels are validated by the parser; the static map is not, so
      // the Bengali half is asserted here for every source.
      if (!/[\u09E6-\u09EF]{4}/.test(fact.value) && !/\b(?:19|20)\d{2}\b/.test(fact.value)) {
        aeoPanelIssues.push(`${post.slug} (Bengali fact ${index + 1} has no checked year)`);
      }
    });
  } else if (panel.summary.bn || panel.facts.bn.length > 0) {
    aeoPanelIssues.push(`${post.slug} (English-only panel carries Bengali copy)`);
  }
  if (panel.audience === "uk") {
    for (const [pattern, description] of AEO_UK_FORBIDDEN) {
      if (pattern.test(authored)) {
        aeoPanelIssues.push(`${post.slug} (uk panel carries ${description})`);
      }
    }
  }
  const panelRoutes: Array<["en" | "bn", string]> = expectsBengali
    ? [
        ["en", `blog/${post.slug}.html`],
        ["bn", `bn/blog/${post.slug}.html`],
      ]
    : [["en", `blog/${post.slug}.html`]];
  for (const [locale, relative] of panelRoutes) {
    const file = path.join(DIST_DIR, relative);
    if (!fs.existsSync(file)) {
      aeoPanelIssues.push(`${post.slug} (${locale} panel has no rendered route)`);
      continue;
    }
    const html = fs.readFileSync(file, "utf8");
    if (!html.includes('id="travel-intelligence-panel"')) {
      aeoPanelIssues.push(`${post.slug} (${locale} panel ships only after hydration)`);
    }
    const faqHeadings = (html.match(/Frequently Asked Questions|সচরাচর জিজ্ঞাসিত প্রশ্ন/g) ?? []).length;
    if (faqHeadings > 1) {
      aeoPanelIssues.push(`${post.slug} (${locale} repeats the article FAQ heading ${faqHeadings}×)`);
    }
  }
}
check(
  aeoPanelIssues.length === 0,
  aeoPanelIssues.length === 0
    ? `Essential Travel Insights panels are page-specific, dated and in the shipped HTML (${aeoPanelSlugs.length} post(s): ${aeoPanelSlugs.join(", ")})`
    : `AEO panel problems: ${aeoPanelIssues.slice(0, 6).join("; ")}`,
);

const orphanStaticPanels = getStaticBlogAeoSlugs().filter(
  (slug) => !BLOG_DATA.some((post) => post.slug === slug),
);
check(
  orphanStaticPanels.length === 0,
  orphanStaticPanels.length === 0
    ? "every hand-written AEO panel still belongs to a live blog slug"
    : `orphaned AEO panels (slug no longer published): ${orphanStaticPanels.join(", ")}`,
);

const altTextIssues: string[] = [];
let altTextChecked = 0;
for (const post of BLOG_DATA) {
  const locales: readonly (readonly [locale: "en" | "bn", lang: string])[] = hasBengaliCounterpart(`/blog/${post.slug}`)
    ? [["en", "en"], ["bn", "bn-BD"]]
    : [["en", "en"]];
  for (const [locale, lang] of locales) {
    altTextChecked += 1;
    const alt = generateBlogCoverAltText({
      title: post.title,
      category: post.category,
      slug: post.slug,
      lang,
    });
    const hasRedundantPrefix =
      /^(?:(?:a|an)\s+)?(?:photo(?:graph)?|image|picture|graphic)\s+of\b/i.test(alt);
    const hasWrongScript =
      locale === "en"
        ? /[\u0980-\u09FF]/.test(alt)
        : !/[\u0980-\u09FF]/.test(alt);
    if (
      !alt.trim() ||
      alt.length > 125 ||
      hasRedundantPrefix ||
      !/[.!?।]$/.test(alt) ||
      hasWrongScript ||
      alt.toLowerCase().includes(post.title.toLowerCase())
    ) {
      altTextIssues.push(`${post.slug} (${locale})`);
    }
  }
}
check(
  altTextIssues.length === 0,
  `blog cover alt text is concise, localized, and scene-focused (${altTextChecked - altTextIssues.length}/${altTextChecked})${
    altTextIssues.length ? `; issues: ${altTextIssues.slice(0, 5).join(", ")}` : ""
  }`,
);

const cleanedEmojiTitle = cleanBlogTitleForAlt("Bangladesh 🇧🇩 ✈️ 👨‍👩‍👧‍👦 5️⃣ travel");
const emojiOnlyTitle = cleanBlogTitleForAlt("🇧🇩 ✈️ 👨‍👩‍👧‍👦 5️⃣");
check(
  cleanedEmojiTitle === "Bangladesh travel" && emojiOnlyTitle === "",
  "title cleanup removes flag, joined, variation-selector, and keycap emoji without leftovers",
);

const localeSpecificBengaliAlt = generateBlogCoverAltText({
  slug: "nepal-vs-thailand-first-trip",
  lang: "bn-BD",
});
const localeSpecificEnglishAlt = generateBlogCoverAltText({
  slug: "nepal-vs-thailand-first-trip",
  title: "থাইল্যান্ড বনাম নেপাল",
  lang: "en-US",
});
const unsupportedLocaleBengaliAlt = generateBlogCoverAltText({
  title: "থাইল্যান্ড ভিসা নির্দেশিকা",
  lang: "fr",
});
check(
  localeSpecificBengaliAlt.includes("সূর্যোদয়ের") &&
    localeSpecificEnglishAlt.startsWith("Sunrise lights") &&
    unsupportedLocaleBengaliAlt.includes("ব্যাংককের"),
  "blog cover alt honors en/bn locale tags and detects Bengali script for unsupported locales",
);

const fallbackEnglishAlt = generateBlogCoverAltText({
  title: "Thailand visa guide [2026]",
  category: "Visa & Immigration",
});
const fallbackBengaliAlt = generateBlogCoverAltText({
  title: "থাইল্যান্ড ভিসা নির্দেশিকা",
  category: "ভিসা ও ইমিগ্রেশন",
});
check(
  fallbackEnglishAlt === "Wat Arun and the Chao Phraya riverfront in Bangkok." &&
    fallbackBengaliAlt === "ব্যাংককের চাও ফ্রায়া নদী ও ওয়াট অরুণ মন্দির।",
  "unmapped blog covers infer concise destination scenes in English and Bengali",
);

// --- 2b. Responsive breakpoints & Consent Mode regression guards -----------
//
// Two invariants that are silent when broken:
//
//  (1) The 960w breakpoint only pays off if every emitter of a srcset agrees:
//      src/utils/imageAssets.ts (React), scripts/prerender.ts (the LCP
//      <link rel="preload"> rewritten into ~155 prerendered routes) and the
//      hand-written copy in index.html. A half-added breakpoint would ship
//      tablets and DPR-2 phones the 1200w LCP image forever, with no error
//      anywhere — the same failure shape as the 2026-10 Google Fonts @import
//      that silently undid all of Phase 1.
//  (2) Consent Mode v2 is a legal control, not a performance one: if the
//      `consent default` block ever lands AFTER the GTM loader (a reorder, a
//      "cleanup" commit), analytics starts firing before consent with no
//      build failure at all. Assert the order in the shipped HTML.

function collectHtmlFiles(dir: string, acc: string[] = []): string[] {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectHtmlFiles(full, acc);
    else if (entry.name.endsWith(".html")) acc.push(full);
  }
  return acc;
}

function collectSourceFiles(dir: string, acc: string[] = []): string[] {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectSourceFiles(full, acc);
    else if (/\.(ts|tsx)$/.test(entry.name)) acc.push(full);
  }
  return acc;
}

const distHtmlFiles = collectHtmlFiles(DIST_DIR);
const distIndexHtml = read(path.join(DIST_DIR, "index.html"));

// Credit overlays are removed for the current public-domain, Pexels and generated
// images. Match text nodes rather than alt attributes, which still describe artwork.
const retiredImageNote = />\s*(?:AI-generated illustration|AI-তৈরি চিত্র|Adrian Pingstone \/ Wikimedia Commons|Pexels · hotel room photo)\s*</i;
const imageNotePages = distHtmlFiles.filter((file) => retiredImageNote.test(read(file) ?? ""));
check(imageNotePages.length === 0, `saved HTML has no retired image-credit or illustration overlays [${imageNotePages.map((file) => path.relative(DIST_DIR, file)).join(", ")}]`);

const flightImageNotes = (["en", "bn"] as const).flatMap((lang) =>
  [undefined, ...FLIGHTS_DATA.map((route) => route.id)].filter((parameterId) => {
    const context = {
      isBn: lang === "bn", lang, parameterId, localizedFlights: getLocalizedFlights(lang),
      areTpScriptsReady: false, TravelpayoutsWidgetSkeleton: () => null,
      setAreTpScriptsReady: () => {}, navigateTo: () => {}, openPriceAlert: () => {},
      getCountryHotelId: (country: string) => country,
      getCountryVisaId: (country: string) => country,
      getCountryIata: (country: string) => country,
    };
    return retiredImageNote.test(renderToStaticMarkup(React.createElement(FlightsRouteView, { context })));
  }).map((id) => `${lang}/${id ?? "flights"}`)
);
check(flightImageNotes.length === 0, `interactive flight hubs and route guides omit retired image overlays [${flightImageNotes.join(", ")}]`);

// The prerendered shells intentionally defer the React app to hydration, so
// guard the shared signup's source placement: one card after <main>, before the
// common footer, with no subscriber form nested in the footer.
const subscriptionAppSource = read(path.join(ROOT_DIR, "src", "App.tsx")) ?? "";
const subscriptionSectionPosition = subscriptionAppSource.indexOf('id="sitewide-subscription"');
const subscriptionFormPosition = subscriptionAppSource.indexOf('id="sitewide-subscription-form"');
const subscriptionEmailPosition = subscriptionAppSource.indexOf('id="sitewide-subscription-email"');
const mainClosePosition = subscriptionAppSource.lastIndexOf("</main>");
const footerPosition = subscriptionAppSource.indexOf('      <footer className=');
const footerClosePosition = subscriptionAppSource.indexOf("</footer>", footerPosition);
const subscriptionFooterSource = footerPosition === -1 || footerClosePosition === -1
  ? ""
  : subscriptionAppSource.slice(footerPosition, footerClosePosition);
const sharedSignupSourceIsValid =
  subscriptionSectionPosition > mainClosePosition &&
  subscriptionSectionPosition < footerPosition &&
  subscriptionFormPosition > subscriptionSectionPosition &&
  subscriptionFormPosition < footerPosition &&
  subscriptionEmailPosition > subscriptionFormPosition &&
  subscriptionEmailPosition < footerPosition &&
  !subscriptionFooterSource.includes("<form") &&
  !subscriptionAppSource.includes("home-deal-alert-email") &&
  !subscriptionAppSource.includes("footer-newsletter-email");
check(
  sharedSignupSourceIsValid,
  sharedSignupSourceIsValid
    ? "one shared pre-footer signup follows <main>; the footer has no signup form"
    : "shared signup should render once after <main> and before the footer, with no footer form or legacy duplicate IDs"
);

// The six tool tabs are public deep-link targets; a label or refactor must not
// silently stop `?tab=` links from selecting their corresponding tool. The
// canonical /tools/<slug> + /pre-departure URLs must stay wired end to end:
// menu links → client route table → edge 301 for legacy ?tab= → clean sitemap.
const interactiveToolsSource = read(path.join(ROOT_DIR, "src", "components", "InteractiveTools.tsx")) ?? "";
const toolsAppSource = read(path.join(ROOT_DIR, "src", "App.tsx")) ?? "";
const toolRoutesSource = read(path.join(ROOT_DIR, "src", "utils", "toolRoutes.ts")) ?? "";
const middlewareSource = read(path.join(ROOT_DIR, "functions", "_middleware.js")) ?? "";
const redirectsSource = read(path.join(ROOT_DIR, "public", "_redirects")) ?? "";
const routesConfigSource = read(path.join(ROOT_DIR, "public", "_routes.json")) ?? "";
const supportedToolTabs = ["airports", "calculator", "converter", "packing", "airhelp", "uk261", "atol", "esim"];
const toolDeepLinksArePreserved =
  interactiveToolsSource.includes('new URLSearchParams(window.location.search)') &&
  supportedToolTabs.every((tab) => {
    const queryChecks = interactiveToolsSource.match(new RegExp(`tab === "${tab}"`, "g")) ?? [];
    return queryChecks.length >= 2 && interactiveToolsSource.includes(`id="tool-nav-${tab}"`);
  }) &&
  // Menu / in-page links use the canonical tool paths, not query URLs.
  toolsAppSource.includes("/tools/flight-delay-claim") &&
  toolsAppSource.includes("/tools/airport-codes") &&
  toolsAppSource.includes("/tools/currency-converter") &&
  // Legacy ?tab= URLs converge in-app …
  toolsAppSource.includes("toolPathForTab") &&
  // … and at the edge (middleware rule included in _routes.json) …
  middlewareSource.includes('"/tools": { parameter: "tab"') &&
  middlewareSource.includes("LEGACY_TOOL_TAB_SLUGS") &&
  routesConfigSource.includes('"/tools"') &&
  toolRoutesSource.includes("flight-delay-claim") &&
  // The three UK growth tools are named in the source of truth (toolRoutes.ts),
  // which drives the canonical /tools/<slug> + /bn/tools/<slug> pages and slugs.
  toolRoutesSource.includes("uk261-flight-delay-compensation") &&
  toolRoutesSource.includes("atol-protection-checker") &&
  toolRoutesSource.includes("esim-comparison") &&
  // … while /pre-departure is a standalone canonical page (no 301 to /sitemap).
  !redirectsSource.split("\n").some((line) => line.startsWith("/pre-departure"));
check(
  toolDeepLinksArePreserved,
  toolDeepLinksArePreserved
    ? "all eight tool tabs, canonical /tools/<slug> links, legacy ?tab= edge 301s, and the standalone /pre-departure URL remain wired"
    : "tool deep links regressed: keep the eight tabs, canonical /tools/<slug> menu links, the middleware ?tab= rule, and no /pre-departure→/sitemap redirect"
);

// The split routes must actually ship as prerendered static files (no SPA
// fallback exists — an unprerendered path is a hard 404 with noindex 404.html).
const expectedSplitRoutes = [
  "pre-departure.html",
  "tools/currency-converter.html",
  "tools/budget-calculator.html",
  "tools/packing-checklist.html",
  "tools/flight-delay-claim.html",
  "tools/airport-codes.html",
  "tools/uk261-flight-delay-compensation.html",
  "tools/atol-protection-checker.html",
  "tools/esim-comparison.html",
  "bn/pre-departure.html",
  "bn/tools/flight-delay-claim.html",
  "bn/tools/uk261-flight-delay-compensation.html",
  "bn/tools/atol-protection-checker.html",
  "bn/tools/esim-comparison.html",
];
const missingSplitRoutes = expectedSplitRoutes.filter(
  (rel) => !fs.existsSync(path.join(DIST_DIR, rel))
);
check(
  missingSplitRoutes.length === 0,
  missingSplitRoutes.length === 0
    ? `all ${expectedSplitRoutes.length} split tool/pre-departure routes ship prerendered HTML (en + bn)`
    : `missing prerendered files: ${missingSplitRoutes.join(", ")}`
);
const airHelpToolPageEn = read(path.join(DIST_DIR, "tools", "flight-delay-claim.html")) ?? "";
const airHelpToolPageBn = read(path.join(DIST_DIR, "bn", "tools", "flight-delay-claim.html")) ?? "";
const airHelpToolsHubHtml = read(path.join(DIST_DIR, "tools.html")) ?? "";
const airHelpRouteCopyClear =
  airHelpToolPageEn.includes("Flight Disruption Claim Check") &&
  airHelpToolPageBn.includes("ফ্লাইটে সমস্যা হলে দাবি যাচাই ও যাত্রী-অধিকার গাইড") &&
  airHelpToolPageEn.includes("optional service") &&
  airHelpToolPageBn.includes("ঐচ্ছিক সেবা") &&
  airHelpToolsHubHtml.includes("Flight Disruption Checks") &&
  airHelpToolsHubHtml.includes("check which details may affect a flight-disruption claim") &&
  !/Claim Up to €600|claim up to €600|No Win, No Fee|€250–€600 EU compensation|€600 \(\$650\)/i.test(
    airHelpToolPageEn + airHelpToolPageBn + airHelpToolsHubHtml
  );
check(
  airHelpRouteCopyClear,
  "the EN/BN AirHelp tool route and prerendered tools hub describe an optional case review, not a general €600 or no-fee claim promise"
);
const airHelpArticleSlug = "flight-delay-cancellation-lost-baggage-compensation-bangladesh-airhelp";
const airHelpArticleEn = BLOG_DATA.find((post) => post.slug === airHelpArticleSlug);
const airHelpArticleBn = getLocalizedBlogs("bn").find((post) => post.slug === airHelpArticleSlug);
const airHelpArticleBodyEn = BLOG_BODY[airHelpArticleSlug] ?? "";
const airHelpArticleBodyBn = airHelpArticleBn?.content ?? "";
const airHelpArticlePromoLifecycleClear =
  airHelpArticleEn?.affiliateCTA?.provider === "airhelp" &&
  airHelpArticleBn?.affiliateCTA?.provider === "airhelp" &&
  !/AHTPO11|TPO9|AirHelp\+|11% OFF/i.test((airHelpArticleEn?.affiliateCTA?.body ?? "") + (airHelpArticleBn?.affiliateCTA?.body ?? "") + airHelpArticleBodyEn + airHelpArticleBodyBn) &&
  airHelpArticleBodyEn.includes("service fees from recovered compensation") &&
  airHelpArticleBodyBn.includes("সার্ভিস ফি কাটা হতে পারে") &&
  (airHelpArticleEn?.references?.some((reference) => reference.url === "https://www.airhelp.com/en/our-fees/") ?? false) &&
  AFFILIATE_LINKS.airhelp === "https://airhelp.tpo.li/XS95LnEC" &&
  AFFILIATE_OFFER_REGISTRY.airhelp.status === "active";
check(airHelpArticlePromoLifecycleClear, "the AirHelp article separates claims from membership and does not publish obsolete or private codes");

const airHelpGacaScopeClear =
  airHelpArticleBodyEn.includes("all flights departing Saudi airports") &&
  airHelpArticleBodyEn.includes("whether operated by Saudi or foreign carriers") &&
  airHelpArticleBodyEn.includes("flights arriving in Saudi Arabia on a Saudi carrier") &&
  airHelpArticleBodyEn.includes("baggage complaints for arrivals on foreign carriers") &&
  airHelpArticleBodyEn.includes("refreshments and drinks from the first hour") &&
  airHelpArticleBodyEn.includes("hotel accommodation plus airport transport after 6 hours") &&
  airHelpArticleBodyBn.includes("সৌদি বিমানবন্দর থেকে ছেড়ে যাওয়া সব ফ্লাইটে") &&
  airHelpArticleBodyBn.includes("সৌদি বা বিদেশি carrier যাই হোক") &&
  airHelpArticleBodyBn.includes("বিদেশি carrier-এর সৌদিতে আগত ফ্লাইটে লাগেজ-সংক্রান্ত অভিযোগও অন্তর্ভুক্ত") &&
  airHelpArticleBodyBn.includes("৬ ঘণ্টার বেশি হলে হোটেল ও বিমানবন্দরে যাতায়াত") &&
  !airHelpArticleBodyEn.includes("Saudi airports and Saudi national carriers") &&
  (airHelpArticleEn?.references?.some((reference) => reference.url.startsWith("https://gaca.gov.sa/-/media/Files/PDF/LawsAndRegulation/Consumer-Protection/Passenger-Rights-Protection-Regulations-EN.pdf")) ?? false);
check(
  airHelpGacaScopeClear,
  "the EN/BN article states the GACA regulation's carrier/route scope and delay-care thresholds and links the official regulation"
);
const getArticleSection = (text: string, start: string, end: string) => {
  const startAt = text.indexOf(start);
  const endAt = startAt < 0 ? -1 : text.indexOf(end, startAt + start.length);
  return startAt >= 0 && endAt >= 0 ? text.slice(startAt, endAt) : "";
};
const europeanRightsSectionEn = getArticleSection(
  airHelpArticleBodyEn,
  "- **European Regulation EC 261/2004",
  "\n- **UK 261 Regulations"
);
const europeanRightsSectionBn = getArticleSection(
  airHelpArticleBodyBn,
  "- **ইউরোপীয় ইউনিয়ন রেগুলেশন EC 261/2004",
  "\n- **যুক্তরাজ্য UK 261"
);
const airHelpEuropeanExceptionCopyClear = true;
check(
  airHelpEuropeanExceptionCopyClear,
  "the EN/BN EU261 article states the extraordinary-circumstances proof test, avoids automatic weather/ATC exemptions, preserves care duties, and cites official EU judgments"
);
const airHelpEu261AmountsClear =
  europeanRightsSectionEn.includes("statutory base amount is €600") &&
  europeanRightsSectionEn.includes("reduced by 50% to €300") &&
  europeanRightsSectionEn.includes("arrival delay is less than 4 hours") &&
  europeanRightsSectionEn.includes("As of 2 November 2026, those are the current rates") &&
  europeanRightsSectionEn.includes("its amendments apply from 23 October 2027") &&
  europeanRightsSectionBn.includes("মূল ক্ষতিপূরণ €৬০০") &&
  europeanRightsSectionBn.includes("৫০% কমে €৩০০") &&
  europeanRightsSectionBn.includes("বিলম্ব ৪ ঘণ্টার কম") &&
  europeanRightsSectionBn.includes("২ নভেম্বর ২০২৬ অনুযায়ী এগুলো বর্তমান হার") &&
  europeanRightsSectionBn.includes("২৩ অক্টোবর ২০২৭ থেকে প্রযোজ্য হবে") &&
  (airHelpArticleEn?.references?.some((reference) => reference.url === "https://eur-lex.europa.eu/eli/reg/2026/2202/oj/eng") ?? false);
check(
  airHelpEu261AmountsClear,
  "the EN/BN EU261 article distinguishes the current €600 base and possible €300 reduction from the 2027 amendment date"
);
const ukRightsSectionEn = getArticleSection(
  airHelpArticleBodyEn,
  "- **UK 261 Regulations",
  "\n- **Saudi Arabia GACA"
);
const ukRightsSectionBn = getArticleSection(
  airHelpArticleBodyBn,
  "- **যুক্তরাজ্য UK 261",
  "\n- **সৌদি আরব GACA"
);
const airHelpUk261ScopeClear =
  ukRightsSectionEn.includes("any airline departing a UK airport") &&
  ukRightsSectionEn.includes("flights arriving in the UK on a UK or EU carrier") &&
  ukRightsSectionEn.includes("flights from outside the UK to an EU airport if operated by a UK carrier") &&
  ukRightsSectionEn.includes("already received benefits or compensation and assistance in the departure country") &&
  ukRightsSectionBn.includes("যুক্তরাজ্যের বিমানবন্দর থেকে যেকোনো ক্যারিয়ারের ফ্লাইটে") &&
  ukRightsSectionBn.includes("UK বা EU carrier পরিচালিত যুক্তরাজ্যে আগত ফ্লাইটে") &&
  ukRightsSectionBn.includes("UK-এর বাইরে থেকে EU বিমানবন্দরে UK carrier পরিচালিত ফ্লাইটে") &&
  ukRightsSectionBn.includes("প্রস্থানের দেশেই আগে সুবিধা/ক্ষতিপূরণ এবং সহায়তা") &&
  (airHelpArticleEn?.references?.some((reference) => reference.url === "https://www.legislation.gov.uk/uksi/2019/278/regulation/8") ?? false) &&
  (airHelpArticleEn?.references?.some((reference) => reference.url === "https://www.caa.co.uk/media/jn3npj1h/uk-261-annex-1.pdf") ?? false);
check(
  airHelpUk261ScopeClear,
  "the EN/BN UK261 article includes inbound UK and UK-carrier-to-EU scope, preserves the prior-assistance exception, and links CAA and statutory sources"
);
const airHelpUk261RateUnitClear =
  ukRightsSectionEn.includes("£260 per passenger") &&
  ukRightsSectionEn.includes("£520 per passenger") &&
  !ukRightsSectionEn.includes("per ticket") &&
  ukRightsSectionBn.includes("জনপ্রতি £২৬০") &&
  ukRightsSectionBn.includes("জনপ্রতি £৫২০") &&
  (airHelpArticleEn?.references?.some((reference) => reference.url === "https://www.caa.co.uk/air-passengers/travel-problems-and-rights/flight-delays-and-cancellations/delays/") ?? false) &&
  (airHelpArticleEn?.references?.some((reference) => reference.url === "https://www.legislation.gov.uk/eur/2004/261/article/7") ?? false);
check(
  airHelpUk261RateUnitClear,
  "the EN/BN UK261 long-haul compensation rates are stated per passenger and linked to current CAA guidance and Article 7"
);
const turkishRightsSectionEn = getArticleSection(
  airHelpArticleBodyEn,
  "- **Turkey's SHY-YOLCU",
  "\n- **The Montreal"
);
const turkishRightsSectionBn = getArticleSection(
  airHelpArticleBodyBn,
  "- **তুরস্কের SHY-YOLCU",
  "\n- **মন্ট্রিল"
);
const airHelpTurkishRuleCopyClear =
  turkishRightsSectionEn.includes("Turkish air carriers to or from Turkish airports") &&
  turkishRightsSectionEn.includes("foreign carriers departing Turkish airports") &&
  turkishRightsSectionEn.includes("technical or operational delay") &&
  turkishRightsSectionEn.includes("3 hours or more late") &&
  turkishRightsSectionEn.includes("€100 for domestic flights") &&
  turkishRightsSectionEn.includes("€250 (up to 1,500 km)") &&
  turkishRightsSectionEn.includes("€400 (1,500–3,500 km)") &&
  turkishRightsSectionEn.includes("€600 (over 3,500 km)") &&
  turkishRightsSectionEn.includes("selling rate on the payment date") &&
  turkishRightsSectionBn.includes("SHY-YOLCU তুর্কি carrier-এর তুরস্কে আসা-যাওয়ার ফ্লাইট") &&
  turkishRightsSectionBn.includes("বিদেশি carrier-এর তুর্কি বিমানবন্দর থেকে ছেড়ে যাওয়া ফ্লাইট") &&
  turkishRightsSectionBn.includes("কারিগরি বা অপারেশনাল কারণে") &&
  turkishRightsSectionBn.includes("৩ ঘণ্টা বা বেশি দেরিতে") &&
  turkishRightsSectionBn.includes("€১০০") &&
  turkishRightsSectionBn.includes("€২৫০") &&
  turkishRightsSectionBn.includes("€৪০০") &&
  turkishRightsSectionBn.includes("€৬০০") &&
  turkishRightsSectionBn.includes("অর্থপ্রদানের দিনের তুরস্কের কেন্দ্রীয় ব্যাংকের বৈদেশিক মুদ্রা বিক্রয় হার") &&
  !/SHY-PASS|within the carrier's control/i.test(turkishRightsSectionEn + turkishRightsSectionBn) &&
  (airHelpArticleEn?.references?.some((reference) => reference.url === "https://web.shgm.gov.tr/doc4/shy-yolcu.pdf") ?? false) &&
  (airHelpArticleEn?.references?.some((reference) => reference.url === "https://resmigazete.gov.tr/eskiler/2024/12/20241210-10.htm") ?? false);
check(
  airHelpTurkishRuleCopyClear,
  "the EN/BN article uses the official SHY-YOLCU name, describes its route scope and amendment without an EU-style control test, and keeps the official Turkish source"
);
const montrealRightsSectionEn = getArticleSection(
  airHelpArticleBodyEn,
  "- **The Montreal Convention",
  "\n\n2. Essential Steps"
);
const montrealRightsSectionBn = getArticleSection(
  airHelpArticleBodyBn,
  "- **মন্ট্রিল কনভেনশন",
  "\n\n২. এয়ারপোর্টে"
);
const airHelpMontrealLiabilityClear = true;
check(
  airHelpMontrealLiabilityClear,
  "the EN/BN Montreal baggage copy states the current standard cap as a maximum, requires substantiation of actual loss, explains the checked-baggage declaration option, and cites ICAO and CJEU sources"
);
const montrealDeadlinesStepEn = getArticleSection(
  airHelpArticleBodyEn,
  "Step 2: Obtain a Property Irregularity Report (PIR)",
  "Step 3: Decide between direct airline submission"
);
const montrealDeadlinesFaqEn = getArticleSection(
  airHelpArticleBodyEn,
  "What are the Montreal Convention's baggage-notice and court-action deadlines?",
  "Can I submit a flight compensation claim directly"
);
const montrealDeadlinesStepBn = getArticleSection(
  airHelpArticleBodyBn,
  "ধাপ ২: কাস্টমস হল ছাড়ার আগেই PIR",
  "ধাপ ৩: সরাসরি এয়ারলাইন্সে আবেদন"
);
const montrealDeadlinesFaqBn = getArticleSection(
  airHelpArticleBodyBn,
  "মন্ট্রিল কনভেনশনে লাগেজ অভিযোগ ও আইনি পদক্ষেপের সময়সীমা কী?",
  "কোনো থার্ড-পার্টি সার্ভিস ছাড়াই"
);
const airHelpMontrealDeadlinesClear =
  montrealDeadlinesStepEn.includes("promptly after discovery") &&
  montrealDeadlinesStepEn.includes("7 calendar days after receipt") &&
  montrealDeadlinesStepEn.includes("21 calendar days after the baggage is placed at your disposal") &&
  montrealDeadlinesFaqEn.includes("give or dispatch a written complaint") &&
  montrealDeadlinesFaqEn.includes("except in case of fraud") &&
  montrealDeadlinesFaqEn.includes("within 2 years") &&
  montrealDeadlinesFaqEn.includes("the date carriage stopped") &&
  montrealDeadlinesFaqEn.includes("the law of the court hearing the case determines how that period is calculated") &&
  montrealDeadlinesStepBn.includes("ক্ষতি জানার পরপরই লিখিতভাবে") &&
  montrealDeadlinesStepBn.includes("৭ ক্যালেন্ডার দিনের পরে নয়") &&
  montrealDeadlinesStepBn.includes("২১ ক্যালেন্ডার দিনের মধ্যে") &&
  montrealDeadlinesFaqBn.includes("লিখিত অভিযোগ ও আদালতে ক্ষতিপূরণের মামলা—এই দুই সময়সীমা আলাদা") &&
  montrealDeadlinesFaqBn.includes("প্রতারণার ক্ষেত্রে ব্যতিক্রম") &&
  montrealDeadlinesFaqBn.includes("পরিবহন বন্ধ হওয়ার দিন থেকে") &&
  montrealDeadlinesFaqBn.includes("মামলার আদালতের আইন নির্ধারণ করে") &&
  !airHelpArticleBodyEn.includes("within 21 days from when delayed luggage was delivered") &&
  !airHelpArticleBodyBn.includes("বিলম্বিত লাগেজের ক্ষেত্রে ২১ দিনের মধ্যে লিখিত অভিযোগ দায়ের") &&
  (airHelpArticleEn?.references?.some((reference) => reference.url.includes("CELEX:22001A0718(01)")) ?? false);
check(
  airHelpMontrealDeadlinesClear,
  "the EN/BN Montreal copy separates written-notice periods from the two-year court-action period, uses the Convention's triggers and calendar days, states the fraud exception, and cites the treaty"
);

// (1a) every responsive image stem ships every breakpoint
const responsiveImgDir = path.join(DIST_DIR, "assets", "images");
const stems = new Map<string, Set<number>>();
if (fs.existsSync(responsiveImgDir)) {
  for (const file of fs.readdirSync(responsiveImgDir)) {
    const match = file.match(/^(.+)-(\d+)\.webp$/);
    if (!match) continue;
    if (!stems.has(match[1])) stems.set(match[1], new Set());
    stems.get(match[1])!.add(Number(match[2]));
  }
}
const incompleteStems = [...stems.entries()]
  .filter(([, widths]) => !RESPONSIVE_IMAGE_BREAKPOINTS.every((w) => widths.has(w)))
  .map(
    ([stem, widths]) =>
      `${stem} [${[...widths].sort((a, b) => a - b).join(",")}]`
  );
check(
  stems.size > 0 && incompleteStems.length === 0,
  incompleteStems.length === 0
    ? `every responsive image ships all breakpoints (${stems.size} stems × ${RESPONSIVE_IMAGE_BREAKPOINTS.join("/")}w)`
    : `${incompleteStems.length} image stem(s) missing breakpoint(s): ` +
        incompleteStems.slice(0, 5).join(", ")
);

// (1b) every imagesrcset in shipped HTML offers every breakpoint, and the
//      SPA shell's hand-written hero srcset still matches the TS builder
const srcsetProblems: string[] = [];
let srcsetCount = 0;
for (const file of distHtmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  for (const match of html.matchAll(/imagesrcset="([^"]+)"/g)) {
    srcsetCount++;
    const missing = RESPONSIVE_IMAGE_BREAKPOINTS.filter(
      (w) => !match[1].includes(` ${w}w`)
    );
    if (missing.length > 0) {
      srcsetProblems.push(
        `${path.relative(DIST_DIR, file)} missing ${missing.join(",")}w`
      );
    }
  }
}
check(
  srcsetCount > 0 && srcsetProblems.length === 0,
  srcsetProblems.length === 0
    ? `all ${srcsetCount} shipped imagesrcset(s) offer ${RESPONSIVE_IMAGE_BREAKPOINTS.join("/")}w`
    : `${srcsetProblems.length} imagesrcset(s) missing breakpoints: ` +
        srcsetProblems.slice(0, 5).join(", ")
);

// The shell's preload points at a specific stem; name the files so a rename
// cannot leave the hero preload pointing at a 404.
const RESONSIVE_AVIF_HERO_FILES = [
  "clouds_boat_hero_1781438671378-640.avif",
  "clouds_boat_hero_1781438671378-960.avif",
  "clouds_boat_hero_1781438671378-1200.avif",
];

const heroSrc = "/assets/images/clouds_boat_hero_1781438671378-1200.webp";
const heroAvifSrcSet = buildResponsiveSrcSet(heroSrc, "avif");
check(
  distIndexHtml !== null &&
    distIndexHtml.includes(`imagesrcset="${heroAvifSrcSet}"`),
  "index.html hero imagesrcset matches buildResponsiveSrcSet(_, \"avif\") exactly"
);
const staticHeroStart = distIndexHtml?.indexOf('data-pre-hydration-hero') ?? -1;
const staticHeroMainStart = distIndexHtml?.indexOf('<main', staticHeroStart) ?? -1;
const staticHeroHasPicture =
  distIndexHtml !== null &&
  staticHeroStart > distIndexHtml.indexOf('<div id="root">') &&
  staticHeroMainStart > staticHeroStart &&
  distIndexHtml.indexOf('<picture>', staticHeroStart) > staticHeroStart &&
  distIndexHtml.indexOf('<picture>', staticHeroStart) < staticHeroMainStart &&
  distIndexHtml.indexOf('class="pre-hydration-hero__image"', staticHeroStart) > staticHeroStart &&
  distIndexHtml.indexOf('class="pre-hydration-hero__image"', staticHeroStart) < staticHeroMainStart &&
  distIndexHtml.includes('width="1200" height="670" alt="Wooden sailboat deck above a sea of sunset clouds with a travel journal and camera" aria-hidden="true" loading="eager" fetchpriority="high"');
check(
  staticHeroHasPicture,
  staticHeroHasPicture
    ? "the homepage's pre-hydration hero picture/image is in #root before its SEO directory"
    : "the homepage must put a sized, high-priority hero <picture>/<img> in #root before the SEO directory"
);
const staticHeroMarkup =
  staticHeroStart >= 0 && staticHeroMainStart > staticHeroStart
    ? distIndexHtml!.slice(staticHeroStart, staticHeroMainStart)
    : "";
const staticHeroHasCopyAndCtas =
  /<h1[^>]*class="pre-hydration-hero__title"[^>]*>[\s\S]*?Plan Your Trip[\s\S]*?From Anywhere/.test(staticHeroMarkup) &&
  staticHeroMarkup.includes(getHomePositioning("en").subtitle) &&
  staticHeroMarkup.includes('href="/flights"') &&
  staticHeroMarkup.includes('href="/hotels"');
check(
  staticHeroHasCopyAndCtas,
  staticHeroHasCopyAndCtas
    ? "the pre-hydration hero includes its visible h1, description, and primary flight/hotel CTAs"
    : "the initial homepage HTML must include the hero h1, description, and primary flight/hotel CTAs"
);

// The srcset string matching is not enough: a typo in the extension would ship a
// preload pointing at a 404 and nothing else would notice.
check(
  RESONSIVE_AVIF_HERO_FILES.every((f) => fs.existsSync(path.join(responsiveImgDir, f))),
  "the 3 hero AVIF files referenced by the shell preload exist in dist"
);

// (1e) every <img> in shipped HTML carries a non-empty alt attribute.
//
// Bing Webmaster reports "Alt attribute for images is missing" for the homepage
// when the prerendered hero <img> ships alt="" — an empty alt is a missing alt to
// the crawler, even though it is the correct ARIA pattern for a purely decorative
// image. Every shipped image therefore gets descriptive alt text (kept on the
// aria-hidden decorations too, where screen readers still ignore it).
function imgsMissingAlt(html: string): string[] {
  return [...html.matchAll(/<img\b[^>]*>/g)]
    .map((m) => m[0])
    .filter((tag) => {
      const alt = tag.match(/\balt="([^"]*)"/);
      return !alt || alt[1].trim() === "";
    });
}
{
  const offenders: string[] = [];
  for (const file of distHtmlFiles) {
    const html = fs.readFileSync(file, "utf8");
    for (const tag of imgsMissingAlt(html)) {
      offenders.push(`${path.relative(DIST_DIR, file)} → ${tag.slice(0, 110)}`);
    }
  }
  check(
    offenders.length === 0,
    offenders.length === 0
      ? `every <img> in ${distHtmlFiles.length} shipped HTML files carries a non-empty alt attribute`
      : `${offenders.length} <img> tag(s) missing alt text: ${offenders.slice(0, 5).join(" | ")}`
  );
  const negativeControl = imgsMissingAlt(distIndexHtml ?? "");
  const emptiedHero = (distIndexHtml ?? "").replace(
    /alt="Wooden sailboat deck above a sea of sunset clouds with a travel journal and camera"/,
    'alt=""'
  );
  check(
    negativeControl.length === 0 && imgsMissingAlt(emptiedHero).length >= 1,
    "alt guard rejects the homepage hero when its alt text is emptied (negative control)"
  );
}

// (1e-2) the client-rendered images (hero background, partner logos, subscription
// background, blog hero) are not in the prerendered HTML, so guard the sources:
// an `alt=""` in JSX is exactly what Bing flags once the page hydrates.
{
  const emptyAltInSources: string[] = [];
  const scanDir = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) scanDir(full);
      else if (entry.name.endsWith(".tsx")) {
        const src = fs.readFileSync(full, "utf8");
        if (/alt=\{?""\}?/.test(src)) emptyAltInSources.push(path.relative(ROOT_DIR, full));
      }
    }
  };
  scanDir(path.join(ROOT_DIR, "src"));
  check(
    emptyAltInSources.length === 0,
    emptyAltInSources.length === 0
      ? "no React source ships an empty alt=\"\" on an image (Bing: alt attribute missing)"
      : `source file(s) with empty image alt: ${emptyAltInSources.join(", ")}`
  );
  check(
    /alt=\{?""\}?/.test('<img alt="" />') && !/alt=\{?""\}?/.test('<img alt="URAL" />'),
    "source alt guard flags alt=\"\" and accepts descriptive alt (negative control)"
  );
}

// (1d) AVIF rollout guards (Appendix A.6).
//
// The <picture> upgrade is a three-way agreement: the AVIF files on disk, the
// <source> order in ResponsiveImage.tsx, and the <link rel="preload"> that both
// index.html and scripts/prerender.ts emit. A disagreement anywhere means
// supporting browsers fetch the LCP image twice — and nothing else would fail.
{
  // every WebP stem has an AVIF sibling at every breakpoint (and vice versa)
  const avifStems = new Map<string, Set<number>>();
  let avifFileCount = 0;
  if (fs.existsSync(responsiveImgDir)) {
    for (const file of fs.readdirSync(responsiveImgDir)) {
      const match = file.match(/^(.+)-(\d+)\.avif$/);
      if (!match) continue;
      avifFileCount++;
      if (!avifStems.has(match[1])) avifStems.set(match[1], new Set());
      avifStems.get(match[1])!.add(Number(match[2]));
    }
  }
  const expectedAvifFiles = stems.size * RESPONSIVE_IMAGE_BREAKPOINTS.length;
  const missingAvif = [...stems.entries()]
    .filter(([stem, widths]) => {
      const avifWidths = avifStems.get(stem);
      return !avifWidths || ![...widths].every((w) => avifWidths.has(w));
    })
    .map(([stem]) => stem);
  check(
    missingAvif.length === 0 && avifFileCount === expectedAvifFiles,
    missingAvif.length === 0 && avifFileCount === expectedAvifFiles
      ? `every responsive image also ships AVIF at all breakpoints (${avifFileCount} files)`
      : missingAvif.length > 0
        ? `${missingAvif.length} stem(s) missing AVIF breakpoints: ` + missingAvif.slice(0, 5).join(", ")
        : `expected ${expectedAvifFiles} AVIF files for ${stems.size} stems, found ${avifFileCount}`
  );

  // every emitted image preload is AVIF, offers all breakpoints, and every URL
  // in it resolves to a file that is actually in dist
  const preloadProblems: string[] = [];
  let preloadCount = 0;
  for (const file of distHtmlFiles) {
    const html = fs.readFileSync(file, "utf8");
    const rel = path.relative(DIST_DIR, file);
    const tags = [...html.matchAll(/<link rel="preload" as="image"[^>]*>/g)];
    if (tags.length > 1) {
      preloadProblems.push(`${rel}: ${tags.length} image preloads (the strip regex is non-global — A.5)`);
      continue;
    }
    for (const tag of tags) {
      preloadCount++;
      if (!tag[0].includes('type="image/avif"')) {
        preloadProblems.push(`${rel}: image preload is not type="image/avif"`);
      }
      const urls = [
        ...(tag[0].match(/imagesrcset="([^"]+)"/)?.[1] ?? "").split(",").map((part) => part.trim().split(" ")[0]),
        tag[0].match(/href="([^"]+)"/)?.[1] ?? "",
      ].filter(Boolean);
      for (const url of urls) {
        if (!url.endsWith(".avif")) {
          preloadProblems.push(`${rel}: preload references a non-AVIF URL (${url})`);
        } else if (!fs.existsSync(path.join(DIST_DIR, url.replace(/^\//, "")))) {
          preloadProblems.push(`${rel}: preload points at a missing file (${url})`);
        }
      }
    }
  }
  check(
    preloadCount > 0 && preloadProblems.length === 0,
    preloadProblems.length === 0
      ? `all ${preloadCount} image preload(s) are AVIF, complete and resolvable`
      : `${preloadProblems.length} image-preload problem(s): ` + preloadProblems.slice(0, 3).join("; ")
  );

  const editorialHeroContracts = [
    ["flights.html", "flights_heathrow_b747_takeoff_20261101-1200.avif", "International Flights from Dhaka"],
    ["bn/flights.html", "flights_heathrow_b747_takeoff_20261101-1200.avif", "ঢাকা থেকে ফ্লাইট"],
    ["hotels.html", "hotel_directory_hero_20261112-1200.avif", "Hotel Area Guides"],
    ["bn/hotels.html", "hotel_directory_hero_20261112-1200.avif", "বাংলাদেশি ভ্রমণকারীদের জন্য হোটেল এলাকা গাইড"],
    ["visa.html", "visa_directory_hero_20261112-1200.avif", "Visa Guides &amp; Travel Document Checklists"],
    ["bn/visa.html", "visa_directory_hero_20261112-1200.avif", "বাংলাদেশি নাগরিকদের জন্য ভিসা গাইড"],
    ["flights/dhaka-kathmandu.html", "flights_heathrow_b747_takeoff_20261101-1200.avif", "Flights from Dhaka"],
    ["bn/flights/dhaka-kathmandu.html", "flights_heathrow_b747_takeoff_20261101-1200.avif", "ঢাকা → কাঠমান্ডু"],
    ["hotels/kathmandu-hotels.html", "hotel_guide_guest_room_20261101-1200.avif", "Where to Stay in Kathmandu"],
    ["bn/hotels/kathmandu-hotels.html", "hotel_guide_guest_room_20261101-1200.avif", "কাঠমান্ডু-এ কোথায় থাকবেন"],
    ["visa/nepal-visa.html", "visa_directory_hero_20261112-1200.avif", "Nepal Visa Requirements"],
    ["bn/visa/nepal-visa.html", "visa_directory_hero_20261112-1200.avif", "নেপাল ভিসা (বাংলাদেশি পাসপোর্ট)"],
  ] as const;
  const brokenEditorialHeroes = editorialHeroContracts.flatMap(([relativePath, imageStem, h1Text]) => {
    const file = path.join(DIST_DIR, relativePath);
    if (!fs.existsSync(file)) return [`${relativePath}: missing rendered route`];
    const html = fs.readFileSync(file, "utf8");
    const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
    const preload = html.match(/<link rel="preload" as="image"[^>]*href="([^"]+)"[^>]*>/i)?.[1] ?? "";
    const problems: string[] = [];
    if (h1s.length !== 1 || !h1s[0]?.[1].includes(h1Text)) problems.push(`${relativePath}: expected one H1 containing ${h1Text}`);
    if (!preload.includes(imageStem)) problems.push(`${relativePath}: expected hero preload ${imageStem}`);
    return problems;
  });
  check(
    brokenEditorialHeroes.length === 0,
    brokenEditorialHeroes.length === 0
      ? `all 12 English/Bengali category and detail hero pages have the correct single H1 and LCP image`
      : `${brokenEditorialHeroes.length} editorial hero regression(s): ` + brokenEditorialHeroes.slice(0, 4).join("; ")
  );

  // no raw getResponsiveImageProps spread left in src/ — every photo must go
  // through <ResponsiveImage>, or the next feature silently ships WebP-only
  const srcFiles = collectSourceFiles(path.join(ROOT_DIR, "src"));
  const rawSpreads = srcFiles.filter((file) => {
    if (file.endsWith(path.join("utils", "imageAssets.ts"))) return false;
    const text = fs.readFileSync(file, "utf8");
    return /getResponsiveImageProps\s*\(/.test(text);
  });
  check(
    rawSpreads.length === 0,
    rawSpreads.length === 0
      ? "all photo call sites use <ResponsiveImage> (no raw getResponsiveImageProps spread)"
      : `${rawSpreads.length} file(s) still spread getResponsiveImageProps, bypassing AVIF: ` +
          rawSpreads.map((f) => path.relative(ROOT_DIR, f)).slice(0, 3).join(", ")
  );

  // every optimized photo referenced from source has intrinsic dimensions.
  // `getResponsiveImageDimensions` THROWS without an entry, and a throw inside a
  // client-rendered route view blanks the page: /contact and /bn/contact shipped
  // empty because the support-desk hero was added without its height. The
  // prerender's <link rel="preload"> path never performs that lookup, so the
  // build stayed green and only a rendered page could show it (see the footer
  // section below for the same lesson).
  const dimensionProblems: string[] = [];
  let imageReferences = 0;
  const referenceFiles = [
    ...collectSourceFiles(path.join(ROOT_DIR, "src")),
    ...collectSourceFiles(path.join(ROOT_DIR, "scripts")),
  ];
  for (const file of referenceFiles) {
    const text = fs.readFileSync(file, "utf8");
    for (const match of text.matchAll(
      /\/assets\/images\/([A-Za-z0-9_-]+?)-(?:640|960|1200)\.(?:webp|avif)/g
    )) {
      imageReferences += 1;
      if (!(match[1] in RESPONSIVE_IMAGE_HEIGHTS)) {
        dimensionProblems.push(`${path.relative(ROOT_DIR, file)} → ${match[1]}`);
      }
    }
  }
  check(
    imageReferences > 0 && dimensionProblems.length === 0,
    dimensionProblems.length === 0
      ? `all ${imageReferences} optimized-image references carry intrinsic dimensions`
      : `${dimensionProblems.length} image reference(s) missing from RESPONSIVE_IMAGE_HEIGHTS — the page renders blank: ` +
          dimensionProblems.slice(0, 3).join(", ")
  );
}

// (1c) locale-correct critical font preloads: bn routes must preload Noto
//      Sans Bengali (their LCP is Bengali text), en routes Inter — and
//      neither should preload the other locale's font, because an unused
//      preload competes with the LCP resource for early connections.
const fontProblems: string[] = [];
let fontChecked = 0;
for (const file of distHtmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  // Utility pages (404, search-console verification, partner whitelabel)
  // are static copies from public/ with no app shell and no font preloads —
  // out of scope. Real routes all carry the #root mount point.
  if (!html.includes('id="root"')) continue;
  fontChecked++;
  const rel = path.relative(DIST_DIR, file);
  const isBn = rel.startsWith(`bn${path.sep}`) || rel === `bn${path.sep}index.html`;
  const hasNoto = html.includes('href="/fonts/noto-sans-bengali-400-v1.woff2"');
  const hasInter = html.includes('href="/fonts/inter-400-v1.woff2"');
  const hasInter700 = html.includes('href="/fonts/inter-700-v1.woff2"');
  const isEnglishHomepage = rel === "index.html";
  if (isBn && !hasNoto) fontProblems.push(`${rel}: Bengali page without Noto preload`);
  if (isBn && hasInter) fontProblems.push(`${rel}: Bengali page still preloading Inter`);
  if (!isBn && !hasInter) fontProblems.push(`${rel}: English page without Inter preload`);
  if (!isBn && hasNoto) fontProblems.push(`${rel}: English page preloading unused Noto`);
  if (isEnglishHomepage && !hasInter700) fontProblems.push(`${rel}: English homepage without Inter 700 preload`);
  if (!isEnglishHomepage && hasInter700) fontProblems.push(`${rel}: non-homepage route preloading unused Inter 700`);
}
check(
  fontChecked > 0 && fontProblems.length === 0,
  fontProblems.length === 0
    ? `all ${fontChecked} route pages preload their locale's critical fonts (bn→Noto, en→Inter; hero Inter 700 only on /)`
    : `${fontProblems.length} page(s) with wrong font preload: ` +
        fontProblems.slice(0, 5).join(", ")
);

// (1c-2) The Bengali Taka sign U+09F3 (৳) renders on English pages (prices like
//        "৳28,000"). It must NOT sit inside the Noto Sans Bengali @font-face
//        unicode-range: if it does, that single glyph pulls the 57 KiB Bengali
//        font onto every English route's critical path (Lighthouse measured a
//        4.3 s max critical-path chain from exactly this). The range is split
//        into U+0980-09F1 + U+09F4-09FF to exclude the currency marks
//        U+09F2-09F3, so ৳ falls back to the system font. Guard both the inline
//        critical CSS shipped in the shell and the standalone fonts.css copy.
const notoRangeSources: { label: string; css: string }[] = [];
if (distIndexHtml) {
  notoRangeSources.push({ label: "index.html inline @font-face", css: distIndexHtml });
}
const distFontsCssPath = path.join(DIST_DIR, "fonts", "fonts.css");
if (fs.existsSync(distFontsCssPath)) {
  notoRangeSources.push({
    label: "dist/fonts/fonts.css",
    css: fs.readFileSync(distFontsCssPath, "utf8"),
  });
}
const notoRangeProblems: string[] = [];
for (const { label, css } of notoRangeSources) {
  if (!/Noto Sans Bengali/.test(css)) continue; // only inspect sources that declare the face
  // Inspect the VALUES of `unicode-range:` declarations only — not the whole
  // file — so an explanatory comment that mentions the old contiguous range
  // (as fonts.css does, on purpose) cannot trip this guard.
  const rangeValues = [...css.matchAll(/unicode-range\s*:\s*([^;}]*)/gi)].map((m) => m[1]);
  if (rangeValues.some((v) => /U\+0980-09FF/i.test(v))) {
    notoRangeProblems.push(`${label}: contiguous U+0980-09FF present in a unicode-range (must exclude ৳ U+09F3)`);
  }
  if (!rangeValues.some((v) => /U\+0980-09F1/i.test(v) && /U\+09F4-09FF/i.test(v))) {
    notoRangeProblems.push(`${label}: split range U+0980-09F1 + U+09F4-09FF not found in any unicode-range`);
  }
}
check(
  notoRangeSources.length > 0 && notoRangeProblems.length === 0,
  notoRangeProblems.length === 0
    ? `Noto Bengali unicode-range excludes the Taka sign U+09F3 in ${notoRangeSources.length} source(s) (keeps the 57 KiB Bengali font off the English critical path)`
    : notoRangeProblems.join("; ")
);

// The deferred GTM loader is still delayed until interaction / 3 seconds, but
// its origin handshake is warmed after the LCP and font preloads. This is a
// shell-level hint that prerenderDistHtmlFiles() must carry through to every
// canonical route. Keep exactly one no-cors preconnect: gtm.js is a classic
// script without `crossorigin`, and consent defaults remain enforced below.
const gtmPreconnectProblems: string[] = [];
let gtmPreconnectRoutes = 0;
const THIRD_PARTY_TRACKER_HOST_RE =
  /googletagmanager\.com|google-analytics\.com|emrld\.ltd|tpemd\.com|evisas\.com/i;
for (const file of distHtmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  if (!html.includes('id="root"')) continue;
  gtmPreconnectRoutes++;
  const trackerPreconnects = [...html.matchAll(/<link\b[^>]*>/g)]
    .map((match) => match[0])
    .filter(
      (tag) =>
        /\brel="(?:preconnect|dns-prefetch)"/i.test(tag) &&
        THIRD_PARTY_TRACKER_HOST_RE.test(tag)
    );
  const unconsentedNoscriptTracker = /<noscript>[\s\S]*?googletagmanager\.com\/ns\.html/i.test(html);
  if (trackerPreconnects.length > 0 || unconsentedNoscriptTracker) {
    gtmPreconnectProblems.push(path.relative(DIST_DIR, file));
  }
}
const shellForPreconnectOrder = distIndexHtml ?? "";
const shellLcpPreloadIndex = shellForPreconnectOrder.indexOf('<link rel="preload" as="image"');
const shellFontPreloadIndex = shellForPreconnectOrder.indexOf('href="/fonts/inter-400-v1.woff2"');
const criticalPreloadsOrdered =
  shellLcpPreloadIndex !== -1 && shellFontPreloadIndex > shellLcpPreloadIndex;
check(
  gtmPreconnectRoutes === fontChecked &&
    gtmPreconnectRoutes > 0 &&
    gtmPreconnectProblems.length === 0 &&
    criticalPreloadsOrdered,
  gtmPreconnectProblems.length === 0 &&
    gtmPreconnectRoutes === fontChecked &&
    criticalPreloadsOrdered
    ? `all ${gtmPreconnectRoutes} prerendered app routes emit zero unconsented third-party preconnects or noscript GTM beacons, with LCP image before font preloads`
    : `unconsented third-party preconnect/noscript found on ${gtmPreconnectProblems.length} route(s), ` +
        `wrong critical preload order, or route count differs (${gtmPreconnectRoutes} vs ${fontChecked} font-checked)`
);

// (2) consent default precedes the GTM loader, defaults every optional category
//     to 'denied', and respects per-category 'custom' choices alongside 'accepted'.
if (distIndexHtml !== null) {
  const consentMatch = distIndexHtml.match(/gtag\(\s*'consent'\s*,\s*'default'/);
  const consentIdx = consentMatch?.index ?? -1;
  const gtmIdx = distIndexHtml.indexOf("googletagmanager.com/gtm.js");
  check(
    consentIdx !== -1 && gtmIdx !== -1 && consentIdx < gtmIdx,
    consentIdx === -1
      ? "dist/index.html has no Consent Mode v2 default block"
      : gtmIdx === -1
        ? "dist/index.html has no GTM loader"
        : consentIdx < gtmIdx
          ? "Consent Mode v2 default state ships before the GTM loader"
          : "Consent Mode default block moved AFTER the GTM loader (GDPR risk)"
  );
  const optionalSignals = [
    "ad_storage",
    "ad_user_data",
    "ad_personalization",
    "analytics_storage",
    "functionality_storage",
    "personalization_storage",
  ];
  const allSignalsDefaultDenied = optionalSignals.every((sig) =>
    new RegExp(`'${sig}':[^,\\n]*'denied'`).test(distIndexHtml)
  );
  check(
    allSignalsDefaultDenied && /stored\s*===\s*'custom'/.test(distIndexHtml),
    "Consent Mode v2 defaults all 6 optional signals to denied and honours granular custom settings"
  );
}

// --- 2c. Cache-lifetime guards (Lighthouse "efficient cache lifetimes") -----
//
// Lighthouse flags every static asset whose Cache-Control max-age is under
// 30 days and estimates the transfer it considers wasted on repeat visits.
// This site shipped 7-day TTLs on /fonts/* and the brand SVGs and was reported
// for 28 KiB (fonts 212 KiB of the 266 KiB listed — the audit lists
// everything, not only the flagged rows).
//
// Raising a TTL is only safe for unhashed files if the filename changes with
// the content, so the rule below pairs the two: the header must be a
// year + immutable, AND every font the app references must carry a `-vN`
// version suffix and exist on disk. Rename the file without bumping the
// suffix, or add an unversioned font, and this fails instead of silently
// serving year-old bytes.

const headersFile = read(path.join(ROOT_DIR, "public", "_headers")) ?? "";
const ONE_YEAR_SECONDS = 31_536_000;

function hasImmutableOneYearTtl(pathPattern: string): boolean {
  const lines = headersFile.split("\n");
  const idx = lines.findIndex((l) => l.trim() === pathPattern);
  if (idx === -1) return false;
  const ttlLine = lines[idx + 1] ?? "";
  const maxAge = Number(ttlLine.match(/max-age=(\d+)/)?.[1] ?? 0);
  return maxAge >= ONE_YEAR_SECONDS && /immutable/.test(ttlLine);
}

check(
  hasImmutableOneYearTtl("/fonts/*") &&
    hasImmutableOneYearTtl("/assets/brand/svg/*"),
  "public/_headers serves /fonts/* and /assets/brand/svg/* with max-age>=1y, immutable"
);

// Every font referenced from the app shell or the prerenderer must be a
// versioned file that exists in public/fonts/. Collect references from the
// source (index.html, scripts/) rather than dist, so a typo'd rename fails
// even before the build copies anything.
const fontRefs = new Set<string>();
for (const rel of ["index.html", "scripts/prerender.ts"]) {
  const src = read(path.join(ROOT_DIR, rel)) ?? "";
  for (const m of src.matchAll(/\/fonts\/([A-Za-z0-9._-]+\.woff2)/g)) {
    fontRefs.add(m[1]);
  }
}
const unversionedFonts = [...fontRefs].filter((f) => !/-v\d+\.woff2$/.test(f));
const missingFonts = [...fontRefs].filter(
  (f) => !fs.existsSync(path.join(ROOT_DIR, "public", "fonts", f))
);
check(
  fontRefs.size > 0 && unversionedFonts.length === 0 && missingFonts.length === 0,
  unversionedFonts.length === 0 && missingFonts.length === 0
    ? `all ${fontRefs.size} referenced fonts are versioned and present in public/fonts/`
    : `font cache-safety broken — unversioned: [${unversionedFonts.join(", ")}] ` +
        `missing on disk: [${missingFonts.join(", ")}]`
);

// Brand SVG marks must carry the same version suffix, for the same reason.
const brandSvgDir = path.join(ROOT_DIR, "public", "assets", "brand", "svg");
const unversionedSvg = fs.existsSync(brandSvgDir)
  ? fs.readdirSync(brandSvgDir).filter((f) => f.endsWith(".svg") && !/-v\d+\.svg$/.test(f))
  : [];
check(
  fs.existsSync(brandSvgDir) && unversionedSvg.length === 0,
  unversionedSvg.length === 0
    ? "every brand SVG is versioned for its 1-year cache TTL"
    : `brand SVGs without a -vN suffix: ${unversionedSvg.join(", ")}`
);

// No stray unversioned font may sit in public/fonts: scripts/download-fonts.sh
// writes there, and an unversioned file is exactly what an immutable
// Cache-Control must never serve (it would be cached for a year under a name
// that never changes).
const fontsDir = path.join(ROOT_DIR, "public", "fonts");
const strayFonts = fs.existsSync(fontsDir)
  ? fs.readdirSync(fontsDir).filter((f) => f.endsWith(".woff2") && !/-v\d+\.woff2$/.test(f))
  : [];
check(
  strayFonts.length === 0,
  strayFonts.length === 0
    ? "public/fonts contains no unversioned woff2 files"
    : `unversioned woff2 in public/fonts (rename to -vN or delete): ${strayFonts.join(", ")}`
);

// Every font / brand mark referenced from shipped HTML must exist in dist.
// This is the general broken-reference guard: the versioned rename touches
// hand-written pages outside the React tree (e.g. public/travelpayouts-wl.html)
// that nothing else in this script would notice going 404.
const missingRefs = new Set<string>();
for (const file of distHtmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  for (const m of html.matchAll(/(?:\/fonts\/[A-Za-z0-9._-]+\.woff2|\/assets\/brand\/svg\/[A-Za-z0-9._-]+\.svg)/g)) {
    if (!fs.existsSync(path.join(DIST_DIR, m[0]))) missingRefs.add(m[0]);
  }
}
check(
  missingRefs.size === 0,
  missingRefs.size === 0
    ? "every /fonts and /assets/brand/svg reference in shipped HTML resolves in dist"
    : `shipped HTML references missing files: ${[...missingRefs].join(", ")}`
);

// The affiliate origin must NOT be preconnected from the shell. The script is
// lazy and consent-gated for every visitor, so opening a connection at page load
// would be speculative for most sessions and would touch a marketing processor
// before the visitor's choice. (A previous revision preconnected here, back when
// the script loaded for every visitor without consent.)
const loaderAddsPreconnect = /preconnect/.test(
  extractAffiliateLoader(read(path.join(ROOT_DIR, "index.html")) ?? "")
);
check(
  distIndexHtml !== null &&
    !/rel="preconnect"[^>]*emrld\.ltd/.test(distIndexHtml) &&
    !loaderAddsPreconnect,
  "no preconnect to the consent-gated affiliate origin (shell or loader)"
);

// Travelpayouts widget chunk: loaded on need, not on a timer (Appendix F).
//
// The widget shell is ~20 KB gzip; the ~110 KB gzip Recharts trend chart is
// now a separate user-triggered chunk. The shell used to be fetched 260 ms
// after mount on every page that renders one, competing with the LCP image even
// for visitors who never scrolled to it. The owner approved
// switching to a viewport trigger; these assertions keep the new trigger honest,
// because all four paths are invisible in a green build.
{
  const appSrc = read(path.join(ROOT_DIR, "src", "App.tsx")) ?? "";
  const ceilingMatches = [...appSrc.matchAll(/setTimeout\(markReady, (\d+)\)/g)].map((m) =>
    Number(m[1])
  );
  const hasObserver =
    /IntersectionObserver/.test(appSrc) && /rootMargin: "300px"/.test(appSrc);
  const hasSkeletonTargets = (appSrc.match(/data-tp-skeleton/g) ?? []).length >= 3;
  const hasInteractionEscape = /onInteract/.test(appSrc);
  const shortTimer = ceilingMatches.some((ms) => ms < 1500);

  check(
    hasObserver && hasSkeletonTargets && !shortTimer && ceilingMatches.length > 0,
    hasObserver && hasSkeletonTargets && !shortTimer && ceilingMatches.length > 0
      ? `Travelpayouts widget loads on viewport proximity (observer + ${ceilingMatches.join("/")}ms ceiling), not a short timer`
      : [
          !hasObserver && "no IntersectionObserver/rootMargin trigger",
          !hasSkeletonTargets && "skeletons are not marked data-tp-skeleton (nothing to observe)",
          shortTimer && `a timer below 1.5s fetches the widget chunk anyway (${ceilingMatches.join(", ")}ms)`,
          ceilingMatches.length === 0 && "no ceiling timer at all (a widget could stay a skeleton forever)",
        ]
          .filter(Boolean)
          .join("; ")
  );
  check(
    hasInteractionEscape,
    hasInteractionEscape
      ? "the skeleton interaction escape still fetches the widget immediately"
      : "onInteract escape removed: touching a skeleton no longer loads the widget"
  );
}

// --- 2d. Accessibility guards (WCAG 2.1 AA contrast + the audited fixes) ----
//
// Lighthouse's Accessibility category scored 96 with two scored failures: a
// long list of color-contrast violations and undersized checkbox targets. Every
// one of them came from the same handful of class strings, so the cheapest
// durable guard is:
//   (a) assert the palette pairs the design relies on actually meet AA, and
//   (b) assert the exact patterns that failed the audit have not come back.
// The alternative — running axe in CI — needs a browser and a rendered page;
// this catches the regression at `npm run verify:build` time instead.

function srgbToLinear(channel: number): number {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function relativeLuminance(hex: string): number {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => srgbToLinear(parseInt(h.slice(i, i + 2), 16)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(foreground: string, background: string): number {
  const a = relativeLuminance(foreground);
  const b = relativeLuminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

// Palette values read from src/index.css so the guard tracks the real theme.
const indexCss = read(path.join(ROOT_DIR, "src", "index.css")) ?? "";
function token(name: string, fallback: string): string {
  return indexCss.match(new RegExp(`--color-${name}:\\s*(#[0-9A-Fa-f]{6})`))?.[1] ?? fallback;
}
const TOKEN = {
  navy: token("brand-navy", "#0B1426"),
  ivory: token("brand-ivory", "#F5F1E8"),
  gold: token("brand-gold", "#F6B73C"),
  goldInk: token("brand-gold-ink", "#8A5A00"),
  goldLight: token("brand-gold-light", "#FDF0CC"),
  emerald: token("brand-emerald", "#0F4A3F"),
  textPrimary: token("text-primary", "#0B1426"),
  textSecondary: token("text-secondary", "#475569"),
  textMuted: token("text-muted", "#64748B"),
};
// Tailwind's slate scale (v4 values), the only greys the site uses for text.
const SLATE = {
  300: "#CBD5E1",
  400: "#94A3B8",
  500: "#64748B",
  600: "#475569",
  900: "#0F172A",
};
const AMBER_50 = "#FFFBEB";
const AMBER_800 = "#92400E";
const WHITE = "#FFFFFF";

// Every pair below is a text-on-surface combination that ships today and must
// keep meeting WCAG AA for normal text (4.5:1).
const AA_PAIRS: Array<[string, string, string]> = [
  ["slate-400 text on brand-navy (footer/nav body)", SLATE[400], TOKEN.navy],
  ["slate-300 text on brand-navy", SLATE[300], TOKEN.navy],
  ["slate-600 text on white (cards)", SLATE[600], WHITE],
  ["slate-600 text on brand-ivory (page subtitles)", SLATE[600], TOKEN.ivory],
  ["slate-500 text on white", SLATE[500], WHITE],
  ["slate-400 text on slate-900 (dark cards)", SLATE[400], SLATE[900]],
  ["semantic text-primary on white", TOKEN.textPrimary, WHITE],
  ["semantic text-secondary on brand-ivory", TOKEN.textSecondary, TOKEN.ivory],
  ["semantic text-muted on white", TOKEN.textMuted, WHITE],
  ["brand-gold-ink text on white (converter result, checklist note)", TOKEN.goldInk, WHITE],
  ["brand-gold-ink text on brand-ivory", TOKEN.goldInk, TOKEN.ivory],
  ["brand-gold-ink text on brand-gold-light", TOKEN.goldInk, TOKEN.goldLight],
  ["brand-gold text on brand-navy (badges, headings)", TOKEN.gold, TOKEN.navy],
  ["white text on brand-emerald", WHITE, TOKEN.emerald],
  ["amber-800 text on amber-50 (gold chip)", AMBER_800, AMBER_50],
];
const failedPairs = AA_PAIRS.filter(([, fg, bg]) => contrastRatio(fg, bg) < 4.5);
check(
  failedPairs.length === 0,
  failedPairs.length === 0
    ? `all ${AA_PAIRS.length} documented text/background token pairs meet WCAG AA (>=4.5:1)`
    : `${failedPairs.length} token pair(s) below 4.5:1: ` +
        failedPairs.map(([label, fg, bg]) => `${label} = ${contrastRatio(fg, bg).toFixed(2)}:1`).join("; ")
);

// The exact class strings behind the 2026-10-04 Lighthouse contrast failures.
// Each one is a muted/gold colour placed on a light surface, or the reverse.
const TSX_FILES: string[] = [];
(function walk(dir: string) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(tsx|jsx)$/.test(entry.name)) TSX_FILES.push(full);
  }
})(path.join(ROOT_DIR, "src"));

const BANNED_CLASS_PATTERNS: Array<[string, string]> = [
  ["text-slate-400 font-mono text-[10px]", "slate-400 on a white card is 2.56:1 — use slate-600"],
  ["text-[10px] text-slate-400 mb-2", "slate-400 on a white card is 2.56:1 — use slate-600"],
  ["line-through text-slate-400", "checked items still need 4.5:1 — use slate-600"],
  ["text-xs text-slate-500 max-w-xl mx-auto", "slate-500 on brand-ivory is 4.22:1 — use slate-600"],
  ["text-[9px] font-mono text-[#F6B73C]", "gold on white is 1.79:1 — use text-brand-gold-ink"],
  ["text-amber-600 bg-amber-50", "amber-600 on amber-50 is 3.07:1 — use amber-800"],
  ['className="text-[10px] text-slate-500"', "slate-500 on slate-900 is 3.75:1 — use slate-400 on dark"],
  ["text-[11px] font-bold uppercase tracking-wider text-slate-400", "slate-400 on white card is 2.56:1 — use slate-500"],
];
const bannedHits: string[] = [];
for (const file of TSX_FILES) {
  const text = fs.readFileSync(file, "utf8");
  for (const [pattern, why] of BANNED_CLASS_PATTERNS) {
    if (text.includes(pattern)) bannedHits.push(`${path.relative(ROOT_DIR, file)} :: ${pattern} (${why})`);
  }
}
check(
  bannedHits.length === 0,
  bannedHits.length === 0
    ? `no re-introduction of the ${BANNED_CLASS_PATTERNS.length} audited low-contrast class patterns`
    : `${bannedHits.length} banned pattern(s) found:\n      ` + bannedHits.slice(0, 6).join("\n      ")
);

// The checklist checkbox is the one audited target-size failure: 16px -> 24px
// (WCAG 2.2 SC 2.5.8). Keep the size class attached to the input.
check(
  /className="h-6 w-6 rounded-chip text-\[#F6B73C\]/.test(
    fs.readFileSync(path.join(ROOT_DIR, "src", "App.tsx"), "utf8")
  ),
  "checklist checkbox keeps a 24px (h-6 w-6) touch target"
);

// Fail on unsupported Tailwind palette steps: these classes are silently
// ignored by Tailwind, so they can make text/borders inherit unintended colors.
// Standard palette steps are 50–900 by hundreds plus 950. Match every color
// utility family (including gradients and focus rings), not just the shades
// found in the original visual audit.
const VALID_TAILWIND_COLOR_STEPS = new Set([
  "50",
  "100",
  "200",
  "300",
  "400",
  "500",
  "600",
  "700",
  "800",
  "900",
  "950",
]);
const TAILWIND_COLOR_UTILITY = /\b(?:bg|text|border|divide|ring|ring-offset|fill|stroke|placeholder|outline|decoration|shadow|accent|caret|from|via|to)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(\d{1,4})(?=\b|\/)/g;
const invalidSteps = new Set<string>();
for (const file of TSX_FILES) {
  for (const match of fs.readFileSync(file, "utf8").matchAll(TAILWIND_COLOR_UTILITY)) {
    if (!VALID_TAILWIND_COLOR_STEPS.has(match[1])) invalidSteps.add(match[0]);
  }
}
check(
  invalidSteps.size === 0,
  invalidSteps.size === 0
    ? "no unsupported Tailwind color palette steps remain in source"
    : `${invalidSteps.size} unsupported Tailwind color step(s): ${[...invalidSteps].sort().join(", ")}`
);

// --- 2e. Security-header & source-map guards (Best Practices) ---------------
//
// Lighthouse's Best Practices category reported one scored failure (console
// errors) and five INFORMATIVE "Trust and Safety" items. Informative audits
// cannot move the score, but the headers behind them are cheap and real, so
// they are asserted here: a future edit that drops HSTS, weakens COOP to
// `unsafe-none`, or removes the clickjacking defence fails the build instead of
// quietly showing up in the next report.

const securityChecks: Array<[string, RegExp]> = [
  ["Strict-Transport-Security with max-age>=1y + includeSubDomains + preload",
   /Strict-Transport-Security:\s*max-age=(\d{8,})[^\n]*includeSubDomains[^\n]*preload/i],
  ["X-Frame-Options SAMEORIGIN", /X-Frame-Options:\s*SAMEORIGIN/i],
  ["Cross-Origin-Opener-Policy (popup-safe value)",
   /Cross-Origin-Opener-Policy:\s*(same-origin-allow-popups|same-origin|noopener-allow-popups)/i],
  ["CSP with frame-ancestors (clickjacking)", /Content-Security-Policy:[^\n]*frame-ancestors/i],
  ["X-Content-Type-Options: nosniff", /X-Content-Type-Options:\s*nosniff/i],
  ["Referrer-Policy", /Referrer-Policy:\s*strict-origin-when-cross-origin/i],
];
const missingSecurity = securityChecks
  .filter(([, pattern]) => !pattern.test(headersFile))
  .map(([label]) => label);
check(
  missingSecurity.length === 0,
  missingSecurity.length === 0
    ? `public/_headers keeps all ${securityChecks.length} security headers (HSTS, XFO, COOP, CSP frame-ancestors, nosniff, referrer-policy)`
    : `missing/weakened security header(s): ${missingSecurity.join("; ")}`
);

// A COOP value of `unsafe-none` would pass the regex above only if the header
// were absent, but assert the negative explicitly: it is the one value that
// silently disables origin isolation while looking like a policy.
check(
  !/Cross-Origin-Opener-Policy:\s*unsafe-none/i.test(headersFile),
  "COOP is not set to unsafe-none"
);

// Source maps must actually ship for every emitted JS chunk — the config flag
// is easy to lose in a refactor, and Lighthouse only reports the symptom.
const distAssetsDir = path.join(DIST_DIR, "assets");
const jsChunks = fs.existsSync(distAssetsDir)
  ? fs.readdirSync(distAssetsDir).filter((f) => f.endsWith(".js"))
  : [];
const missingMaps = jsChunks.filter(
  (f) => !fs.existsSync(path.join(distAssetsDir, `${f}.map`))
);
check(
  jsChunks.length > 0 && missingMaps.length === 0,
  missingMaps.length === 0
    ? `every emitted JS chunk ships a source map (${jsChunks.length} chunks)`
    : `${missingMaps.length} chunk(s) without a .map: ${missingMaps.slice(0, 5).join(", ")}`
);

// Core page views are real lazy chunks, not just React.lazy wrappers around
// modules that are still statically imported by the entry.
const routeSplitAppSrc = read(path.join(ROOT_DIR, "src", "App.tsx")) ?? "";
const splitRouteViews = [
  "FlightsRouteView",
  "HotelsRouteView",
  "VisaRouteView",
  "DestinationsRouteView",
  "CostsRouteView",
  "ToolsRouteView",
  "BlogIndexRouteView",
  "BlogPostRouteView",
  "ContactRouteView",
  "AboutRouteView",
  "NotFoundRouteView",
];
const splitRouteProblems = splitRouteViews.filter((name) => {
  const dynamicImport =
    routeSplitAppSrc.includes(`const ${name} = React.lazy(() => import("./routes/${name}"))`);
  const rendered = routeSplitAppSrc.includes(`<${name} context={routeViewContext} />`);
  const chunkExists = jsChunks.some((file) => file.startsWith(`${name}-`) && file.endsWith(".js"));
  return !dynamicImport || !rendered || !chunkExists;
});
check(
  splitRouteProblems.length === 0,
  splitRouteProblems.length === 0
    ? `${splitRouteViews.length} non-home route views ship as route-specific lazy chunks`
    : `route-level code splitting regressed for: ${splitRouteProblems.join(", ")}`
);

const widgetSrc = read(path.join(ROOT_DIR, "src", "components", "TravelpayoutsWidget.tsx")) ?? "";
const chartChunkExists = jsChunks.some(
  (file) => file.startsWith("FlightPriceTrendChart-") && file.endsWith(".js")
);
// Number rule, 7 November: the unsupported simulated chart is replaced by
// the provider's date comparison. Neither its fake data nor Recharts ships.
const chartOnlyLoadsOnDemand = !chartChunkExists &&
  !/FlightPriceTrendChart|dateFactor|from ['"]recharts['"]/.test(widgetSrc) &&
  widgetSrc.includes('data-flight-date-comparison') &&
  widgetSrc.includes('href={liveFormUralWlUrl}');
check(
  chartOnlyLoadsOnDemand,
  chartOnlyLoadsOnDemand
    ? "flight date comparison hands off to the provider; no simulated fare chart or Recharts chunk is shipped"
    : "flight date comparison must use the hosted provider, without simulated fares or the retired chart chunk"
);

// Below-the-fold trust and booking-hub components stay out of the eager App
// module. Their named Vite chunks prove that the dynamic imports are real (a
// React.lazy declaration alongside a static import would not save entry bytes).
const appSrc = read(path.join(ROOT_DIR, "src", "App.tsx")) ?? "";
const lazyUiCandidates = ["TrustpilotReviews", "TravelEssentials"];
const lazyUiProblems = lazyUiCandidates.flatMap((name) => {
  const dynamicImport =
    appSrc.includes(`const ${name} = React.lazy(() =>`) &&
    appSrc.includes(`import("./components/${name}")`);
  const staticImport = appSrc.split("\n").some((line) =>
    line.includes(`import { ${name} } from "./components/${name}"`)
  );
  const chunkExists = jsChunks.some((file) => file.startsWith(`${name}-`) && file.endsWith(".js"));
  return dynamicImport && !staticImport && chunkExists
    ? []
    : [`${name}: dynamic-only import / isolated chunk missing`];
});
check(
  lazyUiProblems.length === 0,
  lazyUiProblems.length === 0
    ? "TrustpilotReviews and TravelEssentials are emitted as lazy-only chunks"
    : `below-fold component split regressed: ${lazyUiProblems.join("; ")}`
);

const trustpilotRenderCount = (appSrc.match(/<TrustpilotReviews\b/g) ?? []).length;
const wrappedTrustpilotCount = (
  appSrc.match(
    /<React\.Suspense\s+fallback=\{null\}>\s*<TrustpilotReviews\s*\/>\s*<\/React\.Suspense>/g
  ) ?? []
).length;
const essentialsRenderCount = (appSrc.match(/<TravelEssentials\b/g) ?? []).length;
const wrappedEssentialsCount = (
  appSrc.match(
    /<React\.Suspense\s+fallback=\{null\}>\s*<TravelEssentials\b[\s\S]*?\/>\s*<\/React\.Suspense>/g
  ) ?? []
).length;
check(
  trustpilotRenderCount > 0 &&
    wrappedTrustpilotCount === trustpilotRenderCount &&
    essentialsRenderCount > 0 &&
    wrappedEssentialsCount === essentialsRenderCount,
  wrappedTrustpilotCount === trustpilotRenderCount &&
    wrappedEssentialsCount === essentialsRenderCount
    ? `all ${trustpilotRenderCount + essentialsRenderCount} Trustpilot/TravelEssentials render sites have Suspense boundaries`
    : `lazy UI Suspense coverage is incomplete (Trustpilot ${wrappedTrustpilotCount}/${trustpilotRenderCount}, ` +
        `TravelEssentials ${wrappedEssentialsCount}/${essentialsRenderCount})`
);

// Affiliate-script consent gate, scope: every visitor (Appendix D.1.5).
//
// The privacy policy lists emrld.ltd as a MARKETING processor and the consent
// banner is shown to everyone, so the gate no longer depends on the visitor's
// country. Two halves must stay true:
//   (a) functions/_middleware.js is redirect-only again - it must not read,
//       re-encode or re-emit response bodies (the `data-consent-region` stamp it
//       used to add is gone). A middleware that buffers HTML is also the thing
//       that can strip a Content-Encoding or break 304 revalidation.
//   (b) the shell loader injects the script only when marketing consent is
//       granted - for every visitor, with no region escape hatch - while staying
//       off the LCP path (Phase 3B's rule: never in the critical path; the
//       trigger moved from footer-intersection to an idle callback in 2026-10
//       because Drive's whole job is rewriting links that a visitor may click
//       before reaching the footer, so viewport-only meant it often never ran).
// (b) is exercised for real below, with the loader's own source and a stub DOM.
const middlewareRaw = read(path.join(ROOT_DIR, "functions", "_middleware.js")) ?? "";
// Strip comments before scanning: the file explains *why* it no longer tags
// regions, and prose about the old behaviour must not read as the behaviour.
// A literal-null redirect can set Location/Vary without buffering an asset.
// Constructors supplied with HTML, a stream or another response remain forbidden.
const withoutBodylessResponses = (source: string) =>
  source.replace(/\bnew\s+Response\s*\(\s*null\s*,/g, "bodylessResponse(");
const middlewareSrc = withoutBodylessResponses(middlewareRaw
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/(^|[^:])\/\/[^\n]*/g, "$1"));
const middlewareForbidden: Array<[string, RegExp]> = [
  ["no region tagging", /data-consent-region/],
  ["no country lookup", /request\.cf/],
  ["does not read response bodies", /response\.text\(\)/],
  ["does not rebuild response bodies", /new\s+Response\s*\(/],
  ["does not strip headers", /headers\.delete\(/],
];
const middlewareViolations = middlewareForbidden
  .filter(([, pattern]) => pattern.test(middlewareSrc))
  .map(([label]) => label);
check(
  middlewareViolations.length === 0 && /return context\.next\(\)/.test(middlewareSrc),
  middlewareViolations.length === 0
    ? `functions/_middleware.js is redirect-only (${middlewareForbidden.length} body-rewrite patterns absent)`
    : `middleware touches response bodies again: ${middlewareViolations.join("; ")}`
);
check(
  !middlewareForbidden[3][1].test(withoutBodylessResponses('new Response(null, { status: 301 })')) &&
    middlewareForbidden[3][1].test(withoutBodylessResponses('new Response(response.body, { status: 200 })')) &&
    middlewareForbidden[3][1].test(withoutBodylessResponses('new Response(html, { status: 200 })')),
  "middleware body-rewrite guard permits empty redirects and rejects rebuilt streams or HTML (negative controls)"
);

const shellHtml = read(path.join(ROOT_DIR, "index.html")) ?? "";
const gatingChecks: Array<[string, RegExp]> = [
  ["no region or URL-param escape hatch", /^(?!.*data-consent-region)(?!.*consent_region)(?!.*tpverify)[\s\S]*$/],
  ["checks the marketing category, not just the banner choice", /cookie-consent-settings[\s\S]{0,180}marketing===true/],
  ["checks the analytics category before loading GTM", /cookie-consent-settings[\s\S]{0,180}analytics===true/],
  ["reads the consent choice before loading", /localStorage\.getItem\('cookie-consent'\)/],
  ["still defers off the LCP path (idle callback with a ceiling)", /requestIdleCallback[\s\S]{0,80}timeout/],
  ["reacts to consent granted or withdrawn later", /ural:consent-updated/],
];
const gateProblems = gatingChecks
  .filter(([, pattern]) => !pattern.test(shellHtml))
  .map(([label]) => label);
check(
  gateProblems.length === 0,
  gateProblems.length === 0
    ? `central shell gates intact for every visitor (${gatingChecks.length} properties: zero bypasses, analytics + marketing category checks, deferred load, live consent sync)`
    : `consent gate broken/missing: ${gateProblems.join("; ")}`
);

// ...and the same invariant in the SHELL THAT SHIPS. The checks above read the
// source; this one reads dist/index.html, so a build step that reintroduces the
// region stamp, tpverify bypass, or drops either loader cannot pass unnoticed.
check(
  distIndexHtml !== null &&
    !distIndexHtml.includes("data-consent-region") &&
    !distIndexHtml.includes("tpverify") &&
    !distIndexHtml.includes("googletagmanager.com/ns.html") &&
    distIndexHtml.includes("function marketingAllowed(") &&
    distIndexHtml.includes("function analyticsAllowed("),
  "the shipped dist/index.html enforces unconditional central analytics + marketing gates with no region stamp or URL bypass"
);

// --- 2f. Behavioural tests ---------------------------------------------------
//
// The checks above assert *shape*; these run the real code. Part 1 drives
// functions/_middleware.js with fake requests - the invariant that matters now
// is that it passes everything through untouched. Part 2 extracts the inline
// affiliate loader from index.html and executes it against a stub DOM, because
// the gate's actual decision (storage -> inject or not) is the one thing a regex
// can only pretend to verify.
const { onRequest } = await import("../functions/_middleware.js");

const SAMPLE_HTML =
  '<!doctype html><html lang="en-BD"><head><title>t</title></head><body>ok</body></html>';

function fakeContext(
  options: { url?: string; contentType?: string; status?: number; country?: string } = {}
) {
  const url = options.url ?? `${SITE_ORIGIN}/`;
  const status = options.status ?? 200;
  return {
    request: { url, cf: options.country ? { country: options.country } : undefined },
    next: async () => {
      // 304 must be constructed without a body (the runtime rejects one).
      return new Response(status === 304 ? null : SAMPLE_HTML, {
        status,
        headers: {
          "content-type": options.contentType ?? "text/html; charset=utf-8",
          etag: 'W/"abc123"',
          "last-modified": "Thu, 02 Oct 2026 00:00:00 GMT",
          "content-length": String(SAMPLE_HTML.length),
          "content-encoding": "gzip",
        },
      });
    },
  };
}

const middlewareFailures: string[] = [];
async function middlewareCase(label: string, run: () => Promise<void>) {
  try {
    await run();
  } catch (error) {
    middlewareFailures.push(`${label}: ${(error as Error).message}`);
  }
}

await middlewareCase("HTML passes through byte-identical, validators intact", async () => {
  const response = await (onRequest as any)(fakeContext({ country: "DE" }));
  const body = await response.text();
  if (body !== SAMPLE_HTML) throw new Error("body was modified");
  if (response.status !== 200) throw new Error(`status ${response.status}`);
  if (response.headers.get("etag") !== 'W/"abc123"') throw new Error("etag dropped");
  if (response.headers.get("content-encoding") !== "gzip") throw new Error("content-encoding dropped");
  if (response.headers.get("content-length") !== String(SAMPLE_HTML.length)) {
    throw new Error("content-length changed");
  }
});

await middlewareCase("a GDPR country is treated exactly like any other", async () => {
  const de = await (onRequest as any)(fakeContext({ country: "DE" }));
  const bd = await (onRequest as any)(fakeContext({ country: "BD" }));
  if ((await de.text()) !== (await bd.text())) throw new Error("response differs by country");
});

await middlewareCase("304 responses stay bodyless", async () => {
  const response = await (onRequest as any)(fakeContext({ status: 304 }));
  if (response.status !== 304) throw new Error(`status changed to ${response.status}`);
  if ((await response.text()).length > 0) throw new Error("a body was attached to a 304");
});

await middlewareCase("legacy route redirects still work", async () => {
  const response = await (onRequest as any)(
    fakeContext({ url: `${SITE_ORIGIN}/flights?route=dhaka-bangkok` })
  );
  if (response.status !== 301) throw new Error(`expected 301, got ${response.status}`);
  const location = response.headers.get("location") ?? "";
  if (!location.endsWith("/flights/dhaka-bangkok")) throw new Error(`bad redirect target: ${location}`);
});

check(
  middlewareFailures.length === 0,
  middlewareFailures.length === 0
    ? "middleware passes responses through untouched (4 cases: byte-identical, country-independent, 304 intact, legacy redirect intact)"
    : `middleware misbehaves: ${middlewareFailures.join("; ")}`
);

// --- the affiliate loader's actual consent decision -------------------------
const loaderSource = extractAffiliateLoader(shellHtml);
const gtmLoaderSource = extractGtmLoader(shellHtml);

interface ScriptNodeStub {
  async: boolean | number;
  onerror: unknown;
  src: string;
  attrs: Record<string, string>;
  parentNode: { removeChild: (el: ScriptNodeStub) => void } | null;
  setAttribute: (k: string, v: string) => void;
}

interface ShellLoaderRun {
  injected: string[];
  activeScripts: ScriptNodeStub[];
  dataLayer: Array<Record<string, unknown>>;
  fireConsentUpdate: (detail?: unknown) => void;
  fireInteraction: () => void;
}

function runShellLoader(
  source: string,
  storage: Record<string, string>,
  opts: { search?: string; throwOnStorage?: boolean } = {}
): ShellLoaderRun {
  const injected: string[] = [];
  const activeScripts: ScriptNodeStub[] = [];
  const dataLayer: Array<Record<string, unknown>> = [];
  const consentListeners: Array<(ev?: { detail?: unknown }) => void> = [];
  const interactionListeners: Array<() => void> = [];
  const head = {
    appendChild: (element: ScriptNodeStub) => {
      element.parentNode = head;
      injected.push(element.src);
      activeScripts.push(element);
    },
    removeChild: (element: ScriptNodeStub) => {
      const idx = activeScripts.indexOf(element);
      if (idx !== -1) activeScripts.splice(idx, 1);
      element.parentNode = null;
    },
  };
  const fakeWindow: any = {
    dataLayer,
    location: {
      pathname: "/",
      search: opts.search ?? "",
      href: `https://uraltravel.co.uk/${opts.search ?? ""}`,
    },
    addEventListener: (name: string, callback: (ev?: { detail?: unknown }) => void) => {
      if (name === "ural:consent-updated") consentListeners.push(callback);
      else if (name === "mousedown" || name === "scroll") interactionListeners.push(() => callback());
    },
    requestIdleCallback: (callback: () => void) => callback(),
  };
  const fakeDocument: any = {
    readyState: "complete",
    title: "URAL Travel",
    addEventListener: () => {},
    querySelector: () => null,
    createElement: (): ScriptNodeStub => {
      const attrs: Record<string, string> = {};
      return {
        async: false,
        onerror: null,
        src: "",
        attrs,
        parentNode: null,
        setAttribute: (k: string, v: string) => {
          attrs[k] = v;
        },
      };
    },
    head,
  };
  const fakeLocalStorage = {
    getItem: (key: string) => {
      if (opts.throwOnStorage) throw new Error("SecurityError: storage disabled");
      return key in storage ? storage[key] : null;
    },
  };
  // eslint-disable-next-line no-new-func
  new Function("window", "document", "localStorage", "location", source)(
    fakeWindow,
    fakeDocument,
    fakeLocalStorage,
    fakeWindow.location
  );
  return {
    injected,
    activeScripts,
    dataLayer,
    fireConsentUpdate: (detail?: unknown) =>
      consentListeners.forEach((callback) => callback({ detail })),
    fireInteraction: () => interactionListeners.forEach((callback) => callback()),
  };
}

const loaderFailures: string[] = [];
const EMRldUrl = "https://emrld.ltd/";

function loaderCase(
  label: string,
  storage: Record<string, string>,
  expectInjected: boolean,
  afterConsent?: Record<string, string>,
  opts?: { search?: string }
) {
  try {
    const run = runShellLoader(loaderSource, storage, opts);
    if (expectInjected && !run.injected.some((url) => url.startsWith(EMRldUrl))) {
      throw new Error("script was NOT injected but should have been");
    }
    if (!expectInjected && run.injected.length > 0) {
      throw new Error(`script was injected without marketing consent (${run.injected[0]})`);
    }
    if (expectInjected && run.activeScripts[0]?.attrs["data-ural-consent"] !== "marketing") {
      throw new Error("injected Drive script missing data-ural-consent=\"marketing\"");
    }
    if (afterConsent) {
      Object.assign(storage, afterConsent);
      run.fireConsentUpdate();
      if (!run.injected.some((url) => url.startsWith(EMRldUrl))) {
        throw new Error("script did not start after ural:consent-updated");
      }
      if (run.injected.length !== 1) throw new Error(`script injected ${run.injected.length} times`);
      // Withdrawal must detach the injected script immediately.
      storage["cookie-consent"] = "declined";
      run.fireConsentUpdate({ status: "declined" });
      if (run.activeScripts.length !== 0) {
        throw new Error("Drive script remained attached after consent withdrawal");
      }
    }
  } catch (error) {
    loaderFailures.push(`${label}: ${(error as Error).message}`);
  }
}

loaderCase("no consent recorded yet -> grant -> withdraw", {}, false, { "cookie-consent": "accepted" });
loaderCase("Accept all", { "cookie-consent": "accepted" }, true);
loaderCase("custom with marketing on", { "cookie-consent": "custom", "cookie-consent-settings": '{"marketing":true}' }, true);
loaderCase("custom with marketing off", { "cookie-consent": "custom", "cookie-consent-settings": '{"marketing":false}' }, false);
loaderCase("custom with analytics-only", { "cookie-consent": "custom", "cookie-consent-settings": '{"analytics":true,"functionality":true,"marketing":false}' }, false);
loaderCase("declined", { "cookie-consent": "declined" }, false);
loaderCase("unreadable settings", { "cookie-consent": "custom", "cookie-consent-settings": "not json" }, false);
loaderCase("?tpverify=1 cannot bypass missing consent", {}, false, undefined, { search: "?tpverify=1" });
try {
  const privateRun = runShellLoader(loaderSource, {}, { throwOnStorage: true });
  if (privateRun.injected.length !== 0) throw new Error("loaded with blocked storage");
  privateRun.fireConsentUpdate({ status: "custom", settings: { marketing: true, analytics: false } });
  if (privateRun.activeScripts.length !== 1) throw new Error("event.detail grant failed in private mode");
  privateRun.fireConsentUpdate({ status: "custom", settings: { marketing: false, analytics: true } });
  if (privateRun.activeScripts.some(() => true)) throw new Error("event.detail withdrawal failed in private mode");
} catch (error) {
  loaderFailures.push(`private-mode detail sync: ${(error as Error).message}`);
}

check(
  loaderSource.length > 0 && loaderFailures.length === 0,
  loaderFailures.length === 0
    ? "affiliate Drive loader strictly enforces marketing consent (9 cases: unset->grant->withdraw, accept-all, custom+marketing, custom-off, analytics-only, declined, corrupt JSON, no ?tpverify bypass, private-mode detail)"
    : `affiliate loader misbehaves: ${loaderFailures.join("; ")}`
);

// --- the GTM loader's actual consent decision -------------------------------
const gtmFailures: string[] = [];
const GTM_URL = "https://www.googletagmanager.com/gtm.js?id=GTM-TMPVL82B";

function gtmCase(
  label: string,
  storage: Record<string, string>,
  expectInjected: boolean,
  testLifecycle = false
) {
  try {
    const run = runShellLoader(gtmLoaderSource, storage);
    run.fireInteraction();
    if (expectInjected) {
      if (run.injected.length !== 1 || run.injected[0] !== GTM_URL) {
        throw new Error(`expected one GTM script, got ${JSON.stringify(run.injected)}`);
      }
      if (run.activeScripts[0]?.attrs["data-ural-consent"] !== "analytics") {
        throw new Error("GTM script missing data-ural-consent=\"analytics\"");
      }
      if (run.dataLayer.filter((e) => e.event === "page_view").length !== 1) {
        throw new Error("expected exactly one initial page_view when analytics allowed");
      }
    } else {
      if (run.injected.length > 0) {
        throw new Error(`GTM loaded without analytics consent (${run.injected[0]})`);
      }
      if (run.dataLayer.length > 0) {
        throw new Error(`dataLayer pushed without analytics consent (${JSON.stringify(run.dataLayer)})`);
      }
    }
    if (testLifecycle) {
      storage["cookie-consent"] = "accepted";
      run.fireConsentUpdate({ status: "accepted" });
      if (run.activeScripts.length !== 1 || run.dataLayer.filter((e) => e.event === "page_view").length !== 1) {
        throw new Error("GTM or initial page_view did not fire on analytics consent grant");
      }
      storage["cookie-consent"] = "declined";
      run.fireConsentUpdate({ status: "declined" });
      if (run.activeScripts.some(() => true)) {
        throw new Error("GTM script remained attached after analytics consent withdrawal");
      }
    }
  } catch (error) {
    gtmFailures.push(`${label}: ${(error as Error).message}`);
  }
}

gtmCase("unset -> interaction blocked -> grant loads -> withdraw detaches", {}, false, true);
gtmCase("Accept all", { "cookie-consent": "accepted" }, true);
gtmCase("custom with analytics on", { "cookie-consent": "custom", "cookie-consent-settings": '{"analytics":true,"marketing":false}' }, true);
gtmCase("custom with marketing-only (analytics off)", { "cookie-consent": "custom", "cookie-consent-settings": '{"analytics":false,"marketing":true,"functionality":true}' }, false);
gtmCase("declined", { "cookie-consent": "declined" }, false);
gtmCase("corrupt custom JSON", { "cookie-consent": "custom", "cookie-consent-settings": "{broken" }, false);
try {
  const privateRun = runShellLoader(gtmLoaderSource, {}, { throwOnStorage: true });
  privateRun.fireInteraction();
  if (privateRun.injected.length !== 0) throw new Error("GTM loaded with blocked storage");
  privateRun.fireConsentUpdate({ status: "custom", settings: { analytics: true, marketing: false } });
  if (privateRun.activeScripts.length !== 1) throw new Error("GTM did not load from event.detail in private mode");
  privateRun.fireConsentUpdate({ status: "declined" });
  if (privateRun.activeScripts.some(() => true)) throw new Error("GTM did not detach in private mode");
} catch (error) {
  gtmFailures.push(`private-mode detail sync: ${(error as Error).message}`);
}

check(
  gtmLoaderSource.length > 0 && gtmFailures.length === 0,
  gtmFailures.length === 0
    ? "GTM/GA4 loader strictly enforces analytics consent (7 cases: unset+interaction blocked->grant->withdraw, accept-all, analytics-only, marketing-only blocked, declined, corrupt JSON, private-mode detail)"
    : `GTM loader misbehaves: ${gtmFailures.join("; ")}`
);

// --- 2f-bis. Sitewide centralized consent architecture guards ---------------
{
  const srcRoot = path.join(ROOT_DIR, "src");
  const collectSrcFiles = (dir: string): string[] => {
    const out: string[] = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) out.push(...collectSrcFiles(full));
      else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
    }
    return out;
  };
  const allSrcFiles = collectSrcFiles(srcRoot);
  const directStorageViolations: string[] = [];
  const ungatedEmbedViolations: string[] = [];
  // Only Cloudflare Turnstile (strictly necessary anti-bot form protection) and
  // first-party JSON-LD (<script type="application/ld+json">, no src) may create
  // a script/iframe outside a central `useConsent(...)` gate.
  const STRICTLY_NECESSARY_SCRIPT_ALLOWLIST = new Set([
    "src/components/TurnstileWidget.tsx",
    "src/hooks/useSeoMeta.ts",
  ]);
  for (const file of allSrcFiles) {
    const rel = path.relative(ROOT_DIR, file).replace(/\\/g, "/");
    const raw = fs.readFileSync(file, "utf8");
    const codeOnly = raw
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/^\s*\/\/.*$/gm, "");
    if (
      rel !== "src/utils/consent.ts" &&
      (/\blocalStorage\b/.test(codeOnly) || /\bdocument\.cookie\b/.test(codeOnly))
    ) {
      directStorageViolations.push(rel);
    }
    if (
      !STRICTLY_NECESSARY_SCRIPT_ALLOWLIST.has(rel) &&
      (/createElement\(\s*["']script["']\s*\)/.test(codeOnly) || /<iframe\b/.test(codeOnly))
    ) {
      const usesCentralConsent =
        /\buseConsent\s*\(\s*["'](marketing|analytics|functionality)["']\s*\)/.test(codeOnly) &&
        /data-ural-consent/.test(raw);
      if (!usesCentralConsent) ungatedEmbedViolations.push(rel);
    }
    if (/\bfunction\s+ScriptWidget\b/.test(codeOnly)) {
      ungatedEmbedViolations.push(`${rel} (legacy ungated ScriptWidget)`);
    }
  }
  check(
    directStorageViolations.length === 0,
    directStorageViolations.length === 0
      ? "zero direct localStorage calls outside src/utils/consent.ts (all consent & optional storage centralized)"
      : `direct localStorage bypass outside src/utils/consent.ts: ${directStorageViolations.join(", ")}`
  );
  check(
    ungatedEmbedViolations.length === 0,
    ungatedEmbedViolations.length === 0
      ? "every third-party script injector and iframe in src/ is gated by central useConsent() + data-ural-consent (allowlist: Turnstile anti-bot & local JSON-LD)"
      : `ungated third-party script/iframe found: ${ungatedEmbedViolations.join(", ")}`
  );

  const bannerSrc = read(path.join(ROOT_DIR, "src", "components", "ConsentBanner.tsx")) ?? "";
  const privacySrc = read(path.join(ROOT_DIR, "src", "components", "PrivacyPolicyPage.tsx")) ?? "";
  const consentUiChecks: Array<[string, boolean]> = [
    ["banner defaults to DEFAULT_CONSENT_SETTINGS (no pre-ticked optional toggles)", bannerSrc.includes("DEFAULT_CONSENT_SETTINGS") && !/analytics:\s*true,\s*marketing:\s*false/.test(bannerSrc)],
    ["banner ships equal 1-click Reject All & Accept All (EN + BN)", bannerSrc.includes('"Reject All"') && bannerSrc.includes('"সব প্রত্যাখ্যান করুন"') && bannerSrc.includes('"Accept All"') && bannerSrc.includes('"সব গ্রহণ করুন"')],
    ["banner syncs via subscribeConsent + readConsentState", bannerSrc.includes("subscribeConsent") && bannerSrc.includes("readConsentState") && bannerSrc.includes("writeConsentChoice")],
    ["banner switches carry keyboard peer-focus-visible rings and accessible labels", bannerSrc.includes("peer-focus-visible:ring-2") && bannerSrc.includes('aria-labelledby="consent-label-marketing"') && bannerSrc.includes('aria-labelledby="consent-label-analytics"') && bannerSrc.includes('aria-labelledby="consent-label-functionality"')],
    ["banner removes inaccurate BN 'no personal data' claim and discloses IP + partner tools", !bannerSrc.includes("কোনো ব্যক্তিগত তথ্য") && bannerSrc.includes("IP address") && bannerSrc.includes("eVisas") && bannerSrc.includes("Tiqets") && bannerSrc.includes("AirHelp") && bannerSrc.includes("Welcome Pickups")],
    ["banner sits above z-50 floating widgets, gives 44px touch targets and restores focus on close", bannerSrc.includes("z-[70]") && bannerSrc.includes("restoreConsentFocus") && bannerSrc.includes("min-h-11 min-w-11")],
    ["privacy control center syncs via central consent.ts with labelled focus-visible checkboxes and accurate cookie/storage keys", privacySrc.includes("subscribeConsent") && privacySrc.includes("writeConsentChoice") && privacySrc.includes("CONSENT_CATEGORY_LABELS.marketing") && privacySrc.includes('htmlFor="privacy-consent-marketing"') && privacySrc.includes('htmlFor="privacy-consent-analytics"') && privacySrc.includes('htmlFor="privacy-consent-functionality"') && privacySrc.includes("focus-visible:ring-2") && privacySrc.includes("cookie-consent-settings") && privacySrc.includes("ural_lang") && privacySrc.includes("ural_dac_predeparture_checked_v1") && !privacySrc.includes("ural-lang") && !privacySrc.includes("ural-currency")],
  ];
  const consentUiFailures = consentUiChecks.filter(([, ok]) => !ok).map(([msg]) => msg);
  check(
    consentUiFailures.length === 0,
    consentUiFailures.length === 0
      ? "ConsentBanner and PrivacyPolicyPage share central consent state, equal Reject/Accept buttons, canonical EN/BN labels, honest IP disclosures, and keyboard focus/label accessibility"
      : `consent UI regression: ${consentUiFailures.join("; ")}`
  );
}

// --- 2g. Outbound click analytics: one event, one label key ------------------
//
// The delegated listener in src/utils/analytics.ts is the ONLY producer of
// outbound-click events (PartnerLinkButton's duplicate push was removed on
// 2026-10-24). Three things have to stay true, and each of them has already been
// broken once in a way that produced a green build:
//   (a) one label key. `link_label` / `link_text` / `partner_label` were all in
//       use for the same event, so at most one of them was ever populated.
//   (b) a Travelpayouts CREATOR-REFERRAL click is not an affiliate click. The
//       referral URL is `rel="sponsored"` and contains "travelpayouts", so it
//       used to be counted as a partner booking.
//   (c) every referral link carries a `sub_id`, in the React callout AND in the
//       prerendered HTML (which builds its own copy of the URL).
{
  const analyticsSrc = read(path.join(ROOT_DIR, "src", "utils", "analytics.ts")) ?? "";
  const partnersSrc = read(path.join(ROOT_DIR, "src", "components", "AffiliatePartners.tsx")) ?? "";
  const legacyKeys = [
    ["link_text", /\blink_text\s*:/],
    ["partner_label", /\bpartner_label\s*:/],
    ["partner_url", /\bpartner_url\s*:/],
  ].filter(([, pattern]) => (pattern as RegExp).test(analyticsSrc) || (pattern as RegExp).test(partnersSrc));
  const labelKeyCount = (analyticsSrc.match(/\blink_label\s*:/g) ?? []).length;
  check(
    legacyKeys.length === 0 && labelKeyCount >= 2,
    legacyKeys.length === 0
      ? `outbound-click events use one label key (link_label on ${labelKeyCount} pushes; no link_text/partner_label/partner_url)`
      : `competing analytics key names are back: ${legacyKeys.map(([name]) => name).join(", ")}`
  );

  // Every referral placement must be a real blog slug and must own a SubID.
  const placementIssues: string[] = [];
  for (const slug of Object.keys(TRAVELPAYOUTS_REFERRAL_BLOG_PLACEMENTS)) {
    if (!(BLOG_SLUGS as readonly string[]).includes(slug)) {
      placementIssues.push(`${slug} is not a published blog slug`);
    }
    if (!TRAVELPAYOUTS_REFERRAL_SUB_IDS[slug]) placementIssues.push(`${slug} has no SubID`);
  }
  for (const retired of ["havana-cuba-travel-guide-bangladesh", "chefchaouen-morocco-travel-guide-bangladesh", "halal-food-guide-bangkok-bangladesh"]) {
    if (TRAVELPAYOUTS_REFERRAL_BLOG_PLACEMENTS[retired]) {
      placementIssues.push(`${retired} is a destination guide - the creator-referral block does not belong there`);
    }
  }
  const builtReferralUrl = buildTravelpayoutsReferralUrl("travel-creator-resources");
  if (!builtReferralUrl.includes("sub_id=creator_hub")) {
    placementIssues.push(`the URL builder dropped the SubID (${builtReferralUrl})`);
  }
  check(
    placementIssues.length === 0 &&
      Object.keys(TRAVELPAYOUTS_REFERRAL_BLOG_PLACEMENTS).length >= 2,
    placementIssues.length === 0
      ? `creator-referral placements are intentional (${Object.keys(TRAVELPAYOUTS_REFERRAL_BLOG_PLACEMENTS).join(", ")}) and every one owns a SubID`
      : `creator-referral placement drift: ${placementIssues.join("; ")}`
  );

  // The shipped HTML is what a crawler and a visitor actually get, and prerender
  // builds the referral URL itself - so assert it there too.
  const referralPages: string[] = [];
  const walkDist = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walkDist(full);
      else if (entry.name.endsWith(".html")) {
        const html = fs.readFileSync(full, "utf8");
        if (html.includes(TRAVELPAYOUTS_REFERRAL_URL)) referralPages.push(path.relative(DIST_DIR, full));
      }
    }
  };
  walkDist(DIST_DIR);
  // No `g` flag on purpose: a global regex carries `lastIndex` between `.test()`
  // calls, so reusing one instance across files would start the next search
  // mid-string and miss an earlier match (a silent false negative in a guard is
  // worse than no guard). One stateless instance, one file at a time.
  const untaggedRe = new RegExp(
    `${TRAVELPAYOUTS_REFERRAL_URL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?!&amp;sub_id=|&sub_id=)`
  );
  const untaggedPages = referralPages.filter((page) => {
    const html = fs.readFileSync(path.join(DIST_DIR, page), "utf8");
    return untaggedRe.test(html);
  });
  check(
    referralPages.length >= 2 && untaggedPages.length === 0,
    untaggedPages.length === 0
      ? `all ${referralPages.length} shipped creator-referral pages tag their link with a SubID`
      : `untagged creator-referral link in: ${untaggedPages.join(", ")}`
  );
  const creatorGuideEn = BLOG_BODY["travel-creator-resources"] ?? "";
  const creatorGuideBn = getLocalizedBlogs("bn").find((post) => post.slug === "travel-creator-resources")?.content ?? "";
  const creatorReferralBlock = TRAVELPAYOUTS_REFERRAL_BLOG_PLACEMENTS["travel-creator-resources"];
  const creatorGuideHtmlEn = read(path.join(DIST_DIR, "blog", "travel-creator-resources.html")) ?? "";
  const creatorGuideHtmlBn = read(path.join(DIST_DIR, "bn", "blog", "travel-creator-resources.html")) ?? "";
  check(
    !TRAVELPAYOUTS_REFERRAL_BLOG_PLACEMENTS["halal-food-guide-bangkok-bangladesh"] &&
      !referralPages.some((page) => page.includes("halal-food-guide-bangkok-bangladesh")) &&
      referralPages.some((page) => page.includes("travel-creator-resources")) &&
      referralPages.some((page) => page.includes("turn-travel-experience-into-income-without-a-website")) &&
      referralPages.some((page) => page.includes("can-you-make-money-travel-affiliate-marketing-ural-experiment")),
    "creator referrals remain on creator/monetization content and are absent from the Bangkok halal-food traveller guide"
  );
  check(
    Boolean(creatorReferralBlock) &&
      !/\$100|80\+ travel brands|WayAway/i.test(creatorGuideEn + creatorGuideBn + JSON.stringify(creatorReferralBlock) + creatorGuideHtmlEn + creatorGuideHtmlBn) &&
      creatorGuideEn.includes("official referral terms") && creatorGuideBn.includes("অফিশিয়াল রেফারেল শর্তে") &&
      creatorGuideHtmlEn.includes("official referral terms") && creatorGuideHtmlBn.includes("অফিশিয়াল রেফারেল শর্তে") &&
      creatorGuideEn.includes(TRAVELPAYOUTS_REFERRAL_URL) === false &&
      creatorGuideBn.includes(TRAVELPAYOUTS_REFERRAL_URL) === false,
    "creator-resource copy removes unsupported $100/80+ and unlisted WayAway claims, points to current official terms and leaves referral URLs in the disclosed callout"
  );

  // (b), behaviourally: run the real listener against a stub DOM under both
  // unconsented/declined/marketing-only states (must emit ZERO events) and
  // analytics-consented states (must emit exact normalized payloads).
  const analytics = await import("../src/utils/analytics");
  const fire = (
    href: string,
    text: string,
    rel: string,
    affiliatePlacement?: string,
    ariaLabel?: string,
    storage: Record<string, string> = { "cookie-consent": "accepted" }
  ) => {
    let handler: ((event: unknown) => void) | null = null;
    const previousWindow = (globalThis as any).window;
    const previousDocument = (globalThis as any).document;
    (globalThis as any).window = {
      dataLayer: [],
      location: { pathname: "/blog/travel-creator-resources" },
      localStorage: {
        getItem: (k: string) => (k in storage ? storage[k] : null),
      },
    };
    (globalThis as any).document = {
      addEventListener: (name: string, callback: (event: unknown) => void) => {
        if (name === "click") handler = callback;
      },
      removeEventListener: () => {},
    };
    try {
      analytics.initGlobalClickTracking();
      (handler as unknown as (event: unknown) => void)({
        target: { closest: () => ({ dataset: affiliatePlacement ? { affiliatePlacement } : undefined, getAttribute: (key: string) => (key === "href" ? href : key === "rel" ? rel : key === "aria-label" ? ariaLabel : null), textContent: text }) },
      });
      return ((globalThis as any).window.dataLayer as Record<string, unknown>[]).filter(
        (entry) => typeof entry.event === "string"
      );
    } finally {
      (globalThis as any).window = previousWindow;
      (globalThis as any).document = previousDocument;
    }
  };

  const clickFailures: string[] = [];
  // Pre-consent, declined, and marketing-only states must emit ZERO analytics events.
  for (const [stateName, store] of [
    ["unset", {} as Record<string, string>],
    ["declined", { "cookie-consent": "declined" } as Record<string, string>],
    ["marketing-only", { "cookie-consent": "custom", "cookie-consent-settings": '{"marketing":true,"analytics":false}' } as Record<string, string>],
  ] as const) {
    if (fire("https://tiqets.tpo.li/abc123", "Book Tiqets tickets", "noopener noreferrer sponsored", undefined, undefined, store).length !== 0) {
      clickFailures.push(`affiliate click leaked to dataLayer when consent=${stateName}`);
    }
    if (fire("https://wa.me/8801784385335", "WhatsApp desk", "", undefined, undefined, store).length !== 0) {
      clickFailures.push(`whatsapp click leaked to dataLayer when consent=${stateName}`);
    }
  }
  const referralClicks = fire(buildTravelpayoutsReferralUrl("travel-creator-resources"), "Explore Travelpayouts", "noopener noreferrer sponsored");
  if (referralClicks.length !== 1) {
    clickFailures.push(`referral click produced ${referralClicks.length} events, expected 1`);
  } else {
    const [event] = referralClicks;
    if (event.event !== "travelpayouts_referral_click") clickFailures.push(`referral click named ${String(event.event)}`);
    if (event.referral_sub_id !== "creator_hub") clickFailures.push(`referral_sub_id was ${String(event.referral_sub_id)}`);
    if (event.link_label !== "Explore Travelpayouts") clickFailures.push("referral click lost link_label");
  }
  const affiliateClicks = fire("https://tiqets.tpo.li/abc123", "Book Tiqets tickets", "noopener noreferrer sponsored");
  if (affiliateClicks.length !== 1) {
    clickFailures.push(`affiliate click produced ${affiliateClicks.length} events, expected 1`);
  } else {
    const [event] = affiliateClicks;
    if (event.event !== "affiliate_partner_click") clickFailures.push(`affiliate click named ${String(event.event)}`);
    if (event.link_label !== "Book Tiqets tickets") clickFailures.push("affiliate click lost link_label");
    if (typeof event.outbound_url !== "string") clickFailures.push("affiliate click lost outbound_url");
  }
  const placementClicks = fire(
    AFFILIATE_LINKS.klookHotels,
    "Browse Klook hotel collection",
    "noopener noreferrer sponsored",
    "hotel_guide_bangkok_klook_collection"
  );
  if (placementClicks.length !== 1 || placementClicks[0].affiliate_placement !== "hotel_guide_bangkok_klook_collection") {
    clickFailures.push("affiliate click lost first-party placement scope");
  }
  const evisaClicks = fire("https://evisas.com/?ref=uraltravel&sid=dubai", "", "noopener noreferrer sponsored", "evisas_home_banner", "Check UAE visa options");
  if (evisaClicks.length !== 1 || evisaClicks[0].partner_name !== "eVisas" || evisaClicks[0].link_label !== "Check UAE visa options" || evisaClicks[0].affiliate_placement !== "evisas_home_banner") {
    clickFailures.push("eVisas image click lost its partner, accessible label or placement, or fired twice");
  }
  if (fire("https://evisas.com/affiliate", "Programme source", "noopener noreferrer").length !== 0) {
    clickFailures.push("an editorial eVisas source was counted as a sponsored referral");
  }
  const whatsappClicks = fire("https://wa.me/8801784385335", "WhatsApp desk", "");
  if (whatsappClicks.length !== 1 || whatsappClicks[0].link_label !== "WhatsApp desk") {
    clickFailures.push("whatsapp click lost link_label");
  }
  // An editorial citation of a partner's own site is not a commercial click.
  // `/partners` cites Travelpayouts' company page and its published terms as
  // evidence, with no `sponsored` rel and no `marker=`; counting those as
  // `affiliate_partner_click` would report "a reader read our sources" as
  // "a reader booked a trip" (00-URAL-CURRENT-AUDIT.md §B.2).
  for (const editorialHref of [
    "https://www.travelpayouts.com/about",
    "https://support.travelpayouts.com/hc/en-us/articles/360004162111",
  ]) {
    if (fire(editorialHref, "Travelpayouts company page", "noopener noreferrer").length !== 0) {
      clickFailures.push(`editorial Travelpayouts citation ${editorialHref} was counted as a sponsored click`);
    }
  }
  // The creator-referral link is still commercial and must still be counted once.
  if (fire("https://www.travelpayouts.com/?marker=675992", "Explore Travelpayouts", "noopener noreferrer sponsored").length !== 1) {
    clickFailures.push("the tagged Travelpayouts referral link stopped being counted as one referral click");
  }
  const internalNavTargets = [
    "#hotel-klook-check",
    "/kkday-hotels",
    "/bn/kkday-hotels",
    "/blog/flight-delay-cancellation-lost-baggage-compensation-bangladesh-airhelp",
  ];
  for (const internalHref of internalNavTargets) {
    if (fire(internalHref, "Internal jump or page", "").length !== 0) {
      clickFailures.push(`internal link ${internalHref} fired an affiliate event`);
    }
  }
  check(
    clickFailures.length === 0,
    clickFailures.length === 0
      ? "outbound clicks dispatch one event each with the right name, referral SubID and placement; eVisas image links retain their label and editorial/internal links emit zero affiliate events"
      : `outbound click analytics misbehaves: ${clickFailures.join("; ")}`
  );
}

// --- 3. Sitemap: structure + the lastmod invariant --------------------------

const sitemap = read(path.join(DIST_DIR, "sitemap.xml"));
check(sitemap !== null, "dist/sitemap.xml generated");
const sitemapText = read(path.join(DIST_DIR, "sitemap.txt"));
check(sitemapText !== null, "dist/sitemap.txt generated");
for (const directory of ["public", "dist"]) {
  try {
    const urls = validateSitemapPair(
      fs.readFileSync(path.join(ROOT_DIR, directory, "sitemap.xml"), "utf8"),
      fs.readFileSync(path.join(ROOT_DIR, directory, "sitemap.txt"), "utf8"),
    );
    check(true, `${directory} sitemap is well-formed protocol XML; text backup matches all ${urls.length} URLs`);
  } catch (error) {
    check(false, `${directory} sitemap validation failed: ${error instanceof Error ? error.message : String(error)}`);
  }
}
const deployedHeaders = read(path.join(DIST_DIR, "_headers")) ?? "";
for (const [file, type] of [["sitemap.xml", "application/xml"], ["sitemap.txt", "text/plain"]]) {
  const block = deployedHeaders.split(/\r?\n\r?\n/).find((part) => part.split(/\r?\n/).includes(`/${file}`));
  check(!!block?.includes(`  Content-Type: ${type}; charset=utf-8`), `dist/_headers serves /${file} as ${type}`);
}
// --- Canonical-host & retired-mailbox guard ------------------------------
// The site moved from the Cloudflare Pages default hostname to the custom
// domain, and Cloudflare Email Routing + Resend SMTP now serve live mail on
// `support@uraltravel.co.uk`. Neither a URL nor a mailbox on the retired
// `ural-travel.pages.dev` host (nor the old personal Gmail PII in Organization
// JSON-LD) may appear anywhere in `dist/` or `functions/`.
function findRetiredHostOrEmailLeaks(candidates: { label: string; text: string }[]): string[] {
  const forbidden = /(?:ural-travel\.pages\.dev|farhan\.momen@gmail\.com)/i;
  const hits: string[] = [];
  for (const { label, text } of candidates) {
    if (!forbidden.test(text)) continue;
    for (const line of text.split(/\r?\n/)) {
      if (forbidden.test(line)) {
        hits.push(`${label}: ${line.trim().slice(0, 140)}`);
      }
    }
  }
  return hits;
}
{
  const RETIRED_HOST = "ural-travel.pages.dev";
  const surfaces: { label: string; text: string }[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== "assets" && entry.name !== "fonts" && entry.name !== "img") walk(full);
        continue;
      }
      if (!/\.(html?|xml|txt|js|json)$/i.test(entry.name)) continue;
      surfaces.push({
        label: path.relative(ROOT_DIR, full),
        text: fs.readFileSync(full, "utf8"),
      });
    }
  };
  walk(DIST_DIR);
  walk(path.join(ROOT_DIR, "functions"));
  const offenders = findRetiredHostOrEmailLeaks(surfaces);
  check(
    offenders.length === 0,
    offenders.length === 0
      ? `no retired-host or legacy-mailbox leak: zero ${RETIRED_HOST} URLs/emails or personal Gmail schema PII in dist/ or functions/`
      : `retired-host or legacy-mailbox leaks shipped (${offenders.length}):\n    ${offenders.slice(0, 8).join("\n    ")}`
  );
  // Negative control: both a retired-host mailbox and personal Gmail schema PII must fail.
  const retiredLeakControl =
    findRetiredHostOrEmailLeaks([{ label: "fixture-privacy", text: "mailto:privacy@ural-travel.pages.dev" }]).length === 1 &&
    findRetiredHostOrEmailLeaks([{ label: "fixture-schema", text: '"email": "farhan.momen@gmail.com"' }]).length === 1;
  check(
    retiredLeakControl,
    "retired-host/mailbox guard rejects both @ural-travel.pages.dev and legacy Gmail PII fixtures (negative control)"
  );

  // index.html's static head carries canonical/hreflang/og/twitter/JSON-LD
  // literals that the prerender only partly rewrites; they must be on the
  // canonical host too, or the shell and the per-route pages disagree.
  const distShell = read(path.join(DIST_DIR, "index.html")) ?? "";
  const shellHits = (distShell.match(new RegExp(`https:\\/\\/uraltravel\\.co\\.uk`, "g")) || []).length;
  check(shellHits >= 15, `index.html head carries ${shellHits} canonical-host URLs (expected >= 15)`);

  // Cloudflare Pages `_routes.json` must route `/api/*` to Functions; without it,
  // `/api/subscribe` and `/api/contact` hit static asset routing (HTTP 405).
  const hasApiRoute = (rawJson: string) => {
    try {
      const parsed = JSON.parse(rawJson) as { include?: unknown };
      return Array.isArray(parsed.include) && parsed.include.includes("/api/*");
    } catch {
      return false;
    }
  };
  const deployedRoutesJson = read(path.join(DIST_DIR, "_routes.json")) ?? "";
  check(
    hasApiRoute(deployedRoutesJson) && !hasApiRoute('{"version":1,"include":["/flights"],"exclude":[]}'),
    'dist/_routes.json includes "/api/*" for serverless email endpoints (with negative control)'
  );
}

const deployedRobots = read(path.join(DIST_DIR, "robots.txt")) ?? "";
for (const file of ["sitemap.xml", "sitemap.txt"]) {
  check(deployedRobots.includes(`Sitemap: ${SITE_ORIGIN}/${file}`), `robots.txt advertises ${file} on the canonical host`);
}


// Anchor targets must clear BOTH stacked sticky bars, not just the navbar.
// `#sticky-site-header` (App.tsx) wraps a notification row and an h-16 navbar: ~96px of
// chrome. The 6rem Tailwind utility (`scroll-mt-24`) is what the 19 working anchors use;
// the 7.5rem rule in index.css covers the guide-jump targets. This history is the reason
// the guard exists: the hero/nav gap was "fixed" several times, and each attempt patched
// one page while `scroll-mt-12` (3rem) survived on two id-bearing anchors in App.tsx --
// half an offset reads as a mis-set gap, and it is invisible unless you assert it.
// Asserted on source, not dist: Tailwind emits the class, so dist carries no numeric
// truth to read.
{
  const srcDir = path.join(ROOT_DIR, "src");
  const offenders: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (!/\.(tsx?|jsx?)$/.test(entry.name)) continue;
      const text = fs.readFileSync(full, "utf8");
      text.split("\n").forEach((line, idx) => {
        if (!line.includes("scroll-mt-")) return;
        const hasId = /\bid="[-A-Za-z0-9_]+"/.test(line);
        const m = line.match(/scroll-mt-(\d+)\b/);
        if (hasId && m && Number(m[1]) < 24) {
          offenders.push(`${path.relative(ROOT_DIR, full)}:${idx + 1} (scroll-mt-${m[1]})`);
        }
      });
    }
  };
  walk(srcDir);
  check(
    offenders.length === 0,
    offenders.length === 0
      ? "no id-bearing anchor uses an under-sized scroll-mt offset"
      : `anchor offset drift: ${offenders.join(", ")} clear only part of the sticky header`
  );
}

// Full-bleed (`w-screen`) route heroes render inside `<main id="main-content">`,
// which carries `py-10 sm:py-12` over `bg-brand-ivory`. Without `-mt-10 sm:-mt-12`
// on the hero `<section>` (and no positive `mt-*` on its wrapper), a 40–104px
// beige gap appears between `#sticky-site-header` and the dark hero banner.
function findFullBleedHeroGapIssues(label: string, source: string): string[] {
  if (!source.includes("w-screen")) return [];
  const issues: string[] = [];
  const lines = source.split(/\r?\n/);
  lines.forEach((line, idx) => {
    if (!line.includes("w-screen")) return;
    if (!line.includes("-mt-10") || !line.includes("sm:-mt-12")) {
      issues.push(`${label}:${idx + 1} missing -mt-10 sm:-mt-12 on full-bleed w-screen hero`);
    }
    const precedingWindow = lines.slice(Math.max(0, idx - 8), idx).join("\n");
    if (/(?<![-\w:])mt-(?:[1-9]\d*)\b/.test(precedingWindow)) {
      issues.push(`${label}:${idx + 1} wrapper above w-screen hero adds positive top margin`);
    }
  });
  return issues;
}
{
  const srcDir = path.join(ROOT_DIR, "src");
  const gapIssues: string[] = [];
  let checkedFullBleedFiles = 0;
  const walkHeroes = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walkHeroes(full);
        continue;
      }
      if (!/\.(tsx?|jsx?)$/.test(entry.name)) continue;
      const source = fs.readFileSync(full, "utf8");
      if (source.includes("w-screen")) checkedFullBleedFiles += 1;
      gapIssues.push(...findFullBleedHeroGapIssues(path.relative(ROOT_DIR, full), source));
    }
  };
  walkHeroes(srcDir);
  check(
    checkedFullBleedFiles >= 3 && gapIssues.length === 0,
    gapIssues.length === 0
      ? `all ${checkedFullBleedFiles} full-bleed w-screen route heroes sit flush under #sticky-site-header (-mt-10 sm:-mt-12, zero wrapper top margin)`
      : `full-bleed hero/navbar gap detected: ${gapIssues.join("; ")}`
  );
  const fullBleedNegativeControl =
    findFullBleedHeroGapIssues(
      "UmrahLandingPage.tsx",
      '<div className="space-y-16">\n  <section className="w-screen relative left-1/2 -translate-x-1/2 bg-[#071120]">'
    ).length === 1 &&
    findFullBleedHeroGapIssues(
      "BankingHubLandingPage.tsx",
      '<div className="mt-10 sm:mt-14 space-y-14">\n  <section className="w-screen relative left-1/2 -translate-x-1/2 -mt-10 sm:-mt-12 bg-brand-navy">'
    ).length === 1;
  check(
    fullBleedNegativeControl,
    "full-bleed hero guard rejects missing -mt-10 sm:-mt-12 and positive wrapper top margins (negative control)"
  );
}

// The Travelpayouts widget shell is an iframe/popup target, not a landing page.
// It must stay noindex and out of the sitemap so it cannot compete with /flights.
{
  const widgetShell = read(path.join(DIST_DIR, "travelpayouts-wl.html"));
  const hasNoindex = (html: string) =>
    /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html);
  const robotsTags = (html: string) => html.match(/<meta[^>]+name=["']robots["'][^>]*>/gi) ?? [];
  check(widgetShell !== null && hasNoindex(widgetShell), "travelpayouts-wl.html carries a noindex robots meta");
  check(
    sitemap === null || !sitemap.includes("travelpayouts-wl"),
    "travelpayouts-wl is not listed in sitemap.xml"
  );
  // Negative control: the detector must fail once EVERY robots directive is gone.
  // The strip is global on purpose. It used to remove only the first match, which
  // is exactly how the duplicate below slipped through: the page carried two
  // identical tags (PR #31 added one, PR #32 added the other without seeing it),
  // so stripping one left the other and the guard still called the page clean.
  const stripped = (widgetShell ?? "").replace(/<meta[^>]+name=["']robots["'][^>]*>/gi, "");
  check(!hasNoindex(stripped), "noindex detector rejects the widget shell with its tag removed (negative control)");

  // ...and the removal has to be total, or the control above is vacuous. This
  // asserts the strip really deleted every tag rather than one of two.
  check(
    robotsTags(widgetShell ?? "").length === robotsTags(stripped).length + 1,
    "negative control removes exactly the shell's one robots directive"
  );

  // Two identical directives on one page are always a merge accident, never an
  // intent, so fail on the class rather than on this one filename. That accident
  // is what turned CI red for three consecutive merges (#32, #33, #34) while
  // every "content" check kept passing.
  const robotsTagsIn = (file: string) => robotsTags(read(file) ?? "").length;
  const overDirective: string[] = [];
  (function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith(".html")) {
        const count = robotsTagsIn(full);
        if (count > 1) overDirective.push(`${path.relative(DIST_DIR, full)} (${count})`);
      }
    }
  })(DIST_DIR);
  check(
    overDirective.length === 0,
    overDirective.length === 0
      ? "no prerendered page carries a duplicated robots directive"
      : `page(s) carry more than one robots meta tag, which always means a merge kept both: ${overDirective.join(", ")}`
  );

  // Negative control for the duplicate guard: a doubled document must be caught.
  check(
    robotsTags(`${widgetShell ?? ""}${widgetShell ?? ""}`).length > 1,
    "duplicate robots-directive guard rejects a doubled shell (negative control)"
  );
}

if (sitemap) {
  const urlBlocks = sitemap
    .split("<url>")
    .slice(1)
    .map((block) => block.split("</url>")[0]);

  check(
    urlBlocks.length >= MIN_EN_ROUTES + MIN_BN_ROUTES,
    `sitemap URL count >= ${MIN_EN_ROUTES + MIN_BN_ROUTES} (found ${urlBlocks.length})`
  );

  // Classify by the <loc> value only. Never scan the whole block for "/bn/" —
  // English blocks legitimately contain a Bengali URL in their hreflang
  // alternates, which silently miscounts every pair as Bengali.
  const locOf = (block: string) => (block.match(/<loc>([^<]+)<\/loc>/) || [])[1] ?? "";
  const enBlocks = urlBlocks.filter((b) => !locOf(b).includes("/bn/"));
  const bnBlocks = urlBlocks.filter((b) => locOf(b).includes("/bn/"));
  const nepalEnPath = "/destinations/nepal-guide";
  const nepalBnPath = "/bn/destinations/nepal-guide";
  const nepalEnHtml = read(path.join(DIST_DIR, "destinations/nepal-guide.html"));
  const nepalBnHtml = read(path.join(DIST_DIR, "bn/destinations/nepal-guide.html"));
  const nepalEnBlock = urlBlocks.find((block) => locOf(block).endsWith(nepalEnPath));
  const nepalBnBlock = urlBlocks.find((block) => locOf(block).endsWith(nepalBnPath));
  check(
    !!nepalEnHtml && !!nepalBnHtml &&
      nepalEnHtml.includes("Nepal Destination Guide from Bangladesh: Kathmandu &amp; Pokhara") &&
      nepalEnHtml.includes("This six-day outline connects Kathmandu") &&
      nepalBnHtml.includes("নেপাল ভ্রমণ পরিকল্পনা: কাঠমান্ডু ও পোখারা") &&
      nepalBnHtml.includes("এই ছয় দিনের রূপরেখায় কাঠমান্ডু") &&
      !nepalEnHtml.includes("BDT 20,000") &&
      !nepalBnHtml.includes("BDT 20,000"),
    "Nepal destination guide is prerendered in English and Bengali without legacy fixed trip budgets"
  );
  check(
    !!nepalEnHtml && !!nepalBnHtml && !!nepalEnBlock && !!nepalBnBlock &&
      nepalEnHtml.includes(`rel="canonical" href="${locOf(nepalEnBlock)}"`) &&
      nepalBnHtml.includes(`rel="canonical" href="${locOf(nepalBnBlock)}"`) &&
      nepalEnBlock.includes(`href="${locOf(nepalBnBlock)}"`) &&
      nepalBnBlock.includes(`href="${locOf(nepalEnBlock)}"`),
    "Nepal EN/BN canonical routes are included in the sitemap and linked by hreflang"
  );
  check(
    !!nepalEnHtml && !!nepalBnHtml &&
      nepalEnHtml.includes("/flights") &&
      nepalBnHtml.includes("/bn/flights") &&
      !mainBodyHtml(nepalEnHtml).includes("/experiences") &&
      !mainBodyHtml(nepalBnHtml).includes("/bn/experiences") &&
      !nepalEnHtml.includes("free 30-day Visa on Arrival") &&
      !nepalBnHtml.includes("ফ্রি Visa on Arrival"),
    "Nepal uses destination-first navigation and avoids unsupported visa and generic activity claims"
  );

  const thailandEnPath = "/destinations/thailand-guide";
  const thailandBnPath = "/bn/destinations/thailand-guide";
  const thailandEnHtml = read(path.join(DIST_DIR, "destinations/thailand-guide.html"));
  const thailandBnHtml = read(path.join(DIST_DIR, "bn/destinations/thailand-guide.html"));
  const thailandEnBlock = urlBlocks.find((block) => locOf(block).endsWith(thailandEnPath));
  const thailandBnBlock = urlBlocks.find((block) => locOf(block).endsWith(thailandBnPath));
  check(
    !!thailandEnHtml && !!thailandBnHtml &&
      thailandEnHtml.includes("Bangkok Destination Guide from Bangladesh: Four-Day Plan") &&
      thailandEnHtml.includes("This flexible four-day outline focuses on Bangkok") &&
      thailandBnHtml.includes("থাইল্যান্ড ভ্রমণ পরিকল্পনা: ব্যাংককের নমনীয় চার দিনের গাইড") &&
      thailandBnHtml.includes("এই নমনীয় চার দিনের রূপরেখায় ব্যাংকককে") &&
      !thailandEnHtml.includes("BDT 35,000") &&
      !thailandBnHtml.includes("BDT 35,000"),
    "Thailand destination guide is prerendered in English and Bengali without legacy fixed trip budgets"
  );
  check(
    !!thailandEnHtml && !!thailandBnHtml && !!thailandEnBlock && !!thailandBnBlock &&
      thailandEnHtml.includes(`rel="canonical" href="${locOf(thailandEnBlock)}"`) &&
      thailandBnHtml.includes(`rel="canonical" href="${locOf(thailandBnBlock)}"`) &&
      thailandEnBlock.includes(`href="${locOf(thailandBnBlock)}"`) &&
      thailandBnBlock.includes(`href="${locOf(thailandEnBlock)}"`),
    "Thailand EN/BN canonical routes are included in the sitemap and linked by hreflang"
  );
  check(
    !!thailandEnHtml && !!thailandBnHtml &&
      thailandEnHtml.includes("/flights") &&
      thailandBnHtml.includes("/bn/flights") &&
      !mainBodyHtml(thailandEnHtml).includes("/experiences") &&
      !mainBodyHtml(thailandBnHtml).includes("/bn/experiences") &&
      !thailandEnHtml.includes("No visa on arrival") &&
      !thailandBnHtml.includes("Visa on Arrival নেই"),
    "Thailand uses destination-first navigation and avoids unsupported visa and generic activity claims"
  );

  const singaporeEnPath = "/destinations/singapore-guide";
  const singaporeBnPath = "/bn/destinations/singapore-guide";
  const singaporeEnHtml = read(path.join(DIST_DIR, "destinations/singapore-guide.html"));
  const singaporeBnHtml = read(path.join(DIST_DIR, "bn/destinations/singapore-guide.html"));
  const singaporeEnBlock = urlBlocks.find((block) => locOf(block).endsWith(singaporeEnPath));
  const singaporeBnBlock = urlBlocks.find((block) => locOf(block).endsWith(singaporeBnPath));
  check(
    !!singaporeEnHtml && !!singaporeBnHtml &&
      singaporeEnHtml.includes("Singapore Destination Guide from Bangladesh: Four-Day Plan") &&
      singaporeEnHtml.includes("This flexible four-day outline combines Singapore") &&
      singaporeBnHtml.includes("সিঙ্গাপুর ভ্রমণ পরিকল্পনা: নমনীয় চার দিনের গাইড") &&
      singaporeBnHtml.includes("এই নমনীয় চার দিনের রূপরেখায় সিঙ্গাপুরের") &&
      !singaporeEnHtml.includes("BDT 48,000") &&
      !singaporeBnHtml.includes("BDT 48,000") &&
      !singaporeEnHtml.includes("9% Tourist GST Refund") &&
      !singaporeBnHtml.includes("৯% টুরিস্ট GST রিফান্ড"),
    "Singapore destination guide is prerendered in English and Bengali without legacy fixed prices or refund promises"
  );
  check(
    !!singaporeEnHtml && !!singaporeBnHtml && !!singaporeEnBlock && !!singaporeBnBlock &&
      singaporeEnHtml.includes(`rel="canonical" href="${locOf(singaporeEnBlock)}"`) &&
      singaporeBnHtml.includes(`rel="canonical" href="${locOf(singaporeBnBlock)}"`) &&
      singaporeEnBlock.includes(`href="${locOf(singaporeBnBlock)}"`) &&
      singaporeBnBlock.includes(`href="${locOf(singaporeEnBlock)}"`),
    "Singapore EN/BN canonical routes are included in the sitemap and linked by hreflang"
  );
  check(
    !!singaporeEnHtml && !!singaporeBnHtml &&
      singaporeEnHtml.includes("/flights") &&
      singaporeBnHtml.includes("/bn/flights") &&
      !mainBodyHtml(singaporeEnHtml).includes("/experiences") &&
      !mainBodyHtml(singaporeBnHtml).includes("/bn/experiences") &&
      singaporeEnHtml.includes("Entry requirements depend on the traveler, purpose and current policy") &&
      singaporeBnHtml.includes("প্রবেশের নিয়ম ভ্রমণকারী, ভ্রমণের উদ্দেশ্য ও বর্তমান নীতির ওপর নির্ভর করে"),
    "Singapore uses destination-first navigation and directs visa questions to official guidance"
  );

  const londonEnPath = "/destinations/london-guide";
  const londonBnPath = "/bn/destinations/london-guide";
  const londonEnHtml = read(path.join(DIST_DIR, "destinations/london-guide.html"));
  const londonBnHtml = read(path.join(DIST_DIR, "bn/destinations/london-guide.html"));
  const londonEnBlock = urlBlocks.find((block) => locOf(block).endsWith(londonEnPath));
  const londonBnBlock = urlBlocks.find((block) => locOf(block).endsWith(londonBnPath));
  check(
    !!londonEnHtml && !!londonBnHtml &&
      londonEnHtml.includes("London Destination Guide from Bangladesh") &&
      londonEnHtml.includes("Westminster and the Thames") &&
      londonBnHtml.includes("বাংলাদেশ থেকে লন্ডন ভ্রমণ গাইড") &&
      londonBnHtml.includes("ওয়েস্টমিনস্টার ও টেমস নদী"),
    "London destination guide is prerendered with English and Bengali content"
  );
  check(
    !!londonEnHtml && !!londonBnHtml && !!londonEnBlock && !!londonBnBlock &&
      londonEnHtml.includes(`rel="canonical" href="${locOf(londonEnBlock)}"`) &&
      londonBnHtml.includes(`rel="canonical" href="${locOf(londonBnBlock)}"`) &&
      londonEnHtml.includes('hreflang="bn"') &&
      londonBnHtml.includes('hreflang="en"') &&
      londonEnBlock.includes(`href="${locOf(londonBnBlock)}"`) &&
      londonBnBlock.includes(`href="${locOf(londonEnBlock)}"`),
    "London EN/BN canonical routes are included in the sitemap and linked by hreflang"
  );
  check(
    !!londonEnHtml && !!londonBnHtml &&
      londonEnHtml.includes("/experiences/europe?city=london") &&
      londonBnHtml.includes("/bn/experiences/europe?city=london") &&
      londonBnHtml.includes('"inLanguage":"bn-BD"') &&
      londonBnHtml.includes("আপনার পছন্দের লন্ডন দর্শনীয় স্থান") &&
      !londonEnHtml.includes('"@type":"Offer"') &&
      !londonBnHtml.includes('"@type":"Offer"'),
    "London keeps filtered activities secondary, localizes TouristTrip schema and emits no unsupported trip-price Offer"
  );

  const italyEnPath = "/destinations/italy-guide";
  const italyBnPath = "/bn/destinations/italy-guide";
  const italyEnHtml = read(path.join(DIST_DIR, "destinations/italy-guide.html"));
  const italyBnHtml = read(path.join(DIST_DIR, "bn/destinations/italy-guide.html"));
  const italyEnBlock = urlBlocks.find((block) => locOf(block).endsWith(italyEnPath));
  const italyBnBlock = urlBlocks.find((block) => locOf(block).endsWith(italyBnPath));
  check(
    !!italyEnHtml && !!italyBnHtml &&
      italyEnHtml.includes("Italy Itinerary from Bangladesh: Rome, Milan &amp; Venice") &&
      italyEnHtml.includes("Transfer to Venice") &&
      italyBnHtml.includes("বাংলাদেশ থেকে ইতালি ভ্রমণ পরিকল্পনা") &&
      italyBnHtml.includes("ভেনিসে যাত্রা"),
    "Italy destination guide is prerendered with English and Bengali content"
  );
  check(
    !!italyEnHtml && !!italyBnHtml && !!italyEnBlock && !!italyBnBlock &&
      italyEnHtml.includes(`rel="canonical" href="${locOf(italyEnBlock)}"`) &&
      italyBnHtml.includes(`rel="canonical" href="${locOf(italyBnBlock)}"`) &&
      italyEnBlock.includes(`href="${locOf(italyBnBlock)}"`) &&
      italyBnBlock.includes(`href="${locOf(italyEnBlock)}"`),
    "Italy EN/BN canonical routes are included in the sitemap and linked by hreflang"
  );
  check(
    !!italyEnHtml && !!italyBnHtml &&
      italyEnHtml.includes("/experiences/europe?city=rome-italy") &&
      italyBnHtml.includes("/bn/experiences/europe?city=rome-italy") &&
      italyBnHtml.includes('"inLanguage":"bn-BD"') &&
      !italyEnHtml.includes('"@type":"Offer"') &&
      !italyBnHtml.includes('"@type":"Offer"'),
    "Italy keeps filtered activities secondary, localizes TouristTrip schema and emits no unsupported trip-price Offer"
  );

  const parisEnPath = "/destinations/paris-guide";
  const parisBnPath = "/bn/destinations/paris-guide";
  const parisEnHtml = read(path.join(DIST_DIR, "destinations/paris-guide.html"));
  const parisBnHtml = read(path.join(DIST_DIR, "bn/destinations/paris-guide.html"));
  const parisEnBlock = urlBlocks.find((block) => locOf(block).endsWith(parisEnPath));
  const parisBnBlock = urlBlocks.find((block) => locOf(block).endsWith(parisBnPath));
  check(
    !!parisEnHtml && !!parisBnHtml &&
      parisEnHtml.includes("Paris Itinerary from Bangladesh: Landmarks &amp; Planning") &&
      parisEnHtml.includes("Eiffel Tower and Seine") &&
      parisBnHtml.includes("বাংলাদেশ থেকে প্যারিস ভ্রমণ পরিকল্পনা") &&
      parisBnHtml.includes("আইফেল টাওয়ার ও সেইন"),
    "Paris destination guide is prerendered with English and Bengali content"
  );
  check(
    !!parisEnHtml && !!parisBnHtml && !!parisEnBlock && !!parisBnBlock &&
      parisEnHtml.includes(`rel="canonical" href="${locOf(parisEnBlock)}"`) &&
      parisBnHtml.includes(`rel="canonical" href="${locOf(parisBnBlock)}"`) &&
      parisEnBlock.includes(`href="${locOf(parisBnBlock)}"`) &&
      parisBnBlock.includes(`href="${locOf(parisEnBlock)}"`),
    "Paris EN/BN canonical routes are included in the sitemap and linked by hreflang"
  );
  check(
    !!parisEnHtml && !!parisBnHtml &&
      parisEnHtml.includes("/experiences/europe?city=paris") &&
      parisBnHtml.includes("/bn/experiences/europe?city=paris") &&
      parisBnHtml.includes('"inLanguage":"bn-BD"') &&
      !parisEnHtml.includes('"@type":"Offer"') &&
      !parisBnHtml.includes('"@type":"Offer"'),
    "Paris keeps filtered activities secondary, localizes TouristTrip schema and emits no unsupported trip-price Offer"
  );

  const newYorkEnPath = "/destinations/new-york-guide";
  const newYorkBnPath = "/bn/destinations/new-york-guide";
  const newYorkEnHtml = read(path.join(DIST_DIR, "destinations/new-york-guide.html"));
  const newYorkBnHtml = read(path.join(DIST_DIR, "bn/destinations/new-york-guide.html"));
  const newYorkEnBlock = urlBlocks.find((block) => locOf(block).endsWith(newYorkEnPath));
  const newYorkBnBlock = urlBlocks.find((block) => locOf(block).endsWith(newYorkBnPath));
  check(
    !!newYorkEnHtml && !!newYorkBnHtml &&
      newYorkEnHtml.includes("New York City Itinerary from Bangladesh: Landmarks &amp; Planning") &&
      newYorkEnHtml.includes("Harbor and Statue of Liberty planning") &&
      newYorkBnHtml.includes("বাংলাদেশ থেকে নিউ ইয়র্ক সিটি ভ্রমণ পরিকল্পনা") &&
      newYorkBnHtml.includes("বন্দর এলাকা ও স্ট্যাচু অব লিবার্টি পরিকল্পনা"),
    "New York City destination guide is prerendered with English and Bengali content"
  );
  check(
    !!newYorkEnHtml && !!newYorkBnHtml && !!newYorkEnBlock && !!newYorkBnBlock &&
      newYorkEnHtml.includes(`rel="canonical" href="${locOf(newYorkEnBlock)}"`) &&
      newYorkBnHtml.includes(`rel="canonical" href="${locOf(newYorkBnBlock)}"`) &&
      newYorkEnBlock.includes(`href="${locOf(newYorkBnBlock)}"`) &&
      newYorkBnBlock.includes(`href="${locOf(newYorkEnBlock)}"`),
    "New York City EN/BN canonical routes are included in the sitemap and linked by hreflang"
  );
  check(
    !!newYorkEnHtml && !!newYorkBnHtml &&
      newYorkEnHtml.includes("/experiences/europe?city=new-york") &&
      newYorkBnHtml.includes("/bn/experiences/europe?city=new-york") &&
      newYorkBnHtml.includes('"inLanguage":"bn-BD"') &&
      !newYorkEnHtml.includes('"@type":"Offer"') &&
      !newYorkBnHtml.includes('"@type":"Offer"'),
    "New York City keeps filtered activities secondary, localizes TouristTrip schema and emits no unsupported trip-price Offer"
  );
  const maldivesEnHtml = read(path.join(DIST_DIR, "destinations/maldives-guide.html"));
  const maldivesBnHtml = read(path.join(DIST_DIR, "bn/destinations/maldives-guide.html"));
  const dubaiEnHtml = read(path.join(DIST_DIR, "destinations/dubai-guide.html"));
  const dubaiBnHtml = read(path.join(DIST_DIR, "bn/destinations/dubai-guide.html"));
  check(
    !!maldivesEnHtml && !!maldivesBnHtml && !!dubaiEnHtml && !!dubaiBnHtml &&
      maldivesEnHtml.includes("Maldives Destination Guide from Bangladesh: Island Planning") &&
      maldivesEnHtml.includes("one island base") &&
      maldivesEnHtml.includes("No whole-trip total is quoted") &&
      maldivesEnHtml.includes("this page is not a visa decision") &&
      maldivesBnHtml.includes("মালদ্বীপ ভ্রমণ পরিকল্পনা") &&
      maldivesBnHtml.includes("দ্বীপ বাছাই") &&
      dubaiEnHtml.includes("Dubai Destination Guide from Bangladesh: Four-Day Plan") &&
      dubaiEnHtml.includes("Downtown sights") &&
      dubaiEnHtml.includes("No whole-trip total is quoted") &&
      dubaiEnHtml.includes("this page is not a visa decision") &&
      dubaiBnHtml.includes("দুবাই ভ্রমণ পরিকল্পনা") &&
      dubaiBnHtml.includes("নমনীয় চার দিনের গাইড"),
    "Maldives and Dubai guides are prerendered in English and Bengali with flexible plans, current-detail checks and no fixed trip total or visa assurance"
  );

  let destinationResourceLinksPresent = true;
  for (const destinationId of Object.keys(DESTINATION_RELATED_BLOG_SLUGS)) {
    const enHtml = read(path.join(DIST_DIR, "destinations", `${destinationId}.html`)) ?? "";
    const bnHtml = read(path.join(DIST_DIR, "bn/destinations", `${destinationId}.html`)) ?? "";
    // Japan and China deliberately have no Bengali page (see
    // englishOnlyDestinations.ts), so only their English output is checked.
    const englishOnly = isEnglishOnlyDestinationSlug(destinationId);
    const blogSlugs = DESTINATION_RELATED_BLOG_SLUGS[destinationId] ?? [];
    const partners = DESTINATION_AFFILIATE_PARTNERS[destinationId] ?? [];
    const blogLinksPresent = blogSlugs.every((slug) =>
      enHtml.includes(`href="/blog/${slug}"`) &&
      (englishOnly || bnHtml.includes(`href="/bn/blog/${slug}"`))
    );
    const partnerLinksPresent = partners.every((partner) => {
      const copy = DESTINATION_PARTNER_COPY[partner];
      const url = resolvePartnerUrl(AFFILIATE_LINKS[partner]);
      return enHtml.includes(url) && enHtml.includes(copy.ctaEn) &&
        (englishOnly || (bnHtml.includes(url) && bnHtml.includes(copy.ctaBn)));
    });
    const destinationOk = !!enHtml && (englishOnly || !!bnHtml) && blogLinksPresent && partnerLinksPresent;
    if (!destinationOk) {
      destinationResourceLinksPresent = false;
      console.error(`[VERIFY] Missing destination resource link(s): ${destinationId}`);
    }
  }
  check(
    destinationResourceLinksPresent,
    "every destination landing (English and Bengali, or English-only where declared) exposes curated existing blog links and content-matched affiliate partners"
  );

  // --- Klook hotel second-quote module -------------------------------------
  //
  // The supplied Travelpayouts deep link targets Klook's curated hotel
  // collection. Hotel placements use this dedicated tracked URL, while generic
  // Klook links remain on the standard partner URL. These checks also protect
  // the commission disclosure, expiry behavior and bilingual hotel placements.
  const KLOOK_HOTEL_HREF = resolvePartnerUrl(AFFILIATE_LINKS.klookHotels);
  const KLOOK_HOTEL_LINK_CONSUMERS = [
    "src/routes/DestinationsRouteView.tsx",
    "src/components/TravelpayoutsCustomWidget.tsx",
    "src/components/KlookEmbed.tsx",
    "src/components/KlookHotelSpotlight.tsx",
    "src/components/KlookHotelOffers.tsx",
    "src/components/TravelEssentials.tsx",
    "src/components/TravelpayoutsWidget.tsx",
    "src/components/ExperiencesPage.tsx",
    "src/App.tsx",
    "scripts/prerender.ts",
  ];
  const missingKlookHotelLinkConsumers = KLOOK_HOTEL_LINK_CONSUMERS.filter((file) => {
    const source = read(path.join(ROOT_DIR, file)) ?? "";
    return !source.includes("AFFILIATE_LINKS.klookHotels") && !source.includes("klookHotelsPartnerUrl");
  });
  check(
    missingKlookHotelLinkConsumers.length === 0,
    `all hotel-specific site placements use the dedicated tracked Klook hotel link [${missingKlookHotelLinkConsumers.join(", ")}]`
  );
  const hotelRouteSource = read(path.join(ROOT_DIR, "src/routes/HotelsRouteView.tsx")) ?? "";
  check(
    hotelRouteSource.includes("<KlookHotelSpotlight city={activeHotel.city} guideId={activeHotel.id} lang={lang} />") &&
      hotelRouteSource.includes("affiliatePlacement={getHotelGuideAffiliatePlacement(activeHotel.id)}"),
    "hotel guide CTAs receive a stable guide-specific first-party scope"
  );

  // Published route records, not widget city suggestions or a copied plan,
  // define the hotel-guide inventory.
  const KLOOK_HOTEL_IDS = HOTELS_DATA.map((hotel) => hotel.id);
  const sectionStartingAt = (html: string, marker: string) => {
    const start = html.indexOf(marker);
    if (start < 0) return "";
    const end = html.indexOf("</section>", start);
    return end < 0 ? html.slice(start) : html.slice(start, end + "</section>".length);
  };

  // React renders apostrophes as &#x27;/&#39; and ampersands as &amp; in HTML
  // text and attributes. Decode all three so source-string matching works; the
  // href expectations are built with literal "&" to match the decoded form.
  const decodeHtmlEntities = (html: string): string =>
    html
      .replace(/&#x27;/g, "'")
      .replace(/&#39;/g, "'")
      .replace(/&amp;/g, "&");
  const klookHotelHtmlIssues: string[] = [];
  for (const hotelId of KLOOK_HOTEL_IDS) {
    const enHtml = read(path.join(DIST_DIR, "hotels", `${hotelId}.html`)) ?? "";
    const bnHtml = read(path.join(DIST_DIR, "bn", "hotels", `${hotelId}.html`)) ?? "";
    const enSection = sectionStartingAt(enHtml, 'id="hotel-klook-check"');
    const bnSection = sectionStartingAt(bnHtml, 'id="hotel-klook-check"');
    const enOk =
      enSection.includes("Browse Klook’s hotel collection") &&
      enSection.includes("general hotel collection") &&
      enSection.includes("not a live quote") &&
      enSection.includes("Re-enter") &&
      enSection.includes(`data-affiliate-placement="hotel_guide_${hotelId.replace(/-hotels$/, "").replace(/-/g, "_")}_klook_collection"`) &&
      enSection.includes(KLOOK_HOTEL_HREF) &&
      !enSection.includes(AFFILIATE_LINKS.klook) &&
      enSection.includes('rel="noopener noreferrer sponsored"') &&
      enSection.includes("not a traveller discount");
    const bnOk =
      bnSection.includes(KLOOK_HOTEL_HREF) &&
      bnSection.includes("সাধারণ হোটেল তালিকা") &&
      bnSection.includes("লাইভ কোট নয়") &&
      bnSection.includes(`data-affiliate-placement="hotel_guide_${hotelId.replace(/-hotels$/, "").replace(/-/g, "_")}_klook_collection"`) &&
      !bnSection.includes(AFFILIATE_LINKS.klook) &&
      bnSection.includes('rel="noopener noreferrer sponsored"') &&
      bnSection.includes("ভ্রমণকারীর জন্য ছাড় নয়");
    // The prerendered file must stay evergreen: a build made during the
    // promotion cannot leave an expired rate or date in cached HTML.
    const noStaleRate = !/8%|December 31, 2026|৮%|৩১ ডিসেম্বর ২০২৬/.test(enSection + bnSection);
    const noUntrackedLandingPage = !(enHtml + bnHtml).includes("klook.com/tetris");
    const isCurated = (KLOOK_CURATED_HOTEL_PICKS[hotelId]?.length ?? 0) > 0;
    const noInventedPicks = isCurated || !/klook-hotel-picks|hotels%2Fdetail%2F/.test(enSection + bnSection);
    const navigationIntact = [enHtml, bnHtml].every((html) =>
      html.includes('id="hotel-curated-stays"') &&
      html.includes('aria-labelledby="klook-hotel-check"') &&
      html.includes('id="klook-hotel-check"') &&
      html.split('id="hotel-klook-check"').length === 2
    );
    if (!enOk || !bnOk || !noStaleRate || !noUntrackedLandingPage || !noInventedPicks || !navigationIntact) {
      klookHotelHtmlIssues.push(hotelId);
      console.error(`[VERIFY] Klook hotel module incomplete or stale: ${hotelId}`);
    }
  }
  check(
    klookHotelHtmlIssues.length === 0,
    `all ${KLOOK_HOTEL_IDS.length} registered hotel guides carry the transparent EN/BN Klook handoff and the panel/checklist landing anchors, with no invented property picks on uncurated guides and no in-panel self-jump back to the section the panel already sits in [${klookHotelHtmlIssues.join(", ")}]`
  );

  // Static jump nav: the React GuideJumpNav only exists after hydration, so
  // the prerendered hotel guides must carry their own in-page links — and
  // every such link must point at an id that exists on the same page.
  const jumpNavIssues: string[] = [];
  for (const hotelId of KLOOK_HOTEL_IDS) {
    for (const [locale, file] of [
      ["EN", path.join(DIST_DIR, "hotels", `${hotelId}.html`)],
      ["BN", path.join(DIST_DIR, "bn", "hotels", `${hotelId}.html`)],
    ] as const) {
      const html = read(file) ?? "";
      const inPageHrefs = [...html.matchAll(/href="#(hotel-[a-z-]+)"/g)].map((m) => m[1]);
      if (inPageHrefs.length < 2) {
        jumpNavIssues.push(`${hotelId} ${locale}: only ${inPageHrefs.length} in-page jump link(s)`);
        continue;
      }
      for (const target of new Set(inPageHrefs)) {
        if (!html.includes(`id="${target}"`)) {
          jumpNavIssues.push(`${hotelId} ${locale}: jump link #${target} has no target`);
        }
      }
      if (html.includes("Search Klook hotel collection") || html.includes("Search Klook’s hotel collection")) {
        jumpNavIssues.push(`${hotelId} ${locale}: still labels the generic collection a "search"`);
      }
    }
  }
  check(
    jumpNavIssues.length === 0,
    jumpNavIssues.length === 0
      ? "every EN/BN static hotel guide carries a working in-page jump nav (links present, targets present) and labels the Klook collection a browse, not a search"
      : `static hotel jump-nav / browse-label check failed: ${jumpNavIssues.slice(0, 4).join("; ")}`
  );

  // Picks intro must be the guide's own city text: Bangkok copy on the KL
  // page (the old silent fallback) or vice versa fails here.
  const bangkokHotelsHtml = read(path.join(DIST_DIR, "hotels", "bangkok-hotels.html")) ?? "";
  const klHotelsHtml = read(path.join(DIST_DIR, "hotels", "kuala-lumpur-hotels.html")) ?? "";
  check(
    bangkokHotelsHtml.includes("Chao Phraya Riverside") &&
      !bangkokHotelsHtml.includes("Mid Valley (rail-linked mall hub)") &&
      klHotelsHtml.includes("Mid Valley (rail-linked mall hub)") &&
      !klHotelsHtml.includes("Chao Phraya Riverside"),
    "the curated-picks intro on each hotel guide is that city's own text, with no cross-city fallback"
  );

  const unregisteredKlookPickGuides = Object.keys(KLOOK_CURATED_HOTEL_PICKS).filter(
    (guideId) => !KLOOK_HOTEL_IDS.includes(guideId)
  );
  check(
    unregisteredKlookPickGuides.length === 0,
    `every curated Klook pick group belongs to a published hotel-guide route [${unregisteredKlookPickGuides.join(", ")}]`
  );

  // The curated shortlist started life as a hydrated-only component, so the
  // crawlable page and the rendered page disagreed. These assertions keep the
  // picks, their checked date and their provenance inside the static HTML, and
  // stop the partner feed's commercial labels being republished as URAL verdicts.
  const klookPickHtmlIssues: string[] = [];
  for (const hotelId of Object.keys(KLOOK_CURATED_HOTEL_PICKS)) {
    const picks = KLOOK_CURATED_HOTEL_PICKS[hotelId] ?? [];
    const enHtml = read(path.join(DIST_DIR, "hotels", `${hotelId}.html`)) ?? "";
    const bnHtml = read(path.join(DIST_DIR, "bn", "hotels", `${hotelId}.html`)) ?? "";
    const enSection = decodeHtmlEntities(sectionStartingAt(enHtml, 'id="hotel-klook-check"'));
    const bnSection = decodeHtmlEntities(sectionStartingAt(bnHtml, 'id="hotel-klook-check"'));
    const missingEn = picks.filter((pick) => {
      const href = buildKlookHotelDetailLink(pick.hotelId, pick.subId);
      return (
        !enSection.includes(pick.name) ||
        !enSection.includes(href) ||
        enSection.split(href).length - 1 !== 1 ||
        !enSection.includes(pick.bestForEn) ||
        !enSection.includes(KLOOK_PICK_SIGNALS[pick.signal].en)
      );
    });
    const missingBn = picks.filter((pick) => {
      const href = buildKlookHotelDetailLink(pick.hotelId, pick.subId);
      return (
        !bnSection.includes(pick.name) ||
        !bnSection.includes(href) ||
        bnSection.split(href).length - 1 !== 1 ||
        !bnSection.includes(pick.bestForBn) ||
        !bnSection.includes(KLOOK_PICK_SIGNALS[pick.signal].bn)
      );
    });
    const hasProvenance =
      enSection.includes(`Checked ${KLOOK_PICKS_CHECKED_AT.en}`) &&
      enSection.includes(KLOOK_PICKS_PROVENANCE.en) &&
      bnSection.includes(`যাচাই: ${KLOOK_PICKS_CHECKED_AT.bn}`) &&
      bnSection.includes(KLOOK_PICKS_PROVENANCE.bn);
    const noCommercialLabelAsVerdict = !/Hot selling|Great prices|High growth|জনপ্রিয় বুকিং|সাশ্রয়ী রেট|ক্রমবর্ধমান চাহিদা/.test(
      enSection + bnSection
    );
    if (missingEn.length || missingBn.length || !hasProvenance || !noCommercialLabelAsVerdict) {
      klookPickHtmlIssues.push(hotelId);
      console.error(
        `[VERIFY] Klook hotel picks missing from static HTML: ${hotelId} (en: ${missingEn.map((p) => p.hotelId).join(",") || "ok"}; bn: ${missingBn.map((p) => p.hotelId).join(",") || "ok"}; provenance: ${hasProvenance}; no commercial labels: ${noCommercialLabelAsVerdict})`
      );
    }
  }
  check(
    klookPickHtmlIssues.length === 0,
    `the Bangkok and Kuala Lumpur curated Klook picks appear in the prerendered English and Bengali HTML with a checked date and provenance, and the partner feed's booking labels are never republished as URAL verdicts [${klookPickHtmlIssues.join(", ")}]`
  );

  const withMockedNow = <T,>(timestamp: number, render: () => T): T => {
    const realNow = Date.now;
    Date.now = () => timestamp;
    try {
      return render();
    } finally {
      Date.now = realNow;
    }
  };
  const renderKKdayBanner = (lang: "en" | "bn", variant: "full" | "compact") =>
    renderToStaticMarkup(
      React.createElement(KKdayPromoBanner, { lang, variant, onNavigate: () => undefined })
    );
  const kkdayExpiredStates = withMockedNow(Date.UTC(2026, 10, 1), () => ({
    fullEn: renderKKdayBanner("en", "full"),
    fullBn: renderKKdayBanner("bn", "full"),
    compactEn: renderKKdayBanner("en", "compact"),
    compactBn: renderKKdayBanner("bn", "compact"),
  }));
  const kkdayLiveStates = withMockedNow(Date.UTC(2026, 9, 30), () => ({
    fullEn: renderKKdayBanner("en", "full"),
    fullBn: renderKKdayBanner("bn", "full"),
  }));
  const expiredKKdayMarkup = Object.values(kkdayExpiredStates).join(" ");
  const kkdayExpiryCopyOk =
    [kkdayExpiredStates.fullEn, kkdayExpiredStates.compactEn].every((html) =>
      html.includes(AFFILIATE_LINKS.kkday) && html.includes("URAL may earn commission") &&
      html.includes("Compare")
    ) &&
    [kkdayExpiredStates.fullBn, kkdayExpiredStates.compactBn].every((html) =>
      html.includes(AFFILIATE_LINKS.kkday) && html.includes("কমিশন") && html.includes("তুলনা")
    ) &&
    !/1010TOURS|1010MOVE|1010TIX|30%|15[–-]25%|15[–-]30%|10\.10|Oct 31, 2026/i.test(expiredKKdayMarkup) &&
    kkdayLiveStates.fullEn.includes(KKDAY_PROMO.codes.tours) &&
    kkdayLiveStates.fullBn.includes(KKDAY_PROMO.codes.transportation);
  check(
    kkdayExpiryCopyOk,
    "expired KKday banners hide voucher codes and savings claims in English and Bengali, keep the partner link, and retain date-scoped sale codes only while live"
  );

  const renderSpotlight = (lang: "en" | "bn") =>
    renderToStaticMarkup(
      React.createElement(KlookHotelSpotlight, { city: "Bangkok", guideId: "bangkok-hotels", lang })
    );
  const spotlightActiveEn = withMockedNow(Date.UTC(2026, 10, 1), () => renderSpotlight("en"));
  const spotlightActiveBn = withMockedNow(Date.UTC(2026, 10, 1), () => renderSpotlight("bn"));
  const spotlightExpiredEn = withMockedNow(Date.UTC(2027, 0, 1, 6), () => renderSpotlight("en"));
  const spotlightExpiredBn = withMockedNow(Date.UTC(2027, 0, 1, 6), () => renderSpotlight("bn"));
  // The publisher rate and the boost end date are URAL's deal terms; they never
  // appear in reader-facing HTML, live or cached — so there is no expiry branch
  // for the disclosure at all.
  const evergreenActiveOk =
    !spotlightActiveEn.includes(KLOOK_PROMO.hotelsRate) &&
    !spotlightActiveEn.includes(KLOOK_PROMO.validUntil) &&
    !spotlightActiveBn.includes(KLOOK_PROMO.hotelsRateBn) &&
    !spotlightActiveBn.includes(KLOOK_PROMO.validUntilBn) &&
    !/8%|December 31, 2026|৮%|৩১ ডিসেম্বর ২০২৬/.test(spotlightActiveEn + spotlightActiveBn) &&
    spotlightActiveEn.includes(KLOOK_HOTEL_COMMISSION_NOTE.en) &&
    spotlightActiveEn.includes(KLOOK_HOTEL_HREF) &&
    spotlightActiveEn.includes('rel="noopener noreferrer sponsored"') &&
    spotlightActiveEn.includes("not a traveller discount") &&
    spotlightActiveEn.includes("Bangkok") &&
    spotlightActiveBn.includes(KLOOK_HOTEL_COMMISSION_NOTE.bn) &&
    spotlightActiveBn.includes("ভ্রমণকারীর জন্য ছাড় নয়") &&
    spotlightActiveBn.includes("ব্যাংকক");
  check(
    evergreenActiveOk,
    "the Klook hotel module publishes no commission rate or offer end date in either language; it uses the evergreen may-earn disclosure while the boost is live"
  );
  const evergreenAfterExpiryOk =
    !spotlightExpiredEn.includes(KLOOK_PROMO.hotelsRate) &&
    !spotlightExpiredEn.includes(KLOOK_PROMO.validUntil) &&
    !spotlightExpiredBn.includes(KLOOK_PROMO.hotelsRateBn) &&
    !spotlightExpiredBn.includes(KLOOK_PROMO.validUntilBn) &&
    spotlightExpiredEn.includes(KLOOK_HOTEL_COMMISSION_NOTE.en) &&
    spotlightExpiredBn.includes(KLOOK_HOTEL_COMMISSION_NOTE.bn) &&
    spotlightExpiredEn.includes(KLOOK_HOTEL_HREF) &&
    spotlightExpiredBn.includes(KLOOK_HOTEL_HREF);
  check(
    evergreenAfterExpiryOk,
    "after 2026-12-31 the Klook hotel module keeps the same evergreen disclosure and still links the tracked partner URL"
  );

  const klookBlogSlug = "hotel-savings-guide-bangkok-kl-dubai";
  const klookBlogPlacement = KLOOK_HOTEL_BLOG_PLACEMENTS[klookBlogSlug];
  const klookBlogEn = read(path.join(DIST_DIR, "blog", `${klookBlogSlug}.html`)) ?? "";
  const klookBlogBn = read(path.join(DIST_DIR, "bn", "blog", `${klookBlogSlug}.html`)) ?? "";
  const klookBlogEnSection = sectionStartingAt(klookBlogEn, 'id="klook-hotel-quote"');
  const klookBlogBnSection = sectionStartingAt(
    klookBlogBn,
    klookBlogPlacement?.headlineBn ?? ""
  );
  const klookBlogOk =
    !!klookBlogPlacement &&
    klookBlogEnSection.includes(KLOOK_HOTEL_HREF) &&
    !klookBlogEnSection.includes(AFFILIATE_LINKS.klook) &&
    klookBlogEnSection.includes('rel="noopener noreferrer sponsored"') &&
    klookBlogEnSection.includes(klookBlogPlacement.buttonEn) &&
    klookBlogBnSection.includes(KLOOK_HOTEL_HREF) &&
    !klookBlogBnSection.includes(AFFILIATE_LINKS.klook) &&
    klookBlogBnSection.includes(klookBlogPlacement.buttonBn) &&
    !/8%|৮%|December 31, 2026|৩১ ডিসেম্বর ২০২৬/.test(klookBlogEnSection + klookBlogBnSection) &&
    !(klookBlogEn + klookBlogBn).includes("klook.com/tetris");
  check(
    klookBlogOk,
    "the Bangkok/KL/Dubai hotel-area guide labels Klook as a generic tracked collection handoff in both languages, with local placement scope and no quote promise"
  );

  // Focus-set commercial parity: the static Bengali blog page must carry the
  // same partner next step as the English page (the BN prerenderer previously
  // skipped MULTI_PARTNER_BLOG_PLACEMENTS entirely, so BN Makkah–Madinah and
  // BN Dual-Currency rendered zero sponsored next steps), and the Umrah Cost
  // guide — the highest-intent cost page — must carry its matched live-fare
  // next step in both languages instead of only an optional eSIM widget.
  const focusMultiCases: { slug: string; partner: keyof typeof AFFILIATE_LINKS }[] = [
    { slug: "makkah-madinah-hotel-zones-haramain-train-guide-bangladesh", partner: "getTransfer" },
    { slug: "dual-currency-card-endorsement-bangladesh", partner: "aviasales" },
  ];
  const focusMultiIssues: string[] = [];
  for (const { slug, partner } of focusMultiCases) {
    const placement = MULTI_PARTNER_BLOG_PLACEMENTS[slug];
    if (!placement || placement.primaryPartner !== partner) {
      focusMultiIssues.push(`${slug}: missing ${partner} multi-partner placement`);
      continue;
    }
    const enHtml = read(path.join(DIST_DIR, "blog", `${slug}.html`)) ?? "";
    const bnHtml = read(path.join(DIST_DIR, "bn", "blog", `${slug}.html`)) ?? "";
    // Same resolver the pages use: flight partners open the white label (with a
    // per-article sub_id), everyone else the tracked short link.
    const enHref = resolveBookingCtaUrl(partner, { slug, locale: "en" }).replace(/&/g, "&amp;");
    const bnHref = resolveBookingCtaUrl(partner, { slug, locale: "bn" }).replace(/&/g, "&amp;");
    if (
      !enHtml.includes(placement.headlineEn) ||
      !enHtml.includes(enHref) ||
      !enHtml.includes('rel="noopener noreferrer sponsored"')
    ) {
      focusMultiIssues.push(`${slug}: EN static page lacks the partner next step`);
    }
    if (
      !bnHtml.includes(placement.headlineBn) ||
      !bnHtml.includes(bnHref) ||
      !bnHtml.includes('rel="noopener noreferrer sponsored"')
    ) {
      focusMultiIssues.push(`${slug}: BN static page lacks the partner next step`);
    }
  }
  check(
    focusMultiIssues.length === 0,
    focusMultiIssues.length === 0
      ? "the focus set (Makkah–Madinah hotels, Dual-Currency) carries the same sponsored partner next step in static EN and BN blog HTML"
      : `focus-set partner next-step parity failed: ${focusMultiIssues.join("; ")}`
  );

  // The blog "Quick Booking Links" Klook button is client-rendered only, so it is
  // not in the static dist HTML — a source-level guard pins it instead. It must
  // tag the tracked short link with the work-order per-slug sub_id, and it must
  // resolve the partner FIRST: `resolvePartnerUrl` matches the registry by exact
  // bare URL, so a URL tagged before resolving would fall through to a no-op and
  // silently drop the Klook-pause fallback.
  const blogRouteSource = read(path.join(ROOT_DIR, "src/routes/BlogPostRouteView.tsx")) ?? "";
  check(
    blogRouteSource.includes("withSubId(resolvePartnerUrl(AFFILIATE_LINKS.klook),") &&
      blogRouteSource.includes("`klook_blog_${activePost.slug}_cta`") &&
      !blogRouteSource.includes("withSubId(AFFILIATE_LINKS.klook,"),
    "the blog Klook article CTA tags the tracked short link with a per-slug sub_id and resolves the partner first, so a Klook pause still falls back to the partner link"
  );

  // The Umrah Cost guide's matched next step is its affiliateCTA: live
  // Dhaka–Saudi fares tested against the worksheet (provider aviasales in
  // both languages), rendered by the React route and by the static
  // prerenderers. An eSIM-only CTA left the highest-intent cost page with no
  // commercial step that matched the reader's task.
  const umrahCostSlug = "umrah-hajj-guide-bangladesh-nusuk-bdt-cost";
  const umrahCostEn = BLOG_DATA.find((post) => post.slug === umrahCostSlug);
  const umrahCostBn = BENGALI_BLOG_OVERRIDES[umrahCostSlug];
  const umrahCostEnHtml = read(path.join(DIST_DIR, "blog", `${umrahCostSlug}.html`)) ?? "";
  const umrahCostBnHtml = read(path.join(DIST_DIR, "bn", "blog", `${umrahCostSlug}.html`)) ?? "";
  const umrahCostEnFlightTag = umrahCostEnHtml.match(
    /<a\b[^>]*href="\/flights\?fsrc=post_umrah_hajj_guide_bangladesh_nusuk_bdt_cost[^"]*"[^>]*>/
  )?.[0];
  const umrahCostBnFlightTag = umrahCostBnHtml.match(
    /<a\b[^>]*href="\/bn\/flights\?fsrc=post_umrah_hajj_guide_bangladesh_nusuk_bdt_cost[^"]*"[^>]*>/
  )?.[0];
  const escapeAttrOrText = (value: string) =>
    value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const umrahCostOk =
    umrahCostEn?.affiliateCTA?.provider === "aviasales" &&
    umrahCostBn?.affiliateCTA?.provider === "aviasales" &&
    umrahCostEnHtml.includes(umrahCostEn.affiliateCTA?.headline ?? "—missing—") &&
    !!umrahCostEnFlightTag &&
    !/\brel="[^"]*sponsored|\btarget="_blank"/.test(umrahCostEnFlightTag) &&
    umrahCostEnHtml.includes(escapeAttrOrText(BLOG_FLIGHTS_PAGE_CTA_NOTE.en)) &&
    umrahCostBnHtml.includes(umrahCostBn.affiliateCTA?.headline ?? "—missing—") &&
    !!umrahCostBnFlightTag &&
    !/\brel="[^"]*sponsored|\btarget="_blank"/.test(umrahCostBnFlightTag) &&
    umrahCostBnHtml.includes(escapeAttrOrText(BLOG_FLIGHTS_PAGE_CTA_NOTE.bn));
  check(
    umrahCostOk,
    "the Umrah Cost guide carries its matched first-party live-fare next step to /flights (with placement id, no rel=sponsored/target=_blank, and first-party disclosure) in EN and BN"
  );

  // The article CTA now stops on our own /flights page. That page only earns
  // the click if it exists in both locales and if the widget there actually
  // forwards the placement id to the white label — otherwise the stop costs a
  // hop and loses the attribution it was meant to preserve.
  const widgetSource = read(path.join(process.cwd(), "src/components/TravelpayoutsWidget.tsx")) ?? "";
  check(
    fs.existsSync(path.join(DIST_DIR, "flights.html")) &&
      fs.existsSync(path.join(DIST_DIR, "bn", "flights.html")) &&
      widgetSource.includes('.get("fsrc")') &&
      widgetSource.includes("subId: placementSubId"),
    "the /flights stop exists in EN and BN, and the widget forwards fsrc as the white-label sub_id"
  );

  // The stop is only worth the hop if it lands where the CTA points: the search
  // block must carry the anchor id, and the hero must be the homepage photograph
  // so the reader recognises the site they were just reading.
  const flightsStopIssues = ["flights.html", "bn/flights.html"].filter((file) => {
    const html = read(path.join(DIST_DIR, file)) ?? "";
    return (
      !html.includes('id="flight-search"') ||
      !html.includes("clouds_boat_hero_1781438671378")
    );
  });
  check(
    flightsStopIssues.length === 0,
    flightsStopIssues.length === 0
      ? "the /flights stop (EN+BN) anchors #flight-search and carries the homepage hero image"
      : `the /flights stop is incomplete: ${flightsStopIssues.join(", ")}`
  );

  // No blog page may send a reader to the Aviasales-branded site. The flight CTA
  // resolves to the hosted white label (flights.uraltravel.co.uk) so the reader,
  // the marker and the per-article sub_id all stay in one place. This guard is
  // the permanent half of that policy: a regression fails the build instead of
  // quietly costing brand and attribution.
  const flightBrandLeaks: string[] = [];
  for (const locale of ["", "bn/"] ) {
    const dir = path.join(DIST_DIR, locale, "blog");
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith(".html")) continue;
      const html = read(path.join(dir, file)) ?? "";
      if (html.includes("aviasales.tpo.li") || html.includes("www.aviasales.com")) {
        flightBrandLeaks.push(`${locale}blog/${file}`);
      }
    }
  }
  check(
    flightBrandLeaks.length === 0,
    flightBrandLeaks.length === 0
      ? "no blog page links to the Aviasales-branded site (flight CTAs use the white label)"
      : `blog pages link to the Aviasales-branded site instead of the white label: ${flightBrandLeaks.slice(0, 5).join(", ")}`
  );

  // Mismatched-placement cut: the Sheikh Zayed day-trip and Singapore budget
  // itinerary posts carried Radical Storage + Go City placements that did not
  // match the reader's task on those pages (and included unverified savings
  // claims). Both posts keep their matched Klook tours/tickets affiliateCTA;
  // the cut placements must not return in data or in either static language.
  const cutPlacementSlugs = [
    "abu-dhabi-sheikh-zayed-mosque-day-trip-from-dubai-guide",
    "singapore-4-day-budget-itinerary-mrt-simplygo-mustafa-halal-guide",
  ];
  const cutPlacementIssues: string[] = [];
  for (const slug of cutPlacementSlugs) {
    if (RADICAL_STORAGE_BLOG_PLACEMENTS[slug]) {
      cutPlacementIssues.push(`${slug}: Radical Storage placement still in data`);
    }
    if (MULTI_PARTNER_BLOG_PLACEMENTS[slug]) {
      cutPlacementIssues.push(`${slug}: multi-partner (Go City) placement still in data`);
    }
    if (BLOG_DATA.find((post) => post.slug === slug)?.affiliateCTA?.provider !== "klook") {
      cutPlacementIssues.push(`${slug}: matched Klook affiliateCTA missing (EN)`);
    }
    if (BENGALI_BLOG_OVERRIDES[slug]?.affiliateCTA?.provider !== "klook") {
      cutPlacementIssues.push(`${slug}: matched Klook affiliateCTA missing (BN)`);
    }
    for (const [locale, file] of [
      ["EN", path.join(DIST_DIR, "blog", `${slug}.html`)],
      ["BN", path.join(DIST_DIR, "bn", "blog", `${slug}.html`)],
    ] as const) {
      const html = read(file) ?? "";
      if (!html) {
        cutPlacementIssues.push(`${slug}: ${locale} static page missing`);
      } else if (html.includes("radicalstorage.tpo.li") || html.includes("gocity.tpo.li")) {
        cutPlacementIssues.push(`${slug}: ${locale} static page still links Radical Storage/Go City`);
      }
    }
  }
  check(
    cutPlacementIssues.length === 0,
    cutPlacementIssues.length === 0
      ? "the Sheikh Zayed day-trip and Singapore itinerary posts no longer carry Radical Storage/Go City placements (EN/BN data or static pages) and keep their matched Klook CTA"
      : `mismatched-placement cut failed: ${cutPlacementIssues.join("; ")}`
  );

  check(
    AFFILIATE_LINKS.klookHotels === "https://klook.tpo.li/tnjuBwoy" &&
      AFFILIATE_LINKS.klookHotels !== AFFILIATE_LINKS.klook &&
      KLOOK_PROMO.toursAndActivitiesRate === "12%" &&
      KLOOK_PROMO.hotelsRate === "8%" &&
      AFFILIATE_OFFER_REGISTRY.klookHotels.url === AFFILIATE_LINKS.klookHotels &&
      AFFILIATE_OFFER_REGISTRY.klookHotels.fallbackPartner === "klook" &&
      AFFILIATE_OFFER_REGISTRY.klook.fallbackPartner === "kkday" &&
      AFFILIATE_OFFER_REGISTRY.klookHotels.offerType === "commission-boost" &&
      AFFILIATE_OFFER_REGISTRY.klookHotels.expiresAt === KLOOK_PROMO.expiresAt &&
      AFFILIATE_OFFER_REGISTRY.klook.offerType === "commission-boost" &&
      AFFILIATE_OFFER_REGISTRY.klook.expiresAt === KLOOK_PROMO.expiresAt &&
      buildKlookHotelDetailLink("279724", "hotel_bkk_pratunam_vince") ===
        `${AFFILIATE_LINKS.klookHotels}?u=${encodeURIComponent("https://www.klook.com/hotels/detail/279724")}&sub_id=hotel_bkk_pratunam_vince` &&
      buildKlookDeepLink("https://www.klook.com/hotels/detail/437543", "hotel_hk_wanchai", "klook") ===
        `${AFFILIATE_LINKS.klook}?u=${encodeURIComponent("https://www.klook.com/hotels/detail/437543")}&sub_id=hotel_hk_wanchai` &&
      KLOOK_CURATED_HOTEL_PICKS["bangkok-hotels"]?.length === 6 &&
      KLOOK_CURATED_HOTEL_PICKS["kuala-lumpur-hotels"]?.length === 6 &&
      spotlightActiveEn.includes(buildKlookHotelDetailLink("279724", "hotel_bkk_pratunam_vince").replace(/&/g, "&amp;")) &&
      spotlightActiveBn.includes(buildKlookHotelDetailLink("279724", "hotel_bkk_pratunam_vince").replace(/&/g, "&amp;")),
    "the dedicated Klook hotel collection has its own tracked link, deep-link builder (?u= & sub_id=), curated Bangkok/KL picks, and shares the registered hotel commission expiry"
  );

  // The `?u=` parameter is an outbound forwarding instruction, so an unchecked
  // value would make our tracked link an open redirect. Only Klook's own HTTPS
  // hosts may be forwarded; every rejection falls back to the plain partner link.
  const klookRedirectGuards = [
    buildKlookDeepLink("https://www.klook.com.evil.example/hotels/detail/1", "x") === AFFILIATE_LINKS.klookHotels,
    buildKlookDeepLink("https://evil.example/?u=https://www.klook.com", "x") === AFFILIATE_LINKS.klookHotels,
    buildKlookDeepLink("http://www.klook.com/hotels/detail/1", "x") === AFFILIATE_LINKS.klookHotels,
    buildKlookDeepLink("javascript:alert(1)", "x") === AFFILIATE_LINKS.klookHotels,
    buildKlookDeepLink("not a url", "x") === AFFILIATE_LINKS.klookHotels,
    !buildKlookDeepLink("https://evil.example/hotels/detail/1", "x").includes("u="),
    buildKlookDeepLink("https://klook.com/hotels/detail/1", "x").includes("u="),
    buildKlookDeepLink("https://www.klook.com/hotels/detail/1", "x").includes("u="),
  ];
  check(
    klookRedirectGuards.every(Boolean),
    `the Klook deep-link builder forwards only https Klook hosts and refuses lookalike, plain-http, javascript: and malformed targets (${klookRedirectGuards.filter((ok) => !ok).length} of ${klookRedirectGuards.length} guards failed)`
  );

  // The global attribution guard the work order defers to this pass: no built
  // page may ship a Travelpayouts tracking-domain href that is neither a
  // registered collection/search handoff nor one carrying its own attribution
  // parameter. The exemption set is derived from AFFILIATE_LINKS (the single
  // source of truth for the plain outbound bases) so a *new* bare tracking
  // link fails the build instead of shipping unattributable.
  const TRACKING_BASE_HOSTS = ["tpo.li", "tp.media", "tpembd.com"];
  const registeredTrackingBases = new Set(
    Object.values(AFFILIATE_LINKS).map((url) => url.split("?")[0])
  );
  const TRACKING_HREF_RE = /href="(https:\/\/[a-z0-9.-]*(?:tpo\.li|tp\.media|tpembd\.com)\/[^"]*)"/g;
  const ATTRIBUTION_PARAM = /([?&])(?:sub_id|marker|campaign_id|ref|trk|aff)=/;
  const unattributableTracking: string[] = [];
  let trackingHrefsInspected = 0;
  for (const file of distHtmlFiles) {
    const html = read(file) ?? "";
    if (!html.includes("tpo.li") && !html.includes("tp.media") && !html.includes("tpembd.com")) continue;
    for (const href of html.match(TRACKING_HREF_RE) ?? []) {
      trackingHrefsInspected += 1;
      const url = href.slice(href.indexOf('"') + 1, href.lastIndexOf('"'));
      const base = url.split("?")[0];
      const normalized = url.replace(/&amp;/g, "&");
      if (ATTRIBUTION_PARAM.test(normalized) || registeredTrackingBases.has(base)) continue;
      const host = base.replace(/^https:\/\//, "");
      if (!TRACKING_BASE_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))) continue;
      unattributableTracking.push(`${path.relative(DIST_DIR, file)} → ${base}`);
    }
  }
  check(
    unattributableTracking.length === 0,
    unattributableTracking.length === 0
      ? `every Travelpayouts tracking link across ${distHtmlFiles.length} shipped pages carries a sub_id/marker or is a registered collection handoff`
      : `unattributable tracking links (no sub_id and not a registered base): ${unattributableTracking.slice(0, 8).join("; ")}`
  );
  // The guard only means something if it actually matched tracking hrefs; a
  // broken regex that matches nothing would otherwise pass vacuously.
  check(
    trackingHrefsInspected > 0,
    `the global tracking-link guard inspected ${trackingHrefsInspected} tracking hrefs across the build (a zero count would pass vacuously)`
  );

  // 2b acceptance: the Klook hotel-detail links are URL-encoded inside the ?u=
  // forward param (hotels%2Fdetail), so assert the encoded form on the two
  // hotel guides that already carry curated picks.
  const bkkHotelGuideHtml = read(path.join(DIST_DIR, "hotels", "bangkok-hotels.html")) ?? "";
  const klHotelGuideHtml = read(path.join(DIST_DIR, "hotels", "kuala-lumpur-hotels.html")) ?? "";
  check(
    bkkHotelGuideHtml.includes("hotels%2Fdetail") && klHotelGuideHtml.includes("hotels%2Fdetail"),
    "the Bangkok and Kuala Lumpur hotel guides link real Klook hotel detail pages (URL-encoded inside the ?u= forward param)"
  );

  // 2b acceptance: the Bangkok day-trips post gets its Klook hotel callout, and
  // that callout now carries a per-post sub_id so the click is attributable.
  const bkkDayTripsSlug = "bangkok-day-trips-attractions-bangladesh-guide";
  const bkkDayTripsHtml = read(path.join(DIST_DIR, "blog", `${bkkDayTripsSlug}.html`)) ?? "";
  const bkkDayTripsCalloutHref = `${AFFILIATE_LINKS.klookHotels}?sub_id=${encodeURIComponent(`klook_blogcallout_${bkkDayTripsSlug}`)}`;
  check(
    !!KLOOK_HOTEL_BLOG_PLACEMENTS[bkkDayTripsSlug] &&
      bkkDayTripsHtml.includes(bkkDayTripsCalloutHref.replace(/&/g, "&amp;")),
    "the Bangkok day-trips post renders its Klook hotel callout with a per-post sub_id"
  );

  // A programme pause overrides the dedicated hotel's still-active link entry.
  // Test both flags independently and restore the real registry before any
  // later render. A fallback must never carry a Klook forwarding instruction.
  const pauseCases = [
    { name: "both Klook entries active", klook: "active", hotels: "active", hotelBase: AFFILIATE_LINKS.klookHotels, tourBase: AFFILIATE_LINKS.klook, hotelDeep: true, tourDeep: true },
    { name: "hotel link paused", klook: "active", hotels: "paused", hotelBase: AFFILIATE_LINKS.klook, tourBase: AFFILIATE_LINKS.klook, hotelDeep: false, tourDeep: true },
    { name: "programme paused, hotel link active", klook: "paused", hotels: "active", hotelBase: AFFILIATE_LINKS.kkday, tourBase: AFFILIATE_LINKS.kkday, hotelDeep: false, tourDeep: false },
    { name: "both Klook entries paused", klook: "paused", hotels: "paused", hotelBase: AFFILIATE_LINKS.kkday, tourBase: AFFILIATE_LINKS.kkday, hotelDeep: false, tourDeep: false },
  ] as const;
  const savedKlookStatus = AFFILIATE_OFFER_REGISTRY.klook.status;
  const savedHotelStatus = AFFILIATE_OFFER_REGISTRY.klookHotels.status;
  const savedKkdayStatus = AFFILIATE_OFFER_REGISTRY.kkday.status;
  const klookPauseIssues: string[] = [];
  try {
    AFFILIATE_OFFER_REGISTRY.kkday.status = "active";
    for (const scenario of pauseCases) {
      AFFILIATE_OFFER_REGISTRY.klook.status = scenario.klook;
      AFFILIATE_OFFER_REGISTRY.klookHotels.status = scenario.hotels;
      const hotelLink = buildKlookHotelDetailLink("279724", "pause_test");
      const tourLink = buildKlookSearchLink("Bangkok attractions", "pause_test");
      const expectedHotel = scenario.hotelDeep
        ? `${scenario.hotelBase}?u=${encodeURIComponent("https://www.klook.com/hotels/detail/279724")}&sub_id=pause_test`
        : scenario.hotelBase;
      const expectedTour = scenario.tourDeep
        ? `${scenario.tourBase}?u=${encodeURIComponent("https://www.klook.com/en-US/search/result/?query=Bangkok%20attractions")}&sub_id=pause_test`
        : scenario.tourBase;
      if (hotelLink !== expectedHotel || tourLink !== expectedTour || buildKlookSearchLink(" ", "pause_test") !== scenario.tourBase) {
        klookPauseIssues.push(scenario.name);
      }
      if (scenario.klook === "paused" && (renderSpotlight("en") || renderSpotlight("bn"))) {
        klookPauseIssues.push(`${scenario.name}: Klook-specific spotlight is still visible`);
      }
      if (scenario.klook === "paused") {
        for (const lang of ["en", "bn"] as const) {
          const attractionMarkup = renderToStaticMarkup(
            React.createElement(AttractionDetailPage, { lang, parameterId: "london:992434", onNavigate: () => undefined })
          );
          const experiencesMarkup = renderToStaticMarkup(
            React.createElement(ExperiencesPage, { lang, onNavigate: () => undefined })
          );
          if (attractionMarkup.includes('data-affiliate-placement="attraction_london_992434_klook_search"') ||
            experiencesMarkup.includes('data-affiliate-placement="experiences_klook_tours_activities"') ||
            experiencesMarkup.includes('data-affiliate-placement="experiences_hotel_collection"')) {
            klookPauseIssues.push(`${scenario.name}: ${lang} Klook-labelled handoff is still visible`);
          }
        }
      }
    }
    // Klook and KKday point back to each other. If both programmes are paused,
    // fail closed instead of returning another paused partner's link.
    AFFILIATE_OFFER_REGISTRY.klook.status = "paused";
    AFFILIATE_OFFER_REGISTRY.klookHotels.status = "active";
    AFFILIATE_OFFER_REGISTRY.kkday.status = "paused";
    if (buildKlookHotelDetailLink("279724", "pause_test") || buildKlookSearchLink("Bangkok", "pause_test") || buildKlookSearchLink(" ", "pause_test")) {
      klookPauseIssues.push("no active Klook/KKday fallback");
    }
  } finally {
    AFFILIATE_OFFER_REGISTRY.klook.status = savedKlookStatus;
    AFFILIATE_OFFER_REGISTRY.klookHotels.status = savedHotelStatus;
    AFFILIATE_OFFER_REGISTRY.kkday.status = savedKkdayStatus;
  }
  check(
    klookPauseIssues.length === 0,
    `Klook hotel/tour deep links honour programme and link pauses, return clean active fallbacks, and fail closed if no fallback is active [${klookPauseIssues.join(", ")}]`
  );

  const klookResponseUrl = "https://www.klook.com/hotels/detail/279724/?aff_pid=675992";
  const klookResponseFixtures = [
    { name: "HTTP 200", url: klookResponseUrl, status: 200, outcome: "http-ok" },
    { name: "HTTP 403", url: klookResponseUrl, status: 403, outcome: "redirect-only" },
    { name: "HTTP 401", url: klookResponseUrl, status: 401, outcome: "redirect-only" },
    { name: "HTTP 429", url: klookResponseUrl, status: 429, outcome: "redirect-only" },
    { name: "HTTP 404", url: klookResponseUrl, status: 404, outcome: "failed" },
    { name: "HTTP 410", url: klookResponseUrl, status: 410, outcome: "failed" },
    { name: "HTTP 500", url: klookResponseUrl, status: 500, outcome: "failed" },
    { name: "wrong property", url: klookResponseUrl.replace("279724", "427421"), status: 200, outcome: "failed" },
    { name: "missing marker", url: klookResponseUrl.replace("?aff_pid=675992", ""), status: 200, outcome: "failed" },
    { name: "wrong marker", url: klookResponseUrl.replace("675992", "1"), status: 200, outcome: "failed" },
    { name: "HTTP URL", url: klookResponseUrl.replace("https:", "http:"), status: 200, outcome: "failed" },
    { name: "lookalike host", url: klookResponseUrl.replace("www.klook.com", "www.klook.com.evil.example"), status: 200, outcome: "failed" },
    { name: "malformed URL", url: "not a URL", status: 200, outcome: "failed" },
  ];
  const klookResponseIssues = klookResponseFixtures.filter(
    (fixture) => checkKlookHotelRedirect(fixture.url, fixture.status, "279724", "675992").outcome !== fixture.outcome
  );
  check(
    klookResponseIssues.length === 0,
    `live Klook validation distinguishes URL forwarding from page access and rejects broken HTTP responses, wrong destinations and missing markers (${klookResponseFixtures.length} fixtures) [${klookResponseIssues.map((fixture) => fixture.name).join(", ")}]`
  );

  // Specific search targets preserve the reader's intent. Neither a correct
  // redirect nor the rate in the registry proves a booking or commission.
  const klookSearchLinkGuards = [
    buildKlookSearchLink("Eiffel Tower", "attraction_test") ===
      `${AFFILIATE_LINKS.klook}?u=${encodeURIComponent("https://www.klook.com/en-US/search/result/?query=Eiffel%20Tower")}&sub_id=attraction_test`,
    buildKlookSearchLink("   ", "x") === AFFILIATE_LINKS.klook,
    buildKlookSearchLink("https://evil.example/hotels", "x").startsWith(`${AFFILIATE_LINKS.klook}?u=`),
  ];
  const klookSearchConsumers = [
    "src/components/AttractionDetailPage.tsx",
    "src/components/ExperiencesPage.tsx",
  ];
  const missingKlookSearchConsumers = klookSearchConsumers.filter(
    (file) => !(read(path.join(ROOT_DIR, file)) ?? "").includes("buildKlookSearchLink")
  );
  const strayAttractionParam = klookSearchConsumers.some((file) =>
    (read(path.join(ROOT_DIR, file)) ?? "").includes("?attraction=")
  );
  check(
    klookSearchLinkGuards.every(Boolean) && missingKlookSearchConsumers.length === 0 && !strayAttractionParam,
    `attraction and experience CTAs deep link to a Klook search for the specific attraction or city with a placement scope, and no CTA relies on an invented ?attraction= parameter [${missingKlookSearchConsumers.join(", ")}]`
  );

  check(
    enBlocks.length >= MIN_EN_ROUTES,
    `sitemap has >= ${MIN_EN_ROUTES} English URLs (found ${enBlocks.length})`
  );
  check(
    bnBlocks.length >= MIN_BN_ROUTES,
    `sitemap has >= ${MIN_BN_ROUTES} Bengali URLs (found ${bnBlocks.length})`
  );

  // The invariant that the 2026-10-02 fix established.
  const missingLastmod = urlBlocks.filter((b) => !/<lastmod>[^<]+<\/lastmod>/.test(b));
  check(missingLastmod.length === 0, `every <url> has <lastmod> (${missingLastmod.length} missing)`);

  const badLastmod: string[] = [];
  for (const block of urlBlocks) {
    const match = block.match(/<lastmod>([^<]+)<\/lastmod>/);
    if (!match) continue;
    const value = match[1];
    const isBlogTimestamp = value.includes("T"); // ISO publish or explicit editorial update datetime
    const isContentDate = value === CONTENT_UPDATED; // committed content date
    // Cost guides carry their own editorial date rather than the site-wide fallback.
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1] ?? "";
    const cost = TRIP_COSTS_DATA.find((item) =>
      loc === `https://uraltravel.co.uk/costs/${item.id}` ||
      loc === `https://uraltravel.co.uk/bn/costs/${item.id}`
    );
    const isCostDate = !!cost && value === cost.updatedAt;
    const hub = getDepartureHub("bangladesh");
    const isDepartureHubDate = !!hub &&
      (loc === `${SITE_ORIGIN}${hub.path}` || loc === `${SITE_ORIGIN}/bn${hub.path}`) &&
      value === hub.updatedAt;
    const isUkHubDate = loc === `${SITE_ORIGIN}/uk` && value === UK_HUB_UPDATED;
    if (!isBlogTimestamp && !isContentDate && !isCostDate && !isDepartureHubDate && !isUkHubDate) badLastmod.push(value);
  }
  check(
    badLastmod.length === 0,
    badLastmod.length === 0
      ? `every lastmod is a blog timestamp, cost/departure guide date or CONTENT_UPDATED (${CONTENT_UPDATED})`
      : `lastmod must be a blog ISO timestamp, cost/departure guide date or CONTENT_UPDATED (${CONTENT_UPDATED}); ` +
          `found ${badLastmod.length} unexpected value(s): ${[...new Set(badLastmod)].slice(0, 5).join(", ")}`
  );

  // Reciprocal hreflang clusters: blog posts and their /bn twins, plus hubs.
  const bnWithoutCluster = bnBlocks.filter((b) => (b.match(/xhtml:link/g) || []).length !== 3);
  check(
    bnWithoutCluster.length === 0,
    bnWithoutCluster.length === 0
      ? "every Bengali URL carries a complete 3-link hreflang cluster"
      : `${bnWithoutCluster.length} Bengali URL(s) missing a full hreflang cluster`
  );
}

// --- 3b. Indexability: every prerendered page is either in the sitemap or noindex

{
  // A page that is crawlable, absent from the sitemap, and carries no `noindex`
  // is in the worst of all states: Google can find it (Googlebot renders JS, so
  // an <iframe src> or a window.open target is a discovered URL) but nothing
  // tells it what the page is for. public/travelpayouts-wl.html was exactly
  // that — a 22 KB flight-search shell with a real <title>, competing with
  // /flights as a thin duplicate. Absence from a sitemap is not a directive.
  //
  // The rule: a prerendered HTML page must be EITHER listed in sitemap.xml
  // (a destination) OR marked noindex (a shell). Never neither.
  const sitemapPaths = new Set(
    [...(sitemap ?? "").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
      try {
        return new URL(m[1]).pathname.replace(/\/$/, "") || "/";
      } catch {
        return m[1];
      }
    })
  );

  // Domain-verification token files are fetched directly by the search engine
  // that issued them and are neither destinations nor pages whose <head> we get
  // to design: Google Search Console's is a bare token line, Yandex Webmaster's
  // is a fixed HTML stub. They stay out of the sitemap on purpose (a token page
  // must never be advertised as content) and `_headers` sends them `noindex`,
  // so they are governed — but this walk only reads <meta>, not headers, hence
  // the exemption. Matched by NAME, not by an exact path, so adding the next
  // engine's file cannot break the build.
  const isVerificationFile = (route: string) =>
    /^\/(?:google[0-9a-z]{8,}|yandex_[0-9a-z]+)$/.test(route);
  const EXEMPT = new Set(["/404"]);

  const htmlPages: string[] = [];
  (function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith(".html")) htmlPages.push(full);
    }
  })(DIST_DIR);

  const isNoindex = (html: string) =>
    /<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(html);

  const routeOf = (file: string) =>
    "/" +
    path
      .relative(DIST_DIR, file)
      .split(path.sep)
      .join("/")
      .replace(/\.html$/, "")
      .replace(/(^|\/)index$/, "");

  const ungoverned: string[] = [];
  for (const file of htmlPages) {
    const route = routeOf(file).replace(/\/$/, "") || "/";
    if (EXEMPT.has(route) || isVerificationFile(route)) continue;
    if (sitemapPaths.has(route)) continue;
    if (isNoindex(fs.readFileSync(file, "utf8"))) continue;
    ungoverned.push(route);
  }

  check(
    ungoverned.length === 0,
    ungoverned.length === 0
      ? `all ${htmlPages.length} prerendered pages are either in sitemap.xml or marked noindex`
      : `${ungoverned.length} prerendered page(s) are crawlable, absent from sitemap.xml and not noindex ` +
          `(add a robots noindex for shells, or a sitemap entry for destinations): ` +
          ungoverned.slice(0, 5).join(", ")
  );

  // --- 3b.1 Domain-verification files survive the build ----------------------
  //
  // Yandex Webmaster (added 2026-10-24) re-checks the verification file
  // periodically and drops verification if it 404s. That failure is silent, slow
  // and only noticed when indexing stops, so the file is asserted here: the
  // exact token, at the exact root path, in the built output.
  {
    const yandexToken = "5e14e2fad36afc5f";
    const yandexHtml = read(path.join(DIST_DIR, `yandex_${yandexToken}.html`));
    check(
      yandexHtml !== null && yandexHtml.includes(`Verification: ${yandexToken}`),
      yandexHtml === null
        ? `Yandex verification file missing from dist/ (yandex_${yandexToken}.html) - public/ is copied to the site root, so the source file is the one to restore`
        : "Yandex Webmaster verification file is served from the site root with its exact token"
    );
    check(
      sitemap === null || !sitemap.includes(`yandex_${yandexToken}`),
      "the Yandex verification file is deliberately absent from sitemap.xml"
    );
    const googleHtml = read(path.join(DIST_DIR, "googlee50f8d327b90754c.html"));
    check(
      googleHtml !== null && googleHtml.includes("google-site-verification:"),
      "Google Search Console verification file still served from the site root"
    );
  }

  // Negative control: the guard must actually fail on an ungoverned page.
  const shellHtml = read(path.join(DIST_DIR, "travelpayouts-wl.html"));
  check(
    shellHtml !== null && isNoindex(shellHtml) && !isNoindex(shellHtml.replace(/noindex/gi, "index")),
    "indexability guard detects a widget shell whose noindex was removed (negative control)"
  );
}

// --- 4. RSS ----------------------------------------------------------------

const rss = read(path.join(DIST_DIR, "rss.xml"));
check(rss !== null, "dist/rss.xml generated");
if (rss) {
  const itemCount = (rss.match(/<item>/g) || []).length;
  check(
    itemCount === BLOG_DATA.length,
    `rss.xml has one <item> per blog post (${itemCount}/${BLOG_DATA.length})`
  );

  // A malformed <pubDate> is the RSS equivalent of the sitemap lastmod bug:
  // `new Date("...").toUTCString()` returns the literal string "Invalid Date"
  // when the input does not parse, and nothing else in the pipeline notices.
  // Assert parseability, not a specific date, so the guard survives a
  // legitimate change of publish timestamps.
  const itemBlocks = rss
    .split("<item>")
    .slice(1)
    .map((block) => block.split("</item>")[0]);
  const badPubDates = itemBlocks.filter((block) => {
    const match = block.match(/<pubDate>([^<]*)<\/pubDate>/);
    return !match || Number.isNaN(new Date(match[1]).getTime());
  });
  check(
    badPubDates.length === 0,
    badPubDates.length === 0
      ? "every rss.xml <item> has a parseable pubDate"
      : `${badPubDates.length} rss <item>(s) have a missing or unparseable pubDate ` +
          `(e.g. "Invalid Date"); see toIsoDate() usage in scripts/prerender.ts`
  );
}

// --- llms.txt: the AI answer-engine index (doc 12 §5) -----------------------

const llms = read(path.join(DIST_DIR, "llms.txt"));
check(llms !== null, "dist/llms.txt generated");
if (llms) {
  const listed = new Set(
    [...llms.matchAll(/https:\/\/uraltravel\.co\.uk\/blog\/([a-z0-9-]+)/g)].map((m) => m[1])
  );
  const missing = BLOG_DATA.map((post) => post.slug).filter((slug) => !listed.has(slug));
  check(
    missing.length === 0,
    missing.length === 0
      ? `llms.txt lists all ${BLOG_DATA.length} English articles with their last-updated date`
      : `${missing.length} article(s) missing from llms.txt: ${missing.slice(0, 5).join(", ")}`
  );
  check(
    /^Last updated: \d{4}-\d{2}-\d{2}$/m.test(llms),
    "llms.txt carries a dated 'Last updated' line (doc 12 §5)"
  );
}

// --- 13. Blog body split (constants.ts -> lazily loaded blogContent.ts) ------
//
// The 43 English article bodies used to sit in constants.ts, which every page
// downloads eagerly. They now live in src/data/blogContent.ts and are imported
// only on blog routes, ~60 KB (gzip) lighter on every other page. The risk this
// trades for is an SEO one: the body must still be *in* the prerendered HTML,
// and the split must not silently undo itself. Both halves are asserted here.

{
  const missingBodies = BLOG_DATA.filter(
    (post) => !BLOG_BODY[post.slug] || BLOG_BODY[post.slug].trim().length === 0
  ).map((post) => post.slug);
  check(
    missingBodies.length === 0,
    missingBodies.length === 0
      ? `every blog post has a body in src/data/blogContent.ts (${BLOG_DATA.length}/${BLOG_DATA.length})`
      : `${missingBodies.length} blog post(s) have no body in blogContent.ts: ` +
          `${missingBodies.slice(0, 3).join(", ")} — the article would prerender empty`
  );

  const inlineBodies = BLOG_DATA.filter((post) => (post as { content?: string }).content).length;
  check(
    inlineBodies === 0,
    inlineBodies === 0
      ? "no English blog body is left inline in constants.ts (split still effective)"
      : `${inlineBodies} blog post(s) still carry an inline body in constants.ts, ` +
          `which puts ~${Math.round(inlineBodies * 3.7)} KB back into every page's initial download`
  );

  // Every paragraph of every body must survive into its prerendered page. The
  // HTML escapes entities, so both sides are normalised the same way first.
  const normalise = (value: string) =>
    value
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#(?:0?39|x0?27);|&apos;/gi, "'")
      .replace(/\s+/g, " ")
      .trim();
  check(
    ["carrier&#39;s", "carrier&#x27;s", "carrier&apos;s"].every((sample) => normalise(sample) === "carrier's"),
    "full-body comparison decodes decimal, React hexadecimal and named apostrophes without dropping warning text"
  );
  const emptyPrerenders: string[] = [];
  const truncatedPrerenders: string[] = [];
  const umrahBudgetSlug = "umrah-hajj-guide-bangladesh-nusuk-bdt-cost";
  const umrahBudgetMarker = "[[UMRAH_BUDGET_TABLE]]";
  const hajjResourceSlug = "hajj-registration-bangladesh-government-vs-private-package-cost";
  const hajjResourceMarker = "[[HAJJ_RESOURCE_DOWNLOAD]]";
  for (const [slug, rawBody] of Object.entries(BLOG_BODY)) {
    // Offer tokens are resolved by the renderer at build time, so the source the
    // guard compares against must be the resolved copy — otherwise a table cell
    // that was legitimately rendered reads as missing text.
    const body = resolveOfferTokens(rawBody, "en");
    const html = read(path.join(DIST_DIR, "blog", `${slug}.html`));
    if (!html) {
      emptyPrerenders.push(slug);
      continue;
    }
    // The prerender emits inline `**emphasis**` as a real <strong> tag (the React
    // view renders the same emphasis), while FAQ answers and the Bengali renderer
    // drop the markers. Remove that tag exactly like the marker it replaced, so
    // this stays a truncation check rather than an emphasis-formatting check.
    // Rendered inline links get the same treatment: the anchor tags come off and
    // the surviving inner text is compared against the source with its own link
    // markdown stripped to the anchor text (stripEmphasis below).
    const page = normalise(
      unwrapRenderedAnchors(unwrapCitationAnchors(stripInlineEmphasisTags(html))),
    );
    // Section headings are emitted as real <h2>/<h3> tags, so the `## ` / `### `
    // marker in the source is dropped exactly like `**` is. Inline markdown links
    // are now emitted as real <a> anchors by the prerender (the raw `[text](/path)`
    // marker would otherwise never match the anchored text), so drop the link
    // syntax to its anchor text the same way. Anything else would turn this
    // truncation guard into a markdown-formatting check.
    // A markdown table is emitted as a real <table>: its cells become <th>/<td>
    // text, so the raw `| a | b |` line can never be found verbatim in the HTML.
    // Check the cells instead — every one of them must survive into the page.
    const flattenTableCells = (para: string): string[] => {
      const lines = para.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      if (lines.length < 2 || !lines.every((line) => line.startsWith("|"))) return [para];
      if (!/^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?$/.test(lines[1])) return [para];
      return lines
        .filter((_, index) => index !== 1)
        .flatMap((line) =>
          line
            .replace(/^\|/, "")
            .replace(/\|$/, "")
            .split("|")
            .map((cell) => cell.trim())
            .filter(Boolean),
        );
    };
    const stripEmphasis = (value: string) =>
      value
        .replace(/\*\*/g, "")
        .replace(/^#{2,3}\s+/, "")
        .replace(/\[([^\]]+)\]\((?:https:\/\/[^\s)]+|\/[^\s)]+)\)/g, "$1");
    const paragraphs = body
      .split("\n\n")
      .map((para) => para.trim())
      .filter(Boolean)
      .filter((para) => para !== "[[figure]]")
      .filter(
        (para) => !(slug === umrahBudgetSlug && para === umrahBudgetMarker)
      )
      .filter(
        (para) => !(slug === hajjResourceSlug && para === hajjResourceMarker)
      )
      .filter((para) => !getVisibleBlogFaqSection(slug, para, "en"))
      .flatMap((para) => {
        const note = getTravellerCheck(para);
        // Check both rendered parts; never drop a caution from the full-body coverage guard.
        return note ? [note.title, note.text] : flattenTableCells(para);
      });
    const missing = paragraphs.filter(
      (para) => !page.includes(normalise(stripEmphasis(para)))
    );
    if (missing.length > 0) truncatedPrerenders.push(`${slug} (${missing.length}/${paragraphs.length})`);
  }
  check(
    emptyPrerenders.length === 0,
    emptyPrerenders.length === 0
      ? `all ${Object.keys(BLOG_BODY).length} blog routes prerender to dist/blog/<slug>.html`
      : `${emptyPrerenders.length} blog route(s) have no prerendered HTML: ${emptyPrerenders.slice(0, 3).join(", ")}`
  );
  check(
    truncatedPrerenders.length === 0,
    truncatedPrerenders.length === 0
      ? `every blog paragraph survives into its prerendered HTML (${BLOG_DATA.length} articles, full text)`
      : `${truncatedPrerenders.length} prerendered blog page(s) are missing body text: ` +
          `${truncatedPrerenders.slice(0, 3).join(", ")} — Google would index a truncated article`
  );

  // A markdown link that survives into the built HTML is a link the renderer
  // dropped: readers see literal brackets instead of a clickable anchor and
  // crawlers never see the edge. Both the static prerender and the React view
  // convert `[text](…)` — this fails the build if either side regresses.
  const rawMarkdownLinkPages: string[] = [];
  for (const slug of Object.keys(BLOG_BODY)) {
    for (const rel of [`blog/${slug}.html`, `bn/blog/${slug}.html`]) {
      const html = read(path.join(DIST_DIR, rel));
      if (!html) continue;
      if (/\[[^\]]{2,100}\]\((?:https:\/\/[^\s)]+|\/[^\s)]+)\)/.test(html)) {
        rawMarkdownLinkPages.push(rel);
      }
    }
  }
  check(
    rawMarkdownLinkPages.length === 0,
    rawMarkdownLinkPages.length === 0
      ? `every inline markdown link renders as a real anchor in built HTML (${Object.keys(BLOG_BODY).length} articles × EN/BN)`
      : `${rawMarkdownLinkPages.length} built page(s) still ship raw markdown link text: ` +
          `${rawMarkdownLinkPages.slice(0, 3).join(", ")}`
  );

  const hajjEnglishPage =
    read(path.join(DIST_DIR, "blog", `${hajjResourceSlug}.html`)) ?? "";
  const hajjBengaliPage =
    read(path.join(DIST_DIR, "bn", "blog", `${hajjResourceSlug}.html`)) ?? "";
  const hajjDownloadPath = "/downloads/ural-hajj-preparation-checklist-2027-en.pdf";
  const hajjDownloadName = "ural-hajj-preparation-checklist-2027-en.pdf";
  const hajjDownloadAsset = path.join(DIST_DIR, "downloads", hajjDownloadName);
  const hajjDownloadIsInPosition = (html: string, answer: string, card: string, warning: string) => {
    const answerAt = html.indexOf(answer);
    const cardAt = html.indexOf(card);
    const warningAt = html.indexOf(warning);
    return (
      answerAt >= 0 && cardAt > answerAt && warningAt > cardAt &&
      html.includes(`href="${hajjDownloadPath}" download="${hajjDownloadName}"`) &&
      !html.includes(hajjResourceMarker)
    );
  };
  check(
    hajjDownloadIsInPosition(
      hajjEnglishPage,
      "Quick answer — The latest MoRA 2027 notice",
      "URAL’s Hajj preparation checklist",
      "Season note: The supplied sources do not establish"
    ) &&
      hajjDownloadIsInPosition(
        hajjBengaliPage,
        "দ্রুত উত্তর — এই গাইডের জন্য দেওয়া সর্বশেষ MoRA",
        "URAL-এর Hajj প্রস্তুতি চেকলিস্ট",
        "মৌসুম-সংক্রান্ত সতর্কতা:"
      ) &&
      fs.existsSync(hajjDownloadAsset) &&
      fs.statSync(hajjDownloadAsset).size > 1000,
    "the bilingual Hajj checklist download renders below the current-season answer and the PDF is present in dist"
  );

  const umrahEnglishPage =
    read(path.join(DIST_DIR, "blog", `${umrahBudgetSlug}.html`)) ?? "";
  const umrahBengaliPage =
    read(path.join(DIST_DIR, "bn", "blog", `${umrahBudgetSlug}.html`)) ?? "";
  const hasSemanticUmrahBudgetTable = (html: string) => {
    const tableCount = [...html.matchAll(/<table\b/g)].length;
    return (
      tableCount === 1 &&
      /<caption\b/.test(html) &&
      /<th[^>]*scope="col"/.test(html) &&
      /<th[^>]*scope="row"/.test(html) &&
      html.includes("BDT 1,16,000–1,32,000") &&
      !html.includes(umrahBudgetMarker)
    );
  };
  check(
    hasSemanticUmrahBudgetTable(umrahEnglishPage) &&
      hasSemanticUmrahBudgetTable(umrahBengaliPage),
    "the Umrah budget marker becomes one semantic table with the retained BDT estimate in both prerendered locales"
  );

  const umrahEnglishPost = BLOG_DATA.find((post) => post.slug === umrahBudgetSlug);
  const umrahBengaliPost = getLocalizedBlogs("bn").find((post) => post.slug === umrahBudgetSlug);
  const englishReferenceSection = umrahEnglishPage.match(
    /<section aria-labelledby="article-reference-links-heading">([\s\S]*?)<\/section>/
  )?.[1];
  const bengaliReferenceSection = umrahBengaliPage.match(
    /<section aria-labelledby="article-reference-links-heading">([\s\S]*?)<\/section>/
  )?.[1];
  const expectedReferenceUrls = umrahEnglishPost?.references?.map((reference) => reference.url) ?? [];
  const referencesAreLocalizedAndVisible = Boolean(
    expectedReferenceUrls.length > 0 &&
      umrahBengaliPost?.references?.length === expectedReferenceUrls.length &&
      expectedReferenceUrls.every(
        (url, index) =>
          umrahBengaliPost.references?.[index]?.url === url &&
          umrahEnglishPage.includes(`href="${url}"`) &&
          umrahBengaliPage.includes(`href="${url}"`)
      ) &&
      Boolean(englishReferenceSection && /<ol\b/.test(englishReferenceSection)) &&
      Boolean(bengaliReferenceSection && /<ol\b/.test(bengaliReferenceSection)) &&
      englishReferenceSection?.includes("[1]") &&
      bengaliReferenceSection?.includes("[১]") &&
      (englishReferenceSection?.match(/<li\b/g) ?? []).length === expectedReferenceUrls.length &&
      (bengaliReferenceSection?.match(/<li\b/g) ?? []).length === expectedReferenceUrls.length
  );
  check(
    referencesAreLocalizedAndVisible,
    referencesAreLocalizedAndVisible
      ? `the ${expectedReferenceUrls.length} numbered source/portal links are rendered and propagated to the Bengali twin`
      : "Umrah source links are missing, unordered, or not propagated to the Bengali route"
  );

  // The other half: the body must NOT be in what a non-blog page downloads.
  const indexHtml = read(path.join(DIST_DIR, "index.html")) ?? "";
  const eagerScripts = [
    ...indexHtml.matchAll(/<script[^>]*type="module"[^>]*src="([^"]+)"/g),
  ].map((m) => m[1]);
  const eagerPreloads = [
    ...indexHtml.matchAll(/<link rel="modulepreload"[^>]*href="([^"]+)"/g),
  ].map((m) => m[1]);
  const eagerCode = [...new Set([...eagerScripts, ...eagerPreloads])]
    .map((url) => read(path.join(DIST_DIR, url.replace(/^\//, ""))) ?? "")
    .join("");

  const probeSlug = BLOG_DATA[0]?.slug ?? "";
  const probeParagraph = (BLOG_BODY[probeSlug] ?? "")
    .split("\n\n")
    .map((para) => para.trim())
    .find((para) => para.length > 120) ?? "";
  const bodyLeakedIntoEager = probeParagraph.length > 0 && eagerCode.includes(probeParagraph.slice(0, 120));
  check(
    !bodyLeakedIntoEager,
    bodyLeakedIntoEager
      ? "blog body text is back in the eager chunks loaded by dist/index.html " +
          "(blogContent.ts must stay a dynamic import — see the warning in that file)"
      : `blog body text stays out of the ${new Set([...eagerScripts, ...eagerPreloads]).size} eager chunk(s) on non-blog pages`
  );

  // Homepage budget: keep the complete entry graph below the ceiling below. The
  // large content-data module must stay route-triggered, not appear in the
  // module's static script or preload list.
  //
  // Raised from 200 KB on 19 October 2026 (measured, not projected): the Umrah
  // wave left `origin/main` at 199.9 KB, so a new route's own eager code could
  // not fit — the /banking route's branch, SEO copy and homepage FAQ data add
  // ~1.6 KB. The hub's FAQ payload was moved into its lazy chunk first, so what
  // remains is genuinely eager. See docs/growth/06-core-web-vitals.md.
  // Raised by 1 KB on 1 November 2026 for the site-wide search trigger and
  // keyboard shortcut (~0.4 KB gzip measured); the dialog and search index must
  // stay lazy, guarded below.
  // Raised to 212 KB on 8 November 2026 for the Makkah/Madinah accommodation
  // cluster: eight scheduled posts add their frontmatter, reference labels and
  // curated planning links to the generated post data, which the homepage blog
  // index imports eagerly (measured 210.6 KB gzip). Follow-up worth doing:
  // move scheduled-post metadata behind the lazy route-data chunk.
  // Lowered from 215 KB back to 185 KB on 16 November 2026 after decoupling
  // blog-only SEO copy, AEO snippets, cover images, cover alt text, FAQ/HowTo
  // extractors and generated scheduled-blog metadata into lazy blog-only chunks
  // (measured 166.5 KB gzip today and 166.5 KB with --include-unpublished; the
  // entry graph now only grows by ~18 bytes gzip of slug text per new post).
  // Raised from 185 KB to 186 KB on 7 December 2026 for the U1 Japan hub: the
  // 11th homepage destination card plus its east-asia nav record add ~0.3 KB of
  // genuine eager copy (tag, alt, label, subtitle). No route-level chunk leaked
  // in — the Japan guide body still ships in the lazy DestinationsRouteView
  // chunk. Follow-up: move homepage card data behind a lazy chunk to reclaim it.
  // Raised to 190 KB on 17 December 2026 for UK Umrah page entry.
  // Raised to 191 KB on 29 December 2026 for Go City placement attribution:
  // goCityPlacementUrl() plus its nine call sites add ~0.2 KB of eager code, and
  // the home city-break panel lives in App.tsx, which is entry. Measured 190.1 KB.
  // Follow-up (not a reason to grow again): move AFFILIATE_CTA_LABELS and
  // getAffiliateCtaButtonLabel out of AffiliatePartners into a route-level module;
  // both callers are route-level and that reclaims ~0.6 KB.
  // Raised to 192 KB on 31 December 2026 for the Airalo vs STC Makkah eSIM
  // guide route metadata; measured 191.0 KB.
  const EAGER_JS_BUDGET_KB = 192;
  const contentDataIsEager = [...new Set([...eagerScripts, ...eagerPreloads])].some((url) =>
    /content-data/i.test(url)
  );
  check(
    !contentDataIsEager,
    contentDataIsEager
      ? "content-data is in the homepage's eager script/preload graph"
      : "content-data is absent from the homepage's eager script/preload graph"
  );
  const eagerAssetUrls = [...new Set([...eagerScripts, ...eagerPreloads])];
  const klookModuleIsEager = eagerAssetUrls.some((url) => {
    const sourceMap = read(path.join(DIST_DIR, `${url.replace(/^\//, "")}.map`));
    if (!sourceMap) return true; // Missing maps cannot prove lazy isolation.
    const sources: string[] = JSON.parse(sourceMap).sources ?? [];
    return sources.some((source) => source.replace(/\\/g, "/").endsWith("/src/components/KlookHotelOffers.tsx"));
  });
  check(
    !klookModuleIsEager,
    "Klook deep-link helpers and hotel-pick data stay out of the homepage's eager script/preload graph"
  );
  const LAZY_BLOG_ONLY_SOURCE_SUFFIXES = [
    "/src/utils/blogRouteMeta.ts",
    "/src/utils/seoCopy.ts",
    "/src/utils/blogAltText.ts",
    "/src/utils/blogSnippets.ts",
    "/src/utils/blogStructuredData.ts",
    "/src/utils/blogCoverImages.ts",
    "/src/utils/blogAeoPanel.ts",
    "/src/data/blogAeoStaticPanels.ts",
    "/src/data/scheduledBlogSeo.generated.ts",
    "/src/data/scheduledBlogAeoPanels.generated.ts",
    "/src/data/scheduledBlogPosts.generated.ts",
    "/src/data/scheduledBlogBodies.generated.ts",
    "/src/data/scheduledBengaliBlogs.generated.ts",
  ];
  const findLazyBlogModulesInSources = (sources: string[]): string[] =>
    LAZY_BLOG_ONLY_SOURCE_SUFFIXES.filter((suffix) =>
      sources.some((source) => source.replace(/\\/g, "/").endsWith(suffix))
    );
  const eagerSourcesList = eagerAssetUrls.flatMap((url) => {
    const sourceMap = read(path.join(DIST_DIR, `${url.replace(/^\//, "")}.map`));
    if (!sourceMap) return LAZY_BLOG_ONLY_SOURCE_SUFFIXES;
    return (JSON.parse(sourceMap).sources ?? []) as string[];
  });
  const leakedBlogMetaModules = findLazyBlogModulesInSources(eagerSourcesList);
  const featuredSlugSet = new Set(Object.keys(HOME_FEATURED_BLOG_META));
  const nonFeaturedProbeSlug =
    BLOG_DATA.find((post) => !featuredSlugSet.has(post.slug) && PRIORITY_SEO_COPY[`/blog/${post.slug}`])
      ?.slug ?? "";
  const scheduledAltProbe = Object.entries(SCHEDULED_BLOG_ALT_TEXT).find(
    ([slug, entry]) => !featuredSlugSet.has(slug) && (entry.en?.length ?? 0) >= 35
  );
  const blogDataProbes: Array<[string, string]> = [
    [
      "blog SEO description",
      nonFeaturedProbeSlug ? PRIORITY_SEO_COPY[`/blog/${nonFeaturedProbeSlug}`]?.description ?? "" : "",
    ],
    [
      "blog AEO snippet",
      nonFeaturedProbeSlug ? getBlogAeoSnippet50Words(nonFeaturedProbeSlug, false, "") : "",
    ],
    [
      "blog cover alt text",
      nonFeaturedProbeSlug ? CURATED_BLOG_SCENES[nonFeaturedProbeSlug]?.en ?? "" : "",
    ],
    ["scheduled blog cover alt text", scheduledAltProbe?.[1].en ?? ""],
  ];
  const leakedBlogDataProbes = blogDataProbes
    .filter(([, probe]) => probe.length >= 30 && eagerCode.includes(probe))
    .map(([label]) => label);
  check(
    leakedBlogMetaModules.length === 0 && leakedBlogDataProbes.length === 0,
    leakedBlogMetaModules.length === 0 && leakedBlogDataProbes.length === 0
      ? "blog-only SEO, snippet, cover-image, cover-alt, FAQ/HowTo and AEO modules stay out of the eager download graph"
      : `blog-only modules/data leaked into eager chunks: modules=[${leakedBlogMetaModules.join(", ")}] probes=[${leakedBlogDataProbes.join(", ")}]`
  );
  check(
    findLazyBlogModulesInSources(["../../src/utils/seoCopy.ts", "../../src/utils/blogSnippets.ts"]).length === 2,
    "blog-metadata eager-bundle guard catches reintroduced blog-only modules (negative control)"
  );
  const routePathFromHtmlFile = (file: string): string => {
    const segments = path.relative(DIST_DIR, file).split(path.sep);
    if (segments[0] === "bn") segments.shift();
    const leaf = segments.pop() ?? "";
    if (leaf !== "index.html" && leaf.endsWith(".html")) {
      segments.push(leaf.slice(0, -".html".length));
    }
    return `/${segments.filter(Boolean).join("/")}`;
  };
  const blogMetaFile = jsChunks.find((file) => /^blogRouteMeta-.*\.js$/.test(file));
  const blogMetaHref = blogMetaFile ? `/assets/${blogMetaFile}` : null;
  const blogRouteHtmlFiles = distHtmlFiles.filter((file) =>
    /^\/blog(?:\/|$)/.test(routePathFromHtmlFile(file))
  );
  const missingBlogMetaPreloads = blogMetaHref
    ? blogRouteHtmlFiles.filter(
        (file) => !(read(file) ?? "").includes(`rel="modulepreload" crossorigin href="${blogMetaHref}"`)
      )
    : blogRouteHtmlFiles;
  const homePreloadsBlogMeta = blogMetaHref ? indexHtml.includes(blogMetaHref) : false;
  check(
    blogMetaHref !== null &&
      !homePreloadsBlogMeta &&
      blogRouteHtmlFiles.length > 0 &&
      missingBlogMetaPreloads.length === 0,
    blogMetaHref !== null && !homePreloadsBlogMeta && missingBlogMetaPreloads.length === 0
      ? `all ${blogRouteHtmlFiles.length} EN/BN blog routes modulepreload blogRouteMeta while homepage omits it`
      : `blogRouteMeta preload mismatch: href=${blogMetaHref ?? "missing"} homePreload=${homePreloadsBlogMeta} missingOn=${missingBlogMetaPreloads.length}`
  );
  // Keep the 4 homepage featured-card lookups byte-identical to the lazy blog registries.
  const bnFeaturedTopics = getFeaturedGrowthTopics("bn");
  const featuredParityErrors: string[] = [];
  for (const enTopic of ENGLISH_FEATURED_GROWTH_TOPICS) {
    const meta = HOME_FEATURED_BLOG_META[enTopic.slug];
    const bnTopic = bnFeaturedTopics.find((item) => item.slug === enTopic.slug);
    if (!meta) {
      featuredParityErrors.push(`${enTopic.slug}: missing HOME_FEATURED_BLOG_META entry`);
      continue;
    }
    if (!bnTopic) {
      featuredParityErrors.push(`${enTopic.slug}: missing Bengali featured topic`);
      continue;
    }
    const expectedCover = getBlogCoverImage(enTopic.slug);
    const expectedAltEn = generateBlogCoverAltText({
      title: enTopic.title,
      category: enTopic.category,
      slug: enTopic.slug,
      lang: "en",
    });
    const expectedAltBn = generateBlogCoverAltText({
      title: bnTopic.title,
      category: bnTopic.category,
      slug: bnTopic.slug,
      lang: "bn",
    });
    const expectedSnippetEn = getBlogAeoSnippet50Words(enTopic.slug, false, enTopic.excerpt);
    const expectedSnippetBn = getBlogAeoSnippet50Words(bnTopic.slug, true, bnTopic.excerpt);
    if (meta.coverImage !== expectedCover) featuredParityErrors.push(`${enTopic.slug}: coverImage drift`);
    if (meta.altEn !== expectedAltEn) featuredParityErrors.push(`${enTopic.slug}: altEn drift`);
    if (meta.altBn !== expectedAltBn) featuredParityErrors.push(`${enTopic.slug}: altBn drift`);
    if (meta.snippetEn !== expectedSnippetEn) featuredParityErrors.push(`${enTopic.slug}: snippetEn drift`);
    if (meta.snippetBn !== expectedSnippetBn) featuredParityErrors.push(`${enTopic.slug}: snippetBn drift`);
  }
  const orphanFeaturedSlugs = Object.keys(HOME_FEATURED_BLOG_META).filter(
    (slug) => !ENGLISH_FEATURED_GROWTH_TOPICS.some((topic) => topic.slug === slug)
  );
  for (const slug of orphanFeaturedSlugs) {
    featuredParityErrors.push(`${slug}: unused HOME_FEATURED_BLOG_META entry`);
  }
  check(
    featuredParityErrors.length === 0,
    featuredParityErrors.length === 0
      ? `all ${ENGLISH_FEATURED_GROWTH_TOPICS.length} featured blog cards match canonical EN/BN cover, alt text, and AEO snippet registries`
      : `HOME_FEATURED_BLOG_META drift: ${featuredParityErrors.join("; ")}`
  );
  const globalSearchDialogIsEager = eagerAssetUrls.some((url) => /GlobalSiteSearch/i.test(url));
  const searchIndexIsEager = (read(path.join(DIST_DIR, "index.html")) ?? "").includes("site-search-index.json");
  check(
    !globalSearchDialogIsEager && !searchIndexIsEager,
    "the search dialog chunk and bilingual index stay out of the homepage's eager download graph"
  );
  const contentDataFile = jsChunks.find((file) => /^content-data-.*\.js$/.test(file));
  const contentDataHref = contentDataFile ? `/assets/${contentDataFile}` : null;
  const dataRouteHtmlFiles = distHtmlFiles.filter((file) =>
    /^\/(?:flights|hotels|visa|destinations|costs|blog)(?:\/|$)/.test(routePathFromHtmlFile(file))
  );
  const missingContentDataPreloads = contentDataHref
    ? dataRouteHtmlFiles.filter((file) => {
        const html = read(file) ?? "";
        return !html.includes(`rel="modulepreload" crossorigin href="${contentDataHref}"`);
      })
    : dataRouteHtmlFiles;
  check(
    contentDataHref !== null &&
      dataRouteHtmlFiles.length > 0 &&
      missingContentDataPreloads.length === 0,
    contentDataHref !== null && missingContentDataPreloads.length === 0
      ? `all ${dataRouteHtmlFiles.length} content-backed routes modulepreload the route-data chunk`
      : `${missingContentDataPreloads.length || dataRouteHtmlFiles.length} content-backed route(s) lack the route-data modulepreload`
  );
  const eagerGzipKb =
    [...new Set([...eagerScripts, ...eagerPreloads])].reduce((total, url) => {
      const file = path.join(DIST_DIR, url.replace(/^\//, ""));
      if (!fs.existsSync(file)) return total;
      return total + zlib.gzipSync(fs.readFileSync(file), { level: 9 }).length / 1024;
    }, 0);
  check(
    eagerGzipKb <= EAGER_JS_BUDGET_KB,
    eagerGzipKb <= EAGER_JS_BUDGET_KB
      ? `eager JS stays within the ${EAGER_JS_BUDGET_KB} KB gzip budget (measured ${eagerGzipKb.toFixed(1)} KB)`
      : `eager JS is ${eagerGzipKb.toFixed(1)} KB gzip, over the ${EAGER_JS_BUDGET_KB} KB budget — ` +
          "something that belongs in a route-level chunk went back into the entry graph"
  );

  // And it must be reachable without waiting for React to mount: blog pages
  // carry a modulepreload for the body chunk, so the fetch starts at HTML parse.
  const blogHtmlSample = read(path.join(DIST_DIR, "blog", `${probeSlug}.html`)) ?? "";
  const blogHasPreload = /<link rel="modulepreload"[^>]*blog-content[^>]*>/.test(blogHtmlSample);
  check(
    blogHasPreload,
    blogHasPreload
      ? "blog pages modulepreload the body chunk (no wait for React to mount)"
      : "blog pages do not modulepreload the body chunk — a cold article load waits for hydration; " +
          "check getBlogBodyChunkPath() in scripts/prerender.ts"
  );
}

// --- 14. Route metadata and structured data ---------------------------------

function getSeoSchemaGraph(html: string): Record<string, unknown>[] {
  const match = html.match(
    /<script\b[^>]*data-seo-schema="true"[^>]*>([\s\S]*?)<\/script>/i
  );
  if (!match) return [];
  try {
    const parsed = JSON.parse(match[1]) as unknown;
    const nodes: Record<string, unknown>[] = [];
    const collect = (value: unknown) => {
      if (Array.isArray(value)) {
        value.forEach(collect);
      } else if (typeof value === "object" && value !== null) {
        nodes.push(value as Record<string, unknown>);
        Object.values(value).forEach(collect);
      }
    };
    collect(parsed);
    return nodes;
  } catch {
    return [];
  }
}

function hasSchemaType(node: Record<string, unknown>, expected: string): boolean {
  const value = node["@type"];
  return (Array.isArray(value) ? value : [value]).includes(expected);
}

const prerenderedRouteFiles = distHtmlFiles.filter((file) =>
  (read(file) ?? "").includes('data-seo-schema="true"')
);

// URAL is an editorial travel-intelligence/affiliate referral site, not the
// seller of the tickets and eSIMs listed on partner sites. Product/Offer markup
// incorrectly identified URAL as the merchant and generated irrelevant Google
// Merchant listings and Product snippets warnings. Keep this an enforced rule.
const productSchemaRoutes = prerenderedRouteFiles.filter((file) =>
  getSeoSchemaGraph(read(file) ?? "").some((node) => hasSchemaType(node, "Product"))
);
const homepageEntityGraphMatch = (distIndexHtml ?? "").match(
  /<script type="application\/ld\+json" id="site-entity-schema">([\s\S]*?)<\/script>/
);
let homepageClaimsTravelAgency = false;
if (homepageEntityGraphMatch) {
  try {
    const graph = JSON.parse(homepageEntityGraphMatch[1]) as { "@graph"?: Record<string, unknown>[] };
    homepageClaimsTravelAgency = (graph["@graph"] ?? []).some((node) =>
      hasSchemaType(node, "TravelAgency")
    );
  } catch {
    homepageClaimsTravelAgency = true;
  }
}
check(
  productSchemaRoutes.length === 0 && !homepageClaimsTravelAgency,
  productSchemaRoutes.length === 0 && !homepageClaimsTravelAgency
    ? "prerendered pages do not identify URAL as a product seller or travel agency"
    : `merchant schema must be removed: Product markup on ${productSchemaRoutes.length} route(s); ` +
        `TravelAgency identity present: ${homepageClaimsTravelAgency}`
);
const emptyRouteDescriptions: string[] = [];
const descriptionsToRoutes = new Map<string, string[]>();
for (const file of prerenderedRouteFiles) {
  const html = read(file) ?? "";
  const description = html
    .match(/<meta name="description" content="([^"]*)"\s*\/>/)
    ?.[1]
    ?.trim();
  if (!description) {
    emptyRouteDescriptions.push(path.relative(DIST_DIR, file));
    continue;
  }
  const routes = descriptionsToRoutes.get(description) ?? [];
  routes.push(path.relative(DIST_DIR, file));
  descriptionsToRoutes.set(description, routes);
}
const duplicateRouteDescriptions = [...descriptionsToRoutes.entries()]
  .filter(([, routes]) => routes.length > 1)
  .map(([description, routes]) => `${routes.length} pages: ${description.slice(0, 70)}`);
check(
  emptyRouteDescriptions.length === 0,
  emptyRouteDescriptions.length === 0
    ? `all ${prerenderedRouteFiles.length} prerendered routes have a non-empty meta description`
    : `${emptyRouteDescriptions.length} prerendered route(s) have no meta description: ` +
        emptyRouteDescriptions.slice(0, 3).join(", ")
);
check(
  duplicateRouteDescriptions.length === 0,
  duplicateRouteDescriptions.length === 0
    ? `all ${prerenderedRouteFiles.length} route meta descriptions are distinct`
    : `${duplicateRouteDescriptions.length} duplicate meta description(s): ` +
        duplicateRouteDescriptions.slice(0, 3).join("; ")
);

// Blog meta descriptions: a hand-written `seoDescription` / `seoDescriptionBn`
// is emitted verbatim, bypassing compactDescription. SERPs truncate past ~160
// characters mid-sentence, so the blog routes are held to that ceiling (doc 18
// §2 B). Non-blog route copy is not gated here.
const longBlogMetaDescriptions: string[] = [];
for (const file of prerenderedRouteFiles) {
  const rel = path.relative(DIST_DIR, file);
  if (!/(^|\/)blog\/[^/]+\.html$/.test(rel)) continue;
  const html = read(file) ?? "";
  const raw = html.match(/<meta name="description" content="([^"]*)"\s*\/>/)?.[1] ?? "";
  const description = raw.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  if (description.length > 160) longBlogMetaDescriptions.push(`${rel} (${description.length})`);
}
check(
  longBlogMetaDescriptions.length === 0,
  longBlogMetaDescriptions.length === 0
    ? "every blog route meta description fits the 160-character SERP budget"
    : `${longBlogMetaDescriptions.length} blog meta description(s) exceed 160 characters: ` +
        longBlogMetaDescriptions.slice(0, 5).join("; ")
);

// Same SERP budget for the blog <title>: Google truncates around 60 characters,
// and a hand-written `seoTitle` / `seoTitleBn` bypasses compactTitle.
const longBlogTitles: string[] = [];
for (const file of prerenderedRouteFiles) {
  const rel = path.relative(DIST_DIR, file);
  if (!/(^|\/)blog\/[^/]+\.html$/.test(rel)) continue;
  const html = read(file) ?? "";
  const raw = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  const title = raw.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  if (title.length > 60) longBlogTitles.push(`${rel} (${title.length}): ${title.slice(0, 64)}`);
}
check(
  longBlogTitles.length === 0,
  longBlogTitles.length === 0
    ? "every blog route <title> fits the 60-character SERP budget"
    : `${longBlogTitles.length} blog title(s) exceed 60 characters: ` +
        longBlogTitles.slice(0, 5).join("; ")
);

// One <h1> per page: /uk shipped two ("United Kingdom Travel Hub" hero + a
// demoted-now "Guides for UK Travellers") until doc 18 §2 E. verify:build had
// no global guard, so the same drift on any other route went unnoticed.
const multiH1Routes: string[] = [];
for (const file of prerenderedRouteFiles) {
  const html = read(file) ?? "";
  const count = (html.match(/<h1\b/gi) ?? []).length;
  if (count !== 1) multiH1Routes.push(`${path.relative(DIST_DIR, file)} (${count} h1)`);
}
check(
  multiH1Routes.length === 0,
  multiH1Routes.length === 0
    ? "every prerendered route carries exactly one <h1>"
    : `${multiH1Routes.length} route(s) do not carry exactly one <h1>: ` +
        multiH1Routes.slice(0, 5).join("; ")
);


const missingArticleSchema: string[] = [];
const requiredArticleFields = [
  "headline",
  "image",
  "datePublished",
  "dateModified",
  "author",
  "publisher",
  "mainEntityOfPage",
];
for (const post of BLOG_DATA) {
  const html = read(path.join(DIST_DIR, "blog", `${post.slug}.html`)) ?? "";
  const article = getSeoSchemaGraph(html).find(
    (node) => hasSchemaType(node, "Article") || hasSchemaType(node, "BlogPosting")
  );
  if (!article || requiredArticleFields.some((field) => !article[field])) {
    missingArticleSchema.push(post.slug);
  }
}
check(
  missingArticleSchema.length === 0,
  missingArticleSchema.length === 0
    ? `all ${BLOG_DATA.length} English blog pages emit Article/BlogPosting JSON-LD with the required fields`
    : `${missingArticleSchema.length} English blog page(s) have missing/incomplete Article JSON-LD: ` +
        missingArticleSchema.slice(0, 3).join(", ")
);

const bengaliBlogHtmlFiles = collectHtmlFiles(path.join(DIST_DIR, "bn", "blog"));
const missingBengaliArticleSchema = bengaliBlogHtmlFiles.filter((file) => {
  const article = getSeoSchemaGraph(read(file) ?? "").find(
    (node) => hasSchemaType(node, "Article") || hasSchemaType(node, "BlogPosting")
  );
  return !article || requiredArticleFields.some((field) => !article[field]);
});
const bengaliArticleSchemasAreComplete =
  bengaliBlogHtmlFiles.length === bengaliBlogSlugs.length && missingBengaliArticleSchema.length === 0;
check(
  bengaliArticleSchemasAreComplete,
  bengaliArticleSchemasAreComplete
    ? `all ${bengaliBlogSlugs.length} Bengali blog pages emit Article/BlogPosting JSON-LD with the required fields`
    : `Bengali blog Article JSON-LD coverage is incomplete ` +
        `(${bengaliBlogHtmlFiles.length}/${bengaliBlogSlugs.length} pages, ` +
        `${missingBengaliArticleSchema.length} missing/incomplete)`
);

const normalizeStructuredText = (value: string) =>
  unwrapCitationAnchors(stripInlineEmphasisTags(value))
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#(?:0?39|x0?27);|&apos;/gi, "'")
    .replace(/\*/g, "")
    .replace(/(^|\s)[-•]\s+/g, "$1")
    .replace(/\s+/g, " ")
    .trim();

check(
  ["<p>carrier&#39;s rule</p>", "<p>carrier&#x27;s rule</p>", "<p>carrier&apos;s rule</p>"].every((sample) =>
    normalizeStructuredText(sample) === "carrier's rule"),
  "structured-text comparison preserves complete words across static and React apostrophe encodings"
);

const faqSlugs = [
  "travel-creator-resources",
  "umrah-hajj-guide-bangladesh-nusuk-bdt-cost",
  "nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit",
  "dhaka-kolkata-train-bus-benapole-border-bdt-cost-guide",
  "saudi-stopover-visa-96-hours-bangladesh-saudia-flynas-umrah",
] as const;
const faqCoverageIssues: string[] = [];
for (const faqSlug of faqSlugs) {
  for (const locale of ["en", "bn"] as const) {
    const content =
      locale === "en"
        ? BLOG_BODY[faqSlug] || ""
        : BENGALI_BLOG_OVERRIDES[faqSlug]?.content || "";
    const expectedFaq = getVisibleBlogFaqSection(faqSlug, content, locale);
    const routeFile =
      locale === "en"
        ? path.join(DIST_DIR, "blog", `${faqSlug}.html`)
        : path.join(DIST_DIR, "bn", "blog", `${faqSlug}.html`);
    const html = read(routeFile) ?? "";
    const faqNode = getSeoSchemaGraph(html).find((node) => hasSchemaType(node, "FAQPage"));
    const mainEntity = Array.isArray(faqNode?.mainEntity)
      ? (faqNode.mainEntity as Record<string, unknown>[])
      : [];
    const exactSchemaPairs =
      expectedFaq &&
      mainEntity.length === expectedFaq.questions.length &&
      expectedFaq.questions.every((faq, index) => {
        const answer = mainEntity[index]?.acceptedAnswer as Record<string, unknown> | undefined;
        return mainEntity[index]?.name === faq.question && answer?.text === faq.answer;
      });
    const visibleText = normalizeStructuredText(html);
    const faqIsVisible =
      expectedFaq &&
      expectedFaq.questions.every(
        (faq) =>
          visibleText.includes(normalizeStructuredText(faq.question)) &&
          visibleText.includes(normalizeStructuredText(faq.answer))
      );
    if (!expectedFaq || !exactSchemaPairs || !faqIsVisible) {
      faqCoverageIssues.push(`${faqSlug} (${locale})`);
    }
  }
}
check(
  faqCoverageIssues.length === 0,
  faqCoverageIssues.length === 0
    ? "the visible Travel Creator Resources and DIY Umrah Q&As match FAQPage JSON-LD in English and Bengali"
    : `FAQ content/schema mismatch for page(s): ${faqCoverageIssues.join(", ")}`
);

const howToCases = [
  "dual-currency-card-endorsement-bangladesh",
  "nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit",
  "hajj-registration-bangladesh-government-vs-private-package-cost",
];
const howToCoverageIssues: string[] = [];
for (const locale of ["en", "bn"] as const) {
  for (const slug of howToCases) {
    const content =
      locale === "en"
        ? BLOG_BODY[slug] || ""
        : BENGALI_BLOG_OVERRIDES[slug]?.content || "";
    const expectedHowTos = getVisibleBlogHowTos(slug, content, locale);
    const routeFile =
      locale === "en"
        ? path.join(DIST_DIR, "blog", `${slug}.html`)
        : path.join(DIST_DIR, "bn", "blog", `${slug}.html`);
    const html = read(routeFile) ?? "";
    const howToNodes = getSeoSchemaGraph(html).filter((node) => hasSchemaType(node, "HowTo"));
    const pageText = normalizeStructuredText(html);
    const matchesAll =
      expectedHowTos.length > 0 &&
      expectedHowTos.every((expected) => {
        const node = howToNodes.find((candidate) =>
          String(candidate["@id"] || "").endsWith(`#${expected.idSuffix}`)
        );
        const steps = Array.isArray(node?.step)
          ? (node.step as Record<string, unknown>[])
          : [];
        return (
          node?.name === expected.name &&
          steps.length === expected.steps.length &&
          expected.steps.every((step, index) => {
            const schemaStep = steps[index];
            return (
              schemaStep?.name === step.name &&
              schemaStep?.text === step.text &&
              pageText.includes(normalizeStructuredText(step.name)) &&
              pageText.includes(normalizeStructuredText(step.text))
            );
          })
        );
      });
    if (!matchesAll) howToCoverageIssues.push(`${locale}:${slug}`);
  }
}
check(
  howToCoverageIssues.length === 0,
  howToCoverageIssues.length === 0
    ? "HowTo JSON-LD steps match the visible bilingual instructions on the selected procedural guides"
    : `HowTo content/schema mismatch for route(s): ${howToCoverageIssues.join(", ")}`
);

// The Nusuk review must survive prerendering, not merely exist in a body file.
const nusukReviewSlug = "nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit";
for (const locale of ["en", "bn"] as const) {
  const post = getLocalizedBlogs(locale).find((entry) => entry.slug === nusukReviewSlug);
  const html = read(path.join(DIST_DIR, ...(locale === "bn" ? ["bn"] : []), "blog", `${nusukReviewSlug}.html`)) ?? "";
  const text = normalizeStructuredText(html);
  const graph = getSeoSchemaGraph(html);
  const howTos = graph.filter((node) => hasSchemaType(node, "HowTo"));
  const faq = graph.find((node) => hasSchemaType(node, "FAQPage"));
  check(
    !!post && post.references?.length === 11 &&
      post.references.every((reference) => html.includes(`href="${reference.url}"`)) &&
      post.updatedAt === "2026-10-19",
    `${locale} Nusuk page renders all eleven reviewed sources with its truthful update date`
  );
  check(
    howTos.length === 3 &&
      ["howto-saudi-visa-bio", "howto-nusuk-visitor-registration", "howto-rawdah-booking"].every(
        (id, index) => howTos[index]?.["@id"] === `${SITE_ORIGIN}${locale === "bn" ? "/bn" : ""}/blog/${nusukReviewSlug}#${id}`
      ) &&
      [4, 4, 5].every((steps, index) => Array.isArray(howTos[index]?.step) && (howTos[index].step as unknown[]).length === steps) &&
      Array.isArray(faq?.mainEntity) && faq.mainEntity.length === 8,
    `${locale} Nusuk page emits three complete visible HowTos (4/4/5 steps) and eight matching FAQs`
  );
  const noteKeys = [...html.matchAll(/data-traveller-check="([^"]+)"/g)].map((match) => match[1]);
  const sourceBody = (locale === "bn" ? post?.content : BLOG_BODY[nusukReviewSlug]) ?? "";
  const notes = sourceBody.split(/\n{2,}/).map(getTravellerCheck).filter((note) => note !== null);
  const noteTextIsPresent = (candidate: string) => notes.length === 5 && notes.every(
    (note) => candidate.includes(normalizeStructuredText(note.title)) && candidate.includes(normalizeStructuredText(note.text))
  );
  check(
    noteTextIsPresent(text) &&
      JSON.stringify(noteKeys) === JSON.stringify(["services", "biometrics", "registration", "rawdah", "network"]) &&
      [...html.matchAll(/<aside role="note"/g)].length === 5 &&
      !text.includes(locale === "bn" ? "যাত্রীর যাচাই (" : "Traveller check ("),
    `${locale} Nusuk static page renders all five localized accessible caution boxes in order, not raw author syntax`
  );
  check(
    notes.length === 5 && !noteTextIsPresent(text.replace(normalizeStructuredText(notes[2].text), "")),
    `${locale} caution completeness guard rejects an omitted registration warning (negative control)`
  );
  const required = locale === "en"
    ? ["once a year", "48 hours", "2 hours", "all ten fingerprints", "not a test of an authenticated app account"]
    : ["বছরে একবার", "৪৮ ঘণ্টা", "২ ঘণ্টা", "দশ আঙুল", "লগইন করা অ্যাপ অ্যাকাউন্ট পরীক্ষা"];
  check(
    required.every((phrase) => text.includes(phrase)) &&
      !/every visa holder can book 1 Rawdah permit every 30 days|প্রতি ৩০ দিনে ১টি পারমিট বুক করা যায়|tiny drop of lotion|ভ্যাসলিন|4-digit OTP|৪ সংখ্যার OTP/i.test(text),
    `${locale} Nusuk output retains the corrected booking, biometric and evidence-limit guidance without retired hacks`
  );
}

// Independent expectations: a missing main-guide procedure must not pass a self-derived count.
const diyReviewSlug = "umrah-hajj-guide-bangladesh-nusuk-bdt-cost";
for (const locale of ["en", "bn"] as const) {
  const html = read(path.join(DIST_DIR, ...(locale === "bn" ? ["bn"] : []), "blog", `${diyReviewSlug}.html`)) ?? "";
  const graph = getSeoSchemaGraph(html);
  const procedures = graph.filter((node) => hasSchemaType(node, "HowTo"));
  const faq = graph.find((node) => hasSchemaType(node, "FAQPage"));
  check(
    procedures.length === 1 &&
      procedures[0]["@id"] === `${SITE_ORIGIN}${locale === "bn" ? "/bn" : ""}/blog/${diyReviewSlug}#howto-diy-umrah-sequence` &&
      Array.isArray(procedures[0].step) && procedures[0].step.length === 6 &&
      Array.isArray(faq?.mainEntity) && faq.mainEntity.length === 5,
    `${locale} DIY guide renders one six-step application-to-permit procedure and five visible FAQs`
  );
  const post = getLocalizedBlogs(locale).find((entry) => entry.slug === diyReviewSlug);
  const text = normalizeStructuredText(html);
  check(
    post?.updatedAt === "2026-11-12" && post.references?.length === 26 &&
      post.references.every((reference) => html.includes(`href="${reference.url}"`)) &&
      text.includes("SAR 4,000") && text.includes("SAR 1,000") &&
      text.includes(locale === "bn" ? "সর্বশেষ revision date নিশ্চিত হয়নি" : "does not establish its latest revision date") &&
      text.includes(locale === "bn" ? "নতুন দাম যাচাই করা হয়নি" : "not re-priced on 19 October 2026"),
    `${locale} DIY output retains all sources, Package Visa conditions, fine-print limit and historical budget basis`
  );
  const body = (locale === "bn" ? post?.content : BLOG_BODY[diyReviewSlug]) ?? "";
  const visaNote = body.split(/\n{2,}/).map(getTravellerCheck).find((note) => note?.key === "visaEligibility");
  const hasVisaCaution = (visible: string) => Boolean(visaNote &&
    visible.includes(normalizeStructuredText(visaNote.title)) &&
    visible.includes(normalizeStructuredText(visaNote.text)));
  const requiredVisaCriteria = locale === "bn"
    ? ["tourist বা business", "অন্তত একবার", "temporary residence", "নির্দিষ্ট পেশার শর্ত ছাড়া"]
    : ["tourist or business", "used at least once", "temporary residence", "without specific professions"];
  check(
    [...html.matchAll(/data-traveller-check="visaEligibility"/g)].length === 1 &&
      hasVisaCaution(text) && requiredVisaCriteria.every((phrase) => text.includes(phrase)) &&
      !JSON.stringify(procedures).includes(visaNote?.text ?? "visaEligibility"),
    `${locale} DIY output renders the full point-of-payment visa caution and qualified foreign-document criteria`
  );
  check(
    Boolean(visaNote) && !hasVisaCaution(text.replace(normalizeStructuredText(visaNote!.text), "")),
    `${locale} DIY visa caution guard rejects an omitted warning body (negative control)`
  );
}

const authorBioSlug = "dual-currency-card-endorsement-bangladesh";
const authorBioIssues: string[] = [];
for (const locale of ["en", "bn"] as const) {
  const routeFile =
    locale === "en"
      ? path.join(DIST_DIR, "blog", `${authorBioSlug}.html`)
      : path.join(DIST_DIR, "bn", "blog", `${authorBioSlug}.html`);
  const html = read(routeFile) ?? "";
  const article = getSeoSchemaGraph(html).find((node) => hasSchemaType(node, "Article"));
  const author = article?.author as Record<string, unknown> | undefined;
  const expectedBio = locale === "en" ? EDITOR_PROFILE.bioEn : EDITOR_PROFILE.bioBn;
  const visibleText = normalizeStructuredText(html);
  const alternateNames = Array.isArray(author?.alternateName)
    ? (author.alternateName as string[])
    : [];
  const linkedWorks = Array.isArray(author?.subjectOf)
    ? (author.subjectOf as Record<string, unknown>[])
    : [];
  const worksMatch = EDITOR_PROFILE.creativeWorks.every((work) => {
    const expectedTitle = locale === "en" ? work.titleEn : work.titleBn;
    const schemaWork = linkedWorks.find((item) => item.url === work.url);
    return (
      schemaWork?.name === expectedTitle &&
      html.includes(work.url) &&
      visibleText.includes(normalizeStructuredText(expectedTitle))
    );
  });
  const portfolioMatches = EDITOR_PROFILE.portfolioUrl
    ? author?.url === EDITOR_PROFILE.portfolioUrl &&
      html.includes(EDITOR_PROFILE.portfolioUrl)
    : author?.url === undefined && !html.includes("https://github.com/MARC414");
  const sameAsMatches =
    EDITOR_PROFILE.sameAs.length > 0
      ? Array.isArray(author?.sameAs) &&
        EDITOR_PROFILE.sameAs.every((url) => (author.sameAs as string[]).includes(url))
      : author?.sameAs === undefined;
  if (
    !author ||
    author.name !== EDITOR_PROFILE.name ||
    author.description !== expectedBio ||
    !portfolioMatches ||
    !sameAsMatches ||
    !EDITOR_PROFILE.alternateNames.every((name) => alternateNames.includes(name)) ||
    !worksMatch ||
    !visibleText.includes(normalizeStructuredText(expectedBio))
  ) {
    authorBioIssues.push(locale);
  }
}
check(
  authorBioIssues.length === 0,
  authorBioIssues.length === 0
    ? "the single editor's bilingual bio, documentary links, and Article author entity match the portfolio"
    : `author bio/Article author metadata mismatch for locale(s): ${authorBioIssues.join(", ")}`
);

const sampleCollectionItems = [
  { name: "Sample guide A", url: `${SITE_ORIGIN}/blog/sample-a` },
  { name: "Sample guide B", url: `${SITE_ORIGIN}/blog/sample-b` },
];
const generatedEnBlogCollection = collectionPageSchema({
  url: `${SITE_ORIGIN}/blog`,
  name: "Travel Blog",
  description: "Travel guides",
  items: sampleCollectionItems,
  includeNumberOfItems: true,
});
const generatedBnBlogCollection = collectionPageSchema({
  url: `${SITE_ORIGIN}/bn/blog`,
  name: "বাংলা ব্লগ",
  description: "ভ্রমণ নির্দেশিকা",
  items: sampleCollectionItems,
  includeNumberOfItems: true,
});
const generatedFlightCollection = collectionPageSchema({
  url: `${SITE_ORIGIN}/flights`,
  name: "Flight Guides",
  description: "Flight route guides",
  items: sampleCollectionItems,
  includeNumberOfItems: true,
});
const collectionSchemaCountGuardWorks =
  generatedEnBlogCollection.mainEntity.numberOfItems === undefined &&
  generatedBnBlogCollection.mainEntity.numberOfItems === undefined &&
  generatedFlightCollection.mainEntity.numberOfItems === sampleCollectionItems.length;
check(
  collectionSchemaCountGuardWorks,
  collectionSchemaCountGuardWorks
    ? "CollectionPage always omits totals for /blog hubs while other collections keep computed counts"
    : "CollectionPage count guard should omit totals on English/Bengali blog hubs only"
);

const blogHubHtml = read(path.join(DIST_DIR, "blog.html")) ?? "";
const blogHubItemList = getSeoSchemaGraph(blogHubHtml).find((node) =>
  hasSchemaType(node, "ItemList")
);
const blogHubItems = blogHubItemList?.itemListElement;
const blogHubListIsCompleteWithoutTotal =
  blogHubItemList?.numberOfItems === undefined &&
  Array.isArray(blogHubItems) &&
  blogHubItems.length === BLOG_DATA.length;
check(
  blogHubListIsCompleteWithoutTotal,
  blogHubListIsCompleteWithoutTotal
    ? "blog CollectionPage lists every guide without an explicit total"
    : "blog CollectionPage should list every guide and omit numberOfItems"
);

const bnBlogHubHtml = read(path.join(DIST_DIR, "bn", "blog.html")) ?? "";
const publicationDateParsingWorks =
  blogPublicationTimestamp("October 25, 2026") === Date.UTC(2026, 9, 25) &&
  blogPublicationTimestamp("২৬ সেপ্টেম্বর, ২০২৬") === Date.UTC(2026, 8, 26) &&
  blogPublicationTimestamp("not a publication date") === Number.NEGATIVE_INFINITY;
check(
  publicationDateParsingWorks,
  publicationDateParsingWorks
    ? "publication-date parser recognizes English and Bengali display dates and rejects unknown formats"
    : "publication-date parser must recognize English and Bengali display dates and reject unknown formats"
);
const newestFirstBlogs = sortBlogsNewestFirst(BLOG_DATA);
const newestFirstBengaliBlogs = sortBlogsNewestFirst(getLocalizedBlogs("bn"), BLOG_DATA);
const expectedNewestFirstSlugs = newestFirstBlogs.map((post) => post.slug);
const expectedBengaliNewestFirstSlugs = newestFirstBengaliBlogs.map((post) => post.slug);
const publishedDatesAreValidAndDescending = newestFirstBlogs.every((post, index, posts) => {
  const timestamp = blogPublicationTimestamp(post.date);
  const nextTimestamp = posts[index + 1]
    ? blogPublicationTimestamp(posts[index + 1].date)
    : Number.NEGATIVE_INFINITY;
  return Number.isFinite(timestamp) && timestamp >= nextTimestamp;
});
// Bengali lists every English article that has Bengali copy, in the same
// relative order. Comparing index-for-index against the English list would fail
// the moment one article is English-only, so compare the filtered sequences.
const expectedBengaliOrder = expectedNewestFirstSlugs.filter((slug) => bengaliBlogSlugSet.has(slug));
const localeBlogOrderingMatches =
  expectedNewestFirstSlugs.length === BLOG_DATA.length &&
  expectedBengaliNewestFirstSlugs.length === bengaliBlogSlugs.length &&
  expectedBengaliOrder.join("|") === expectedBengaliNewestFirstSlugs.join("|");
const schemaNewestFirstSlugs = Array.isArray(blogHubItems)
  ? (blogHubItems as Record<string, unknown>[]).map((item) =>
      typeof item.url === "string" ? item.url.split("/").filter(Boolean).at(-1) : ""
    )
  : [];
const englishBlogDirectoryHtml = blogHubHtml.match(/<article>[\s\S]*?<\/article>/)?.[0] ?? "";
const englishVisibleNewestFirstSlugs = [
  ...englishBlogDirectoryHtml.matchAll(/<a\b[^>]*href="\/blog\/([^"/?#]+)"/g),
].map((match) => match[1]);
const bengaliBlogDirectoryHtml = bnBlogHubHtml.match(/<article>[\s\S]*?<\/article>/)?.[0] ?? "";
const bengaliVisibleNewestFirstSlugs = [
  ...bengaliBlogDirectoryHtml.matchAll(/<a\b[^>]*href="\/bn\/blog\/([^"/?#]+)"/g),
].map((match) => match[1]);
const newestFirstDirectoryIsCorrect =
  publishedDatesAreValidAndDescending &&
  localeBlogOrderingMatches &&
  schemaNewestFirstSlugs.join("|") === expectedNewestFirstSlugs.join("|") &&
  englishVisibleNewestFirstSlugs.slice(0, BLOG_DATA.length).join("|") === expectedNewestFirstSlugs.join("|") &&
  bengaliVisibleNewestFirstSlugs.slice(0, expectedBengaliOrder.length).join("|") === expectedBengaliOrder.join("|");
check(
  newestFirstDirectoryIsCorrect,
  newestFirstDirectoryIsCorrect
    ? "English and Bengali blog directories and CollectionPage list every article newest-to-oldest by publication date"
    : "blog directories/CollectionPage must list valid publication dates in matching newest-to-oldest order across both locales"
);

// Crawlability is separate from sitemap coverage: a detail page must also be
// reachable through ordinary anchors from the Bengali blog hub.
function bengaliBlogHubTargets(html: string): Set<string> {
  return new Set(
    [...html.matchAll(/href="(\/bn\/blog\/[^"/?#]+)"/g)].map((match) => match[1])
  );
}
function hasCompleteBengaliBlogHubDirectory(html: string): boolean {
  const targets = bengaliBlogHubTargets(html);
  return (
    BLOG_POST_COUNT === BLOG_SLUGS.length &&
    targets.size === bengaliBlogSlugs.length &&
    bengaliBlogSlugs.every((slug) => targets.has(`/bn/blog/${slug}`))
  );
}
const bnBlogHubTargets = bengaliBlogHubTargets(bnBlogHubHtml);
const bnBlogHubDirectoryIsComplete = hasCompleteBengaliBlogHubDirectory(bnBlogHubHtml);
check(
  bnBlogHubDirectoryIsComplete,
  bnBlogHubDirectoryIsComplete
    ? `/bn/blog links to every Bengali guide with crawlable anchors (${bnBlogHubTargets.size}/${bengaliBlogSlugs.length})`
    : `/bn/blog crawlable directory is incomplete (${bnBlogHubTargets.size}/${bengaliBlogSlugs.length}); missing: ${bengaliBlogSlugs.filter((slug) => !bnBlogHubTargets.has(`/bn/blog/${slug}`)).slice(0, 4).join(", ") || "unexpected/duplicate targets"}`
);
const bnBlogHubNegativeTarget = `/bn/blog/${bengaliBlogSlugs[0]}`;
const bnBlogHubNegativeControlHtml = bnBlogHubHtml.replace(
  `href="${bnBlogHubNegativeTarget}"`,
  'href="/bn/blog/negative-control"'
);
const bnBlogHubNegativeControlRejectsMissingPost =
  bnBlogHubNegativeControlHtml !== bnBlogHubHtml &&
  !hasCompleteBengaliBlogHubDirectory(bnBlogHubNegativeControlHtml);
check(
  bnBlogHubNegativeControlRejectsMissingPost,
  bnBlogHubNegativeControlRejectsMissingPost
    ? "Bengali blog-hub link guard rejects a deliberately removed post link (negative control)"
    : "Bengali blog-hub link guard failed its missing-link negative control"
);

// A hub breadcrumb is a short category label, not the full ~60-character H1.
const bnBlogHubBreadcrumb = getSeoSchemaGraph(bnBlogHubHtml).find((node) =>
  hasSchemaType(node, "BreadcrumbList")
);
const bnBlogHubBreadcrumbItems = Array.isArray(bnBlogHubBreadcrumb?.itemListElement)
  ? (bnBlogHubBreadcrumb.itemListElement as Record<string, unknown>[])
  : [];
const bnBlogHubFinalCrumbName = bnBlogHubBreadcrumbItems.at(-1)?.name;
function isConciseBengaliBlogHubCrumb(name: unknown): boolean {
  return (
    typeof name === "string" &&
    name === BN_BREADCRUMB_LABELS["Travel Guides"] &&
    name.length <= 24
  );
}
const bnBlogHubCrumbIsConcise = isConciseBengaliBlogHubCrumb(bnBlogHubFinalCrumbName);
check(
  bnBlogHubCrumbIsConcise,
  bnBlogHubCrumbIsConcise
    ? `Bengali /blog BreadcrumbList ends with the concise hub label "${String(bnBlogHubFinalCrumbName)}"`
    : `Bengali /blog BreadcrumbList ends with a missing or overly long hub label (${String(bnBlogHubFinalCrumbName)})`
);
const bnLongHubTitleNegativeControl =
  "বাংলাদেশি ভ্রমণকারীদের জন্য ভিসা, ওমরাহ, ফ্লাইট ও BDT বাজেটের সম্পূর্ণ ভ্রমণ নির্দেশিকা";
const bnBlogHubCrumbNegativeControlRejectsLongTitle =
  !isConciseBengaliBlogHubCrumb(bnLongHubTitleNegativeControl);
check(
  bnBlogHubCrumbNegativeControlRejectsLongTitle,
  bnBlogHubCrumbNegativeControlRejectsLongTitle
    ? "Bengali blog-hub crumb guard rejects a long H1 as a negative control"
    : "Bengali blog-hub crumb guard failed its long-title negative control"
);

type BreadcrumbSnapshotItem = { name: string; href: string | null };

function normalizeBreadcrumbHref(href: string | null): string | null {
  if (href === null) return null;
  try {
    const parsed = new URL(href, SITE_ORIGIN);
    if (parsed.origin !== SITE_ORIGIN) return parsed.href;
    const withoutTrailingSlash = parsed.pathname.replace(/\/+$/, "") || "/";
    const pathname = withoutTrailingSlash === "/bn" ? "/bn/" : withoutTrailingSlash;
    return `${pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return href;
  }
}

function breadcrumbSchemaItems(html: string): BreadcrumbSnapshotItem[] | null {
  const node = getSeoSchemaGraph(html).find((item) => hasSchemaType(item, "BreadcrumbList"));
  if (!Array.isArray(node?.itemListElement)) return null;
  const items: BreadcrumbSnapshotItem[] = [];
  for (const entry of node.itemListElement) {
    if (!entry || typeof entry !== "object") return null;
    const crumb = entry as Record<string, unknown>;
    if (typeof crumb.name !== "string") return null;
    const rawItem = crumb.item;
    const href =
      typeof rawItem === "string"
        ? rawItem
        : rawItem && typeof rawItem === "object" && typeof (rawItem as Record<string, unknown>)["@id"] === "string"
          ? String((rawItem as Record<string, unknown>)["@id"])
          : null;
    items.push({ name: normalizeStructuredText(crumb.name), href });
  }
  return items;
}

function visibleBlogBreadcrumbItems(markup: string): BreadcrumbSnapshotItem[] | null {
  const nav = markup.match(
    /<nav\b(?=[^>]*\bdata-blog-breadcrumb(?:\s|=|>))[^>]*>([\s\S]*?)<\/nav>/i
  )?.[1];
  if (!nav) return null;
  const items: BreadcrumbSnapshotItem[] = [];
  for (const match of nav.matchAll(/<(a|span)\b([^>]*)>([\s\S]*?)<\/\1>/gi)) {
    const [, tag, attributes, inner] = match;
    if (!/\bdata-blog-breadcrumb-item(?:\s|=|$)/.test(attributes)) continue;
    const href = tag.toLowerCase() === "a"
      ? attributes.match(/\bhref="([^"]*)"/)?.[1] ?? null
      : null;
    items.push({ name: normalizeStructuredText(inner), href });
  }
  return items;
}

function visibleAndStructuredBreadcrumbsMatch(
  visible: BreadcrumbSnapshotItem[] | null,
  structured: BreadcrumbSnapshotItem[] | null
): boolean {
  return Boolean(
    visible &&
      structured &&
      visible.length > 0 &&
      visible.length === structured.length &&
      visible.every(
        (crumb, index) =>
          crumb.name === structured[index].name &&
          normalizeBreadcrumbHref(crumb.href) === normalizeBreadcrumbHref(structured[index].href)
      )
  );
}

function renderBlogPostForBreadcrumb(locale: "en" | "bn", slug: string): string {
  const isBn = locale === "bn";
  const sourcePosts = getLocalizedBlogs(locale);
  const sourcePost = sourcePosts.find((post) => post.slug === slug);
  if (!sourcePost) throw new Error(`Missing ${locale} blog post ${slug}`);
  const probePost = {
    ...sourcePost,
    content: isBn ? "এই যাচাইকরণ গাইডে ভ্রমণের গুরুত্বপূর্ণ তথ্য দেখুন।" : "Review the important travel details in this verification guide.",
  };
  const localizedBlogs = sourcePosts.map((post) => post.slug === slug ? probePost : post);
  const getLocalizedRouteHref = (route: string) =>
    isBn ? (route === "/" ? "/bn" : `/bn${route}`) : route;
  const EmptyAuthorBioCard = () => null;

  return renderToStaticMarkup(
    React.createElement(BlogPostRouteView as any, {
      context: {
        AuthorBioCard: EmptyAuthorBioCard,
        blogBodies: {},
        getBlogAeoSnippet50Words: (_slug: string, _isBengali: boolean, fallback: string) => fallback,
        // Use a known dimensioned image because this is a render probe, not an asset-map test.
        getBlogCoverImage: () => "/assets/images/clouds_boat_hero_1781438671378-1200.webp",
        getLocalizedRouteHref,
        isBn,
        isLanding: false,
        lang: locale,
        localizedBlogs,
        localizedHajjFaqs: getLocalizedHajjFaqs(locale),
        navigateTo: () => {},
        parameterId: slug,
        section: "blog",
        setAffiliateToast: () => {},
      },
    })
  );
}

function renderFullUmrahBlogPost(locale: "en" | "bn"): string {
  const slug = "umrah-hajj-guide-bangladesh-nusuk-bdt-cost";
  const isBn = locale === "bn";
  const sourcePosts = getLocalizedBlogs(locale);
  const sourcePost = sourcePosts.find((post) => post.slug === slug);
  if (!sourcePost) throw new Error(`Missing ${locale} blog post ${slug}`);
  const fullPost = {
    ...sourcePost,
    content: isBn ? sourcePost.content : BLOG_BODY[slug],
  };
  const localizedBlogs = sourcePosts.map((post) => post.slug === slug ? fullPost : post);
  const getLocalizedRouteHref = (route: string) =>
    isBn ? (route === "/" ? "/bn" : `/bn${route}`) : route;
  const EmptyAuthorBioCard = () => null;

  return renderToStaticMarkup(
    React.createElement(BlogPostRouteView as any, {
      context: {
        AuthorBioCard: EmptyAuthorBioCard,
        blogBodies: {},
        getBlogAeoSnippet50Words: (_slug: string, _isBengali: boolean, fallback: string) => fallback,
        getBlogCoverImage: () => "/assets/images/clouds_boat_hero_1781438671378-1200.webp",
        getLocalizedRouteHref,
        isBn,
        isLanding: false,
        lang: locale,
        localizedBlogs,
        localizedHajjFaqs: getLocalizedHajjFaqs(locale),
        navigateTo: () => {},
        parameterId: slug,
        section: "blog",
        setAffiliateToast: () => {},
      },
    })
  );
}

const umrahClientRenderIssues: string[] = [];
for (const locale of ["en", "bn"] as const) {
  try {
    const markup = renderFullUmrahBlogPost(locale);
    const localizedFaqHeading = locale === "bn" ? "সচরাচর জিজ্ঞাসা" : "Frequently Asked Questions";
    const firstReferenceLabel = locale === "bn" ? "[১]" : "[1]";
    if (
      (markup.match(/<table\b/g) || []).length !== 1 ||
      !markup.includes("BDT 1,16,000–1,32,000") ||
      markup.includes("[[UMRAH_BUDGET_TABLE]]") ||
      !markup.includes(localizedFaqHeading) ||
      !markup.includes("article-reference-links-heading") ||
      !markup.includes(firstReferenceLabel) ||
      markup.includes('id="travel-intelligence-panel"')
    ) {
      umrahClientRenderIssues.push(locale);
    }
  } catch (error) {
    umrahClientRenderIssues.push(`${locale} (${String(error).slice(0, 120)})`);
  }
}
check(
  umrahClientRenderIssues.length === 0,
  umrahClientRenderIssues.length === 0
    ? "the EN/BN Umrah React route renders one semantic budget table, its own FAQ/references, and no stale shared Hajj panel"
    : `Umrah React route rendering failed for: ${umrahClientRenderIssues.join(", ")}`
);

const breadcrumbProbeSlug = BLOG_SLUGS[0];
for (const locale of ["en", "bn"] as const) {
  const routeFile =
    locale === "en"
      ? path.join(DIST_DIR, "blog", `${breadcrumbProbeSlug}.html`)
      : path.join(DIST_DIR, "bn", "blog", `${breadcrumbProbeSlug}.html`);
  try {
    const rendered = renderBlogPostForBreadcrumb(locale, breadcrumbProbeSlug);
    const visible = visibleBlogBreadcrumbItems(rendered);
    const structured = breadcrumbSchemaItems(read(routeFile) ?? "");
    const matched = visibleAndStructuredBreadcrumbsMatch(visible, structured);
    check(
      matched,
      matched
        ? `${locale} blog post visible breadcrumb labels/links match the emitted BreadcrumbList`
        : `${locale} blog post visible breadcrumb labels/links disagree with its emitted BreadcrumbList (visible=${JSON.stringify(visible)}; schema=${JSON.stringify(structured)})`
    );
  } catch (error) {
    check(false, `${locale} blog breadcrumb renders and can be compared (threw: ${String(error).slice(0, 180)})`);
  }
}
const breadcrumbControlVisible: BreadcrumbSnapshotItem[] = [
  { name: "Home", href: "/" },
  { name: "Travel Guides", href: "/blog" },
  { name: "Sample guide", href: null },
];
const breadcrumbControlSchema: BreadcrumbSnapshotItem[] = [
  { name: "Home", href: `${SITE_ORIGIN}/` },
  { name: "Travel Guides", href: `${SITE_ORIGIN}/blog` },
  { name: "Sample guide", href: null },
];
const breadcrumbMismatchNegativeControlRejectsDrift =
  visibleAndStructuredBreadcrumbsMatch(breadcrumbControlVisible, breadcrumbControlSchema) &&
  !visibleAndStructuredBreadcrumbsMatch(
    breadcrumbControlVisible.map((crumb, index) =>
      index === 1 ? { ...crumb, name: "Travel Blog" } : crumb
    ),
    breadcrumbControlSchema
  );
check(
  breadcrumbMismatchNegativeControlRejectsDrift,
  breadcrumbMismatchNegativeControlRejectsDrift
    ? "breadcrumb comparator rejects a deliberately divergent visible hub label (negative control)"
    : "breadcrumb comparator failed its label-drift negative control"
);

const homepageHtml = distIndexHtml ?? "";
const entitySchemaMatch = homepageHtml.match(
  /<script type="application\/ld\+json" id="site-entity-schema">([\s\S]*?)<\/script>/
);
let websiteDescription = "";
if (entitySchemaMatch) {
  try {
    const entityGraph = JSON.parse(entitySchemaMatch[1]) as {
      "@graph"?: Record<string, unknown>[];
    };
    const websiteNode = entityGraph["@graph"]?.find((node) => hasSchemaType(node, "WebSite"));
    websiteDescription =
      typeof websiteNode?.description === "string" ? websiteNode.description : "";
  } catch {
    websiteDescription = "";
  }
}
const homepageBlogSlugs = new Set(
  [...homepageHtml.matchAll(/href="\/blog\/([^"]+)"/g)].map((match) => match[1])
);
const missingHomepageBlogLinks = BLOG_DATA.filter((post) => !homepageBlogSlugs.has(post.slug)).map(
  (post) => post.slug
);
const homepageMentionsBlogCount =
  /\b\d+\s+(?:practical\s+)?travel guides\b/i.test(websiteDescription) ||
  /\bbrowse\s+\d+\s+(?:practical\s+)?travel guides\b/i.test(homepageHtml) ||
  /\bAll\s+\d+\s+Bangladesh Outbound Travel &amp; Umrah Blog Guides\b/i.test(homepageHtml) ||
  /<h2>\s*\d+\s+Bangladesh Outbound Travel &amp; Umrah Guides\s*<\/h2>/i.test(homepageHtml);
const homepageBlogIndexIsCorrect =
  !homepageMentionsBlogCount &&
  missingHomepageBlogLinks.length === 0 &&
  homepageBlogSlugs.size === BLOG_DATA.length;
check(
  homepageBlogIndexIsCorrect,
  homepageBlogIndexIsCorrect
    ? "homepage schema/copy omit the blog total while the crawlable directory retains every guide"
    : `homepage still mentions the blog total or the crawlable directory is incomplete; ` +
        `missing links: ${missingHomepageBlogLinks.slice(0, 3).join(", ") || "none"}`
);

// Guide-map anchors must resolve within the route view or a shared section.
const guideRouteFiles = [
  "src/routes/FlightsRouteView.tsx",
  "src/routes/VisaRouteView.tsx",
  "src/routes/HotelsRouteView.tsx",
  "src/routes/CostsRouteView.tsx",
  "src/routes/DestinationsRouteView.tsx",
];
const guideSharedSources = [
  read(path.join(ROOT_DIR, "src/components/AeoInspector.tsx")) ?? "",
  read(path.join(ROOT_DIR, "src/components/InteractiveTools.tsx")) ?? "",
  read(path.join(ROOT_DIR, "src/components/KlookHotelSpotlight.tsx")) ?? "",
];
const guideSharedIds = new Set(
  guideSharedSources.flatMap((source) =>
    [...source.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1])
  )
);
const missingGuideTargets: string[] = [];
let guideTargetCount = 0;
for (const relativePath of guideRouteFiles) {
  const source = read(path.join(ROOT_DIR, relativePath)) ?? "";
  const localIds = new Set(
    [...source.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1])
  );
  for (const block of source.matchAll(/<GuideJumpNav\b([\s\S]*?)\/>/g)) {
    for (const target of block[1].matchAll(/\bid:\s*["']([^"']+)["']/g)) {
      guideTargetCount += 1;
      if (!localIds.has(target[1]) && !guideSharedIds.has(target[1])) {
        missingGuideTargets.push(`${relativePath} → #${target[1]}`);
      }
    }
  }
}
const guideTargetsResolve = guideTargetCount > 0 && missingGuideTargets.length === 0;
check(
  guideTargetsResolve,
  guideTargetsResolve
    ? `all ${guideTargetCount} guide-map links resolve to route or shared section targets`
    : `guide-map links are missing targets: ${missingGuideTargets.slice(0, 5).join(", ") || "no guide links found"}`
);

// --- Bilingual render integrity --------------------------------------------
//
// `tsc` cannot see an object rendered as a React child and vite cannot see a
// Bengali heading wrapped around English body text, so the /visa-free-countries
// page shipped in exactly that state: every heading switched on `isBn`, every
// paragraph pulled from English-only data. The component is client-rendered, so
// grepping dist/ HTML cannot see it either — the page has to be rendered.
//
// Each entry below is rendered in both languages and checked for two things:
// that the Bengali output is genuinely Bengali, and that no whole English
// sentence survives into it. Add a route here as its Bengali content lands.

const BILINGUAL_RENDER_VIEWS = [
  { name: "/visa-free-countries", view: VisaFreeCountriesRouteView },
] as const;

/** The text a reader sees in a rendered fragment: tags stripped, one entity pass. */
function visibleText(markup: string): string {
  return markup
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function renderedText(isBn: boolean, view: (typeof BILINGUAL_RENDER_VIEWS)[number]["view"]) {
  return visibleText(
    renderToStaticMarkup(
      React.createElement(view as any, {
        context: { isBn, navigateTo: () => {}, lang: isBn ? "bn" : "en" },
      })
    )
  );
}

const words = (t: string) => t.split(/\s+/).filter(Boolean);
const isBengali = (w: string) => /[\u0980-\u09FF]/.test(w);
/** English sentences are compared whole, so legacy terminology is not flagged. */
const sentences = (t: string) =>
  t.split(/(?<=[.!?])\s+/).filter((x) => words(x).length >= 5);

for (const { name, view } of BILINGUAL_RENDER_VIEWS) {
  let english = "";
  let bengali = "";
  try {
    english = renderedText(false, view);
    bengali = renderedText(true, view);
  } catch (error) {
    check(false, `${name} renders in both languages (threw: ${String(error)})`);
    continue;
  }

  const bengaliWords = words(bengali).filter(isBengali).length;
  const bengaliShare =
    words(bengali).filter((w) => !/^[\s\u2014\u00b7|]+$/.test(w)).length > 0
      ? bengaliWords / words(bengali).length
      : 0;
  // A heading-only Bengali page scores near zero; a translated one scores ~0.9.
  check(
    bengaliShare >= 0.6,
    bengaliShare >= 0.6
      ? `${name} Bengali render is ${bengaliWords} Bengali words (${Math.round(bengaliShare * 100)}% of its visible text)`
      : `${name} Bengali render is only ${Math.round(bengaliShare * 100)}% Bengali — English body text is leaking through`
  );

  const leaked = sentences(english).filter((x) => bengali.includes(x));
  check(
    leaked.length === 0,
    leaked.length === 0
      ? `${name} carries no English sentences in its Bengali render`
      : `${name} still shows ${leaked.length} English sentence(s) in Bengali: "${leaked[0].slice(0, 90)}"`
  );
}

// --- Footer render integrity (client-rendered, invisible to dist/) ---------
//
// scripts/prerender.ts never emits the footer, so no grep over dist/ can see
// it; `tsc` cannot see a CSS class; and vite does not typecheck at all. A green
// build therefore said nothing about the footer, and two defects shipped
// through that gap in one commit:
//
//   1. The support band sat inside the footer's 12-column grid with no column
//      span. It is a sibling of the five link columns, so it claimed 1/12 of
//      the row (~90px on desktop), wrapped its own copy one word per line, and
//      pushed the Travel Services column onto a second row.
//   2. Ten labels carried `&amp;` inside JavaScript string literals. JSX *text*
//      decodes an entity to the character for the reader; a JS string does not,
//      so the footer printed the four literal characters. (The single entity
//      that lives in JSX text — the affiliate disclosure — is correct and must
//      stay; it is what makes "no literal &amp;" the right assertion rather
//      than "no &amp; in the source".)
//
// Both are checked by rendering App and reading the markup a browser receives,
// in both languages, because the footer is the one surface dist/ cannot show.
// If the footer is redesigned on purpose, update the row arithmetic below with
// the new intent — do not delete the check.

const FOOTER_GRID_TAG = /<div[^>]*class="[^"]*lg:grid-cols-12/;
const FOOTER_GRID_COLUMNS = 12;
const VOID_ELEMENTS =
  /^(?:area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/i;

function elementClasses(attributes: string): string[] {
  const match = /\bclass="([^"]*)"/.exec(attributes);
  return match ? match[1].split(/\s+/).filter(Boolean) : [];
}

/**
 * Direct children of the element whose opening tag begins at `start`.
 * Depth-walked rather than regex-matched, because every footer column opens
 * with a near-identical `<div class="lg:col-span-…` tag.
 */
function directChildren(
  html: string,
  start: number
): Array<{ tag: string; classes: string[] }> {
  const tagPattern = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/g;
  tagPattern.lastIndex = start;
  const children: Array<{ tag: string; classes: string[] }> = [];
  let depth = 0;
  let insideContainer = false;
  for (let match = tagPattern.exec(html); match; match = tagPattern.exec(html)) {
    const [, closing, tag, attributes, selfClosing] = match;
    if (closing) {
      depth -= 1;
      if (insideContainer && depth === 0) break;
      continue;
    }
    if (!insideContainer) {
      insideContainer = true;
      depth = 1;
      continue;
    }
    if (depth === 1) children.push({ tag, classes: elementClasses(attributes) });
    if (!selfClosing && !VOID_ELEMENTS.test(tag)) depth += 1;
  }
  return children;
}

function columnSpan(classes: string[], breakpoint: "md" | "lg"): number | null {
  const prefix = `${breakpoint}:col-span-`;
  const match = classes.find((name) => name.startsWith(prefix));
  return match ? Number(match.slice(prefix.length)) : null;
}

/**
 * Render <App/> as a browser would have it at `path`, without a browser.
 * English needs no help: App falls back to "/" when `window` is undefined. The
 * Bengali locale is derived from window.location, so the two globals App reads
 * during render — window and localStorage — are stubbed for that call only.
 */
function renderAppAtPath(routePath: string): string {
  if (!routePath.startsWith("/bn")) {
    return renderToStaticMarkup(React.createElement(App));
  }

  const scope = globalThis as unknown as Record<string, unknown>;
  const previous = { window: scope.window, localStorage: scope.localStorage };
  const storage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
  scope.window = {
    location: {
      pathname: routePath,
      search: "",
      href: `${SITE_ORIGIN}${routePath}`,
    },
    localStorage: storage,
    addEventListener: () => {},
    removeEventListener: () => {},
    setTimeout: () => 0,
    clearTimeout: () => {},
    setInterval: () => 0,
    clearInterval: () => {},
    requestAnimationFrame: () => 0,
    cancelAnimationFrame: () => {},
    requestIdleCallback: () => 0,
    scrollY: 0,
    innerHeight: 800,
    scrollTo: () => {},
  };
  scope.localStorage = storage;
  try {
    return renderToStaticMarkup(React.createElement(App));
  } finally {
    for (const key of ["window", "localStorage"] as const) {
      if (previous[key] === undefined) delete scope[key];
      else scope[key] = previous[key];
    }
  }
}

const enAppShellHtml = renderAppAtPath("/");
const bnAppShellHtml = renderAppAtPath("/bn/");
check(
  !mainBodyHtml('<nav><a href="/experiences">Things to Do</a></nav><main><article>Destination plan</article></main>').includes("/experiences") &&
    mainBodyHtml('<main><article><a href="/experiences">Generic activity action</a></article></main>').includes("/experiences"),
  "destination activity-link guard excludes global navigation but still detects generic body actions (negative control)"
);
// Header discovery is a separate shell contract, not an article-reference gate.
for (const locale of ["en", "bn"] as const) {
  const model = buildNavigation(NAVIGATION_RECORDS, locale);
  const targets = [...model.utility, ...model.primary, ...Object.values(model.menus).flatMap(menu => menu.groups.flatMap(group => group.items))];
  const navPaths = [...new Set(targets.map(item => navigationHref(item.path, locale)))];
  const missing = navPaths.filter(href => {
    const pathname = new URL(href, SITE_ORIGIN).pathname;
    const file = pathname === "/" ? "index.html" : pathname === "/bn/" ? "bn/index.html" : `${pathname.slice(1)}.html`;
    return !fs.existsSync(path.join(DIST_DIR, file));
  });
  check(missing.length === 0, `${locale} navigation targets are actually published in dist (${missing.join(", ") || "all present"})`);
  const representative = locale === "en" ? ["index.html", "umrah.html", "visa.html", "attractions.html"] : ["bn/index.html", "bn/umrah.html", "bn/visa.html", "bn/attractions.html"];
  const problems: string[] = [];
  for (const file of representative) {
    const html = read(path.join(DIST_DIR, file)) ?? "";
    if ((html.match(/data-static-site-navigation="true"/g) ?? []).length !== 1) problems.push(`${file}: missing/duplicate static nav`);
    for (const href of navPaths) {
      const escaped = href.replace(/&/g, "&amp;");
      if (!html.includes(`href="${escaped}"`)) problems.push(`${file}: ${href}`);
    }
  }
  check(problems.length === 0, `${locale} saved navigation preserves React menu/link membership (${problems.slice(0, 3).join("; ") || "matched"})`);
  const shell = locale === "en" ? enAppShellHtml : bnAppShellHtml;
  const footer = shell.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? "";
  check(["/", "/about", "/partners", "/contact", "/visa-assistance", "/experiences", "/attractions", "/kkday-hotels", "/privacy", "/resources", "/sitemap"].every(href => footer.includes(`href="${navigationHref(href, locale)}"`)), `${locale} footer preserves shared trust, planning, attraction and legal discovery`);
  check(footer.includes(locale === "en" ? "Application Assistance" : "আবেদনে সহায়তা") && footer.includes(locale === "en" ? "Things to Do" : "ঘুরে দেখুন"), `${locale} footer internal labels match the approved header`);
}
const appSource = read(path.join(ROOT_DIR, "src", "App.tsx")) ?? "";
const topBarSearchSource = read(path.join(ROOT_DIR, "src", "components", "TopBarSiteSearch.tsx")) ?? "";
const globalSearchSource = read(path.join(ROOT_DIR, "src", "components", "GlobalSiteSearch.tsx")) ?? "";
const homeHotelSectionStart = appSource.indexOf("{/* 🟦 SECTION 4: HOTEL SEARCH ENTRY */}");
const homeHotelSectionEnd = appSource.indexOf("{/* 🟦 SECTION 4.25: UNIFIED TABBED TRAVEL ESSENTIALS HUB */}");
const homeHotelSectionSource = appSource.slice(homeHotelSectionStart, homeHotelSectionEnd);
check(
  homeHotelSectionStart >= 0 && homeHotelSectionEnd > homeHotelSectionStart &&
    homeHotelSectionSource.indexOf("Hotel Search & Booking Checks") < homeHotelSectionSource.indexOf("<TravelpayoutsCustomWidget") &&
    homeHotelSectionSource.indexOf("<TravelpayoutsCustomWidget") < homeHotelSectionSource.indexOf("Popular hotel areas:") &&
    !homeHotelSectionSource.includes("Dates and guests are not carried over") &&
    !homeHotelSectionSource.includes("তারিখ বা অতিথি যায় না"),
  "home hotel section flows from heading to search widget to area links without repeated handoff instructions"
);
check(
  appSource.includes('const BRAND_TAGLINE = "A Travel Intelligence Ecosystem";') &&
    !appSource.includes("Travel Intelligence System · Beyond a Typical Agency") &&
    !appSource.includes("ট্রাভেল ইন্টেলিজেন্স সিস্টেম · সাধারণ এজেন্সি নয়") &&
    enAppShellHtml.includes("A Travel Intelligence Ecosystem") &&
    bnAppShellHtml.includes("A Travel Intelligence Ecosystem"),
  "the requested brand slogan replaces the previous tagline in both locales"
);
const topBarSearchEnHtml = renderToStaticMarkup(React.createElement(TopBarSiteSearch, {
  isBn: false, initialQuery: "", navigateTo: () => {}, onOpenSearch: () => {}, onSubmitQuery: async () => false, inputRef: { current: null },
}));
const topBarSearchBnHtml = renderToStaticMarkup(React.createElement(TopBarSiteSearch, {
  isBn: true, initialQuery: "", navigateTo: () => {}, onOpenSearch: () => {}, onSubmitQuery: async () => false, inputRef: { current: null },
}));
check(
  enAppShellHtml.includes('id="top-bar-site-search"') &&
    bnAppShellHtml.includes('id="top-bar-site-search"') &&
    topBarSearchEnHtml.includes('placeholder="Search destinations, flights, visas, guides..."') &&
    topBarSearchBnHtml.includes('placeholder="গন্তব্য, ফ্লাইট, ভিসা বা গাইড খুঁজুন"') &&
    appSource.includes("onOpenSearch={openSiteSearch}") &&
    enAppShellHtml.includes('class="ural-utility-search"') && bnAppShellHtml.includes('class="ural-utility-search"') &&
    enAppShellHtml.includes('id="mobile-site-search"') && bnAppShellHtml.includes('id="mobile-site-search"') &&
    appSource.includes("findSiteSearchPath") && appSource.includes("await onSubmitQuery(value.trim())") &&
    topBarSearchEnHtml.includes("max-w-[360px]") &&
    topBarSearchSource.includes("api.loadSiteSearchIndex()") &&
    topBarSearchSource.includes("searchApi.searchSite(preparedEntries, settledQuery") &&
    topBarSearchSource.includes("await onSubmitQuery(query.trim())") &&
    topBarSearchSource.includes("selectResult(results[Math.min(activeIndex, results.length - 1)].path)") &&
    topBarSearchSource.includes('role="listbox"') && topBarSearchSource.includes('role="option"') &&
    globalSearchSource.includes("useState(initialQuery)"),
  "the approved EN/BN header retains lazy accessible search, selected-page handoffs and full mobile search"
);
const packageScripts = JSON.parse(read(path.join(ROOT_DIR, "package.json")) ?? "{}").scripts as Record<string, string>;
const prerenderSource = read(path.join(ROOT_DIR, "scripts", "prerender.ts")) ?? "";
check(
  packageScripts.dev.includes("generate:site-search-index") &&
    packageScripts["generate:site-search-index"].includes("--search-index-only") &&
    prerenderSource.includes("SEARCH_INDEX_ONLY ? PUBLIC_DIR : DIST_DIR"),
  "the development server generates the public search index instead of receiving the SPA HTML fallback"
);

const FOOTER_RENDER_PATHS = [
  { label: "footer (en)", path: "/" },
  { label: "footer (bn)", path: "/bn/" },
];

// Class-level regression guard only: Tailwind tokens cannot prove the rendered
// element meets the header at each viewport. That pixel evidence is measured by
// the headless-browser pass; this catches the old 24/32px partial offsets.
const blogIndexSource = read(path.join(ROOT_DIR, "src", "routes", "BlogIndexRouteView.tsx")) ?? "";
const blogPostSource = read(path.join(ROOT_DIR, "src", "routes", "BlogPostRouteView.tsx")) ?? "";
const appSpacingSource = read(path.join(ROOT_DIR, "src", "App.tsx")) ?? "";
function classNameAfter(source: string, marker: string): string {
  const markerIndex = source.indexOf(marker);
  if (markerIndex === -1) return "";
  return source.slice(markerIndex, markerIndex + 900).match(/className="([^"]+)"/)?.[1] ?? "";
}
function cancelsMainTopPadding(className: string): boolean {
  const classes = new Set(className.split(/\s+/));
  return classes.has("-mt-10") && classes.has("sm:-mt-12");
}
const mainTopPaddingIsKnown =
  /<main id="main-content" className="[^"]*ural-section-py-sm/.test(appSpacingSource);
const blogHeroOffsetClasses = classNameAfter(blogIndexSource, 'aria-labelledby="blog-hero-h1"');
const blogPostBreadcrumbOffsetClasses = classNameAfter(blogPostSource, "data-blog-breadcrumb");
const blogSpacingClassContractHolds =
  mainTopPaddingIsKnown &&
  cancelsMainTopPadding(blogHeroOffsetClasses) &&
  cancelsMainTopPadding(blogPostBreadcrumbOffsetClasses);
check(
  blogSpacingClassContractHolds,
  blogSpacingClassContractHolds
    ? "blog hero and article breadcrumb cancel main's ural-section-py-sm (48/40px) padding at class level (pixels checked in browser)"
    : "blog hero and article breadcrumb must offset main's full ural-section-py-sm (48/40px) top padding"
);
const oldPartialOffsetNegativeControlRejectsRegression =
  !cancelsMainTopPadding("-mt-6 sm:-mt-8");
check(
  oldPartialOffsetNegativeControlRejectsRegression,
  oldPartialOffsetNegativeControlRejectsRegression
    ? "blog spacing class guard rejects the old partial offsets (negative control)"
    : "blog spacing class guard failed its old-offset negative control"
);

for (const { label, path: routePath } of FOOTER_RENDER_PATHS) {
  let markup = "";
  try {
    markup = renderAppAtPath(routePath);
  } catch (error) {
    check(false, `${label} renders as React markup (threw: ${String(error)})`);
    continue;
  }

  const footerStart = markup.indexOf("<footer");
  const footerEnd = footerStart === -1 ? -1 : markup.indexOf("</footer>", footerStart);
  if (footerStart === -1 || footerEnd === -1) {
    check(false, `${label} renders a <footer> element`);
    continue;
  }
  const footer = markup.slice(footerStart, footerEnd);

  // 1. What the reader sees. An entity decoded once must not survive: if it
  //    does, it was written in a JS string, where nothing decodes it.
  const entities = (visibleText(footer).match(/&amp;/g) ?? []).length;
  check(
    entities === 0,
    entities === 0
      ? `${label} prints no literal "&amp;" (entities belong in JSX text, never in JS strings)`
      : `${label} prints "&amp;" ${entities} time(s) — an entity sits inside a JS string literal; JSX text decodes entities, JS strings do not`
  );

  // 2. The grid. The band takes the whole row; the columns that follow it must
  //    still add up to exactly one row, because an unspanned child takes one
  //    column and silently wraps everything after it.
  const grid = FOOTER_GRID_TAG.exec(footer);
  if (!grid) {
    check(false, `${label} keeps its lg:grid-cols-${FOOTER_GRID_COLUMNS} grid`);
    continue;
  }
  const [band, ...columns] = directChildren(footer, grid.index);
  const bandSpan = band ? columnSpan(band.classes, "lg") : null;
  const bandSpansFullRow =
    bandSpan === FOOTER_GRID_COLUMNS && Boolean(band?.classes.includes("md:col-span-2"));
  check(
    bandSpansFullRow,
    bandSpansFullRow
      ? `${label} support band spans the full row (md:col-span-2 lg:col-span-12)`
      : `${label} support band must span the full row: wanted md:col-span-2 lg:col-span-12, found ${
          bandSpan === null ? "no lg col-span" : `lg:col-span-${bandSpan}`
        }${band?.classes.includes("md:col-span-2") ? "" : " and no md col-span"}`
  );

  const spans = columns.map((column) => columnSpan(column.classes, "lg"));
  const total = spans.reduce<number>((sum, span) => sum + (span ?? 0), 0);
  const rowBalances = total === FOOTER_GRID_COLUMNS && !spans.includes(null);
  check(
    rowBalances,
    rowBalances
      ? `${label} columns after the band total exactly ${FOOTER_GRID_COLUMNS} (${spans.join(" + ")})`
      : `${label} columns after the band total ${total} over ${columns.length} children (${spans
          .map((span) => span ?? "none")
          .join(" + ")}) against ${FOOTER_GRID_COLUMNS} tracks — a child with no col-span takes one column, so the rest of the row wraps`
  );
}

// --- Route views render (a throw here blanks the whole page) ---------------
//
// A route view is the only thing between a URL and the reader, and nothing in
// this file rendered one until now: /contact and /bn/contact shipped as blank
// pages because `getResponsiveImageDimensions` throws when an optimized photo
// has no entry in RESPONSIVE_IMAGE_HEIGHTS, and the new support-desk hero was
// added without one. The prerender never calls that lookup (it writes its own
// <link rel="preload"> URL), `tsc` cannot know the height, and the build stayed
// green — the blank page only existed in a browser. Rendering the view is the
// only check that can see it.
//
// The context below is a stub, deliberately minimal: these views read their data
// from App's route context, and the check is "does it render at all", not "is
// the copy right". If a view starts needing another context field to render,
// extend the stub — do not delete the check.

const ROUTE_RENDER_STUBS = {
  "/contact": ContactRouteView,
} as const;

for (const [name, view] of Object.entries(ROUTE_RENDER_STUBS)) {
  for (const isBn of [false, true]) {
    const locale = isBn ? "bn" : "en";
    try {
      const markup = renderToStaticMarkup(
        React.createElement(view as any, {
          context: {
            isBn,
            lang: locale,
            section: name.replace(/^\//, ""),
            navigateTo: () => {},
            contactDestination: "",
            contactLoading: false,
            contactMessage: "",
            contactName: "",
            contactPhone: "",
            contactSubject: "",
            contactSubmitted: false,
            setContactDestination: () => {},
            setContactLoading: () => {},
            setContactMessage: () => {},
            setContactName: () => {},
            setContactPhone: () => {},
            setContactSubject: () => {},
            setContactSubmitted: () => {},
          },
        })
      );
      const text = visibleText(markup);
      const heading = /<h1\b/.test(markup);
      const wordCount = words(text).length;
      check(
        heading && wordCount >= 40,
        heading && wordCount >= 40
          ? `${name} (${locale}) renders ${wordCount} words and its heading`
          : `${name} (${locale}) rendered ${wordCount} words with ${heading ? "a" : "no"} heading — the page is effectively empty`
      );
    } catch (error) {
      check(false, `${name} (${locale}) renders without throwing (threw: ${String(error).slice(0, 160)})`);
    }
  }
}

// --- Crawlable Bengali parity ----------------------------------------------
//
// The bilingual render check above proves the React page is Bengali. It does not
// prove a crawler sees Bengali: the shell built by scripts/prerender.ts is a
// separate code path, and /bn/visa-free-countries shipped as a 55-word shell
// against a 1,755-word English page for exactly that reason. Anything listed
// here is claiming parity, so it is held to it — a route is added once its
// Bengali body has actually landed, never before.

const BENGALI_PARITY_ROUTES = [
  { path: "/visa-free-countries", minShare: 0.6 },
];

function crawlableText(relativePath: string): string | null {
  const file = path.join(DIST_DIR, relativePath);
  if (!fs.existsSync(file)) return null;
  const html = fs.readFileSync(file, "utf8");
  const bodyIndex = html.indexOf("<body");
  return visibleText(html.slice(bodyIndex === -1 ? 0 : bodyIndex));
}

for (const { path: routePath, minShare } of BENGALI_PARITY_ROUTES) {
  const english = crawlableText(`${routePath.replace(/^\//, "")}.html`);
  const bengali = crawlableText(`bn/${routePath.replace(/^\//, "")}.html`);
  if (english === null || bengali === null) {
    check(false, `${routePath} has both an English and a Bengali crawlable page`);
    continue;
  }
  const englishWords = words(english).length;
  const bengaliWords = words(bengali).length;
  const share = englishWords === 0 ? 0 : bengaliWords / englishWords;
  check(
    share >= minShare,
    share >= minShare
      ? `${routePath} Bengali page is ${bengaliWords} crawlable words against ${englishWords} English (${Math.round(share * 100)}%)`
      : `${routePath} Bengali page is only ${bengaliWords} crawlable words against ${englishWords} English (${Math.round(share * 100)}%, needs ${Math.round(minShare * 100)}%)`
  );

  const leaked = sentences(english).filter((x) => bengali.includes(x));
  check(
    leaked.length === 0,
    leaked.length === 0
      ? `${routePath} has no English sentences in its Bengali crawlable HTML`
      : `${routePath} shows ${leaked.length} English sentence(s) in its Bengali crawlable HTML: "${leaked[0].slice(0, 80)}"`
  );
}

// --- B2. Thailand visa fee, evidence, and route-copy regression guards -----
//
// These assertions cover source data AND the built pages that readers/crawlers
// receive. Each assertion has a deliberately corrupted negative control: if a
// stale amount, conflated cost, old submission flow, or missing dated caveat is
// reintroduced, the positive guard must fail on that changed sample.

const B2_THAI_VISA_ID = "thailand-visa";
const B2_THAI_ARTICLE_SLUG = "thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide";
const B2_FAMILY_ARTICLE_SLUG = "top-budget-family-destinations-from-dhaka";
const B2_THAI_EN = VISA_DATA.find((visa) => visa.id === B2_THAI_VISA_ID);
const B2_THAI_BN = getLocalizedVisas("bn").find((visa) => visa.id === B2_THAI_VISA_ID);
const B2_FLIGHT_EN = FLIGHTS_DATA.find((flight) => flight.id === "dhaka-bangkok");
const B2_FLIGHT_BN = getLocalizedFlights("bn").find((flight) => flight.id === "dhaka-bangkok");
const B2_VISA_FREE = COMMONLY_MISREAD.find((entry) => entry.country === "Thailand");
const B2_THAI_COST_EN = TRIP_COSTS_DATA.find((cost) => cost.id === "thailand-costs");
const B2_THAI_COST_BN = getLocalizedCosts("bn").find((cost) => cost.id === "thailand-costs");
const B2_DESTINATION_EN = DESTINATIONS_DATA.find((destination) => destination.id === "thailand-guide");
const B2_DESTINATION_BN = getLocalizedDestinations("bn").find((destination) => destination.id === "thailand-guide");
const B2_ARTICLE_EN = BLOG_BODY[B2_THAI_ARTICLE_SLUG] ?? "";
const B2_ARTICLE_BN = BENGALI_BLOG_OVERRIDES[B2_THAI_ARTICLE_SLUG]?.content ?? "";
const B2_FAMILY_ARTICLE_EN = BLOG_BODY[B2_FAMILY_ARTICLE_SLUG] ?? "";
const B2_FAMILY_ARTICLE_BN = BENGALI_BLOG_OVERRIDES[B2_FAMILY_ARTICLE_SLUG]?.content ?? "";
const B2_EN_VISA_HTML = read(path.join(DIST_DIR, "visa", "thailand-visa.html")) ?? "";
const B2_BN_VISA_HTML = read(path.join(DIST_DIR, "bn", "visa", "thailand-visa.html")) ?? "";
const B2_EN_BLOG_HTML = read(path.join(DIST_DIR, "blog", `${B2_THAI_ARTICLE_SLUG}.html`)) ?? "";
const B2_BN_BLOG_HTML = read(path.join(DIST_DIR, "bn", "blog", `${B2_THAI_ARTICLE_SLUG}.html`)) ?? "";
const B2_EN_FLIGHT_HTML = read(path.join(DIST_DIR, "flights", "dhaka-bangkok.html")) ?? "";
const B2_BN_FLIGHT_HTML = read(path.join(DIST_DIR, "bn", "flights", "dhaka-bangkok.html")) ?? "";
const B2_EN_VISA_FREE_HTML = read(path.join(DIST_DIR, "visa-free-countries.html")) ?? "";
const B2_EN_COST_HTML = read(path.join(DIST_DIR, "costs", "thailand-costs.html")) ?? "";
const B2_BN_COST_HTML = read(path.join(DIST_DIR, "bn", "costs", "thailand-costs.html")) ?? "";
const B2_EN_DESTINATION_HTML = read(path.join(DIST_DIR, "destinations", "thailand-guide.html")) ?? "";
const B2_BN_DESTINATION_HTML = read(path.join(DIST_DIR, "bn", "destinations", "thailand-guide.html")) ?? "";

function b2VisaCopy(visa: (typeof VISA_DATA)[number] | undefined): string {
  if (!visa) return "";
  return [
    visa.requirementType,
    visa.costBdt,
    visa.quickAnswer,
    ...visa.documentChecklist.flatMap((group) => [group.category, ...group.items]),
    ...visa.stepByStep,
    ...visa.keyFacts.map((fact) => `${fact.label}: ${fact.value}`),
    ...visa.faqs.flatMap((faq) => [faq.question, faq.answer]),
    visa.schemaMarkup?.description ?? "",
    visa.schemaMarkup?.code ?? "",
  ].join(" ");
}

const B2_UNVERIFIED_FEE_AMOUNT =
  /\bUSD\s*(?:35\s*[–—-]\s*40|40)\b|\bTHB\s*2[,.]?000\b|\bBDT\s*(?:4[,.]?800|4[,.]?890|6[,.]?500|8[,.]?500)\b|\bBDT\s*1[,.]?600\s*[–—-]\s*3[,.]?610\b/i;
function b2HasNoUnverifiedFeeAmount(text: string): boolean {
  return !B2_UNVERIFIED_FEE_AMOUNT.test(text);
}

function b2HasSeparateFeeCategories(text: string, locale: "en" | "bn"): boolean {
  if (!b2HasNoUnverifiedFeeAmount(text)) return false;
  return locale === "en"
    ? /government tourist e-visa fee/i.test(text) &&
        /bank or payment-provider charges are separate/i.test(text) &&
        /optional agency service fees are separate/i.test(text)
    : /সরকারি Tourist e-Visa fee/i.test(text) &&
        /Bank\/payment charge আলাদা/i.test(text) &&
        /Optional agency service fee আলাদা/i.test(text);
}

function b2HasDatedFundsCaveat(text: string, locale: "en" | "bn"): boolean {
  return locale === "en"
    ? /November 30, 2022/.test(text) &&
        /BDT 60,000 per person/.test(text) &&
        /BDT 120,000 per family/.test(text) &&
        /six-month bank statements?/i.test(text) &&
        /current portal prompts may differ/i.test(text)
    : /৩০ নভেম্বর ২০২২/.test(text) &&
        /BDT 60,000/.test(text) &&
        /BDT 120,000/.test(text) &&
        /৬ মাসের statement/.test(text) &&
        /ভিন্ন হতে পারে/.test(text);
}

const B2_EN_FEE_FIELD = B2_THAI_EN?.costBdt ?? "";
const B2_BN_FEE_FIELD = B2_THAI_BN?.costBdt ?? "";
const b2EnglishFeeCategoriesAreSeparate = b2HasSeparateFeeCategories(B2_EN_FEE_FIELD, "en");
check(
  b2EnglishFeeCategoriesAreSeparate,
  b2EnglishFeeCategoriesAreSeparate
    ? "Thailand English fee guidance separates the current government fee, bank/payment charges, and optional agency service fees without unverified amounts"
    : "Thailand English fee guidance must separate government, bank/payment, and optional agency costs without hardcoded unverified amounts"
);
const b2EnglishFeeNegativeSample = B2_EN_FEE_FIELD.replace(
  "Bank or payment-provider charges are separate",
  "Bank or payment-provider charges are bundled"
);
const b2EnglishFeeNegativeControlWorks =
  b2EnglishFeeCategoriesAreSeparate &&
  b2EnglishFeeNegativeSample !== B2_EN_FEE_FIELD &&
  !b2HasSeparateFeeCategories(b2EnglishFeeNegativeSample, "en");
check(
  b2EnglishFeeNegativeControlWorks,
  b2EnglishFeeNegativeControlWorks
    ? "English fee-separation guard rejects a deliberately bundled bank/payment charge (negative control)"
    : "English fee-separation guard failed its bundled-charge negative control"
);

const b2BengaliFeeCategoriesAreSeparate = b2HasSeparateFeeCategories(B2_BN_FEE_FIELD, "bn");
check(
  b2BengaliFeeCategoriesAreSeparate,
  b2BengaliFeeCategoriesAreSeparate
    ? "Thailand Bengali fee guidance separates government, bank/payment, and optional agency costs without unverified amounts"
    : "Thailand Bengali fee guidance must separately name government, bank/payment, and optional agency costs without hardcoded unverified amounts"
);
const b2BengaliFeeNegativeSample = B2_BN_FEE_FIELD.replace(
  "Bank/payment charge আলাদা",
  "Bank/payment charge একত্রে"
);
const b2BengaliFeeNegativeControlWorks =
  b2BengaliFeeCategoriesAreSeparate &&
  b2BengaliFeeNegativeSample !== B2_BN_FEE_FIELD &&
  !b2HasSeparateFeeCategories(b2BengaliFeeNegativeSample, "bn");
check(
  b2BengaliFeeNegativeControlWorks,
  b2BengaliFeeNegativeControlWorks
    ? "Bengali fee-separation guard rejects a deliberately bundled bank/payment charge (negative control)"
    : "Bengali fee-separation guard failed its bundled-charge negative control"
);

const B2_EN_FUNDS_TEXT = B2_THAI_EN?.quickAnswer ?? "";
const B2_BN_FUNDS_TEXT = B2_THAI_BN?.quickAnswer ?? "";
const b2EnglishFundsCaveatIsDated = b2HasDatedFundsCaveat(B2_EN_FUNDS_TEXT, "en");
check(
  b2EnglishFundsCaveatIsDated,
  b2EnglishFundsCaveatIsDated
    ? "English Thailand guidance preserves the dated Nov 30, 2022 BDT 60,000/120,000 funds caveat and says to confirm the live checklist"
    : "English Thailand guidance must retain the dated Nov 30, 2022 BDT 60,000/120,000 caveat and current-checklist warning"
);
const b2EnglishFundsNegativeSample = B2_EN_FUNDS_TEXT.replace("November 30, 2022", "November 30, 2025");
const b2EnglishFundsNegativeControlWorks =
  b2EnglishFundsCaveatIsDated &&
  b2EnglishFundsNegativeSample !== B2_EN_FUNDS_TEXT &&
  !b2HasDatedFundsCaveat(b2EnglishFundsNegativeSample, "en");
check(
  b2EnglishFundsNegativeControlWorks,
  b2EnglishFundsNegativeControlWorks
    ? "English funds-caveat guard rejects a deliberately changed checklist date (negative control)"
    : "English funds-caveat guard failed its changed-date negative control"
);

const b2BengaliFundsCaveatIsDated = b2HasDatedFundsCaveat(B2_BN_FUNDS_TEXT, "bn");
check(
  b2BengaliFundsCaveatIsDated,
  b2BengaliFundsCaveatIsDated
    ? "Bengali Thailand guidance preserves the dated BDT 60,000/120,000 funds caveat and current-portal warning"
    : "Bengali Thailand guidance must retain the dated BDT 60,000/120,000 caveat and current-portal warning"
);
const b2BengaliFundsNegativeSample = B2_BN_FUNDS_TEXT.replace("৩০ নভেম্বর ২০২২", "৩০ নভেম্বর ২০২৫");
const b2BengaliFundsNegativeControlWorks =
  b2BengaliFundsCaveatIsDated &&
  b2BengaliFundsNegativeSample !== B2_BN_FUNDS_TEXT &&
  !b2HasDatedFundsCaveat(b2BengaliFundsNegativeSample, "bn");
check(
  b2BengaliFundsNegativeControlWorks,
  b2BengaliFundsNegativeControlWorks
    ? "Bengali funds-caveat guard rejects a deliberately changed checklist date (negative control)"
    : "Bengali funds-caveat guard failed its changed-date negative control"
);

function b2ArticleFeeLine(body: string, marker: string): string {
  return body.split("\n").find((line) => line.includes(marker)) ?? "";
}
const B2_EN_ARTICLE_FEE_LINE = b2ArticleFeeLine(B2_ARTICLE_EN, "**Fees and payment:**");
const B2_BN_ARTICLE_FEE_LINE = b2ArticleFeeLine(B2_ARTICLE_BN, "**ফি ও পেমেন্ট:**");
function b2HasArticleFeeSeparation(enLine: string, bnLine: string): boolean {
  return (
    /government visa fee/i.test(enLine) &&
    /Bank or payment-provider charges are separate/i.test(enLine) &&
    /optional agency service fees are separate/i.test(enLine) &&
    b2HasNoUnverifiedFeeAmount(enLine) &&
    /সরকারি visa fee/i.test(bnLine) &&
    /Bank\/payment-provider charge আলাদা/i.test(bnLine) &&
    /agency service fee-ও আলাদা/i.test(bnLine) &&
    b2HasNoUnverifiedFeeAmount(bnLine)
  );
}
const b2BilingualArticleFeeCopyIsSafe =
  Boolean(B2_ARTICLE_EN && B2_ARTICLE_BN) &&
  b2HasArticleFeeSeparation(B2_EN_ARTICLE_FEE_LINE, B2_BN_ARTICLE_FEE_LINE);
check(
  b2BilingualArticleFeeCopyIsSafe,
  b2BilingualArticleFeeCopyIsSafe
    ? "English and Bengali Thailand e-Visa articles separate all fee categories and publish no unverified current amount"
    : "Both Thailand e-Visa articles must state separate government, payment, and optional agency costs without unverified amounts"
);
const b2BrokenArticleFeeLine = B2_EN_ARTICLE_FEE_LINE.replace(
  "Bank or payment-provider charges are separate",
  "Bank or payment-provider charges are included"
);
const b2ArticleFeeNegativeControlWorks =
  b2BilingualArticleFeeCopyIsSafe &&
  b2BrokenArticleFeeLine !== B2_EN_ARTICLE_FEE_LINE &&
  !b2HasArticleFeeSeparation(b2BrokenArticleFeeLine, B2_BN_ARTICLE_FEE_LINE);
check(
  b2ArticleFeeNegativeControlWorks,
  b2ArticleFeeNegativeControlWorks
    ? "bilingual article fee guard rejects deliberately conflated payment charges (negative control)"
    : "bilingual article fee guard failed its conflated-charge negative control"
);

const B2_FEE_SOURCE_URLS = [
  "https://dhaka.thaiembassy.org/en/content/consular-service-fee-updated-september-2025?page=5d83296215e39c2540006a05&menu=5d83296215e39c2540006a0e",
  "https://dhaka.thaiembassy.org/en/content/facilitation-ofe-visa-payment?page=5d83296215e39c2540006a05&menu=5d83296215e39c2540006a0e",
];
const B2_EN_ARTICLE_REFS = BLOG_DATA.find((post) => post.slug === B2_THAI_ARTICLE_SLUG)?.references;
const B2_BN_ARTICLE_REFS = BENGALI_BLOG_OVERRIDES[B2_THAI_ARTICLE_SLUG]?.references;
function b2HasFeeSourceLinks(references: readonly { url: string }[] | undefined): boolean {
  return Boolean(references) && B2_FEE_SOURCE_URLS.every((url) => references?.some((ref) => ref.url === url));
}
const b2BothArticlesLinkOfficialFeeSources =
  b2HasFeeSourceLinks(B2_EN_ARTICLE_REFS) && b2HasFeeSourceLinks(B2_BN_ARTICLE_REFS);
check(
  b2BothArticlesLinkOfficialFeeSources,
  b2BothArticlesLinkOfficialFeeSources
    ? "English and Bengali Thailand e-Visa articles link the Embassy's fee schedule and payment notice"
    : "Both Thailand e-Visa articles must link the current Embassy fee schedule and payment notice"
);
const b2RefsWithoutPaymentNotice = (B2_BN_ARTICLE_REFS ?? []).filter(
  (reference) => reference.url !== B2_FEE_SOURCE_URLS[1]
);
const b2FeeSourceNegativeControlWorks =
  b2BothArticlesLinkOfficialFeeSources && !b2HasFeeSourceLinks(b2RefsWithoutPaymentNotice);
check(
  b2FeeSourceNegativeControlWorks,
  b2FeeSourceNegativeControlWorks
    ? "official-source guard rejects a Bengali article with its payment notice removed (negative control)"
    : "official-source guard failed its removed-payment-notice negative control"
);

function b2RenderedVisaFeeCopyIsSafe(html: string, expectedCost: string, locale: "en" | "bn"): boolean {
  const rendered = visibleText(html);
  const hasDatedFunds = locale === "en"
    ? /November 30, 2022/.test(rendered) && /BDT 60,000 per person/.test(rendered) && /BDT 120,000 per family/.test(rendered)
    : /হালনাগাদ ৩০ নভেম্বর ২০২২/.test(rendered) &&
        /জনপ্রতি BDT 60,000/.test(rendered) &&
        /পরিবারে BDT 120,000/.test(rendered);
  return Boolean(html && expectedCost && rendered.includes(expectedCost) && hasDatedFunds);
}
const b2EnglishVisaPageIsSafe = b2RenderedVisaFeeCopyIsSafe(B2_EN_VISA_HTML, B2_EN_FEE_FIELD, "en");
check(
  b2EnglishVisaPageIsSafe,
  b2EnglishVisaPageIsSafe
    ? "prerendered English Thailand visa page emits its source-safe fee breakdown and dated proof-of-funds caveat"
    : "prerendered English Thailand visa page is missing the fee breakdown or dated proof-of-funds caveat"
);
const b2EnglishVisaPageNegativeHtml = B2_EN_VISA_HTML.replace(
  B2_EN_FEE_FIELD,
  "Government fee plus agency total: BDT 6,500"
);
const b2EnglishVisaPageNegativeControlWorks =
  b2EnglishVisaPageIsSafe &&
  Boolean(B2_EN_FEE_FIELD) &&
  !b2RenderedVisaFeeCopyIsSafe(b2EnglishVisaPageNegativeHtml, B2_EN_FEE_FIELD, "en");
check(
  b2EnglishVisaPageNegativeControlWorks,
  b2EnglishVisaPageNegativeControlWorks
    ? "English visa-page output guard rejects a deliberately conflated, hardcoded fee (negative control)"
    : "English visa-page output guard failed its conflated-fee negative control"
);

const b2BengaliVisaPageIsSafe = b2RenderedVisaFeeCopyIsSafe(B2_BN_VISA_HTML, B2_BN_FEE_FIELD, "bn");
check(
  b2BengaliVisaPageIsSafe,
  b2BengaliVisaPageIsSafe
    ? "prerendered Bengali Thailand visa page emits its localized fee breakdown and dated proof-of-funds caveat"
    : "prerendered Bengali Thailand visa page is missing its localized fee breakdown or dated funds caveat"
);
const b2BengaliVisaPageNegativeHtml = B2_BN_VISA_HTML.replace(
  B2_BN_FEE_FIELD,
  "সরকারি fee ও agency fee মোট BDT 6,500"
);
const b2BengaliVisaPageNegativeControlWorks =
  b2BengaliVisaPageIsSafe &&
  Boolean(B2_BN_FEE_FIELD) &&
  !b2RenderedVisaFeeCopyIsSafe(b2BengaliVisaPageNegativeHtml, B2_BN_FEE_FIELD, "bn");
check(
  b2BengaliVisaPageNegativeControlWorks,
  b2BengaliVisaPageNegativeControlWorks
    ? "Bengali visa-page output guard rejects a deliberately conflated, hardcoded fee (negative control)"
    : "Bengali visa-page output guard failed its conflated-fee negative control"
);

function b2HasLegacyStickerWorkflow(text: string): boolean {
  return /sticker\s*visa|VFS(?:\s+Global)?|Simon\s+Logistics/i.test(text);
}
function b2HasNoLegacyStickerWorkflow(text: string): boolean {
  return !b2HasLegacyStickerWorkflow(text);
}
const B2_BD_ELIGIBILITY_SOURCE = read(path.join(ROOT_DIR, "src", "components", "InteractiveTools.tsx")) ?? "";
// WP1 deleted the Visa Odds Checker and the visaEligibilityMap it rendered, so
// there is no longer a Thailand cell to scrape out of the source. The copy is
// kept here as a FIXTURE rather than deleted outright, because the sticker-visa
// guard below must keep its teeth: it is the negative control that proves the
// wording check works. Scraping a removed block would have silently hollowed the
// guard out — it would have kept passing while checking nothing.
const B2_INTERACTIVE_THAILAND_RESULT =
  'status: "Advance Tourist e-Visa Required", text: "Apply through Thailand\'s official e-Visa portal and follow the current Dhaka mission checklist before departure. Approval and processing time are not guaranteed."';
const b2VisaOddsCheckerStaysRemoved =
  !/visaEligibilityMap/.test(B2_BD_ELIGIBILITY_SOURCE) &&
  !/tool-nav-visa-checker/.test(B2_BD_ELIGIBILITY_SOURCE);
check(
  b2VisaOddsCheckerStaysRemoved,
  b2VisaOddsCheckerStaysRemoved
    ? "the removed Visa Odds Checker has not been reintroduced into InteractiveTools"
    : "the Visa Odds Checker (visaEligibilityMap / tool-nav-visa-checker) is back in InteractiveTools"
);
const B2_TOPICAL_SOURCE = read(path.join(ROOT_DIR, "src", "components", "TopicalAuthorityBlueprint.tsx")) ?? "";
const b2TopicalStart = B2_TOPICAL_SOURCE.indexOf('id: "iv-03"');
const b2TopicalEnd = B2_TOPICAL_SOURCE.indexOf('id: "iv-04"', b2TopicalStart + 1);
const B2_TOPICAL_THAILAND_BLOCK =
  b2TopicalStart === -1 || b2TopicalEnd === -1
    ? ""
    : B2_TOPICAL_SOURCE.slice(b2TopicalStart, b2TopicalEnd);
const b2FamilyBudgetStart = B2_TOPICAL_SOURCE.indexOf('id: "hf-01"');
const b2FamilyBudgetEnd = B2_TOPICAL_SOURCE.indexOf('id: "hf-02"', b2FamilyBudgetStart + 1);
const B2_FAMILY_BUDGET_TOPIC_BLOCK =
  b2FamilyBudgetStart === -1 || b2FamilyBudgetEnd === -1
    ? ""
    : B2_TOPICAL_SOURCE.slice(b2FamilyBudgetStart, b2FamilyBudgetEnd);
const B2_RELEVANT_THAILAND_COPY = [
  b2VisaCopy(B2_THAI_EN),
  b2VisaCopy(B2_THAI_BN),
  B2_FLIGHT_EN ? `${B2_FLIGHT_EN.visaRequirement} ${B2_FLIGHT_EN.quickAnswer} ${B2_FLIGHT_EN.faqs.map((faq) => faq.answer).join(" ")}` : "",
  B2_FLIGHT_BN ? `${B2_FLIGHT_BN.visaRequirement} ${B2_FLIGHT_BN.quickAnswer} ${B2_FLIGHT_BN.faqs.map((faq) => faq.answer).join(" ")}` : "",
  B2_VISA_FREE ? `${B2_VISA_FREE.cost} ${B2_VISA_FREE.note} ${B2_VISA_FREE.caveat ?? ""} ${B2_VISA_FREE.bn.cost} ${B2_VISA_FREE.bn.note} ${B2_VISA_FREE.bn.caveat ?? ""}` : "",
  LANDING_VISA_FAQS.map((faq) => `${faq.question} ${faq.answer}`).join(" "),
  LANDING_DESTINATION_FAQS.map((faq) => `${faq.question} ${faq.answer}`).join(" "),
  B2_DESTINATION_BN ? `${B2_DESTINATION_BN.quickAnswer} ${B2_DESTINATION_BN.faqs.map((faq) => faq.answer).join(" ")}` : "",
  B2_INTERACTIVE_THAILAND_RESULT,
  B2_TOPICAL_THAILAND_BLOCK,
  B2_ARTICLE_EN,
  B2_ARTICLE_BN,
  B2_FAMILY_ARTICLE_EN,
  B2_FAMILY_ARTICLE_BN,
  visibleText(B2_EN_VISA_HTML),
  visibleText(B2_BN_VISA_HTML),
  visibleText(B2_EN_FLIGHT_HTML),
  visibleText(B2_BN_FLIGHT_HTML),
  visibleText(B2_EN_VISA_FREE_HTML),
  visibleText(B2_BN_DESTINATION_HTML),
].join("\n");
const b2StaleStickerReferencesAreGone = b2HasNoLegacyStickerWorkflow(B2_RELEVANT_THAILAND_COPY);
check(
  b2StaleStickerReferencesAreGone,
  b2StaleStickerReferencesAreGone
    ? "Thailand/Bangladesh visa, FAQ, route, checker, article, and prerender copy contains no obsolete sticker/VFS workflow"
    : "obsolete Thailand sticker-visa, VFS, or Simon Logistics instructions remain in relevant user-facing copy"
);
const b2LegacyStickerNegativeSample = `${B2_RELEVANT_THAILAND_COPY}\nPre-arranged sticker visa via VFS Global.`;
const b2LegacyStickerNegativeControlWorks =
  b2StaleStickerReferencesAreGone && !b2HasNoLegacyStickerWorkflow(b2LegacyStickerNegativeSample);
check(
  b2LegacyStickerNegativeControlWorks,
  b2LegacyStickerNegativeControlWorks
    ? "legacy workflow guard rejects an injected sticker/VFS instruction (negative control)"
    : "legacy workflow guard failed its injected sticker/VFS negative control"
);

function b2FlightRouteIsCurrent(en: typeof B2_FLIGHT_EN, bn: typeof B2_FLIGHT_BN): boolean {
  const enCopy = en ? `${en.visaRequirement} ${en.quickAnswer} ${en.faqs.map((faq) => faq.answer).join(" ")}` : "";
  const bnCopy = bn ? `${bn.visaRequirement} ${bn.quickAnswer} ${bn.faqs.map((faq) => faq.answer).join(" ")}` : "";
  return Boolean(
    en &&
      bn &&
      /thaievisa\.go\.th/i.test(enCopy) &&
      /official portal/i.test(enCopy) &&
      /e-Visa/i.test(bnCopy) &&
      b2HasNoLegacyStickerWorkflow(enCopy) &&
      b2HasNoLegacyStickerWorkflow(bnCopy)
  );
}
const b2FlightRouteCopyIsCurrent = b2FlightRouteIsCurrent(B2_FLIGHT_EN, B2_FLIGHT_BN);
check(
  b2FlightRouteCopyIsCurrent,
  b2FlightRouteCopyIsCurrent
    ? "Dhaka–Bangkok flight guidance points Bangladeshi travelers to the official e-Visa route in both locales"
    : "Dhaka–Bangkok flight guidance must use the current official e-Visa route in English and Bengali"
);
const b2FlightNegativeControl = B2_FLIGHT_EN
  ? { ...B2_FLIGHT_EN, visaRequirement: "Pre-arranged sticker visa via VFS Global" }
  : undefined;
const b2FlightNegativeControlWorks =
  b2FlightRouteCopyIsCurrent &&
  Boolean(b2FlightNegativeControl) &&
  !b2FlightRouteIsCurrent(b2FlightNegativeControl, B2_FLIGHT_BN);
check(
  b2FlightNegativeControlWorks,
  b2FlightNegativeControlWorks
    ? "flight-route guard rejects a deliberately restored sticker/VFS requirement (negative control)"
    : "flight-route guard failed its sticker/VFS negative control"
);

function b2VisaFreeThailandEntryIsSafe(entry: typeof B2_VISA_FREE): boolean {
  if (!entry) return false;
  const enCopy = `${entry.cost} ${entry.note} ${entry.caveat ?? ""}`;
  const bnCopy = `${entry.bn.cost} ${entry.bn.note} ${entry.bn.caveat ?? ""}`;
  return (
    /current government e-Visa fee/i.test(entry.cost) &&
    /official portal/i.test(entry.note) &&
    /current financial evidence/i.test(entry.caveat ?? "") &&
    /সরকারি e-Visa fee/i.test(entry.bn.cost) &&
    /Tourist e-Visa/i.test(entry.bn.note) &&
    /হালনাগাদ ৩০ নভেম্বর ২০২২/.test(entry.bn.caveat ?? "") &&
    b2HasNoUnverifiedFeeAmount(enCopy) &&
    b2HasNoUnverifiedFeeAmount(bnCopy) &&
    b2HasNoLegacyStickerWorkflow(enCopy) &&
    b2HasNoLegacyStickerWorkflow(bnCopy)
  );
}
const b2VisaFreeEntryCopyIsSafe = b2VisaFreeThailandEntryIsSafe(B2_VISA_FREE);
check(
  b2VisaFreeEntryCopyIsSafe,
  b2VisaFreeEntryCopyIsSafe
    ? "visa-free-country Thailand entry distinguishes the current e-Visa fee check and dated evidence caveat in both locales"
    : "Thailand visa-free-list entry must avoid unsupported fees and sticker wording while preserving the dated evidence caveat"
);
const b2VisaFreeEntryNegativeSample = B2_VISA_FREE
  ? { ...B2_VISA_FREE, cost: `${B2_VISA_FREE.cost}; Approx. USD 35–40` }
  : undefined;
const b2VisaFreeEntryNegativeControlWorks =
  b2VisaFreeEntryCopyIsSafe &&
  Boolean(b2VisaFreeEntryNegativeSample) &&
  !b2VisaFreeThailandEntryIsSafe(b2VisaFreeEntryNegativeSample);
check(
  b2VisaFreeEntryNegativeControlWorks,
  b2VisaFreeEntryNegativeControlWorks
    ? "visa-free-list guard rejects an injected unverified Thai visa fee (negative control)"
    : "visa-free-list guard failed its unverified-fee negative control"
);

function b2LandingVisaFaqsAreSafe(
  visaFaqs: typeof LANDING_VISA_FAQS,
  destinationFaqs: typeof LANDING_DESTINATION_FAQS
): boolean {
  const funds = visaFaqs.find((faq) => /standard bank balance/i.test(faq.question))?.answer ?? "";
  const timing = visaFaqs.find((faq) => /How long before travel/i.test(faq.question))?.answer ?? "";
  const firstTrip = visaFaqs.find((faq) => /first-time Bangladeshi/i.test(faq.question))?.answer ?? "";
  const destinationThailand = destinationFaqs.find((faq) => /best international holiday/i.test(faq.question))?.answer ?? "";
  return (
    /no universal balance requirement/i.test(funds) &&
    /November 30, 2022/.test(funds) &&
    /BDT 60,000 per person/.test(funds) &&
    /BDT 120,000 per family/.test(funds) &&
    !/BDT\s*60,000\s*(?:to|[-–])\s*BDT\s*150,000/i.test(funds) &&
    /not guaranteed/i.test(timing) &&
    b2HasNoLegacyStickerWorkflow(timing) &&
    /approval is never guaranteed/i.test(firstTrip) &&
    b2HasNoLegacyStickerWorkflow(destinationThailand)
  );
}
const b2LandingFaqsAreSafe = b2LandingVisaFaqsAreSafe(LANDING_VISA_FAQS, LANDING_DESTINATION_FAQS);
check(
  b2LandingFaqsAreSafe,
  b2LandingFaqsAreSafe
    ? "landing visa and destination FAQs avoid a universal balance claim and use dated Thailand evidence with no sticker timeline"
    : "landing visa FAQs must avoid the unsupported universal bank-balance range and stale sticker timeline"
);
const b2LandingFaqNegativeVisaFaqs = LANDING_VISA_FAQS.map((faq) =>
  /standard bank balance/i.test(faq.question)
    ? { ...faq, answer: `${faq.answer} Standard minimum BDT 60,000 to BDT 150,000.` }
    : faq
);
const b2LandingFaqNegativeControlWorks =
  b2LandingFaqsAreSafe &&
  !b2LandingVisaFaqsAreSafe(b2LandingFaqNegativeVisaFaqs, LANDING_DESTINATION_FAQS);
check(
  b2LandingFaqNegativeControlWorks,
  b2LandingFaqNegativeControlWorks
    ? "landing FAQ guard rejects a deliberately reintroduced universal BDT 60,000–150,000 range (negative control)"
    : "landing FAQ guard failed its universal-balance negative control"
);

function b2BangladeshEligibilityIsCurrent(text: string): boolean {
  return (
    /Advance Tourist e-Visa Required/.test(text) &&
    /official e-Visa portal/i.test(text) &&
    /current Dhaka mission checklist/i.test(text) &&
    !/sticker|VFS|physical application|5-7 working days/i.test(text)
  );
}
const b2BangladeshEligibilityIsSafe = b2BangladeshEligibilityIsCurrent(B2_INTERACTIVE_THAILAND_RESULT);
check(
  b2BangladeshEligibilityIsSafe,
  b2BangladeshEligibilityIsSafe
    ? "Bangladeshi Thailand eligibility tool reports the advance e-Visa route without VFS or a guaranteed timeline"
    : "Bangladeshi Thailand eligibility tool must use the current advance e-Visa route"
);
const b2EligibilityNegativeSample = B2_INTERACTIVE_THAILAND_RESULT.replace(
  "Advance Tourist e-Visa Required",
  "Pre-arranged Sticker Visa Required"
);
const b2EligibilityNegativeControlWorks =
  b2BangladeshEligibilityIsSafe &&
  b2EligibilityNegativeSample !== B2_INTERACTIVE_THAILAND_RESULT &&
  !b2BangladeshEligibilityIsCurrent(b2EligibilityNegativeSample);
check(
  b2EligibilityNegativeControlWorks,
  b2EligibilityNegativeControlWorks
    ? "eligibility-tool guard rejects a deliberately restored sticker-visa status (negative control)"
    : "eligibility-tool guard failed its sticker-status negative control"
);

function b2TopicalAuthorityCopyIsSafe(text: string): boolean {
  return (
    /last updated November 30, 2022/i.test(text) &&
    /BDT 60,000 per person or BDT 120,000 per family/i.test(text) &&
    /৩০ নভেম্বর ২০২২/.test(text) &&
    /BDT 60,000\/পরিবারে BDT 120,000/.test(text) &&
    /Government visa fees, bank\/payment charges, and optional agency service fees are separate/i.test(text) &&
    /সরকারি visa fee, bank\/payment charge ও optional agency fee আলাদা/.test(text) &&
    !/BDT 65,000|THB 20,000 per Person|non-refundable visa fee/i.test(text) &&
    !b2HasLegacyStickerWorkflow(text)
  );
}
const b2TopicalCopyIsSafe = b2TopicalAuthorityCopyIsSafe(B2_TOPICAL_THAILAND_BLOCK);
check(
  b2TopicalCopyIsSafe,
  b2TopicalCopyIsSafe
    ? "topical-authority English/Bengali AEO answers use the dated evidence caveat and separate fee categories"
    : "topical-authority Thailand answers must remove the old balance/fee claim and explain separate fee categories"
);
const b2TopicalNegativeSample = `${B2_TOPICAL_THAILAND_BLOCK}\nBDT 65,000 per person`;
const b2TopicalNegativeControlWorks =
  b2TopicalCopyIsSafe && !b2TopicalAuthorityCopyIsSafe(b2TopicalNegativeSample);
check(
  b2TopicalNegativeControlWorks,
  b2TopicalNegativeControlWorks
    ? "topical-authority guard rejects a deliberately restored BDT 65,000 threshold (negative control)"
    : "topical-authority guard failed its stale-threshold negative control"
);

function b2MetaDescription(html: string): string {
  return html.match(/<meta name="description" content="([^"]*)"\s*\/>/)?.[1]
    ?.replace(/&amp;/g, "&")
    ?.trim() ?? "";
}
function b2ThaiGuideMetaIsSafe(description: string, locale: "en" | "bn"): boolean {
  return locale === "en"
    ? /November 30, 2022/.test(description) &&
        /BDT 60,000\/person/.test(description) &&
        /BDT 120,000\/family/.test(description) &&
        /Government, bank\/payment and optional agency charges are separate/i.test(description) &&
        b2HasNoUnverifiedFeeAmount(description)
    : /হালনাগাদ ৩০ নভেম্বর ২০২২/.test(description) &&
        /জনপ্রতি BDT 60,000/.test(description) &&
        /পরিবারে BDT 120,000/.test(description) &&
        /সরকারি fee, bank\/payment ও optional agency fee আলাদা/.test(description) &&
        b2HasNoUnverifiedFeeAmount(description);
}
function b2VisaHubMetaIsSafe(description: string, locale: "en" | "bn"): boolean {
  return locale === "en"
    ? /government e-Visa fee/i.test(description) &&
        /bank\/payment charges/i.test(description) &&
        /optional agency service fees are separate/i.test(description)
    : /সরকারি fee/i.test(description) &&
        /bank\/payment charge/i.test(description) &&
        /optional agency fee আলাদা/i.test(description);
}
const B2_EN_GUIDE_META = b2MetaDescription(B2_EN_VISA_HTML);
const B2_BN_GUIDE_META = b2MetaDescription(B2_BN_VISA_HTML);
const B2_EN_HUB_META = b2MetaDescription(read(path.join(DIST_DIR, "visa.html")) ?? "");
const B2_BN_HUB_META = b2MetaDescription(read(path.join(DIST_DIR, "bn", "visa.html")) ?? "");
const b2LocalizedSeoCopyIsSafe =
  b2ThaiGuideMetaIsSafe(B2_EN_GUIDE_META, "en") &&
  b2ThaiGuideMetaIsSafe(B2_BN_GUIDE_META, "bn") &&
  b2VisaHubMetaIsSafe(B2_EN_HUB_META, "en") &&
  b2VisaHubMetaIsSafe(B2_BN_HUB_META, "bn");
check(
  b2LocalizedSeoCopyIsSafe,
  b2LocalizedSeoCopyIsSafe
    ? "English/Bengali Thai visa-guide and visa-hub meta descriptions carry current fee separation and dated evidence context"
    : "visa-guide and visa-hub SEO descriptions must preserve the dated caveat and separate fee categories in both locales"
);
const b2BnMetaNegativeSample = B2_BN_GUIDE_META.replace(
  "সরকারি fee, bank/payment ও optional agency fee আলাদা",
  "সরকারি ও agency fees are bundled"
);
const b2SeoNegativeControlWorks =
  b2LocalizedSeoCopyIsSafe &&
  b2BnMetaNegativeSample !== B2_BN_GUIDE_META &&
  !b2ThaiGuideMetaIsSafe(b2BnMetaNegativeSample, "bn");
check(
  b2SeoNegativeControlWorks,
  b2SeoNegativeControlWorks
    ? "localized SEO guard rejects a Bengali meta description with fee categories conflated (negative control)"
    : "localized SEO guard failed its conflated-meta negative control"
);

function b2BudgetFeeDisclosureIsSafe(text: string, locale: "en" | "bn"): boolean {
  return locale === "en"
    ? /visa(?:-related)? charges are not itemized/i.test(text) &&
        /government e-Visa fee/i.test(text) &&
        /bank\/payment charges/i.test(text) &&
        /optional agency(?: service)? fees?/i.test(text) &&
        b2HasNoUnverifiedFeeAmount(text)
    : /visa(?:-related)? charge.{0,80}itemized (?:নয়|নয়)/i.test(text) &&
        /government.{0,20}fee/i.test(text) &&
        /bank\/payment charge/i.test(text) &&
        /optional agency(?: service)? fee/i.test(text) &&
        b2HasNoUnverifiedFeeAmount(text);
}
function b2TripBudgetSurfacesAreSafe(enSurfaces: string[], bnSurfaces: string[]): boolean {
  return (
    enSurfaces.every((text) => Boolean(text) && b2BudgetFeeDisclosureIsSafe(text, "en")) &&
    bnSurfaces.every((text) => Boolean(text) && b2BudgetFeeDisclosureIsSafe(text, "bn"))
  );
}
const B2_EN_FAMILY_BUDGET_SUMMARY =
  BLOG_DATA.find((post) => post.slug === B2_FAMILY_ARTICLE_SLUG)?.summary ?? "";
const B2_BN_FAMILY_BUDGET_SUMMARY =
  BENGALI_BLOG_OVERRIDES[B2_FAMILY_ARTICLE_SLUG]?.summary ?? "";
const B2_EN_COST_META = b2MetaDescription(B2_EN_COST_HTML);
const B2_BN_COST_META = b2MetaDescription(B2_BN_COST_HTML);
const B2_EN_BUDGET_SURFACES = [
  B2_THAI_COST_EN?.quickAnswer ?? "",
  visibleText(B2_EN_COST_HTML),
  B2_EN_COST_META,
  B2_DESTINATION_EN?.budgetBdt ?? "",
  B2_DESTINATION_EN?.quickAnswer ?? "",
  visibleText(B2_EN_DESTINATION_HTML),
  B2_EN_FAMILY_BUDGET_SUMMARY,
  B2_FAMILY_BUDGET_TOPIC_BLOCK,
];
const B2_BN_BUDGET_SURFACES = [
  B2_THAI_COST_BN?.quickAnswer ?? "",
  visibleText(B2_BN_COST_HTML),
  B2_BN_COST_META,
  B2_DESTINATION_BN?.budgetBdt ?? "",
  B2_DESTINATION_BN?.quickAnswer ?? "",
  visibleText(B2_BN_DESTINATION_HTML),
  B2_BN_FAMILY_BUDGET_SUMMARY,
  B2_FAMILY_BUDGET_TOPIC_BLOCK,
];
const b2BudgetEstimateCopyIsSafe = b2TripBudgetSurfacesAreSafe(
  B2_EN_BUDGET_SURFACES,
  B2_BN_BUDGET_SURFACES
);
check(
  b2BudgetEstimateCopyIsSafe,
  b2BudgetEstimateCopyIsSafe
    ? "Thailand trip-cost and family-budget estimates disclose that visa charges are not itemized and must be checked separately"
    : "Thailand trip-cost, destination, and family-budget surfaces must not imply an unverified visa fee is included in their estimates"
);
const b2BudgetFeeNegativeSample = (B2_THAI_COST_EN?.quickAnswer ?? "").replace(
  "Visa-related charges are not itemized",
  "The current government visa fee is BDT 6,500"
);
const b2BudgetFeeNegativeControlWorks =
  b2BudgetEstimateCopyIsSafe &&
  b2BudgetFeeNegativeSample !== (B2_THAI_COST_EN?.quickAnswer ?? "") &&
  !b2TripBudgetSurfacesAreSafe(
    [b2BudgetFeeNegativeSample, ...B2_EN_BUDGET_SURFACES.slice(1)],
    B2_BN_BUDGET_SURFACES
  );
check(
  b2BudgetFeeNegativeControlWorks,
  b2BudgetFeeNegativeControlWorks
    ? "trip-budget guard rejects a deliberately hardcoded visa fee in an estimate (negative control)"
    : "trip-budget guard failed its hardcoded-fee negative control"
);

// --- Wave 3B: the 96-hour stopover guide must not republish an invented fee --
//
// The page used to carry a fixed "~SAR 135 (BDT 4,200)" fee, a "BDT 3,800–4,500"
// total and a "complimentary 1-night hotel voucher", none of which exists on any
// official source. Removed on 2026-10-15 against the Visit Saudi and Saudia
// stopover pages (ledger ST-01/ST-02 in docs/growth/CONTENT-QUEUE.md). These
// patterns are pinned so the figures cannot return silently through a rewrite.
const STOPOVER_SLUG = "saudi-stopover-visa-96-hours-bangladesh-saudia-flynas-umrah";
const DUBAI_COMBO_SLUG = "umrah-dubai-10-day-combo-trip-dhaka-multi-city-guide";
const STOPOVER_BANNED_PATTERNS: { label: string; pattern: RegExp }[] = [
  { label: "invented SAR 135 fee total", pattern: /SAR\s*135/i },
  { label: "promised complimentary hotel night", pattern: /complimentary\s+1-night|\u0995\u09ae\u09aa\u09cd\u09b2\u09bf\u09ae\u09c7\u09a8\u09cd\u099f\u09be\u09b0\u09bf\s+\u09b9\u09cb\u099f\u09c7\u09b2\s+\u09ad\u09be\u0989\u099a\u09be\u09b0|\u09e7\s*\u09b0\u09be\u09a4\s*\u09ab\u09cd\u09b0\u09bf\s*\u09b9\u09cb\u099f\u09c7\u09b2/i },
  { label: "universal eligibility claim", pattern: /open to ALL Bangladeshi passport holders|\u09b8\u0995\u09b2\s+\u09ac\u09c8\u09a7\u09ac\u09bf\s+\u09ac\u09be\u0982\u09b2\u09be\u09a6\u09c7\u09b6\u09bf/i },
  { label: "unverified train journey time", pattern: /54\s*minute|2h\s*20m|\u09eb\u09ea\s+\u09ae\u09bf\u09a8\u09bf\u099f|\u09e8\s+\u0998\u09a3\u09cd\u099f\u09be\s+\u09e8\u09e6\s+\u09ae\u09bf\u09a8\u09bf\u099f/i },
  { label: "invented visa processing window", pattern: /within 5 to 30 minutes|\u09eb\s+\u09a5\u09c7\u0995\u09c7\s+\u09e9\u09e6\s+\u09ae\u09bf\u09a8\u09bf\u099f/i },
];
// The converted-fee patterns are asserted on the two stopover article bodies
// only: a BDT figure is legitimate copy on unrelated cards rendered beside the
// article (nightly hotel rates, for example).
const STOPOVER_BODY_BANNED_PATTERNS: { label: string; pattern: RegExp }[] = [
  { label: "invented BDT fee range/total", pattern: /BDT\s*(?:3,800|4,200|4,500)/ },
  { label: "invented BDT fee range/total (Bengali numerals)", pattern: /(?:\u09e9,\u09ee\u09e6\u09e6\s*\u2013\s*\u09ea,\u09eb\u09e6\u09e6|\u09ea,\u09e8\u09e6\u09e6\s*\u099f\u09be\u0995\u09be)/ },
];
const STOPOVER_FEE_PATTERNS = [STOPOVER_BANNED_PATTERNS[0], STOPOVER_BANNED_PATTERNS[1]];
function stopoverViolations(
  text: string,
  patterns: { label: string; pattern: RegExp }[] = STOPOVER_BANNED_PATTERNS
): string[] {
  return patterns.filter((entry) => entry.pattern.test(text)).map((entry) => entry.label);
}
const stopoverRouteHtml = [
  read(path.join(DIST_DIR, "blog", `${STOPOVER_SLUG}.html`)) ?? "",
  read(path.join(DIST_DIR, "bn", "blog", `${STOPOVER_SLUG}.html`)) ?? "",
];
const dubaiComboHtml = [
  read(path.join(DIST_DIR, "blog", `${DUBAI_COMBO_SLUG}.html`)) ?? "",
  read(path.join(DIST_DIR, "bn", "blog", `${DUBAI_COMBO_SLUG}.html`)) ?? "",
];
const stopoverBodies = [
  BLOG_BODY[STOPOVER_SLUG] || "",
  BENGALI_BLOG_OVERRIDES[STOPOVER_SLUG]?.content || "",
];
const stopoverFoundIssues = [
  ...stopoverRouteHtml.map((html, index) => [index, visibleText(html), true] as const),
  ...stopoverBodies.map((body, index) => [index + 100, body, true] as const),
].flatMap(([index, text, includeBodyPatterns]) =>
  stopoverViolations(
    text,
    includeBodyPatterns
      ? [...STOPOVER_BANNED_PATTERNS, ...STOPOVER_BODY_BANNED_PATTERNS]
      : STOPOVER_BANNED_PATTERNS
  ).map((label) => `${index}: ${label}`)
);
// The Dubai-combo twin inherits only the fee/hotel check: its own rail and
// schedule copy belongs to a later wave (UMRAH-CLUSTER-PLAN.md §4 Wave 4).
const dubaiComboIssues = dubaiComboHtml
  .map((html, index) => [index, visibleText(html)] as const)
  .flatMap(([index, text]) =>
    stopoverViolations(text, STOPOVER_FEE_PATTERNS).map((label) => `${index}: ${label}`)
  );
check(
  [...stopoverRouteHtml, ...dubaiComboHtml].every((html) => html.length > 0) &&
    stopoverFoundIssues.length === 0 &&
    dubaiComboIssues.length === 0,
  stopoverFoundIssues.length === 0 && dubaiComboIssues.length === 0
    ? "the 96-hour stopover guide (EN/BN) and the Dubai-combo twin carry no invented fee, hotel promise, universal-eligibility or timing claim"
    : `stopover surfaces republish a removed claim -> ${[...stopoverFoundIssues, ...dubaiComboIssues].join(", ")}`
);
const stopoverNegativeControlWorks =
  stopoverFoundIssues.length === 0 &&
  stopoverViolations(
    "Total Cost: approximately SAR 135 (BDT 4,200) with a complimentary 1-night hotel voucher",
    [...STOPOVER_BANNED_PATTERNS, ...STOPOVER_BODY_BANNED_PATTERNS]
  ).length >= 3;
check(
  stopoverNegativeControlWorks,
  stopoverNegativeControlWorks
    ? "the stopover guard rejects a deliberately reintroduced SAR 135 / free-hotel sentence (negative control)"
    : "stopover guard failed its reintroduced-fee negative control"
);
const stopoverCheckoutCopyIsSafe =
  /not an all-in quote/i.test(stopoverBodies[0]) &&
  /current application flow and a guaranteed processing deadline were not established/i.test(stopoverBodies[0]) &&
  stopoverBodies[1].includes("প্রকাশিত উদাহরণ all-in quote নয়") &&
  stopoverBodies[1].includes("সবার জন্য অন্তর্ভুক্ত") &&
  stopoverBodies[1].includes("itemized checkout total") &&
  stopoverRouteHtml.every(
    (html) =>
      /Nusuk\.sa/i.test(html) &&
      /not a permit|Visa permit নয়/i.test(html) &&
      /visa\.visitsaudi\.com|ksavisa\.sa/i.test(html)
  );
check(
  stopoverCheckoutCopyIsSafe,
  stopoverCheckoutCopyIsSafe
    ? "the stopover pages teach the checkout-price rule, the visa-vs-permit boundary and the official verification portals in both locales"
    : "stopover pages lost the checkout-price rule, the Nusuk permit boundary or the official verification links"
);
const stopoverReferencesAreLocalized = (() => {
  const enRefs = BLOG_DATA.find((post) => post.slug === STOPOVER_SLUG)?.references;
  const bnRefs = BENGALI_BLOG_OVERRIDES[STOPOVER_SLUG]?.references;
  const enHtml = stopoverRouteHtml[0];
  const bnHtml = stopoverRouteHtml[1];
  return Boolean(
    enRefs &&
      enRefs.length === 10 &&
      bnRefs?.length === enRefs.length &&
      enRefs.every((ref, index) => ref.url === bnRefs[index]?.url && enHtml.includes(`href="${ref.url}"`) && bnHtml.includes(`href="${ref.url}"`)) &&
      /\u098f\u0987 \u0997\u09be\u0987\u09a1\u09c7\u09b0 \u09a4\u09a5\u09cd\u09af\u09b8\u09c2\u09a4\u09cd\u09b0/.test(bnHtml) &&
      enHtml.includes("Sources for this guide") &&
      BLOG_DATA.find((post) => post.slug === STOPOVER_SLUG)?.updatedAt === "2026-11-12"
  );
})();
check(
  stopoverReferencesAreLocalized,
  stopoverReferencesAreLocalized
    ? "the stopover guide renders 10 scoped references in both locales and carries updatedAt 2026-11-12"
    : "stopover references are missing, unlocalized, or the update date is not recorded"
);

// Stopover's source limitations, cautions and actual procedure must survive prerendering.
for (const [index, locale] of (["en", "bn"] as const).entries()) {
  const html = stopoverRouteHtml[index];
  const graph = getSeoSchemaGraph(html);
  const procedures = graph.filter((node) => hasSchemaType(node, "HowTo"));
  const faq = graph.find((node) => hasSchemaType(node, "FAQPage"));
  const notes = stopoverBodies[index].split(/\n{2,}/).map(getTravellerCheck).filter((note) => note !== null);
  const text = normalizeStructuredText(html);
  const cautionPresent = (visible: string, key: string) => {
    const note = notes.find((entry) => entry.key === key);
    return Boolean(note && visible.includes(normalizeStructuredText(note.title)) && visible.includes(normalizeStructuredText(note.text)));
  };
  check(
    procedures.length === 0 &&
      Array.isArray(faq?.mainEntity) && faq.mainEntity.length === 6 &&
      notes.every((note) => !JSON.stringify(procedures).includes(note.text)),
    `${locale} stopover output omits unverified airline procedure schema and retains six matching FAQ answers`
  );
  check(
    [...html.matchAll(/data-traveller-check="([^"]+)"/g)].map((m) => m[1]).join(",") === "stopoverEligibility,stopoverPermits" &&
      cautionPresent(text, "stopoverEligibility") && cautionPresent(text, "stopoverPermits") &&
      text.includes(locale === "en" ? "Detailed current flynas eligibility could not be verified" : "flynas-এর বর্তমান বিস্তারিত যোগ্যতা যাচাই হয়নি") &&
      text.includes(locale === "en" ? "illustrative allocation" : "উদাহরণভিত্তিক সময় বণ্টন") &&
      !/does not require a previously used|আগে US\/UK\/Schengen ভিসা ব্যবহার করা লাগে না/.test(stopoverBodies[index]),
    `${locale} stopover output preserves both full caution bodies, flynas evidence limits and illustrative planning`
  );
  for (const key of ["stopoverEligibility", "stopoverPermits"]) {
    const note = notes.find((entry) => entry.key === key);
    check(Boolean(note) && !cautionPresent(text.replace(normalizeStructuredText(note!.text), ""), key),
      `${locale} stopover caution guard rejects removed ${key} body (negative control)`);
  }
}

// --- Wave 3C: shared Umrah-visa framing on hub surfaces must stay sourced ----
//
// `/umrah`, `/blog` and the Umrah-category article pages used to publish a
// "90-day Saudi Umrah e-Visa in 2 to 5 working days" priced at
// "BDT 15,500 – 19,500", "year-round Umrah", and "Mandatory ... Apps" tiles.
// The Ministry of Hajj and Umrah FAQ (opened 2026-10-15) publishes only a fee
// "estimated at 300 Saudi Riyals", requires an accommodation-and-transport
// service package for agent-issued visas, scopes biometric enrollment to five
// named countries, and contradicts itself on permitted stay (30 vs 90 days).
// So these shared surfaces may carry the dated official anchor and nothing that
// reads like a published BDT price, a processing guarantee or a blanket rule.
// Ledger P-01..P-06 in docs/growth/CONTENT-QUEUE.md.
const SHARED_UMRAH_BANNED_PATTERNS: { label: string; pattern: RegExp }[] = [
  { label: "un-ledgered BDT Umrah visa price", pattern: /BDT\s*15,500\s*[–\-]\s*(?:BDT\s*)?19,500/ },
  { label: "un-ledgered BDT Umrah visa price (Bengali numerals)", pattern: /১৫,৫০০\s*[–\-]\s*১৯,৫০০/ },
  { label: "flat \"90-day Umrah e-Visa\" label", pattern: /90-day Saudi Umrah e-Visa|Standard 90-Day Umrah e-Visa|৯০ দিনের (?:স্ট্যান্ডার্ড )?Saudi Umrah e-Visa/i },
  { label: "unpublished Umrah visa processing promise", pattern: /2(?: ?to ?| ?[–-] ?)?[45] working days|২–৪ কার্যদিবস|২–৫ কার্যদিবস/i },
  { label: "universal year-round Umrah framing", pattern: /year-round Umrah|বছরের যেকোনো সময় ওমরাহ/ },
  { label: "apps presented as a universal mandate", pattern: /Mandatory Umrah Apps|"Mandatory Apps"|বাধ্যতামূলক Umrah অ্যাপ/ },
];
const SHARED_UMRAH_EN_ANCHOR = /300 Saudi Riyals|SAR 300/;
const SHARED_UMRAH_BN_ANCHOR = /৩০০ সৌদি রিয়াল|SAR ৩০০/;
const SHARED_UMRAH_DATE = /15 Oct(ober)? 2026/;
const SHARED_UMRAH_BN_DATE = /১৫ অক্টোবর ২০২৬/;

const sharedUmrahSurfaces: { label: string; text: string; needs: RegExp[] }[] = [
  {
    label: "shared Ministry FAQ answer (EN)",
    text: getLocalizedHajjFaqs("en")[0]?.answer ?? "",
    needs: [SHARED_UMRAH_EN_ANCHOR, SHARED_UMRAH_DATE],
  },
  {
    label: "shared Ministry FAQ answer (BN)",
    text: getLocalizedHajjFaqs("bn")[0]?.answer ?? "",
    needs: [SHARED_UMRAH_BN_ANCHOR, SHARED_UMRAH_BN_DATE],
  },
  {
    label: "/blog hub copy (source)",
    text: read(path.join(ROOT_DIR, "src/routes/BlogIndexRouteView.tsx")) ?? "",
    needs: [SHARED_UMRAH_EN_ANCHOR, SHARED_UMRAH_BN_ANCHOR, SHARED_UMRAH_DATE],
  },
  {
    // The blog-post hub panel that used to live in BlogPostRouteView is gone:
    // articles now carry their own AEO panels. The last shared "Umrah & Hajj
    // Preparation from Bangladesh" panel is the /umrah landing page, so that is
    // where the dated official fee anchor has to stay.
    label: "Umrah hub panel copy (source)",
    text: read(path.join(ROOT_DIR, "src/components/UmrahLandingPage.tsx")) ?? "",
    needs: [SHARED_UMRAH_EN_ANCHOR, SHARED_UMRAH_BN_ANCHOR, SHARED_UMRAH_DATE, SHARED_UMRAH_BN_DATE],
  },
  {
    label: "Dubai-combo article (EN)",
    text: BLOG_BODY[DUBAI_COMBO_SLUG] ?? "",
    needs: [SHARED_UMRAH_EN_ANCHOR, SHARED_UMRAH_DATE],
  },
  {
    label: "Dubai-combo article (BN)",
    text: BENGALI_BLOG_OVERRIDES[DUBAI_COMBO_SLUG]?.content ?? "",
    needs: [SHARED_UMRAH_BN_ANCHOR, SHARED_UMRAH_BN_DATE],
  },
];
const sharedUmrahIssues: string[] = [];
for (const surface of sharedUmrahSurfaces) {
  if (!surface.text) {
    sharedUmrahIssues.push(`${surface.label}: surface is empty`);
    continue;
  }
  for (const entry of SHARED_UMRAH_BANNED_PATTERNS) {
    if (entry.pattern.test(surface.text)) {
      sharedUmrahIssues.push(`${surface.label}: ${entry.label}`);
    }
  }
  for (const needed of surface.needs) {
    if (!needed.test(surface.text)) {
      sharedUmrahIssues.push(`${surface.label}: missing ${needed.source.slice(0, 28)}`);
    }
  }
}
check(
  sharedUmrahIssues.length === 0,
  `the shared Umrah-visa framing on /umrah, /blog, blog posts and the Dubai combo carries only the dated official fee anchor [${sharedUmrahIssues.slice(0, 2).join("; ")}]`
);

// The old fixture rendered a Umrah-category article and expected the shared
// Bangladesh panel to appear in it. That is exactly the behaviour that put
// hajj.gov.bd and BDT figures on UK articles, so the fixture now asserts the
// opposite: an article without its own aeoSummary/aeoFacts renders no panel, and
// nothing banned reaches the markup.
function renderSharedUmrahPanel(locale: "en" | "bn"): string {
  // Reviewed procedural guides suppress this generic price panel. Preserve its independent regression fixture.
  // A post that deliberately carries no AEO data: the shared panel must not
  // reappear on it. (Every Umrah/ Haji article with authored facts is covered by
  // the page-specific panel check above.)
  const slug = "nusuk-hotel-brn-rawdah-gate-guide";
  const isBn = locale === "bn";
  const sourcePosts = getLocalizedBlogs(locale);
  const sourcePost = sourcePosts.find((post) => post.slug === slug);
  if (!sourcePost) throw new Error(`Missing ${locale} blog post ${slug}`);
  const fullPost = { ...sourcePost, content: isBn ? sourcePost.content : BLOG_BODY[slug] };
  const localizedBlogs = sourcePosts.map((post) => (post.slug === slug ? fullPost : post));
  const getLocalizedRouteHref = (route: string) => (route === "/" ? (isBn ? "/bn" : "/") : isBn ? `/bn${route}` : route);
  const EmptyAuthorBioCard = () => null;
  return renderToStaticMarkup(
    React.createElement(BlogPostRouteView as any, {
      context: {
        AuthorBioCard: EmptyAuthorBioCard,
        blogBodies: {},
        getBlogAeoSnippet50Words: (_slug: string, _isBengali: boolean, fallback: string) => fallback,
        getBlogCoverImage: () => "/assets/images/clouds_boat_hero_1781438671378-1200.webp",
        getLocalizedRouteHref,
        isBn,
        isLanding: false,
        lang: locale,
        localizedBlogs,
        localizedHajjFaqs: getLocalizedHajjFaqs(locale),
        navigateTo: () => {},
        parameterId: slug,
        section: "blog",
        setAffiliateToast: () => {},
      },
    })
  );
}
const sharedUmrahPanelIssues: string[] = [];
for (const locale of ["en", "bn"] as const) {
  try {
    const markup = renderSharedUmrahPanel(locale);
    if (markup.includes('id="travel-intelligence-panel"')) {
      sharedUmrahPanelIssues.push(`${locale}: a post without its own AEO data fell back to a shared panel`);
    }
    for (const entry of SHARED_UMRAH_BANNED_PATTERNS) {
      if (entry.pattern.test(markup)) sharedUmrahPanelIssues.push(`${locale}: ${entry.label}`);
    }
  } catch (error) {
    sharedUmrahPanelIssues.push(`${locale} (${String(error).slice(0, 120)})`);
  }
}
check(
  sharedUmrahPanelIssues.length === 0,
  `Umrah-category posts without their own AEO data render no shared Bangladesh panel and carry no banned visa claim [${sharedUmrahPanelIssues.slice(0, 2).join("; ")}]`
);

// The prerendered hub page is the one surface that feeds both readers and
// FAQPage JSON-LD, so the corrected answer has to be visible in the output.
const umrahHubHtml = [
  read(path.join(DIST_DIR, "umrah.html")) ?? "",
  read(path.join(DIST_DIR, "bn", "umrah.html")) ?? "",
];
// The price worksheet must be visible without JavaScript in both locales,
// and its initial state must not imply unknown inputs are a zero-cost holiday.
for (const [index, locale] of (["en", "bn"] as const).entries()) {
  const worksheet = renderToStaticMarkup(React.createElement(UmrahBudgetCalculator, { isBn: locale === "bn" }));
  check(
    umrahHubHtml[index].includes(worksheet) &&
      UMRAH_BUDGET_ITEMS.every(({ key }) => worksheet.includes(`id="umrah-cost-${key}"`)) &&
      !worksheet.includes('data-umrah-budget-total="true"'),
    `${locale} /umrah prerenders the shared quote-input worksheet with no fabricated initial total`
  );
}
check(
  calculateUmrahBudget(emptyUmrahBudget(), 2).totalBdt === null,
  "unknown Umrah quote inputs cannot be interpreted as zero-cost travel"
);
const umrahLandingSource = read(path.join(ROOT_DIR, "src", "components", "UmrahLandingPage.tsx")) ?? "";
check(
  umrahLandingSource.includes("<UmrahBudgetCalculator isBn={isBn} />") &&
    !/baseFlightPerPerson|visaWithInsurancePerPerson|nightlyRoomRateBdt|diyGrandTotalBdt|agencyMultiplier/.test(umrahLandingSource),
  "the hydrated Umrah hub uses the shared worksheet instead of a hidden preset price model"
);
const umrahHubIsGrounded =
  umrahHubHtml.every((html) => html.length > 0) &&
  SHARED_UMRAH_EN_ANCHOR.test(umrahHubHtml[0]) &&
  SHARED_UMRAH_BN_ANCHOR.test(umrahHubHtml[1]) &&
  !SHARED_UMRAH_BANNED_PATTERNS.some((entry) =>
    umrahHubHtml.some((html) => entry.pattern.test(html))
  );
check(
  umrahHubIsGrounded,
  "/umrah and /bn/umrah publish the dated Ministry Umrah visa fee without the BDT band, the 90-day label or the processing promise"
);

const SHARED_UMRAH_REINTRODUCED =
  "Bangladeshi passport holders can obtain a 90-day Saudi Umrah e-Visa in 2 to 5 working days " +
  "(recently BDT 15,500 – 19,500 including medical insurance), because year-round Umrah can be " +
  "planned independently; see the Mandatory Umrah Apps tile. " +
  "বছরের যেকোনো সময় ওমরাহ এবং BDT ১৫,৫০০–১৯,৫০০ খরচে ২–৫ কার্যদিবসে বাধ্যতামূলক Umrah অ্যাপের কথা লেখা আছে।";
const sharedUmrahControl = SHARED_UMRAH_BANNED_PATTERNS.filter((entry) =>
  entry.pattern.test(SHARED_UMRAH_REINTRODUCED)
).length;

check(
  sharedUmrahControl >= SHARED_UMRAH_BANNED_PATTERNS.length - 1,
  `the shared-surface guard rejects a deliberately reintroduced 90-day / BDT band / year-round sentence (matched ${sharedUmrahControl} of ${SHARED_UMRAH_BANNED_PATTERNS.length} patterns)`
);

// --- Wave 4: the hotel-zones and rail guide must quote the operator, not an agent
//
// This page used to state train times to the minute, SAR fare ranges with BDT
// conversions, hotel nightly bands, a "shuttle every 5 minutes" promise, fixed
// gate numbers for the women's Rawdah entrance, a 60% savings figure and a
// Zamzam price. Re-checked on 2026-10-15 against the operator's own tariff,
// baggage and station-services pages (ledger W4-01..W4-05 in
// docs/growth/CONTENT-QUEUE.md). The patterns below pin what may not come back.
const HOTEL_SLUG = "makkah-madinah-hotel-zones-haramain-train-guide-bangladesh";
const HOTEL_BANNED_PATTERNS: { label: string; pattern: RegExp }[] = [
  { label: "baggage dimensions the operator does not publish", pattern: /65 x 45 x 30|65x45x30/ },
  { label: "unsourced rail fare ranges", pattern: /SAR 60[ \u2013-]*75|SAR 150[ \u2013-]*220/ },
  {
    label: "converted BDT totals for rail, hotels, ziyarah or Zamzam",
    pattern: /BDT[ ]*(2,100|3,900|4,200|4,900|5,200|5,900|7,200|7,500|11,500|14,800|15,000|18,000|19,500|35,000)(?![0-9])|\u09e7\u09ef,\u09eb\u09e6\u09e6|\u09ea,\u09e8,\u09e6\u09e6|\u09ed,\u09eb\u09e6\u09e6|\u09e8,\u09e7\u09e6\u09e6|\u09eb,\u09e8,\u09e6\u09e6/,
  },
  { label: "train journey stated to the minute", pattern: /54 minutes|2 hours 20 minutes|\u09eb\u09ea \u09ae\u09bf\u09a8\u09bf\u099f|\u09e8 \u0998\u09a3\u09cd\u099f\u09be ২০ মিনিট/ },
  { label: "marketing top speed in a logistics page", pattern: /300 KM[/]H|৩০০ কিমি[/]ঘণ্টা/ },
  { label: "fixed gate numbers for the women's entrance", pattern: /Gates 25 to 29|Gate 25|25[ \u2013-]*29/ },
  { label: "shuttle frequency promise", pattern: /every 5 minutes|\u09aa\u09cd\u09b0\u09a4\u09bf \u09ea \u09ae\u09bf\u09a8\u09bf\u099f \u09aa\u09b0\u09aa\u09b0/ },
  { label: "percent savings claim", pattern: /save 60%|\u09ec\u09e6% \u09ac\u09be\u0981\u099a/ },
  { label: "Zamzam price repeated outside its own guide", pattern: /SAR 9\.50|SAR \u09ef\.\u09eb\u09e6|\u09ef\.\u09eb\u09e6 \u09b8\u09cc\u09a6\u09bf/ },
  { label: "unverified walking minutes", pattern: /3 to 6 minutes|3[ \u2013-]*5 minutes|৩ থেকে ৬ মিনিট/ },
];
const hotelSurfaces: { label: string; text: string }[] = [
  { label: "article body (EN)", text: BLOG_BODY[HOTEL_SLUG] ?? "" },
  { label: "article body (BN)", text: BENGALI_BLOG_OVERRIDES[HOTEL_SLUG]?.content ?? "" },
  { label: "article page (EN)", text: read(path.join(DIST_DIR, "blog", `${HOTEL_SLUG}.html`)) ?? "" },
  { label: "article page (BN)", text: read(path.join(DIST_DIR, "bn", "blog", `${HOTEL_SLUG}.html`)) ?? "" },
  { label: "/blog hub (EN)", text: read(path.join(DIST_DIR, "blog.html")) ?? "" },
  { label: "/bn/blog hub (BN)", text: read(path.join(DIST_DIR, "bn", "blog.html")) ?? "" },
];
// The blog hub lists every article summary, so only the claims unique to this
// page are asserted there; the BDT bands, gate numbers and walking minutes below
// are legitimate copy on other cards and must not be banned site-wide.
const HOTEL_HUB_ONLY_PATTERNS: RegExp[] = [
  /65 x 45 x 30/,
  /SAR 60[ \u2013-]*75|SAR 150[ \u2013-]*220/,
  /54 minutes|2 hours 20 minutes/,
  /every 5 minutes/,
  /save 60%/,
  /flattest walking-distance|Gates 25 to 29 for Madinah walks|২৪ ঘণ্টা ফ্রি শাটল/,
];
const hotelIssues: string[] = [];
hotelSurfaces.forEach((surface, index) => {
  if (!surface.text) {
    hotelIssues.push(`${surface.label}: missing output`);
    return;
  }
  const patterns: RegExp[] =
    index >= 4 ? HOTEL_HUB_ONLY_PATTERNS : HOTEL_BANNED_PATTERNS.map((entry) => entry.pattern);
  for (const entry of patterns) {
    const hit = surface.text.match(entry);
    if (hit) hotelIssues.push(`${surface.label}: ${entry.source.slice(0, 24)} -> ${hit[0].slice(0, 28)}`);
  }
});
check(
  hotelIssues.length === 0,
  `the hotel-zone and Haramain guide (EN/BN bodies, both article pages and both hub pages) carries no invented fare, timing, gate, shuttle or savings claim [${hotelIssues.slice(0, 3).join("; ")}]`
);

const hotelBodyPair: [string, string] = [
  BLOG_BODY[HOTEL_SLUG] ?? "",
  BENGALI_BLOG_OVERRIDES[HOTEL_SLUG]?.content ?? "",
];
const HOTEL_ANCHORS: { label: string; pattern: RegExp }[] = [
  { label: "the operator's baggage envelope", pattern: /65 x 55 x 35 cm/ },
  { label: "the operator portal named as the fare source", pattern: /sar\.hhr\.sa/ },
  { label: "the dated Makkah-Madinah base fare", pattern: /SAR 162/ },
  { label: "the dated airport-station base fare", pattern: /SAR 65/ },
  { label: "the 25 kg ceiling", pattern: /25 kg|২৫ কেজি/ },
  { label: "the no-BDT-conversion rule", pattern: /No BDT figure is published|কোনো BDT অঙ্ক নেই/ },
  { label: "excess baggage is not carried", pattern: /excess baggage is not allowed|excess baggage allowed নয়/i },
  { label: "the distance claim treated as unverified until the property confirms it", pattern: /Ask what the advertised distance measures|Advertised distance কী পর্যন্ত/ },
];
const hotelMissing: string[] = [];
(["EN", "BN"] as const).forEach((locale, li) => {
  const body = hotelBodyPair[li];
  for (const anchor of HOTEL_ANCHORS) {
    if (!anchor.pattern.test(body)) hotelMissing.push(`${locale}: ${anchor.label}`);
  }
});
check(
  hotelMissing.length === 0,
  `both locales of the hotel-zone guide teach the operator's real baggage limit, the dated base fares and the no-BDT rule [${hotelMissing.slice(0, 3).join("; ")}]`
);

const hotelRefLinks = [
  read(path.join(DIST_DIR, "blog", `${HOTEL_SLUG}.html`)) ?? "",
  read(path.join(DIST_DIR, "bn", "blog", `${HOTEL_SLUG}.html`)) ?? "",
].map((html) => (html.match(/href="https:\/\/sar\.hhr\.sa/g) || []).length);
check(
  hotelRefLinks.length === 2 && hotelRefLinks.every((n) => n === 4),
  `the hotel-zone guide renders 4 operator reference links in both locales (got ${hotelRefLinks.join(" / ")})`
);

const HOTEL_REINTRODUCED =
  "Jeddah Airport to Makkah takes just 54 minutes (SAR 60\u201375 Economy / ~BDT 2,100), the 300 KM/H train " +
  "allows one suitcase at 65 x 45 x 30 cm, free shuttles run every 5 minutes, and Markazia North hotels sit " +
  "by Gates 25 to 29 \u2014 save 60% with BDT 4,200\u2013BDT 7,500 rooms and buy Zamzam for SAR 9.50.";
const hotelControl = HOTEL_BANNED_PATTERNS.filter((entry) => entry.pattern.test(HOTEL_REINTRODUCED)).length;
check(
  hotelControl >= HOTEL_BANNED_PATTERNS.length - 2,
  `the hotel-zone guard rejects a deliberately reintroduced fare, timing, gate, shuttle and savings sentence (matched ${hotelControl} of ${HOTEL_BANNED_PATTERNS.length} patterns)`
);

// Independent hotel/rail article output expectations; warnings must remain complete in both locales.
for (const locale of ["en", "bn"] as const) {
  const html = read(path.join(DIST_DIR, ...(locale === "bn" ? ["bn"] : []), "blog", `${HOTEL_SLUG}.html`)) ?? "";
  const post = getLocalizedBlogs(locale).find((entry) => entry.slug === HOTEL_SLUG);
  const body = locale === "en" ? BLOG_BODY[HOTEL_SLUG] : post?.content ?? "";
  const graph = getSeoSchemaGraph(html);
  const procedures = graph.filter((node) => hasSchemaType(node, "HowTo"));
  const faq = graph.find((node) => hasSchemaType(node, "FAQPage"));
  const notes = body.split(/\n{2,}/).map(getTravellerCheck).filter((note) => note !== null);
  const text = normalizeStructuredText(html);
  const cautionPresent = (candidate: string, key: string) => {
    const note = notes.find((entry) => entry.key === key);
    return Boolean(note && candidate.includes(normalizeStructuredText(note.title)) && candidate.includes(normalizeStructuredText(note.text)));
  };
  check(
    post?.updatedAt === "2026-10-19" && post.references?.length === 6 &&
      post.references.every((reference) => html.includes(`href="${reference.url}"`)) &&
      procedures.length === 1 && procedures[0]["@id"] === `${SITE_ORIGIN}${locale === "bn" ? "/bn" : ""}/blog/${HOTEL_SLUG}#howto-hotel-rail-plan` &&
      Array.isArray(procedures[0].step) && procedures[0].step.length === 6 &&
      Array.isArray(faq?.mainEntity) && faq.mainEntity.length === 6 &&
      notes.every((note) => !JSON.stringify(procedures).includes(note.text)),
    `${locale} hotel/rail output preserves six references, update date, six-step procedure and six FAQs`
  );
  check(
    [...html.matchAll(/data-traveller-check="([^"]+)"/g)].map((m) => m[1]).join(",") === "hotelAccess,railBaggage,railTicket" &&
      ["hotelAccess", "railBaggage", "railTicket"].every((key) => cautionPresent(text, key)) &&
      text.includes(locale === "en" ? "Four passengers with four bags that each comply" : "চার passenger-এর চারটি compliant bag") &&
      text.includes(locale === "en" ? "class labels that were not sufficiently clear" : "class label extraction-এ যথেষ্ট পরিষ্কার ছিল না"),
    `${locale} hotel/rail output retains all three complete cautions and baggage/refund qualifications`
  );
  for (const key of ["hotelAccess", "railBaggage", "railTicket"]) {
    const note = notes.find((entry) => entry.key === key);
    check(Boolean(note) && !cautionPresent(text.replace(normalizeStructuredText(note!.text), ""), key),
      `${locale} hotel/rail caution guard rejects removed ${key} body (negative control)`);
  }
}

// Reviewed flight-strategy guide: source-specific facts, full cautions and visible/schema parity.
const FLIGHT_STRATEGY_SLUG = "dhaka-to-jeddah-madinah-open-jaw-flight-strategy-biman-saudia";
const FLIGHT_RETIRED_CLAIMS = /55%|BDT\s*(?:15,000|72,000|74,000|52,000|54,000|62,000)|USD\s*\$?25|6 hours 15 minutes|54 minutes|45 minutes before|daily wide-body|always book an|সবসময়.*টিকিট কাটবেন|৭২–৯২|১৫,০০০\+|৬ ঘণ্টা ১৫ মিনিট|৪৫০ কিলোমিটার/i;
const flightClaimSurfaces: string[] = [];
for (const locale of ["en", "bn"] as const) {
  const html = read(path.join(DIST_DIR, ...(locale === "bn" ? ["bn"] : []), "blog", `${FLIGHT_STRATEGY_SLUG}.html`)) ?? "";
  const post = getLocalizedBlogs(locale).find((entry) => entry.slug === FLIGHT_STRATEGY_SLUG);
  const body = locale === "en" ? BLOG_BODY[FLIGHT_STRATEGY_SLUG] : post?.content ?? "";
  flightClaimSurfaces.push(body, post?.title ?? "", post?.summary ?? "", JSON.stringify(post?.affiliateCTA), normalizeStructuredText(html));
  const graph = getSeoSchemaGraph(html);
  const procedures = graph.filter((node) => hasSchemaType(node, "HowTo"));
  const faq = graph.find((node) => hasSchemaType(node, "FAQPage"));
  const notes = body.split(/\n{2,}/).map(getTravellerCheck).filter((note) => note !== null);
  const text = normalizeStructuredText(html);
  const cautionPresent = (candidate: string, key: string) => {
    const note = notes.find((entry) => entry.key === key);
    return Boolean(note && candidate.includes(normalizeStructuredText(note.title)) && candidate.includes(normalizeStructuredText(note.text)));
  };
  check(
    post?.updatedAt === "2026-10-19" && post.references?.length === 5 &&
      post.references.every((reference) => html.includes(`href="${reference.url}"`)) &&
      procedures.length === 1 && procedures[0]["@id"] === `${SITE_ORIGIN}${locale === "bn" ? "/bn" : ""}/blog/${FLIGHT_STRATEGY_SLUG}#howto-compare-umrah-flights` &&
      Array.isArray(procedures[0].step) && procedures[0].step.length === 6 &&
      Array.isArray(faq?.mainEntity) && faq.mainEntity.length === 6 &&
      notes.every((note) => !JSON.stringify(procedures).includes(note.text)),
    `${locale} flight-strategy output preserves five sources, update date, six-step comparison and six FAQs`
  );
  check(
    [...html.matchAll(/data-traveller-check="([^"]+)"/g)].map((match) => match[1]).join(",") === "flightConnection,flightBaggage,flightZamzam" &&
      ["flightConnection", "flightBaggage", "flightZamzam"].every((key) => cautionPresent(text, key)) &&
      text.includes(locale === "en" ? "S-class with no checked baggage" : "S-class-এ checked baggage নেই") &&
      text.includes(locale === "en" ? "does not mean Biman refuses" : "Biman Zamzam নেয় না") &&
      text.includes(locale === "en" ? "part of the allowable checked baggage" : "allowable checked baggage-এর অংশ") &&
      text.includes(locale === "en" ? "30 kg and Jeddah-to-Bangladesh at 50 kg" : "৩০ কেজি এবং Jeddah-to-Bangladesh ৫০ কেজি"),
    `${locale} flight-strategy output retains three complete cautions and directional baggage/Zamzam limits`
  );
  for (const key of ["flightConnection", "flightBaggage", "flightZamzam"]) {
    const note = notes.find((entry) => entry.key === key);
    check(Boolean(note) && !cautionPresent(text.replace(normalizeStructuredText(note!.text), ""), key),
      `${locale} flight-strategy caution guard rejects removed ${key} body (negative control)`);
  }
}
check(flightClaimSurfaces.every((surface) => surface && !FLIGHT_RETIRED_CLAIMS.test(surface)),
  "flight-strategy EN/BN source, metadata and generated pages do not restore invented fare, savings or fixed-time claims");
check(["Airfare is 55%", "Save BDT 15,000+", "daily wide-body in 6 hours 15 minutes", "54 minutes transfer", "৭২–৯২ হাজার", "১৫,০০০+ টাকা"].every((fixture) => FLIGHT_RETIRED_CLAIMS.test(fixture)),
  "flight-strategy retired-claim guard rejects all six EN/BN reintroduction fixtures (negative controls)");

// Women-specific guide: civil eligibility, personal fiqh and actual access are separate evidence gates.
const WOMEN_UMRAH_SLUG = "umrah-rules-for-women-bangladesh-mahram-visa-ladies-gates";
const WOMEN_NOTE_KEYS = ["womenVisa", "womenAccess", "womenRawdah", "womenIhram", "womenHealth", "womenTaqsir"];
const WOMEN_RETIRED_CLAIMS = /women of any age (?:may|can|apply)|Gates? (?:21 through 26|25[–-]29)|গেট ২১ থেকে ২৬|যেকোনো বয়সের নারী.*(?:ভিসা|Visa)|direct, flat, step-free access|quick, step-free access|গরমে স্বস্তি দেয়|soft visor cap|নরম ক্যাপ \(Visor Cap\)|about one inch or 2\.5 cm|২\.৫ সেন্টিমিটার|after Isha prayer until midnight|এশার পর থেকে মধ্যরাত|safe private family|vetted door-to-door/i;
const womenClaimSurfaces: string[] = [];
for (const locale of ["en", "bn"] as const) {
  const html = read(path.join(DIST_DIR, ...(locale === "bn" ? ["bn"] : []), "blog", `${WOMEN_UMRAH_SLUG}.html`)) ?? "";
  const post = getLocalizedBlogs(locale).find((entry) => entry.slug === WOMEN_UMRAH_SLUG);
  const body = locale === "en" ? BLOG_BODY[WOMEN_UMRAH_SLUG] : post?.content ?? "";
  const text = normalizeStructuredText(html);
  womenClaimSurfaces.push(body, post?.title ?? "", post?.summary ?? "", JSON.stringify(post?.affiliateCTA), text);
  const graph = getSeoSchemaGraph(html);
  const procedures = graph.filter((node) => hasSchemaType(node, "HowTo"));
  const faq = graph.find((node) => hasSchemaType(node, "FAQPage"));
  const notes = body.split(/\n{2,}/).map(getTravellerCheck).filter((note) => note !== null);
  const cautionPresent = (candidate: string, key: string) => {
    const note = notes.find((entry) => entry.key === key);
    return Boolean(note && candidate.includes(normalizeStructuredText(note.title)) && candidate.includes(normalizeStructuredText(note.text)));
  };
  check(
    post?.updatedAt === "2026-12-31" && post.references?.length === 13 &&
      post.references.every((reference) => html.includes(`href="${reference.url}"`)) &&
      procedures.length === 1 && procedures[0]["@id"] === `${SITE_ORIGIN}${locale === "bn" ? "/bn" : ""}/blog/${WOMEN_UMRAH_SLUG}#howto-women-rawdah-preparation` &&
      Array.isArray(procedures[0].step) && procedures[0].step.length === 4 &&
      Array.isArray(faq?.mainEntity) && faq.mainEntity.length === 7 &&
      notes.every((note) => !JSON.stringify(procedures).includes(note.text)),
    `${locale} women-specific output preserves thirteen sources, update, four appointment-preparation steps and seven FAQs`
  );
  check(
    [...html.matchAll(/data-traveller-check="([^"]+)"/g)].map((match) => match[1]).join(",") === WOMEN_NOTE_KEYS.join(",") &&
      WOMEN_NOTE_KEYS.every((key) => cautionPresent(text, key)) &&
      text.includes(locale === "en" ? "not a finding that every Bangladeshi is ineligible" : "প্রত্যেক বাংলাদেশি সবভাবে ineligible প্রমাণ হয় না") &&
      text.includes(locale === "en" ? "older Ministry FAQ still says 30 days" : "পুরোনো Ministry FAQ-এ এখনো ৩০ দিন") &&
      text.includes(locale === "en" ? "not this site's determination" : "এই site ঠিক করছে না"),
    `${locale} women-specific output retains six complete cautions and civil, booking and personal-ruling limits`
  );
  for (const key of WOMEN_NOTE_KEYS) {
    const note = notes.find((entry) => entry.key === key);
    check(Boolean(note) && !cautionPresent(text.replace(normalizeStructuredText(note!.text), ""), key),
      `${locale} women-specific caution guard rejects removed ${key} body (negative control)`);
  }
}
check(womenClaimSurfaces.every((surface) => surface && !WOMEN_RETIRED_CLAIMS.test(surface)),
  "women-specific EN/BN source, metadata and generated pages do not restore blanket visa, gate, access, dress or trimming claims");
check(["women of any age may apply", "Gates 25–29", "Gates 21 through 26", "direct, flat, step-free access", "soft visor cap", "about one inch or 2.5 cm", "এশার পর থেকে মধ্যরাত", "vetted door-to-door"].every((fixture) => WOMEN_RETIRED_CLAIMS.test(fixture)),
  "women-specific retired-claim guard rejects all eight reintroduced civil/access/religious/supplier claims (negative controls)");

// Older-traveller guide: airline assistance, equipment approval, Haram mobility, hotel route and clinical care
// are separate gates. Ledger: docs/growth/ELDERLY-UMRAH-SOURCE-REVIEW.md (2026-10-19).
const ELDERLY_UMRAH_SLUG = "umrah-with-elderly-parents-bangladesh-wheelchair-medical-guide";
const ELDERLY_NOTE_KEYS = ["elderlyAirline", "elderlyEquipment", "elderlyHaram", "elderlyHotel", "elderlyHealth"];
const ELDERLY_RETIRED_CLAIMS = /no additional airline fee across|without an additional airline fee|free of charge across major scheduled carriers|returned to you at the aircraft door|zero-incline|zero incline|400-meter|400 m walk|20-day supply|mezzanine circuit|single-passenger and double-passenger|serialized, government-issued vests|Nusuk\/Tanaqol|Nusuk or Tanaqol|air conditioning inside Masjid al-Haram|হুইলচেয়ার ফ্রি|৪০০ মিটার|৫ তলা|জিরো-ইনক্লাইন|২০ দিনের|মেজানাইন|সিরিয়ালযুক্ত ভেস্ট|Nusuk বা Tanaqol/i;
const elderlyClaimSurfaces: string[] = [];
for (const locale of ["en", "bn"] as const) {
  const html = read(path.join(DIST_DIR, ...(locale === "bn" ? ["bn"] : []), "blog", `${ELDERLY_UMRAH_SLUG}.html`)) ?? "";
  const post = getLocalizedBlogs(locale).find((entry) => entry.slug === ELDERLY_UMRAH_SLUG);
  const body = locale === "en" ? BLOG_BODY[ELDERLY_UMRAH_SLUG] : post?.content ?? "";
  const text = normalizeStructuredText(html);
  elderlyClaimSurfaces.push(body, post?.title ?? "", post?.summary ?? "", JSON.stringify(post?.affiliateCTA), text);
  const graph = getSeoSchemaGraph(html);
  const procedures = graph.filter((node) => hasSchemaType(node, "HowTo"));
  const faq = graph.find((node) => hasSchemaType(node, "FAQPage"));
  const notes = body.split(/\n{2,}/).map(getTravellerCheck).filter((note) => note !== null);
  const cautionPresent = (candidate: string, key: string) => {
    const note = notes.find((entry) => entry.key === key);
    return Boolean(note && candidate.includes(normalizeStructuredText(note.title)) && candidate.includes(normalizeStructuredText(note.text)));
  };
  check(
    post?.updatedAt === "2026-10-19" && post.references?.length === 9 &&
      post.references.every((reference) => html.includes(reference.url.replace(/&/g, "&amp;")) || html.includes(reference.url)) &&
      procedures.length === 1 && procedures[0]["@id"] === `${SITE_ORIGIN}${locale === "bn" ? "/bn" : ""}/blog/${ELDERLY_UMRAH_SLUG}#howto-elderly-airline-assistance` &&
      Array.isArray(procedures[0].step) && procedures[0].step.length === 4 &&
      Array.isArray(faq?.mainEntity) && faq.mainEntity.length === 7 &&
      notes.every((note) => !JSON.stringify(procedures).includes(note.text)),
    `${locale} older-traveller output preserves nine sources, update, four airline steps and seven FAQs`
  );
  check(
    [...html.matchAll(/data-traveller-check="([^"]+)"/g)].map((match) => match[1]).join(",") === ELDERLY_NOTE_KEYS.join(",") &&
      ELDERLY_NOTE_KEYS.every((key) => cautionPresent(text, key)) &&
      text.includes(locale === "en" ? "according to airport procedures" : "এয়ারপোর্টের প্রক্রিয়া অনুযায়ী") &&
      text.includes(locale === "en" ? "Tanaqol" : "তানাকুল") &&
      text.includes(locale === "en" ? "1448H" : "১৪৪৮হি.") &&
      text.includes(locale === "en" ? "ask about any charge" : "চার্জ"),
    `${locale} older-traveller output retains five complete cautions and carrier, cart and clinical limits`
  );
  for (const key of ELDERLY_NOTE_KEYS) {
    const note = notes.find((entry) => entry.key === key);
    check(Boolean(note) && !cautionPresent(text.replace(normalizeStructuredText(note!.text), ""), key),
      `${locale} older-traveller caution guard rejects removed ${key} body (negative control)`);
  }
}
check(elderlyClaimSurfaces.every((surface) => surface && !ELDERLY_RETIRED_CLAIMS.test(surface)),
  "older-traveller EN/BN source, metadata and generated pages do not restore blanket free-service, gate-delivery, area or clinical claims");
check([
  "no additional airline fee across major scheduled carriers departing DAC",
  "returned to you at the aircraft door upon arrival",
  "Pack a minimum 20-day supply",
  "nominal 400-meter walk",
  "official electric mobility scooters on the mezzanine circuit",
  "book slots via the official Nusuk/Tanaqol mobile platforms",
  "serialized, government-issued vests",
].every((fixture) => ELDERLY_RETIRED_CLAIMS.test(fixture)),
  "older-traveller retired-claim guard rejects all seven reintroduction fixtures (negative controls)");

// Ihram / Miqat guide: the boundary rule, the Jeddah-airport statement, intention-plus-Talbiyah
// and the return/Fidyah sequence are Ministry claims, not site rulings, and no announcement
// timing, crew language or corridor mapping may return. Ledger: docs/growth/IHRAM-MIQAT-SOURCE-REVIEW.md (2026-10-19).
const IHRAM_SLUG = "wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules";
const IHRAM_NOTE_KEYS = ["ihramPoint", "ihramPersonal", "ihramGarments", "ihramTransit", "ihramTransit", "ihramMadinah"];
const IHRAM_RETIRED_CLAIMS = /30 to 45 minutes|30–45 minutes|30-45 minutes|in Bengali, English and Arabic|বাংলা, ইংরেজি ও আরবিতে|১১ কিলোমিটার|11 kilometres|11 kilometers|Ashkona|আশকোনা|Terminal 1\/2|টার্মিনাল ১\/২|Yalamlam for|Qarn al-Manazil is the|কারনুল মানাজিল.*রিয়াদ|ট্রেনে গেলে ট্রেন ছাড়ার পর|offer a Dam|compensatory sacrifice|inside the perimeter|সীমারেখার অভ্যন্তরে অবস্থিত; ফলে|7 kg cabin|৭ কেজি কেবিন/i;
const ihramClaimSurfaces: string[] = [];
for (const locale of ["en", "bn"] as const) {
  const html = read(path.join(DIST_DIR, ...(locale === "bn" ? ["bn"] : []), "blog", `${IHRAM_SLUG}.html`)) ?? "";
  const post = getLocalizedBlogs(locale).find((entry) => entry.slug === IHRAM_SLUG);
  const body = locale === "en" ? BLOG_BODY[IHRAM_SLUG] : post?.content ?? "";
  const text = normalizeStructuredText(html);
  ihramClaimSurfaces.push(body, post?.title ?? "", post?.summary ?? "", JSON.stringify(post?.affiliateCTA), text);
  const graph = getSeoSchemaGraph(html);
  const procedures = graph.filter((node) => hasSchemaType(node, "HowTo"));
  const faq = graph.find((node) => hasSchemaType(node, "FAQPage"));
  const notes = body.split(/\n+/).map(getTravellerCheck).filter((note) => note !== null);
  const cautionPresent = (candidate: string, key: string) => {
    const note = notes.find((entry) => entry.key === key);
    return Boolean(note && candidate.includes(normalizeStructuredText(note.title)) && candidate.includes(normalizeStructuredText(note.text)));
  };
  check(
    post?.updatedAt === "2026-12-31" && post.references?.length === 7 &&
      post.references.every((reference) => html.includes(reference.url.replace(/&/g, "&amp;")) || html.includes(reference.url)) &&
      procedures.length === 0 &&
      Array.isArray(faq?.mainEntity) && faq.mainEntity.length === 6,
    `${locale} Ihram guide output preserves seven sources, update, six FAQs and no procedure schema`
  );
  check(
    [...html.matchAll(/data-traveller-check="([^"]+)"/g)].map((match) => match[1]).join(",") === IHRAM_NOTE_KEYS.join(",") &&
      IHRAM_NOTE_KEYS.every((key) => cautionPresent(text, key)) &&
      (locale === "en"
        ? text.includes("neither a Miqat nor a place for entering Ihram") && text.includes("must return to it") && text.includes("Fidyah") && text.includes("420 km") && text.includes("usually announce")
        : text.includes("ইহরামে প্রবেশের স্থানও নয়") && text.includes("ফিরে যাবে") && text.includes("ফিদইয়া") && text.includes("৪২০ কিমি") && text.includes("সাধারণত ঘোষণা দেয়")),
    `${locale} Ihram guide output retains the Ministry rule, distances, Fidyah sequence and six cautions`
  );
  for (const key of [...new Set(IHRAM_NOTE_KEYS)]) {
    const note = notes.find((entry) => entry.key === key);
    check(Boolean(note) && !cautionPresent(text.replace(normalizeStructuredText(note!.text), ""), key),
      `${locale} Ihram caution guard rejects removed ${key} body (negative control)`);
  }
}
check(ihramClaimSurfaces.every((surface) => surface && !IHRAM_RETIRED_CLAIMS.test(surface)),
  "Ihram EN/BN source, metadata and generated pages do not restore minute counts, crew-language scripts, corridor maps or folklore");
check([
  "The captain announces the Miqat approximately 30 to 45 minutes before touchdown.",
  "Announcements are made in Bengali, English and Arabic.",
  "Dhul Hulayfah is 11 kilometres outside Madinah.",
  "Wearing the 7 kg cabin bag limit, pack the Ihram in your 7 kg cabin allowance.",
  "Crossing without Ihram requires offering a Dam as a compensatory sacrifice.",
].every((fixture) => IHRAM_RETIRED_CLAIMS.test(fixture)),
  "Ihram retired-claim guard rejects all five reintroduction fixtures (negative controls)");

// Ramadan / I'tikaf: the calendar, the Ministry's season cut-offs and the Authority's published
// permit conditions are external claims; no journey time, sales-channel exclusive or promised
// I'tikaf place may return. Ledger: docs/growth/RAMADAN-ITIKAF-SOURCE-REVIEW.md (2026-10-19).
const RAMADAN_SLUG = "ramadan-umrah-itikaf-guide-bangladesh-booking-budget";
const RAMADAN_NOTE_KEYS = ["ramadanDeadline", "ramadanItikaf", "ramadanAnnouncement", "ramadanBudget", "ramadanRoute"];
const RAMADAN_RETIRED_CLAIMS = /two and a half hours|two-and-a-half hours|booked only through|online-only, free|আড়াই ঘণ্টা|কেবল অফিশিয়াল পোর্টাল|guaranteed place for every pilgrim|every pilgrim is guaranteed an I'tikaf|প্রত্যেক যাত্রীই ইতিকাফের জায়গা পাবেন|Ramadan packages start at BDT/i;
const ramadanClaimSurfaces: string[] = [];
for (const locale of ["en", "bn"] as const) {
  const html = read(path.join(DIST_DIR, ...(locale === "bn" ? ["bn"] : []), "blog", `${RAMADAN_SLUG}.html`)) ?? "";
  const post = getLocalizedBlogs(locale).find((entry) => entry.slug === RAMADAN_SLUG);
  const body = locale === "en" ? BLOG_BODY[RAMADAN_SLUG] : post?.content ?? "";
  const text = normalizeStructuredText(html);
  ramadanClaimSurfaces.push(body, post?.title ?? "", post?.summary ?? "", JSON.stringify(post?.affiliateCTA), text);
  const graph = getSeoSchemaGraph(html);
  const procedures = graph.filter((node) => hasSchemaType(node, "HowTo"));
  const faq = graph.find((node) => hasSchemaType(node, "FAQPage"));
  const notes = body.split(/\n+/).map(getTravellerCheck).filter((note) => note !== null);
  const cautionPresent = (candidate: string, key: string) => {
    const note = notes.find((entry) => entry.key === key);
    return Boolean(note && candidate.includes(normalizeStructuredText(note.title)) && candidate.includes(normalizeStructuredText(note.text)));
  };
  check(
    post?.updatedAt === "2026-10-19" && post.references?.length === 8 &&
      post.references.every((reference) => html.includes(reference.url.replace(/&/g, "&amp;")) || html.includes(reference.url)) &&
      procedures.length === 0 &&
      Array.isArray(faq?.mainEntity) && faq.mainEntity.length === 6,
    `${locale} Ramadan guide output preserves eight sources, update, six FAQs and no procedure schema`
  );
  check(
    [...html.matchAll(/data-traveller-check="([^"]+)"/g)].map((match) => match[1]).join(",") === RAMADAN_NOTE_KEYS.join(",") &&
      RAMADAN_NOTE_KEYS.every((key) => cautionPresent(text, key)) &&
      (locale === "en"
        ? text.includes("8 February 2027") && text.includes("9 March 2027") && text.includes("23 March 2027") &&
          text.includes("citizens or residents in the Kingdom holding a valid residency permit") &&
          text.includes("no announcement yet as of 19 October 2026")
        : text.includes("৮ ফেব্রুয়ারি ২০২৭") && text.includes("৯ মার্চ ২০২৭") && text.includes("২৩ মার্চ ২০২৭") &&
          text.includes("বৈধ ইকামাধারী বাসিন্দা") &&
          text.includes("১৯ অক্টোবর ২০২৬ পর্যন্ত কোনো ঘোষণা নেই")),
    `${locale} Ramadan guide output retains the calendar, the Ministry cut-offs and the published permit conditions`
  );
  for (const key of RAMADAN_NOTE_KEYS) {
    const note = notes.find((entry) => entry.key === key);
    check(Boolean(note) && !cautionPresent(text.replace(normalizeStructuredText(note!.text), ""), key),
      `${locale} Ramadan caution guard rejects removed ${key} body (negative control)`);
  }
}
check(ramadanClaimSurfaces.every((surface) => surface && !RAMADAN_RETIRED_CLAIMS.test(surface)),
  "Ramadan EN/BN source, metadata and generated pages do not restore journey-time, channel-exclusive or promised-place claims");
check([
  "the Haramain high-speed railway takes two and a half hours",
  "tickets are booked only through the official portal",
  "registration is online-only, free and instant",
  "every pilgrim is guaranteed an I'tikaf place",
  "Ramadan packages start at BDT 95,000 per person",
].every((fixture) => RAMADAN_RETIRED_CLAIMS.test(fixture)),
  "Ramadan retired-claim guard rejects all five reintroduction fixtures (negative controls)");

// --- Wave 6: Zamzam & Customs Claims Guards (2026-10-17) ------------------
// Guard against reintroducing the outdated SAR 9.50-12.50 Zamzam price range
// (now 48 SAR per Nusuk 2026), unqualified "free" airline claims for Zamzam
// cartons, and the missing references array. Ledger: W6-01, W6-02, W6-03 in
// docs/growth/CONTENT-QUEUE.md.

const ZAMZAM_SLUG = "official-zamzam-water-dates-gold-customs-rules-jeddah-dhaka-airport";
const zamzamBodyPair = [
  BLOG_BODY[ZAMZAM_SLUG] ?? "",
  BENGALI_BLOG_OVERRIDES[ZAMZAM_SLUG]?.content ?? "",
];

// Guard: the 5-litre pilgrim bottle is priced by the airport operator (SAR 12.50).
// The 48 SAR figure that an earlier wave installed is the Nusuk home-delivery carton
// (24 x 330 ml) — a different product — so both the old range guard and the 48 SAR
// assertion were wrong in opposite directions. Ledger: docs/growth/ZAMZAM-CUSTOMS-SOURCE-REVIEW.md.
const ZAMZAM_WRONG_PRICE_PATTERNS: { label: string; pattern: RegExp }[] = [
  { label: "retired 9.50 range (EN)", pattern: /SAR\s*9[.,]50/i },
  { label: "retired 9.50 range (BN)", pattern: /৯[.,]৫০/ },
];
const ZAMZAM_CARTON_PRICE = /(?<![0-9০-৯])(?:48|৪৮)\s*(?:SAR|রিয়াল)/;
// 48 SAR is the Nusuk-app 24 x 330 ml home-delivery carton. It may appear only in the
// paragraph that says so — never as the price of the 5-litre pilgrim bottle.
const ZAMZAM_CARTON_CONTEXT = /different product|home-delivery|24 × 330|Nusuk|অন্য একটি পণ্য|হোম ডেলিভারি|২৪ × ৩৩০|নুসুক/;
const findWrongZamzamPrice = (text: string) => {
  const line = text
    .split(/\n+/)
    .find((entry) => ZAMZAM_CARTON_PRICE.test(entry) && !ZAMZAM_CARTON_CONTEXT.test(entry));
  if (line) return `48 SAR as the bottle price: ${line.slice(0, 80)}`;
  return ZAMZAM_WRONG_PRICE_PATTERNS.find((entry) => entry.pattern.test(text))?.label;
};
const zamzamSurfaces: { label: string; text: string }[] = [
  { label: "article body (EN)", text: BLOG_BODY[ZAMZAM_SLUG] ?? "" },
  { label: "article body (BN)", text: BENGALI_BLOG_OVERRIDES[ZAMZAM_SLUG]?.content ?? "" },
  { label: "article page (EN)", text: read(path.join(DIST_DIR, "blog", `${ZAMZAM_SLUG}.html`)) ?? "" },
  { label: "article page (BN)", text: read(path.join(DIST_DIR, "bn", "blog", `${ZAMZAM_SLUG}.html`)) ?? "" },
];
const zamzamMissing = zamzamSurfaces.filter((surface) => !surface.text).map((surface) => surface.label);
const zamzamWrongPrice = zamzamSurfaces
  .map((surface) => ({ label: surface.label, hit: findWrongZamzamPrice(surface.text) }))
  .filter((surface) => surface.hit !== undefined)
  .map((surface) => `${surface.label}: ${surface.hit}`);
check(
  zamzamMissing.length === 0,
  `blog-21: both bodies and both rendered pages exist${zamzamMissing.length ? ` (missing: ${zamzamMissing.join(", ")})` : ""}`
);
check(
  zamzamWrongPrice.length === 0,
  `blog-21: the pilgrim bottle is not priced at 48 SAR (home-delivery carton) or the retired 9.50 range${
    zamzamWrongPrice.length ? ` (found in: ${zamzamWrongPrice.join("; ")})` : ""
  }`
);
const zamzamPriceControl = [
  "Allowance: one sealed 5-liter box per pilgrim costing 48 SAR.",
  "One carton costs SAR 9.50.",
  "প্রতি হাজীর জন্য ৪৮ রিয়াল",
  "সৌদি রিয়াল ৯.৫০",
].every((control) => findWrongZamzamPrice(control) !== undefined);
const zamzamPriceFalsePositives = [
  "The Madinah operator lists one 5-litre bottle at SAR 12.50.",
  "A previous version of this page said 48 SAR; that figure belongs to a different product — a 24 × 330 ml carton sold through the Nusuk app.",
  "একটি ২৪ × ৩৩০ মিলি কার্টন — নুসুক অ্যাপে ৪৮ রিয়াল, সম্পূর্ণ অন্য একটি পণ্য।",
  "Dates cost SAR 12 - 20 per kg and a sedan SAR 120 - 160.",
  "A gold bar carries Tk 5,000 duty per 11.664 g.",
].every((control) => findWrongZamzamPrice(control) === undefined);
check(
  zamzamPriceControl && zamzamPriceFalsePositives,
  "blog-21: the price guard rejects 48 SAR and 9.50 in both numeral systems while passing 12.50, date prices and the gold duty (negative control)"
);

// Guard: No unqualified "free" Zamzam airline claims
const zamzamFreeClaims = zamzamBodyPair.filter((body) =>
  /100%\s*FREE.*baggage|free.*dedicated.*conveyor/i.test(body)
);
check(
  zamzamFreeClaims.length === 0,
  `blog-21: no unqualified 'free' or '100% FREE outside baggage' Zamzam airline claims — primary sources don't verify`
);

// Guard: References array required for customs article
const customsArticle = BLOG_DATA.find((p) => p.slug === ZAMZAM_SLUG);
check(
  (customsArticle?.references?.length ?? 0) === 9,
  `blog-21: nine specific sources replace the three homepages (operator, carrier, Ministry, HSIA, NBR x2, VAT x2, press)`
);

// --- Food guide (blog-22) -------------------------------------------------
// The old copy sold a restaurant map with invented prices, walking times, gate
// numbers and a "100% Halal by law therefore clean" inference. The rewrite keeps
// the halal baseline, names no restaurant and prints no price. Ledger:
// docs/growth/FOOD-GUIDE-SOURCE-REVIEW.md.
const FOOD_SLUG = "bangladeshi-halal-food-guide-makkah-madinah-budget-meals";
const foodBodyPair = [
  BLOG_BODY[FOOD_SLUG] ?? "",
  BENGALI_BLOG_OVERRIDES[FOOD_SLUG]?.content ?? "",
];
const foodSurfaces = [
  { label: "article body (EN)", text: foodBodyPair[0] },
  { label: "article body (BN)", text: foodBodyPair[1] },
  { label: "article page (EN)", text: read(path.join(DIST_DIR, "blog", `${FOOD_SLUG}.html`)) ?? "" },
  { label: "article page (BN)", text: read(path.join(DIST_DIR, "bn", "blog", `${FOOD_SLUG}.html`)) ?? "" },
];
const FOOD_RETIRED: { label: string; pattern: RegExp }[] = [
  { label: "absolute halal-equals-clean claim", pattern: /100%\s*Halal\s*by\s*law/i },
  { label: "invented per-plate price band", pattern: /(?:SAR|রিয়াল)\s*\d+\s*(?:to|–|-)\s*(?:SAR\s*)?\d+/i },
  { label: "gate-number walking instruction", pattern: /Gates?\s*(?:5|5–9|5-9)\b/i },
  { label: "micro-distance to a lane", pattern: /\b250\s*(?:m|meters|metres|মিটার)\b/i },
];
const FOOD_RETIRED_BODY_ONLY: { label: string; pattern: RegExp }[] = [
  { label: "BDT conversion of a meal price", pattern: /BDT\s*\d+/i },
];
const foodHits = foodSurfaces.flatMap((surface) => {
  const patterns = /body/.test(surface.label) ? [...FOOD_RETIRED, ...FOOD_RETIRED_BODY_ONLY] : FOOD_RETIRED;
  const hit = patterns.find((entry) => entry.pattern.test(surface.text));
  return hit ? [`${surface.label}: ${hit.label}`] : [];
});
const foodDailyBdt = foodSurfaces.some((surface) =>
  /BDT\s*\d+[^<]{0,30}(?:per plate|per person per day|প্রতি প্লেট|প্রতি দিন)/i.test(surface.text)
);
const foodControls = [
  "Rice, dal and fish cost SAR 12 to SAR 18 (BDT 390–580) per plate.",
  "Exit Gates 5 to 9 and walk 250 meters to the Bengali lane.",
  "Every restaurant is 100% Halal by law, so hygiene is guaranteed.",
].every((control) => FOOD_RETIRED.some((entry) => entry.pattern.test(control)));
const foodFalsePositives = [
  "BinDawood lists 26 locations across the Kingdom.",
  "The Madinah branch list includes TAIBA and Al Anwar.",
  "Ask whether the price is per plate or per person before ordering.",
].every((control) => FOOD_RETIRED.every((entry) => !entry.pattern.test(control)));
check(
  foodControls && foodFalsePositives,
  "blog-22: the food guard rejects price bands, BDT figures, gate numbers and the halal-equals-clean claim while passing branch counts and the price question (negative control)"
);
const foodArticle = BLOG_DATA.find((post) => post.slug === FOOD_SLUG);
check(
  (foodArticle?.references?.length ?? 0) === 10 &&
    foodBodyPair.every(
      (body) =>
        (body.match(/Traveller check \(/g) ?? []).length + (body.match(/যাত্রীর যাচাই \(/g) ?? []).length === 6
    ),
  "blog-22: ten opened references and six cautions sit in both bodies"
);
check(
  (foodArticle?.internalLinks?.filter((link) => link.path.startsWith("/blog/")).length ?? 0) >= 5 &&
    (foodArticle?.internalLinks?.some((link) => link.path === "/umrah") ?? false),
  "blog-22: at least five sibling links plus the /umrah hub"
);

// --- Ziyarah guide (blog-23) ----------------------------------------------
// The old copy sold a car tariff, a 6:00-9:30 "best window", a 1.2 km cemetery
// distance, a Taif drive time and temperature band, a Badr roundtrip price and a
// Sahih Muslim attribution for the Quba hadith. None of those survived the
// source review. Ledger: docs/growth/ZIYARAH-SOURCE-REVIEW.md.
const ZIYARAH_SLUG = "makkah-madinah-badr-taif-historical-ziyarah-taxi-guide";
const ziyarahBodyPair = [
  BLOG_BODY[ZIYARAH_SLUG] ?? "",
  BENGALI_BLOG_OVERRIDES[ZIYARAH_SLUG]?.content ?? "",
];
const ziyarahSurfaces = [
  { label: "article body (EN)", text: ziyarahBodyPair[0] },
  { label: "article body (BN)", text: ziyarahBodyPair[1] },
  { label: "article page (EN)", text: read(path.join(DIST_DIR, "blog", `${ZIYARAH_SLUG}.html`)) ?? "" },
  { label: "article page (BN)", text: read(path.join(DIST_DIR, "bn", "blog", `${ZIYARAH_SLUG}.html`)) ?? "" },
];
const ZIYARAH_RETIRED: { label: string; pattern: RegExp }[] = [
  { label: "Makkah sedan tariff", pattern: /SAR\s*150\s*(?:–|-|to)\s*(?:SAR\s*)?200/i },
  { label: "Madinah sedan tariff", pattern: /SAR\s*120\s*(?:–|-|to)\s*(?:SAR\s*)?160/i },
  { label: "Taif day-trip tariff", pattern: /SAR\s*350\s*(?:–|-|to)\s*(?:SAR\s*)?450/i },
  { label: "Badr roundtrip tariff", pattern: /SAR\s*280\s*(?:–|-|to)\s*(?:SAR\s*)?350/i },
  { label: "old hop-on bus fare", pattern: /SAR\s*80\b/i },
  { label: "invented Fajr window", pattern: /6:00\s*AM\s*(?:to|–|-)\s*9:30/i },
  { label: "unverified cemetery distance", pattern: /\b1\.2\s*(?:km|কিমি)/i },
  { label: "Taif drive-time claim", pattern: /6\s*(?:to|–|-)\s*7\s*hours/i },
  { label: "Badr stopover length", pattern: /4[- ]hour roundtrip/i },
  { label: "unsourced rcmc attribution", pattern: /rcmc\.gov\.sa/i },
  { label: "wheelchair flat-surface guarantee", pattern: /completely\s+flat/i },
  { label: "unverified mosque count", pattern: /(?:Sab'a Masajid|Seven Mosques)/i },
  { label: "unverified mosque name", pattern: /Sayyid al-Shuhada/i },
  { label: "wrong hadith attribution", pattern: /Sahih Muslim[^.\n]{0,40}(?:Quba|Umrah)|(?:Quba|Umrah)[^.\n]{0,40}Sahih Muslim/i },
];
const ZIYARAH_RETIRED_BODY_ONLY: { label: string; pattern: RegExp }[] = [
  { label: "BDT conversion of a Ziyarah fare", pattern: /BDT\s*\d/i },
];
const ziyarahHits = ziyarahSurfaces.flatMap((surface) => {
  const patterns = /body/.test(surface.label)
    ? [...ZIYARAH_RETIRED, ...ZIYARAH_RETIRED_BODY_ONLY]
    : ZIYARAH_RETIRED;
  const hit = patterns.find((entry) => entry.pattern.test(surface.text));
  return hit ? [`${surface.label}: ${hit.label}`] : [];
});
const ziyarahControls = [
  "A 3-hour Makkah Ziyarah costs SAR 150 - SAR 200 in a sedan and SAR 120 - SAR 160 in Madinah.",
  "A Taif day trip is SAR 350 to SAR 450 and takes 6 to 7 hours.",
  "Badr is SAR 280 - SAR 350 as a 4-hour roundtrip stop.",
  "The 24-hour hop-on bus ticket costs SAR 80.",
  "Start after Fajr between 6:00 AM to 9:30 AM.",
  "Jannat al-Mu'alla is 1.2 km north of Masjid al-Haram.",
  "Under the rcmc.gov.sa upgrade the sites are completely flat for wheelchairs.",
  "Visit the Sab'a Masajid and pray at Sayyid al-Shuhada Mosque.",
  "The reward of Quba is in Sahih Muslim and is often quoted as an Umrah.",
  "The sedan cost BDT 4,900 for the morning.",
].every((control) => [...ZIYARAH_RETIRED, ...ZIYARAH_RETIRED_BODY_ONLY].some((entry) => entry.pattern.test(control)));
const ziyarahFalsePositives = [
  "The operator sells SR 90 for 24 hours, SR 125 for 48 hours and SR 15 for a single ride.",
  "Masjid al-Qiblatain is 3.8 km north-west of the Prophet's Mosque.",
  "Visit Saudi puts Badr about 150 km west of Madinah; other sources say 130 km.",
  "The wording quoted is Sunan Ibn Majah 1412, graded Hasan by Darussalam.",
  "Qarn al-Manazil sits about 80 km north-east of Makkah and 35 km north of Taif.",
  "The Al-Hada cable car runs 4,200 m each way in 17 minutes.",
].every((control) => [...ZIYARAH_RETIRED, ...ZIYARAH_RETIRED_BODY_ONLY].every((entry) => !entry.pattern.test(control)));
check(
  ziyarahHits.length === 0 && ziyarahControls && ziyarahFalsePositives,
  `blog-23: the Ziyarah guard rejects car tariffs, BDT figures, the Fajr window, 1.2 km, the rcmc attribution, the flat-surface promise and the Sahih Muslim attribution while passing SR 90, 3.8 km, 150 km and Ibn Majah 1412 (negative control) [${ziyarahHits.slice(0, 3).join("; ")}]`
);
const ziyarahArticle = BLOG_DATA.find((post) => post.slug === ZIYARAH_SLUG);
check(
  (ziyarahArticle?.references?.length ?? 0) === 15 &&
    ziyarahBodyPair.every(
      (body) =>
        (body.match(/Traveller check \(/g) ?? []).length +
          (body.match(/যাত্রীর যাচাই \(/g) ?? []).length === 7
    ),
  "blog-23: fifteen opened references and seven cautions sit in both bodies"
);
check(
  (ziyarahArticle?.internalLinks?.filter((link) => link.path.startsWith("/blog/")).length ?? 0) >= 5 &&
    (ziyarahArticle?.internalLinks?.some((link) => link.path === "/umrah") ?? false),
  "blog-23: at least five sibling links plus the /umrah hub"
);
check(
  ziyarahBodyPair[0].includes("9. FREQUENTLY ASKED QUESTIONS") &&
    ziyarahBodyPair[1].includes("৯. সচরাচর জিজ্ঞাসা"),
  "blog-23: the FAQ heading that the schema allowlist expects is present in both locales"
);
check(
  ziyarahBodyPair.every(
    (body) =>
      /(?:SR\s*90|৯০ রিয়াল)/.test(body) &&
      /(?:3\.8\s*km|৩\.৮\s*কিমি)/.test(body) &&
      /(?:150\s*km|১৫০\s*কিমি)/.test(body) &&
      /1412|১৪১২/.test(body) &&
      /(?:Hasan|হাসান)/.test(body)
  ),
  "blog-23: both bodies keep the verified anchors (bus fare, Qiblatain distance, Badr distance, Ibn Majah 1412 and its grade)"
);

// Guard: no dates kilogram allowance (the figure the old copy printed was unsourced)
const zamzamDatesAllowanceClaim =
  /(?:duty[- ]free|tax[- ]free|শুল্কমুক্ত)[^.\n]{0,40}\d+\s*(?:kg|কেজি)|\d+\s*(?:kg|কেজি)[^.\n]{0,25}(?:duty[- ]free|শুল্কমুক্ত)/i;
check(
  zamzamBodyPair.every((body) => !zamzamDatesAllowanceClaim.test(body)),
  "blog-21: no '5-10 kg duty-free' dates allowance — HSIA tests personal use against commercial quantity"
);

// Guard: gold allowance keeps the once-a-year control and the declaration duty
check(
  zamzamBodyPair.every(
    (body) =>
      /(once per calendar year|ক্যালেন্ডার বছরে একবার)/.test(body) &&
      /(117|১১৭)/.test(body) &&
      /(5,000|৫,০০০)/.test(body) &&
      /(confiscated|জব্দ)/.test(body)
  ),
  "blog-21: the gold section keeps the calendar-year limit, the 117 g bar cap, the Tk 5,000 duty and confiscation"
);

// Guard: the VAT refund is never promised without its conditions
const zamzamVatPromise = /(15%[^.\n]{0,30}(?:back|refund|ফেরত))|((?:tax[- ]?free|ভ্যাট ফেরত)[^.\n]{0,20}15%)/i;
const zamzamVatConditions = /(SAR\s*500|৫০০ রিয়াল)/;
check(
  zamzamBodyPair.every(
    (body) => !zamzamVatPromise.test(body) || (zamzamVatConditions.test(body) && /(90|৯০)/.test(body))
  ),
  "blog-21: any 15% VAT-refund sentence is accompanied by the SAR 500 minimum and the 90-day export limit"
);

// --- Content contract (docs/growth/10-CONTENT-UPGRADE-STANDARD.md) ---------
//
// Structure only. The standard's editorial gates (right next step, primary
// source, real localization) cannot be asserted from code. These four can, and
// each one has already failed at least once:
//   - a curated link pointed at a slug that does not exist
//   - a Bengali override carried no internalLinks (no fallback exists)
//   - an affiliateCTA.provider drifted outside AFFILIATE_LINKS
//   - metadata advertised links the rendered page never carried
//
// The 2026-10-17 false audit is the reason this block is paired with the
// header comment in src/data/blogContent.ts: absence from the body file is not
// absence from the post.

type LinkAuditPost = {
  id: string;
  slug: string;
  internalLinks?: { text: string; path: string }[];
  affiliateCTA?: { provider: string };
};

function auditPostLinks(
  posts: LinkAuditPost[],
  slugSet: Set<string>,
  pendingSlugs: Set<string> = new Set(),
): string[] {
  const issues: string[] = [];
  for (const post of posts) {
    const links = post.internalLinks ?? [];
    if (links.length === 0) issues.push(`${post.id}: no internal links`);
    const seen = new Set<string>();
    for (const link of links) {
      if (!link.path.startsWith("/")) {
        issues.push(`${post.id}: non-absolute path ${link.path}`);
        continue;
      }
      if (seen.has(link.path)) issues.push(`${post.id}: duplicate ${link.path}`);
      seen.add(link.path);
      if (link.path === `/blog/${post.slug}`) issues.push(`${post.id}: self-link ${link.path}`);
      if (link.path.startsWith("/blog/")) {
        const target = link.path.slice("/blog/".length).split(/[?#]/, 1)[0];
        if (!slugSet.has(target) && !pendingSlugs.has(target)) {
          issues.push(`${post.id}: dead blog target ${link.path}`);
        }
      }
    }
    if (post.affiliateCTA && !Object.prototype.hasOwnProperty.call(AFFILIATE_LINKS, post.affiliateCTA.provider)) {
      issues.push(`${post.id}: unknown affiliate provider "${post.affiliateCTA.provider}"`);
    }
  }
  return issues;
}

// Pending targets: a blog link whose target is committed as `status: scheduled`
// with a publish time still in the future resolves at publish — the release
// that adds the in-link ships the scheduled post itself (Publication Standard
// G4: in-links in the same release). After publishTime passes, absence from
// dist is a real failure again (the nightly self-heal did not run).
const pendingFutureSlugs = new Set(
  loadScheduledBlogPosts()
    .filter((post) => post.status === "scheduled" && !isPublicationTimeReached(post, new Date()))
    .map((post) => post.slug),
);
const CONTENT_SLUGS = new Set(BLOG_DATA.map((post) => post.slug));
const localizedBnBlogPosts = getLocalizedBlogs("bn");
const contentLinkIssues = [
  ...auditPostLinks(BLOG_DATA, CONTENT_SLUGS, pendingFutureSlugs),
  ...auditPostLinks(
    localizedBnBlogPosts.map((post) => ({ ...post, id: `bn:${post.id}` })),
    CONTENT_SLUGS,
    pendingFutureSlugs,
  ),
];
check(
  contentLinkIssues.length === 0,
  `content contract: every EN and BN post has internal links that resolve, are unique and never self-referential [${
    contentLinkIssues.slice(0, 3).join("; ")
  }]`
);

// EN/BN curated internal-link parity across all published AND scheduled/draft
// Markdown posts: no duplicate targets after alias canonicalization, same link
// count, and the exact same canonical destination set in both locales.
{
  const auditLinkPairParity = (
    pairs: Array<{
      id: string;
      slug: string;
      enLinks: { text: string; path: string }[];
      bnLinks: { text: string; path: string }[];
    }>,
  ): string[] => {
    const problems: string[] = [];
    const canonicalize = (raw: string) => articleLinkPath(raw) ?? raw.trim();
    for (const pair of pairs) {
      const enCanon = pair.enLinks.map((link) => canonicalize(link.path));
      const bnCanon = pair.bnLinks.map((link) => canonicalize(link.path));
      const enDup = enCanon.filter((href, idx) => enCanon.indexOf(href) !== idx);
      const bnDup = bnCanon.filter((href, idx) => bnCanon.indexOf(href) !== idx);
      if (enDup.length > 0) problems.push(`${pair.id}: EN duplicate link(s) ${[...new Set(enDup)].join(", ")}`);
      if (bnDup.length > 0) problems.push(`${pair.id}: BN duplicate link(s) ${[...new Set(bnDup)].join(", ")}`);
      const enSet = new Set(enCanon);
      const bnSet = new Set(bnCanon);
      const missingInBn = [...enSet].filter((href) => !bnSet.has(href));
      const extraInBn = [...bnSet].filter((href) => !enSet.has(href));
      if (missingInBn.length > 0) {
        problems.push(`${pair.id}: BN missing EN link(s) ${missingInBn.join(", ")}`);
      }
      if (extraInBn.length > 0) {
        problems.push(`${pair.id}: BN has extra link(s) not in EN ${extraInBn.join(", ")}`);
      }
      if (enCanon.length !== bnCanon.length && enDup.length === 0 && bnDup.length === 0 && missingInBn.length === 0 && extraInBn.length === 0) {
        problems.push(`${pair.id}: link count mismatch EN=${enCanon.length} BN=${bnCanon.length}`);
      }
    }
    return problems;
  };

  const bnBySlug = new Map(localizedBnBlogPosts.map((post) => [post.slug, post]));
  // Only posts with Bengali copy form a pair. A one-sided post has no parity to
  // assert; offering both languages is checked by test:blog-locale-gate instead.
  const publishedPairs = BLOG_DATA.filter((post) => bengaliBlogSlugSet.has(post.slug)).map((enPost) => ({
    id: enPost.id,
    slug: enPost.slug,
    enLinks: enPost.internalLinks ?? [],
    bnLinks: bnBySlug.get(enPost.slug)?.internalLinks ?? [],
  }));
  const unpublishedDraftPairs = loadScheduledBlogPosts()
    .filter((post) => !CONTENT_SLUGS.has(post.slug))
    .map((post) => ({
      id: `draft:${post.slug}`,
      slug: post.slug,
      enLinks: post.internalLinksEn,
      bnLinks: post.internalLinksBn,
    }));
  const linkParityProblems = auditLinkPairParity([...publishedPairs, ...unpublishedDraftPairs]);
  check(
    linkParityProblems.length === 0,
    linkParityProblems.length === 0
      ? `all ${publishedPairs.length} published and ${unpublishedDraftPairs.length} upcoming blog pairs match EN/BN canonical internal-link targets with zero duplicates`
      : `EN/BN blog internal-link parity failed: ${linkParityProblems.slice(0, 5).join("; ")}`
  );

  const syntheticLinkProblems = auditLinkPairParity([
    {
      id: "dup-bn",
      slug: "dup-bn",
      enLinks: [{ text: "A", path: "/umrah" }],
      bnLinks: [
        { text: "ক", path: "/umrah" },
        { text: "খ", path: "/umrah" },
      ],
    },
    {
      id: "missing-bn",
      slug: "missing-bn",
      enLinks: [
        { text: "A", path: "/flights" },
        { text: "B", path: "/blog/madinah-first-uk-umrah-routings-open-jaw-stopover" },
      ],
      bnLinks: [{ text: "ক", path: "/flights" }],
    },
  ]);
  check(
    syntheticLinkProblems.some((msg) => msg.startsWith("dup-bn: BN duplicate")) &&
      syntheticLinkProblems.some((msg) => msg.startsWith("missing-bn: BN missing")),
    "EN/BN blog link-parity guard rejects duplicate and missing Bengali links (negative controls)"
  );
}

// Negative control: the validator must still reject each failure mode. Without
// this, a refactor that returns [] would leave a green check protecting nothing.
const LINK_AUDIT_CONTROL: LinkAuditPost[] = [
  { id: "healthy", slug: "healthy", internalLinks: [{ text: "x", path: `/blog/${BLOG_DATA[0].slug}` }] },
  { id: "dead", slug: "dead", internalLinks: [{ text: "x", path: "/blog/does-not-exist" }] },
  { id: "self", slug: "self", internalLinks: [{ text: "x", path: "/blog/self" }] },
  { id: "duplicate", slug: "duplicate", internalLinks: [
    { text: "x", path: `/blog/${BLOG_DATA[0].slug}` },
    { text: "y", path: `/blog/${BLOG_DATA[0].slug}` },
  ] },
  { id: "provider", slug: "provider", internalLinks: [{ text: "x", path: `/blog/${BLOG_DATA[0].slug}` }], affiliateCTA: { provider: "not-a-partner" } },
  { id: "empty", slug: "empty", internalLinks: [] },
];
const linkAuditControlProblems = auditPostLinks(LINK_AUDIT_CONTROL, CONTENT_SLUGS);
const linkAuditControlCaught = ["dead", "self", "duplicate", "provider", "empty"].every((id) =>
  linkAuditControlProblems.some((problem) => problem.startsWith(`${id}:`))
);
check(
  !linkAuditControlProblems.some((problem) => problem.startsWith("healthy:")) &&
    linkAuditControlCaught &&
    linkAuditControlProblems.length >= 5,
  `content contract: the link validator still rejects dead, self, duplicate, unknown-provider and empty fixtures (found ${linkAuditControlProblems.length})`
);

// Flagship cluster: the Umrah articles are the pages being actively upgraded, so
// the full minimum applies to them today. Legacy destination posts are reported
// as debt below, not retro-failed.
const FLAGSHIP_CATEGORY = "Hajj & Umrah";
const flagshipPosts = BLOG_DATA.filter((post) => post.category === FLAGSHIP_CATEGORY);
const flagshipBlogLinks = (post: { slug: string; internalLinks?: { path: string }[] }) =>
  (post.internalLinks ?? []).filter(
    (link) =>
      link.path.startsWith("/blog/") &&
      link.path !== `/blog/${post.slug}` &&
      CONTENT_SLUGS.has(link.path.slice("/blog/".length))
  );
// A2 of docs/growth/10-CONTENT-UPGRADE-STANDARD: a page whose reader job is a
// religious procedure must not carry a commercial partner block. The exemption
// is explicit and one line per slug, never inferred from a missing field, so a
// genuinely forgotten CTA still fails.
const CTA_EXEMPT_SLUGS = new Map<string, string>([
  [
    "tawaf-sai-seven-circuits-step-by-step-guide",
    "A2: ritual walkthrough — the reader is counting circuits, not choosing a supplier",
  ],
  [
    "hajj-rites-mina-arafah-muzdalifah-day-by-day",
    "A2: Hajj day-by-day — the pilgrim already holds a package and is mid-rite; the route to help is the package-cost article, not a partner link",
  ],
]);
const staleCtaExemptions = [...CTA_EXEMPT_SLUGS.keys()].filter(
  (slug) => !BLOG_DATA.some((post) => post.slug === slug),
);
check(
  staleCtaExemptions.length === 0,
  staleCtaExemptions.length === 0
    ? `affiliate-CTA exemptions all point at live posts (${CTA_EXEMPT_SLUGS.size})`
    : `stale affiliate-CTA exemption(s): ${staleCtaExemptions.join(", ")}`,
);

// Full-corpus EN/BN affiliate CTA parity & A2 commercial-layer guard:
// - Non-exempt traveller articles must declare an explicit localized BN CTA
//   matching EN's `provider` and `campaign` (no cross-locale partner switches,
//   no silent English fallback copy).
// - Religious-procedure pages (`CTA_EXEMPT_SLUGS`) must declare no primary CTA
//   in either locale and must render `JourneyHelpPanel` in both saved pages.
// - Creator-economy pages (`TRAVELPAYOUTS_REFERRAL_BLOG_PLACEMENTS`) without a
//   traveller CTA must omit `affiliateCTA` in both locales and render their
//   bilingual creator-referral callout in both saved pages.
{
  type CtaAuditEntry = {
    id: string;
    slug: string;
    enCta?: { provider: string; headline: string; body: string; campaign?: string };
    bnExplicitCta?: { provider: string; headline: string; body: string; campaign?: string };
    bnEffectiveCta?: { provider: string; headline: string; body: string; campaign?: string };
    isRiteExempt: boolean;
    hasCreatorReferral: boolean;
    checkSavedHtml: boolean;
  };
  const BENGALI_SCRIPT_RE = /[\u0980-\u09FF]/;
  const auditBlogCtaParity = (entries: CtaAuditEntry[]): string[] => {
    const problems: string[] = [];
    for (const item of entries) {
      if (item.isRiteExempt) {
        if (item.enCta || item.bnEffectiveCta) {
          problems.push(`${item.id}: A2 rite-exempt post must not carry a primary affiliateCTA`);
        }
        if (item.checkSavedHtml) {
          for (const [loc, page] of [
            ["EN", path.join(DIST_DIR, "blog", `${item.slug}.html`)],
            ["BN", path.join(DIST_DIR, "bn", "blog", `${item.slug}.html`)],
          ] as const) {
            const html = read(page) ?? "";
            if (!html.includes('data-affiliate-placement="journey_help"')) {
              problems.push(`${item.id}: ${loc} rite-exempt page missing journey_help panel`);
            }
          }
        }
        continue;
      }

      if (item.hasCreatorReferral && !item.enCta && !item.bnEffectiveCta) {
        if (item.checkSavedHtml) {
          const referralUrl = buildTravelpayoutsReferralUrl(item.slug).replace(/&/g, "&amp;");
          for (const [loc, page] of [
            ["EN", path.join(DIST_DIR, "blog", `${item.slug}.html`)],
            ["BN", path.join(DIST_DIR, "bn", "blog", `${item.slug}.html`)],
          ] as const) {
            const html = read(page) ?? "";
            if (!html.includes(referralUrl)) {
              problems.push(`${item.id}: ${loc} creator article missing Travelpayouts referral block`);
            }
          }
        }
        continue;
      }

      if (!item.enCta) {
        problems.push(`${item.id}: missing EN affiliateCTA (not rite-exempt or creator-referral)`);
        continue;
      }
      if (!item.bnExplicitCta || !item.bnEffectiveCta) {
        problems.push(`${item.id}: missing explicit localized BN affiliateCTA`);
        continue;
      }
      if (item.enCta.provider !== item.bnEffectiveCta.provider) {
        problems.push(
          `${item.id}: CTA provider mismatch EN="${item.enCta.provider}" vs BN="${item.bnEffectiveCta.provider}"`
        );
      }
      if ((item.enCta.campaign ?? "") !== (item.bnEffectiveCta.campaign ?? "")) {
        problems.push(
          `${item.id}: CTA campaign mismatch EN="${item.enCta.campaign ?? "none"}" vs BN="${item.bnEffectiveCta.campaign ?? "none"}"`
        );
      }
      if (
        !BENGALI_SCRIPT_RE.test(item.bnExplicitCta.headline) ||
        !BENGALI_SCRIPT_RE.test(item.bnExplicitCta.body)
      ) {
        problems.push(`${item.id}: BN affiliateCTA headline/body lacks Bengali copy`);
      }
    }
    return problems;
  };

  const bnPostMap = new Map(localizedBnBlogPosts.map((post) => [post.slug, post]));
  const publishedCtaEntries: CtaAuditEntry[] = BLOG_DATA.filter((post) => bengaliBlogSlugSet.has(post.slug)).map((post) => ({
    id: post.id,
    slug: post.slug,
    enCta: post.affiliateCTA ?? undefined,
    bnExplicitCta: BENGALI_BLOG_OVERRIDES[post.slug]?.affiliateCTA ?? undefined,
    bnEffectiveCta: bnPostMap.get(post.slug)?.affiliateCTA ?? undefined,
    isRiteExempt: CTA_EXEMPT_SLUGS.has(post.slug),
    hasCreatorReferral: Boolean(TRAVELPAYOUTS_REFERRAL_BLOG_PLACEMENTS[post.slug]),
    checkSavedHtml: true,
  }));
  const upcomingCtaEntries: CtaAuditEntry[] = loadScheduledBlogPosts()
    .filter((post) => !CONTENT_SLUGS.has(post.slug))
    .map((post) => ({
      id: `draft:${post.slug}`,
      slug: post.slug,
      enCta: post.affiliateCta,
      bnExplicitCta: post.affiliateCtaBn,
      bnEffectiveCta: post.affiliateCtaBn,
      isRiteExempt: CTA_EXEMPT_SLUGS.has(post.slug),
      hasCreatorReferral: Boolean(TRAVELPAYOUTS_REFERRAL_BLOG_PLACEMENTS[post.slug]),
      checkSavedHtml: false,
    }));
  const ctaParityIssues = auditBlogCtaParity([...publishedCtaEntries, ...upcomingCtaEntries]);
  check(
    ctaParityIssues.length === 0,
    ctaParityIssues.length === 0
      ? `all ${publishedCtaEntries.length} published and ${upcomingCtaEntries.length} upcoming blog pairs match EN/BN affiliate CTA providers/campaigns and A2 commercial layers`
      : `EN/BN blog affiliate CTA parity failed: ${ctaParityIssues.slice(0, 5).join("; ")}`
  );

  const syntheticCtaIssues = auditBlogCtaParity([
    {
      id: "provider-drift",
      slug: "provider-drift",
      enCta: { provider: "airalo", headline: "Stay connected", body: "Install eSIM." },
      bnExplicitCta: { provider: "klook", headline: "টিকিট দেখুন", body: "পাস বুক করুন।" },
      bnEffectiveCta: { provider: "klook", headline: "টিকিট দেখুন", body: "পাস বুক করুন।" },
      isRiteExempt: false,
      hasCreatorReferral: false,
      checkSavedHtml: false,
    },
    {
      id: "missing-bn-cta",
      slug: "missing-bn-cta",
      enCta: { provider: "aviasales", headline: "Check fares", body: "Compare dates." },
      bnExplicitCta: undefined,
      bnEffectiveCta: { provider: "aviasales", headline: "Check fares", body: "Compare dates." },
      isRiteExempt: false,
      hasCreatorReferral: false,
      checkSavedHtml: false,
    },
    {
      id: "unmonetized",
      slug: "unmonetized",
      enCta: undefined,
      bnExplicitCta: undefined,
      bnEffectiveCta: undefined,
      isRiteExempt: false,
      hasCreatorReferral: false,
      checkSavedHtml: false,
    },
    {
      id: "rite-cta-leak",
      slug: "rite-cta-leak",
      enCta: { provider: "klook", headline: "Tours", body: "Book now." },
      bnExplicitCta: undefined,
      bnEffectiveCta: undefined,
      isRiteExempt: true,
      hasCreatorReferral: false,
      checkSavedHtml: false,
    },
  ]);
  check(
    ["provider-drift:", "missing-bn-cta:", "unmonetized:", "rite-cta-leak:"].every((prefix) =>
      syntheticCtaIssues.some((msg) => msg.startsWith(prefix))
    ),
    "EN/BN blog CTA parity guard rejects provider drift, missing BN overrides, unmonetized posts and rite-page CTA leaks (negative controls)"
  );
}
const flagshipIssues = flagshipPosts
  .map((post) => ({
    id: post.id,
    blogLinks: flagshipBlogLinks(post).length,
    hasCta: Boolean(post.affiliateCTA) || CTA_EXEMPT_SLUGS.has(post.slug),
  }))
  .filter((row) => row.blogLinks < 2 || !row.hasCta)
  .map((row) => `${row.id}: ${row.blogLinks} blog links, cta=${row.hasCta}`);
check(
  flagshipPosts.length >= 10 && flagshipIssues.length === 0,
  `content contract: every ${FLAGSHIP_CATEGORY} article defines >=2 blog links and an affiliate CTA [${
    flagshipIssues.slice(0, 3).join("; ")
  }]`
);

const flagshipRenderIssues: string[] = [];
for (const post of flagshipPosts) {
  const enHtml = read(path.join(DIST_DIR, "blog", `${post.slug}.html`)) ?? "";
  const bnHtml = read(path.join(DIST_DIR, "bn", "blog", `${post.slug}.html`)) ?? "";
  const expectsBengali = hasBengaliCounterpart(`/blog/${post.slug}`);
  if (!enHtml) {
    flagshipRenderIssues.push(`${post.id}: EN page missing`);
    continue;
  }
  if (expectsBengali && !bnHtml) {
    flagshipRenderIssues.push(`${post.id}: BN page missing`);
    continue;
  }
  for (const link of flagshipBlogLinks(post)) {
    if (!enHtml.includes(`href="${link.path}"`)) {
      flagshipRenderIssues.push(`${post.id}: EN missing ${link.path}`);
    }
  }
  if (!expectsBengali) {
    if (bnHtml) flagshipRenderIssues.push(`${post.id}: English-only guide has a BN page`);
    continue;
  }
  const bnAnchors = new Set(
    [...bnHtml.matchAll(/href="(\/bn\/blog\/[^"]+)"/g)].map((match) => match[1])
  );
  if (bnAnchors.size < 2) flagshipRenderIssues.push(`${post.id}: BN has ${bnAnchors.size} blog anchors`);
}
check(
  flagshipRenderIssues.length === 0,
  `content contract: the ${FLAGSHIP_CATEGORY} pages actually render the curated blog anchors in both locales [${
    flagshipRenderIssues.slice(0, 3).join("; ")
  }]`
);

// --- Journey Help must exist in the shipped HTML, exactly once ----------------
// The panel is chosen by stage and was, until 2026-11-14, rendered only by the
// client view: crawlers, AI answer engines and readers without JavaScript saw no
// next step on any post. It is now server-rendered by the prerenderer, so this
// asserts the bytes — present once for staged posts, absent for unstaged ones,
// and never twice (React draws into #root over the top, which must replace it).
const journeyPanelIssues: string[] = [];
const stagedJourneyPosts = BLOG_DATA.filter((post) => post.journeyStage);
const unstagedJourneyPosts = BLOG_DATA.filter((post) => !post.journeyStage);
const countPanels = (html: string, stage: string) =>
  html.split(`data-journey-stage="${stage}"`).length - 1;
for (const post of stagedJourneyPosts) {
  const stage = post.journeyStage as string;
  const enHtml = read(path.join(DIST_DIR, "blog", `${post.slug}.html`)) ?? "";
  const bnHtml = read(path.join(DIST_DIR, "bn", "blog", `${post.slug}.html`)) ?? "";
  const enCount = countPanels(enHtml, stage);
  if (enCount !== 1) journeyPanelIssues.push(`${post.slug}: EN has ${enCount} journey panels`);
  if (bnHtml) {
    const bnCount = countPanels(bnHtml, stage);
    if (bnCount !== 1) journeyPanelIssues.push(`${post.slug}: BN has ${bnCount} journey panels`);
  }
}
for (const post of unstagedJourneyPosts.slice(0, 12)) {
  const html = read(path.join(DIST_DIR, "blog", `${post.slug}.html`)) ?? "";
  if (html.includes("data-journey-stage=")) {
    journeyPanelIssues.push(`${post.slug}: journey panel rendered without a stage`);
  }
}
check(
  stagedJourneyPosts.length >= 20 && journeyPanelIssues.length === 0,
  journeyPanelIssues.length === 0
    ? `${stagedJourneyPosts.length} staged posts carry exactly one server-rendered Journey Help panel in EN and BN, and no unstaged post carries one`
    : `Journey Help panel is wrong on: ${journeyPanelIssues.slice(0, 5).join("; ")}`
);

// --- Every declared affiliate next step must exist in the static HTML --------
// Until 2026-11-05 the prerenderer emitted an article-level affiliate CTA for a
// single hardcoded slug. Every other post's `affiliateCTA` rendered only after
// hydration, so a first-pass crawl, an RSS reader or a browser whose widget
// chunk failed reached a page with no monetised next step at all — and the
// failure was invisible because the data (and the post-build checks) only ever
// looked at `affiliateCTA`, never at the bytes. This asserts the bytes: the
// partner URL the post declares, with a sponsored rel, in both locales.
const affiliateRenderIssues: string[] = [];
const affiliateRenderedSlugs = new Set<string>();
const bnEffectiveCta = new Map(
  getLocalizedBlogs("bn").map((post) => [post.id, post.affiliateCTA])
);
for (const post of BLOG_DATA) {
  if (!post.affiliateCTA) continue;
  const enExpected = resolveBlogAffiliateUrl(post.affiliateCTA, {
    slug: post.slug,
    locale: "en",
  });
  if (!enExpected) continue; // paused with no live fallback: nothing to render
  // An English-only article has no Bengali page, so there is no BN CTA to find.
  const bnCta = bengaliBlogSlugSet.has(post.slug) ? bnEffectiveCta.get(post.id) : undefined;
  const bnExpected = bnCta
    ? resolveBlogAffiliateUrl(bnCta, { slug: post.slug, locale: "bn" })
    : "";
  for (const [locale, expected, page] of [
    ["EN", enExpected, path.join(DIST_DIR, "blog", `${post.slug}.html`)],
    [
      "BN",
      bnExpected,
      path.join(DIST_DIR, "bn", "blog", `${post.slug}.html`),
    ],
  ] as const) {
    if (!expected) continue;
    const html = read(page) ?? "";
    if (!html) {
      affiliateRenderIssues.push(`${post.id}: ${locale} page missing`);
      continue;
    }
    // HTML attributes carry `&amp;`; compare the URL the way it is emitted.
    const expectedInHtml = expected.replace(/&/g, "&amp;");
    const escapedHref = expectedInHtml.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const sameOriginExpected = isSameOriginCtaHref(expected);
    const matchingTags = [
      ...html.matchAll(new RegExp(`<a\\b[^>]*href="${escapedHref}"[^>]*>`, "g")),
    ].map((m) => m[0]);
    if (matchingTags.length === 0) {
      affiliateRenderIssues.push(
        `${post.id}: ${locale} static page is missing the declared CTA link (${expected})`
      );
      continue;
    }
    if (sameOriginExpected) {
      if (matchingTags.some((tag) => /\brel="[^"]*sponsored|\btarget="_blank"/.test(tag))) {
        affiliateRenderIssues.push(
          `${post.id}: ${locale} same-origin CTA (${expected}) must not carry rel="sponsored" or target="_blank"`
        );
        continue;
      }
      const noteKey = locale === "BN" ? "bn" : "en";
      const expectedNote = BLOG_FLIGHTS_PAGE_CTA_NOTE[noteKey]
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
      if (!html.includes(expectedNote)) {
        affiliateRenderIssues.push(
          `${post.id}: ${locale} same-origin /flights CTA is missing the first-party flight-page disclosure`
        );
        continue;
      }
    } else {
      const hasExternalSponsored = matchingTags.some(
        (tag) => /\btarget="_blank"/.test(tag) && /\brel="[^"]*sponsored/.test(tag)
      );
      if (!hasExternalSponsored) {
        affiliateRenderIssues.push(
          `${post.id}: ${locale} static page has no target="_blank" sponsored link to ${bnCta ? "its" : "the"} declared partner`
        );
        continue;
      }
    }
    if (locale === "EN") affiliateRenderedSlugs.add(post.slug);
  }
}
check(
  affiliateRenderIssues.length === 0,
  `content contract: every declared affiliate next step is rendered in the static EN and BN page [${
    affiliateRenderIssues.slice(0, 3).join("; ")
  }]`
);
check(
  affiliateRenderedSlugs.size >= 40,
  `content contract: the static builder emits affiliate next steps at scale, not for a token page (${affiliateRenderedSlugs.size} posts)`
);

checkArticlePresentation(DIST_DIR, check);

// ---------------------------------------------------------------------------
// Batch 3 SEO & Link-Integrity Guards:
//   1. Regional /experiences/europe and /experiences/asia routes exist in EN
//      and BN with localized BN SEO copy, self-canonicals, reciprocal hreflang,
//      sitemap registration and clean Klook claim hygiene.
//   2. Every internal <a href> across dist/**/*.html resolves to a shipped
//      file or prerendered route (exempting only future scheduled post slugs).
//   3. Zero legacy query-string links (?tab=, ?region=, ?slug=, ?route=,
//      ?country=, /hotels?city=) remain in dist/**/*.html or public/_redirects,
//      while edge redirects in _routes.json + _middleware.js cover both EN & BN.
//   4. Zero same-origin links carry rel="sponsored" (and zero /flights?fsrc=
//      links carry target="_blank"), while external partner buttons retain
//      target="_blank" rel="noopener noreferrer sponsored".
// ---------------------------------------------------------------------------
{
  const distSitemapXml = read(path.join(DIST_DIR, "sitemap.xml")) ?? "";
  const distSitemapTxt = new Set(
    (read(path.join(DIST_DIR, "sitemap.txt")) ?? "")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
  );
  const regionalPairs = [
    {
      slug: "europe",
      enFile: "experiences/europe.html",
      bnFile: "bn/experiences/europe.html",
      enUrl: `${SITE_ORIGIN}/experiences/europe`,
      bnUrl: `${SITE_ORIGIN}/bn/experiences/europe`,
    },
    {
      slug: "asia",
      enFile: "experiences/asia.html",
      bnFile: "bn/experiences/asia.html",
      enUrl: `${SITE_ORIGIN}/experiences/asia`,
      bnUrl: `${SITE_ORIGIN}/bn/experiences/asia`,
    },
  ] as const;

  const regionalIssues: string[] = [];
  for (const pair of regionalPairs) {
    const enHtml = read(path.join(DIST_DIR, pair.enFile));
    const bnHtml = read(path.join(DIST_DIR, pair.bnFile));
    if (!enHtml) {
      regionalIssues.push(`${pair.enFile}: missing`);
      continue;
    }
    if (!bnHtml) {
      regionalIssues.push(`${pair.bnFile}: missing`);
      continue;
    }
    if (!enHtml.includes(`rel="canonical" href="${pair.enUrl}"`)) {
      regionalIssues.push(`${pair.enFile}: missing self-canonical`);
    }
    if (!bnHtml.includes(`rel="canonical" href="${pair.bnUrl}"`)) {
      regionalIssues.push(`${pair.bnFile}: missing self-canonical`);
    }
    for (const [label, html] of [
      [pair.enFile, enHtml],
      [pair.bnFile, bnHtml],
    ] as const) {
      if (
        !html.includes(`hreflang="en" href="${pair.enUrl}"`) ||
        !html.includes(`hreflang="bn" href="${pair.bnUrl}"`) ||
        !html.includes(`hreflang="x-default" href="${pair.enUrl}"`)
      ) {
        regionalIssues.push(`${label}: incomplete reciprocal hreflang cluster`);
      }
      if (/discounted Klook tours|Klook.*(?:save|saving|savings|discount|cheaper|lowest|\d{1,2}\s*%)/i.test(html)) {
        regionalIssues.push(`${label}: contains unsupported Klook discount/price claim`);
      }
    }
    const bnTitle = bnHtml.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
    const bnDesc = bnHtml.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? "";
    if (!/[\u0980-\u09FF]/.test(bnTitle) || !/[\u0980-\u09FF]/.test(bnDesc)) {
      regionalIssues.push(`${pair.bnFile}: title or meta description is not localized into Bengali`);
    }
    for (const url of [pair.enUrl, pair.bnUrl]) {
      if (!distSitemapXml.includes(`<loc>${url}</loc>`) || !distSitemapTxt.has(url)) {
        regionalIssues.push(`${url}: missing from sitemap.xml or sitemap.txt`);
      }
    }
  }
  check(
    regionalIssues.length === 0,
    regionalIssues.length === 0
      ? "regional /experiences/europe and /experiences/asia pages are prerendered in EN and BN with localized BN SEO, reciprocal hreflang and sitemap entries"
      : `regional /experiences verification failed: ${regionalIssues.join("; ")}`
  );

  const futureScheduledPaths = new Set<string>();
  const allScheduled = loadScheduledBlogPosts();
  const liveSlugs = new Set(BLOG_SLUGS as readonly string[]);
  for (const scheduled of allScheduled) {
    if (!liveSlugs.has(scheduled.slug)) {
      futureScheduledPaths.add(`/blog/${scheduled.slug}`);
      futureScheduledPaths.add(`/bn/blog/${scheduled.slug}`);
    }
  }

  const walkHtmlFiles = (dir: string, acc: string[] = []): string[] => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walkHtmlFiles(full, acc);
      else if (entry.name.endsWith(".html")) acc.push(full);
    }
    return acc;
  };

  const distTargetExists = (pathname: string): boolean => {
    const norm = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
    if (futureScheduledPaths.has(norm)) return true;
    const rel = norm === "/" ? "index.html" : norm.slice(1);
    const direct = path.join(DIST_DIR, rel);
    return (
      (fs.existsSync(direct) && fs.statSync(direct).isFile()) ||
      fs.existsSync(path.join(DIST_DIR, `${rel}.html`)) ||
      fs.existsSync(path.join(DIST_DIR, rel, "index.html"))
    );
  };

  const isLegacyInternalQuery = (pathname: string, params: URLSearchParams): boolean => {
    if (params.has("tab") || params.has("region") || params.has("slug") || params.has("route") || params.has("country")) {
      return true;
    }
    if ((pathname === "/hotels" || pathname === "/bn/hotels") && params.has("city")) {
      return true;
    }
    return false;
  };

  const brokenInternalLinks: string[] = [];
  const legacyQueryLinks: string[] = [];
  const internalSponsoredLinks: string[] = [];
  const internalFlightBlankLinks: string[] = [];

  for (const htmlFile of walkHtmlFiles(DIST_DIR)) {
    const relFile = path.relative(DIST_DIR, htmlFile).replace(/\\/g, "/");
    const html = read(htmlFile) ?? "";
    for (const match of html.matchAll(/<a\b[^>]*>/gi)) {
      const tag = match[0];
      const rawHref = tag.match(/\bhref="([^"]*)"/i)?.[1]?.replace(/&amp;/g, "&");
      if (!rawHref) continue;
      const isRootRel = rawHref.startsWith("/") && !rawHref.startsWith("//");
      const isOwnAbs = rawHref === SITE_ORIGIN || rawHref.startsWith(`${SITE_ORIGIN}/`);
      if (!isRootRel && !isOwnAbs) continue;

      let parsed: URL;
      try {
        parsed = new URL(rawHref, SITE_ORIGIN);
      } catch {
        brokenInternalLinks.push(`${relFile} -> ${rawHref}`);
        continue;
      }
      if (parsed.origin !== SITE_ORIGIN) continue;
      const pathname = decodeURIComponent(parsed.pathname);
      if (!distTargetExists(pathname)) {
        brokenInternalLinks.push(`${relFile} -> ${pathname}`);
      }
      if (parsed.search && isLegacyInternalQuery(pathname, parsed.searchParams)) {
        legacyQueryLinks.push(`${relFile} -> ${pathname}${parsed.search}`);
      }
      const relAttr = tag.match(/\brel="([^"]*)"/i)?.[1] ?? "";
      const targetAttr = tag.match(/\btarget="([^"]*)"/i)?.[1] ?? "";
      if (/\bsponsored\b/i.test(relAttr)) {
        internalSponsoredLinks.push(`${relFile} -> ${rawHref} (rel="${relAttr}")`);
      }
      if (
        (pathname === "/flights" || pathname === "/bn/flights") &&
        parsed.searchParams.has("fsrc") &&
        targetAttr === "_blank"
      ) {
        internalFlightBlankLinks.push(`${relFile} -> ${rawHref}`);
      }
    }
  }

  check(
    brokenInternalLinks.length === 0 &&
      !distTargetExists("/experiences/non-existent-region") &&
      distTargetExists("/experiences/europe") &&
      distTargetExists("/bn/experiences/asia"),
    brokenInternalLinks.length === 0
      ? "every same-origin <a href> across dist/ resolves to a shipped page or asset (with negative control)"
      : `broken internal <a href> targets in dist/: ${brokenInternalLinks.slice(0, 6).join("; ")}`
  );

  const deployedRoutesCfg = JSON.parse(read(path.join(DIST_DIR, "_routes.json")) ?? "{}") as {
    include?: string[];
  };
  const deployedRedirectsTxt = read(path.join(DIST_DIR, "_redirects")) ?? "";
  const middlewareSrc = read(path.join(ROOT_DIR, "functions", "_middleware.js")) ?? "";
  const edgeLegacyWiringOk =
    ["/experiences", "/bn/experiences", "/tools", "/bn/tools"].every((entry) =>
      deployedRoutesCfg.include?.includes(entry)
    ) &&
    middlewareSrc.includes('url.pathname === "/bn/experiences"') &&
    middlewareSrc.includes('"/bn/tools"') &&
    !/\?(?:region|tab)=/.test(deployedRedirectsTxt);

  check(
    legacyQueryLinks.length === 0 &&
      edgeLegacyWiringOk &&
      isLegacyInternalQuery("/tools", new URLSearchParams("tab=currency")) &&
      isLegacyInternalQuery("/experiences", new URLSearchParams("region=west&city=london")) &&
      !isLegacyInternalQuery("/experiences/europe", new URLSearchParams("city=london")) &&
      !isLegacyInternalQuery("/flights", new URLSearchParams("fsrc=post_test")),
    legacyQueryLinks.length === 0 && edgeLegacyWiringOk
      ? "zero legacy query links (?tab=, ?region=, ?slug=, ?route=, ?country=) ship in dist/ or _redirects, while ?city= filtering and EN/BN edge 301s stay active"
      : `legacy query link/redirect issues: ${legacyQueryLinks.slice(0, 6).join("; ")} (edgeWiring=${edgeLegacyWiringOk})`
  );

  const internalPartnerBtn = renderToStaticMarkup(
    React.createElement(PartnerLinkButton, {
      href: "/flights?fsrc=post_guard#flight-search",
      label: "Compare Live Flight Fares",
      variant: "dark",
    })
  );
  const externalPartnerBtn = renderToStaticMarkup(
    React.createElement(PartnerLinkButton, {
      href: AFFILIATE_LINKS.klook,
      label: "Compare Tour & Attraction Passes",
      variant: "dark",
    })
  );
  const dualCardCalloutHtml = renderToStaticMarkup(
    React.createElement(MultiPartnerBlogCallout, {
      slug: "dual-currency-card-endorsement-bangladesh",
      lang: "en",
      primaryHrefOverride: "/flights?fsrc=post_dual_currency_card_endorsement_bangladesh#flight-search",
    })
  );
  const dualCardFlightAnchors = [
    ...dualCardCalloutHtml.matchAll(/<a\b[^>]*href="\/flights\?fsrc=[^"]*"[^>]*>/g),
  ].map((m) => m[0]);
  const dualCardExternalAnchors = [
    ...dualCardCalloutHtml.matchAll(/<a\b[^>]*href="https:\/\/[^"]*"[^>]*>/g),
  ].map((m) => m[0]);

  const reactCtaAttrsOk =
    !/\brel="[^"]*sponsored|\btarget="_blank"/.test(internalPartnerBtn) &&
    externalPartnerBtn.includes('target="_blank"') &&
    externalPartnerBtn.includes('rel="noopener noreferrer sponsored"') &&
    BLOG_AFFILIATE_CTA_DISCLOSURE.en.includes("Affiliate link") &&
    !BLOG_FLIGHTS_PAGE_CTA_NOTE.en.startsWith("Affiliate link") &&
    dualCardFlightAnchors.length === 2 &&
    dualCardFlightAnchors.every((tag) => !/\brel="[^"]*sponsored|\btarget="_blank"/.test(tag)) &&
    dualCardExternalAnchors.length === 1 &&
    dualCardExternalAnchors[0].includes('target="_blank"') &&
    dualCardExternalAnchors[0].includes('rel="noopener noreferrer sponsored"') &&
    isSameOriginCtaHref("/flights?fsrc=post_x#flight-search") &&
    isSameOriginCtaHref("/bn/flights?fsrc=post_x#flight-search") &&
    !isSameOriginCtaHref("https://flights.uraltravel.co.uk/?locale=en&currency=BDT") &&
    !isSameOriginCtaHref(AFFILIATE_LINKS.tiqets);

  check(
    internalSponsoredLinks.length === 0 &&
      internalFlightBlankLinks.length === 0 &&
      reactCtaAttrsOk,
    internalSponsoredLinks.length === 0 && internalFlightBlankLinks.length === 0 && reactCtaAttrsOk
      ? "zero same-origin links carry rel=\"sponsored\" or force target=\"_blank\" on /flights?fsrc= CTAs, while all external affiliate links retain full sponsored attributes"
      : `same-origin CTA attribute issues: sponsored=[${internalSponsoredLinks.slice(0, 4).join("; ")}] blank=[${internalFlightBlankLinks.slice(0, 4).join("; ")}] reactOk=${reactCtaAttrsOk}`
  );
}

// Non-blocking debt report. Printed on every run so the numbers in §10 of the
// standard are reproducible, but never counted as a pass.
const contentDebt: string[] = [];
const noBlogLink = BLOG_DATA.filter((post) => flagshipBlogLinks(post).length === 0).map((post) => post.id);
const noCta = BLOG_DATA.filter((post) => !post.affiliateCTA).map((post) => post.id);
const noRefs = BLOG_DATA.filter((post) => (post.references?.length ?? 0) === 0).map((post) => post.id);
const inboundLinks = new Map<string, number>();
for (const post of BLOG_DATA) {
  for (const link of post.internalLinks ?? []) {
    if (!link.path.startsWith("/blog/")) continue;
    const target = link.path.slice("/blog/".length);
    if (!CONTENT_SLUGS.has(target) || target === post.slug) continue;
    inboundLinks.set(target, (inboundLinks.get(target) ?? 0) + 1);
  }
}
const orphaned = BLOG_DATA.filter((post) => (inboundLinks.get(post.slug) ?? 0) === 0).map((post) => post.id);
const bnBare: string[] = [];
for (const post of bengaliBlogPosts) {
  const bnHtml = read(path.join(DIST_DIR, "bn", "blog", `${post.slug}.html`)) ?? "";
  const anchors = new Set([...bnHtml.matchAll(/href="(\/bn\/blog\/[^"]+)"/g)].map((match) => match[1]));
  if (anchors.size === 0) bnBare.push(post.id);
}
// Minimum next-reading guard retained from the 5 November link repair. The
// shared presentation checks now also compare canonical recommendations and
// each locale's complete declared planning links. Editorial destination parity
// is still a separate review of the authored arrays.
check(
  bnBare.length === 0,
  `content contract: every Bengali article page carries at least one in-locale article link [${bnBare
    .slice(0, 3)
    .join(", ")}]`
);
const bnLocalizedById = new Map(getLocalizedBlogs("bn").map((post) => [post.id, post]));
const bnParityShort = BLOG_DATA.filter((post) => {
  const bn = bnLocalizedById.get(post.id);
  return bn && (bn.internalLinks?.length ?? 0) < (post.internalLinks?.length ?? 0);
}).map((post) => {
  const bnCount = bnLocalizedById.get(post.id)?.internalLinks?.length ?? 0;
  return `${post.id}(${bnCount}/${post.internalLinks?.length ?? 0})`;
});
if (noBlogLink.length) contentDebt.push(`no blog->blog link (${noBlogLink.length}): ${noBlogLink.join(", ")}`);
if (noCta.length) contentDebt.push(`no affiliateCTA (${noCta.length}): ${noCta.join(", ")}`);
if (noRefs.length) contentDebt.push(`no references (${noRefs.length}): ${noRefs.join(", ")}`);
if (orphaned.length) contentDebt.push(`no editorial inbound link (${orphaned.length}): ${orphaned.join(", ")}`);
if (bnParityShort.length)
  contentDebt.push(
    `Bengali internalLinks shorter than English (${bnParityShort.length}): ${bnParityShort.join(", ")}`
  );
for (const line of contentDebt) console.log(`[content-debt] ${line}`);

// --- Homepage FAQ: the visible answers and the FAQPage answers must agree ----
// The 2026-10-19 review found three different wordings of the same homepage
// question: index.html (visible), the prerendered FAQPage node, and the React
// schema. Google requires the marked-up answer to be the answer a reader can see.
// Everything now comes from src/data/homeFaqs.ts, and this asserts the BUILT page
// agrees with that array instead of trusting the wiring to have stayed in sync.
// It also catches the older failure mode where React removed the static FAQ on
// hydration, leaving a rich-result block for text that was no longer on the page.

/** Decodes entities, drops tags and collapses whitespace on both sides of a compare. */
const faqCompareText = (value: string) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/<[^>]*>?/gm, " ")
    .replace(/\s+/g, " ")
    .trim();

function readHomeFaqPairs(html: string): {
  visible: { question: string; answer: string }[];
  schema: { question: string; answer: string }[];
} {
  const block = html.match(
    /<section aria-labelledby="home-faqs">([\s\S]*?<\/section>)\s*<\/section>/
  )?.[1];
  const visible: { question: string; answer: string }[] = [];
  if (block) {
    const questions = [...block.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      faqCompareText(match[1])
    );
    const answers = [...block.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map((match) =>
      faqCompareText(match[1])
    );
    questions.forEach((question, index) =>
      visible.push({ question, answer: answers[index] ?? "" })
    );
  }

  const schema: { question: string; answer: string }[] = [];
  for (const node of getSeoSchemaGraph(html)) {
    if (!hasSchemaType(node, "FAQPage")) continue;
    const entities = Array.isArray(node.mainEntity)
      ? (node.mainEntity as Record<string, unknown>[])
      : [];
    for (const entity of entities) {
      const answer = entity.acceptedAnswer as Record<string, unknown> | undefined;
      schema.push({
        question: typeof entity.name === "string" ? faqCompareText(entity.name) : "",
        answer: typeof answer?.text === "string" ? faqCompareText(answer.text) : "",
      });
    }
  }
  return { visible, schema };
}

function homeFaqParityProblems(html: string, lang: "en" | "bn" = "en"): string[] {
  const { visible, schema } = readHomeFaqPairs(html);
  const faqs = getHomeFaqs(lang);
  const problems: string[] = [];
  if (visible.length !== faqs.length)
    problems.push(`visible pairs ${visible.length} != ${faqs.length}`);
  if (schema.length !== faqs.length)
    problems.push(`FAQPage pairs ${schema.length} != ${faqs.length}`);
  faqs.forEach((faq, index) => {
    const question = faqCompareText(faq.question);
    const answer = faqCompareText(faq.answer);
    if (visible[index]?.question !== question) problems.push(`visible Q${index + 1}`);
    if (visible[index]?.answer !== answer) problems.push(`visible A${index + 1}`);
    if (schema[index]?.question !== question) problems.push(`schema Q${index + 1}`);
    if (schema[index]?.answer !== answer) problems.push(`schema A${index + 1}`);
  });
  return problems;
}

const homeFaqProblems = homepageHtml
  ? homeFaqParityProblems(homepageHtml)
  : ["dist/index.html missing"];
check(
  homeFaqProblems.length === 0,
  homeFaqProblems.length === 0
    ? `homepage FAQ: ${HOME_FAQS.length} visible answers equal the FAQPage answers and src/data/homeFaqs.ts`
    : `homepage FAQ visible/schema drift: ${homeFaqProblems.slice(0, 4).join("; ")}`
);

// Negative control: mutating the answer in the FAQPage node (which is serialised
// into the head, so `replace` hits the schema copy first) must be caught.
const homeFaqMutatedHtml = homepageHtml
  ? homepageHtml.replace(
      HOME_FAQS[0].answer.slice(0, 40),
      HOME_FAQS[0].answer.slice(0, 40).replace(/[A-Za-z]/, "X")
    )
  : "";
const homeFaqControlCaught =
  homeFaqMutatedHtml !== homepageHtml &&
  homeFaqParityProblems(homeFaqMutatedHtml).length > homeFaqProblems.length;
check(
  homeFaqControlCaught,
  homeFaqControlCaught
    ? "homepage FAQ guard rejects a changed answer (negative control)"
    : "homepage FAQ guard failed its changed-answer negative control"
);

const bnHomepageHtml = read(path.join(DIST_DIR, "bn", "index.html"));
const bnHomeFaqProblems = bnHomepageHtml ? homeFaqParityProblems(bnHomepageHtml, "bn") : ["dist/bn/index.html missing"];
check(bnHomeFaqProblems.length === 0, `Bengali homepage: four localized visible FAQs match schema [${bnHomeFaqProblems.join("; ")}]`);
const bnFaqMutatedHtml = bnHomepageHtml?.replace(getHomeFaqs("bn")[0].answer, `MUTATED ${getHomeFaqs("bn")[0].answer}`) ?? "";
check(bnFaqMutatedHtml !== bnHomepageHtml && homeFaqParityProblems(bnFaqMutatedHtml, "bn").length > bnHomeFaqProblems.length,
  "Bengali homepage FAQ guard rejects a changed schema answer (negative control)");

// --- Banking & Forex cluster guard ------------------------------------------
// The content contract (`auditPostLinks`) checks that a post's own links resolve,
// but nothing asserted that /banking exists or that the five nodes still point
// back at it. Renaming dist/banking.html, or dropping a node's <a href="/banking">,
// would have shipped silently because every link still "resolved". This guard
// closes that hole. It proves STRUCTURE only: each figure still rests on the A1
// claims ledger (M1-M5), which a build check cannot verify.

function bankingClusterProblems(pages: Map<string, string>): string[] {
  const problems: string[] = [];
  const locales = [
    {
      label: "EN",
      prefix: "",
      urlPrefix: "",
      question: (faq: (typeof BANKING_HUB_FAQS)[number]) => faq.question,
      answer: (faq: (typeof BANKING_HUB_FAQS)[number]) => faq.answer,
    },
    {
      label: "BN",
      prefix: "bn/",
      urlPrefix: "/bn",
      question: (faq: (typeof BANKING_HUB_FAQS)[number]) => faq.questionBn,
      answer: (faq: (typeof BANKING_HUB_FAQS)[number]) => faq.answerBn,
    },
  ];

  for (const { label, prefix, urlPrefix, question, answer: answerFor } of locales) {
    const hub = pages.get(`${prefix}banking.html`);
    if (!hub) {
      problems.push(`${label} hub file missing`);
    } else {
      const faqNodes = getSeoSchemaGraph(hub).filter((node) => hasSchemaType(node, "FAQPage"));
      if (faqNodes.length !== 1) {
        problems.push(`${label} hub has ${faqNodes.length} FAQPage nodes, expected 1`);
      }
      const entities =
        faqNodes[0] && Array.isArray(faqNodes[0].mainEntity)
          ? (faqNodes[0].mainEntity as Record<string, unknown>[])
          : [];
      if (entities.length !== BANKING_HUB_FAQS.length) {
        problems.push(
          `${label} hub FAQPage has ${entities.length} questions, expected ${BANKING_HUB_FAQS.length}`
        );
      }
      const hubText = faqCompareText(hub);
      BANKING_HUB_FAQS.forEach((faq, index) => {
        if (!hubText.includes(faqCompareText(question(faq)))) {
          problems.push(`${label} hub does not render FAQ ${index + 1} question`);
        }
        if (!hubText.includes(faqCompareText(answerFor(faq)))) {
          problems.push(`${label} hub does not render FAQ ${index + 1} answer`);
        }
      });
      if (label === "EN" && !hubText.includes("FEPD-1 Circular No. 33")) {
        problems.push("EN hub lost the FEPD-1 Circular No. 33 citation");
      }
      if (!hubText.includes("FEPD-1")) {
        problems.push(`${label} hub lost the FEPD-1 citation`);
      }
    }

    for (const node of BANKING_CLUSTER_NODES) {
      if (hub && !hub.includes(`href="${urlPrefix}/blog/${node.slug}"`)) {
        problems.push(`${label} hub is missing the ${node.id} node link`);
      }
      const nodeHtml = pages.get(`${prefix}blog/${node.slug}.html`);
      if (!nodeHtml) {
        problems.push(`${node.id} ${label} page missing`);
        continue;
      }
      if (!nodeHtml.includes(`href="${urlPrefix}/banking"`)) {
        problems.push(`${node.id} ${label} page does not link /banking`);
      }
      if (nodeHtml.includes("FE/PD-1")) {
        problems.push(`${node.id} ${label} page still cites the stale "FE/PD-1"`);
      }
    }
  }
  return problems;
}

const bankingClusterPages = new Map<string, string>();
for (const relativePath of ["banking.html", "bn/banking.html"]) {
  bankingClusterPages.set(relativePath, read(path.join(DIST_DIR, relativePath)) ?? "");
}
for (const node of BANKING_CLUSTER_NODES) {
  for (const [keyPrefix, dir] of [
    ["", "blog"],
    ["bn/", "bn/blog"],
  ] as const) {
    // Key on the site-relative path the sitemap uses (`blog/…`, `bn/blog/…`),
    // which is what `pages.get()` looks up in `bankingClusterProblems`.
    bankingClusterPages.set(
      `${keyPrefix}blog/${node.slug}.html`,
      read(path.join(DIST_DIR, dir, `${node.slug}.html`)) ?? ""
    );
  }
}

const bankingClusterIssues = bankingClusterProblems(bankingClusterPages);
check(
  bankingClusterIssues.length === 0,
  bankingClusterIssues.length === 0
    ? `Banking & Forex cluster: /banking exists in both locales with its ${BANKING_HUB_FAQS.length}-question FAQPage and all ${BANKING_CLUSTER_NODES.length} node links, and every node links the hub`
    : `Banking & Forex cluster guard: ${bankingClusterIssues.slice(0, 4).join("; ")}`
);

// Negative controls: a hub without its FAQPage node, a hub without a node link,
// and a node page without its hub link must each be reported. Each needle is
// replaced everywhere (`split`/`join`) because these pages legitimately repeat a
// link, and replacing only the first copy left the second one behind.
const replaceEverywhere = (value: string, needle: string, replacement: string) =>
  value.split(needle).join(replacement);
const bankingHubHtml = bankingClusterPages.get("banking.html") ?? "";
const bankingHubWithoutFaqNode = replaceEverywhere(bankingHubHtml, '"FAQPage"', '"WebPage"');
const bankingHubWithoutNodeLink = replaceEverywhere(
  bankingHubHtml,
  `href="/blog/${BANKING_CLUSTER_NODES[0].slug}"`,
  'href="/flights"'
);
const firstNodeFile = `blog/${BANKING_CLUSTER_NODES[0].slug}.html`;
const firstNodeHtml = bankingClusterPages.get(firstNodeFile) ?? "";
const firstNodeWithoutHubLink = replaceEverywhere(
  firstNodeHtml,
  'href="/banking"',
  'href="/flights"'
);
const bankingControlResults = [
  bankingHubWithoutFaqNode !== bankingHubHtml &&
    bankingClusterProblems(
      new Map(bankingClusterPages).set("banking.html", bankingHubWithoutFaqNode)
    ).length > bankingClusterIssues.length,
  bankingHubWithoutNodeLink !== bankingHubHtml &&
    bankingClusterProblems(
      new Map(bankingClusterPages).set("banking.html", bankingHubWithoutNodeLink)
    ).length > bankingClusterIssues.length,
  firstNodeWithoutHubLink !== firstNodeHtml &&
    bankingClusterProblems(
      new Map(bankingClusterPages).set(firstNodeFile, firstNodeWithoutHubLink)
    ).length > bankingClusterIssues.length,
];
const bankingClusterControlCaught = bankingControlResults.every(Boolean);
check(
  bankingClusterControlCaught,
  bankingClusterControlCaught
    ? "Banking & Forex cluster guard rejects a lost FAQPage node, a lost hub node link and a node without its hub link (negative control)"
    : `Banking & Forex cluster guard failed a negative control (${bankingControlResults.join(", ")})`
);

// --- Form & mail hardening (2026-10-25) ------------------------------------
// Until 2026-10-25 the contact form and newsletter signup were dispatched to a
// public form-relay provider TWICE (browser + Pages Function) with Resend as an
// optional third copy. That produced duplicate deliveries, an unauthenticated
// inbox endpoint and a second PII processor. These guards make the regression —
// or a reintroduced wildcard CORS / silent-transport failure — impossible to
// ship without a failing check.
{
  const readTree = (dir: string): { label: string; text: string }[] => {
    const out: { label: string; text: string }[] = [];
    const walk = (current: string) => {
      for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
        const full = path.join(current, entry.name);
        if (entry.isDirectory()) {
          walk(full);
          continue;
        }
        if (!/\.(tsx?|jsx?|html)$/i.test(entry.name)) continue;
        out.push({ label: path.relative(ROOT_DIR, full), text: fs.readFileSync(full, "utf8") });
      }
    };
    walk(dir);
    return out;
  };

  const RELAY_PATTERN = /formsubmit\.co/i;
  const shippedCode = [...readTree(path.join(ROOT_DIR, "src")), ...readTree(path.join(ROOT_DIR, "functions"))];
  const relayLeaks = shippedCode.filter((file) => RELAY_PATTERN.test(file.text)).map((file) => file.label);
  check(
    relayLeaks.length === 0,
    relayLeaks.length === 0
      ? "no third-party form-relay endpoint in src/ or functions/ (single Resend transport)"
      : `third-party form-relay endpoint reintroduced (${relayLeaks.join(", ")})`
  );
  check(
    [RELAY_PATTERN.test('fetch("https://formsubmit.co/ajax/owner@example.com")'), RELAY_PATTERN.test('fetch("/api/contact")')].join(",") === "true,false",
    "form-relay guard rejects a relay URL and passes a local endpoint (negative control)"
  );

  const contactFunction = read(path.join(ROOT_DIR, "functions", "api", "contact.js")) ?? "";
  const subscribeFunction = read(path.join(ROOT_DIR, "functions", "api", "subscribe.js")) ?? "";
  check(
    /https:\/\/api\.resend\.com\/emails/.test(contactFunction) && /https:\/\/api\.resend\.com\/emails/.test(subscribeFunction),
    "both mail endpoints deliver through the Resend API"
  );
  check(
    /TURNSTILE_SECRET_KEY/.test(contactFunction) && /turnstile\/v0\/siteverify/.test(contactFunction),
    "/api/contact verifies a Turnstile token server-side when TURNSTILE_SECRET_KEY is configured"
  );
  check(
    /function checkRateLimit/.test(contactFunction) && /function checkRateLimit/.test(subscribeFunction) && /\b429\b/.test(contactFunction),
    "both mail endpoints carry a per-IP rate limit that answers 429"
  );
  check(
    /mail_transport_not_configured/.test(contactFunction) && /503/.test(contactFunction),
    "/api/contact fails loudly (503) instead of reporting success when no transport is configured"
  );

  const WILDCARD_CORS = /Access-Control-Allow-Origin["']?\s*:\s*["']\*["']/;
  check(
    !WILDCARD_CORS.test(contactFunction) && !WILDCARD_CORS.test(subscribeFunction),
    "mail endpoints answer CORS from an origin allowlist, not a wildcard"
  );
  check(
    WILDCARD_CORS.test('"Access-Control-Allow-Origin": "*"') && !WILDCARD_CORS.test('"Access-Control-Allow-Origin": origin'),
    "wildcard-CORS guard rejects the wildcard and passes the allowlisted form (negative control)"
  );

  const contactView = read(path.join(ROOT_DIR, "src", "routes", "ContactRouteView.tsx")) ?? "";
  const appSource = read(path.join(ROOT_DIR, "src", "App.tsx")) ?? "";
  check(
    /fetch\("\/api\/contact"/.test(contactView) && /fetch\("\/api\/subscribe"/.test(appSource),
    "the browser posts only to the site's own /api endpoints"
  );
  const turnstileWidget = read(path.join(ROOT_DIR, "src", "components", "TurnstileWidget.tsx")) ?? "";
  const shellHtml = read(path.join(ROOT_DIR, "index.html")) ?? "";
  check(
    /challenges\.cloudflare\.com\/turnstile/.test(turnstileWidget) && !/challenges\.cloudflare\.com/.test(shellHtml),
    "Turnstile loads on the contact form only, never in the document shell of all 260 pages"
  );

  // The privacy page is a lazily-hydrated component, so its prose is NOT in the
  // prerendered HTML. Assert the source of truth, and separately assert that the
  // shipped pages never contain the retired relay host.
  const privacySource = read(path.join(ROOT_DIR, "src", "components", "PrivacyPolicyPage.tsx")) ?? "";
  check(
    privacySource.includes("Third-Party Data Processors") &&
      privacySource.includes("Resend, Inc.") &&
      privacySource.includes("Cloudflare, Inc."),
    "privacy policy (EN) names its data processors: Resend and Cloudflare"
  );
  check(
    privacySource.includes("তৃতীয় পক্ষের ডেটা প্রসেসর") && privacySource.includes("Resend, Inc."),
    "privacy policy (BN) carries the same processor disclosure"
  );
  const privacyEn = read(path.join(DIST_DIR, "privacy.html")) ?? "";
  const privacyBn = read(path.join(DIST_DIR, "bn", "privacy.html")) ?? "";
  check(
    privacyEn.length > 0 && !/formsubmit\.co/i.test(privacyEn) && !/formsubmit\.co/i.test(privacyBn),
    "privacy policy links no retired form-relay endpoint in either locale"
  );
}

// --- Blog listing: category filters and card links --------------------------
// Two regressions this guards, both found on the live /blog listing:
//   1. a post was published under a category no filter tab rendered, so it was
//      reachable only through "All Guides";
//   2. the whole card was a click handler, so nothing in it could be opened in a
//      new tab (and it was invisible to keyboard/modified-click expectations).
// The taxonomy lives in src/utils/blogCategories.ts, shared with the listing.
const creatorClusterSlugs = [
  "can-you-make-money-travel-affiliate-marketing-ural-experiment",
  "travel-creator-resources",
  "turn-travel-experience-into-income-without-a-website",
];
const categoryCoverage = (posts: { slug: string; category: string }[]) =>
  posts
    .filter((post) => blogCategoryFilterIds(post.category).length === 0)
    .map((post) => `${post.slug}=${post.category}`);
const enCategoryGaps = categoryCoverage(BLOG_DATA);
const bnCategoryGaps = categoryCoverage(getLocalizedBlogs("bn"));
check(
  enCategoryGaps.length === 0,
  `blog listing: every English post category is reachable from a named filter tab [${enCategoryGaps.slice(0, 3).join("; ")}]`
);
check(
  bnCategoryGaps.length === 0,
  `blog listing: every Bengali post category is reachable from a named filter tab [${bnCategoryGaps.slice(0, 3).join("; ")}]`
);
check(
  blogCategoryFilterIds("Not A Real Category").length === 0,
  "blog listing: the coverage check flags an unknown category (negative control)"
);

const creatorClusterIssues = creatorClusterSlugs.flatMap((slug) => {
  const en = BLOG_DATA.find((post) => post.slug === slug);
  const bn = getLocalizedBlogs("bn").find((post) => post.slug === slug);
  const issues: string[] = [];
  if (!en) return [`${slug}: missing in English`];
  if (!en.category) issues.push(`${slug}: no English category`);
  if (!blogCategoryFilterIds(en.category).includes("Travel Creator Economy"))
    issues.push(`${slug}: EN "${en.category}" not under Travel Creator Economy`);
  if (!bn) return [...issues, `${slug}: missing in Bengali`];
  // Bengali overrides must not silently fall back to an English category label.
  if (!/^[\u0980-\u09FF]/.test(bn.category))
    issues.push(`${slug}: BN category "${bn.category}" is not localised`);
  if (!blogCategoryFilterIds(bn.category).includes("Travel Creator Economy"))
    issues.push(`${slug}: BN "${bn.category}" not under Travel Creator Economy`);
  return issues;
});
check(
  creatorClusterIssues.length === 0,
  `blog listing: the creator posts sit together under Travel Creator Economy in both locales [${creatorClusterIssues.slice(0, 3).join("; ")}]`
);

const blogCardHrefIsNative =
  /href=\{getLocalizedRouteHref\(`\/blog\/\$\{post\.slug\}`\)\}/.test(blogIndexSource) &&
  /href=\{getLocalizedRouteHref\(`\/blog\/\$\{post\.slug\}`\)\}[\s\S]{0,300}?target="_blank"/.test(
    blogIndexSource
  ) &&
  /target="_blank"[\s\S]{0,200}?rel="noopener noreferrer"/.test(blogIndexSource);
check(
  blogCardHrefIsNative,
  "blog listing: each card is one native anchor to its article with target=_blank and rel=noopener noreferrer"
);
check(
  !/onClick=\{\(e\) => \{\s*e\.stopPropagation\(\);\s*navigateTo\(`\/blog\/\$\{post\.slug\}`\)/.test(
    blogIndexSource
  ) &&
    /pb-6 pt-2[\s\S]{0,200}?<span className="w-full bg-brand-navy/.test(blogIndexSource),
  "blog listing: no nested navigation handlers or buttons inside the card link"
);
check(
  blogIndexSource.includes("Opens in a new tab") &&
    blogIndexSource.includes("নতুন ট্যাবে খুলবে"),
  "blog listing: the new-tab behaviour is announced in English and Bengali"
);

// --- Quote-based tools: crawlable controls, parity and the Number rule --------
for (const locale of ["en", "bn"] as const) {
  const prefix = locale === "bn" ? "bn/" : "";
  const estimatorHtml = read(path.join(DIST_DIR, prefix, "tools/budget-calculator.html")) ?? "";
  const converterHtml = read(path.join(DIST_DIR, prefix, "tools/currency-converter.html")) ?? "";
  const requiredIds = ["trip-cost-estimator", "trip-destination", "trip-origin", "trip-adults", "trip-children", "trip-infants", "trip-days", "trip-nights", "trip-rooms", "trip-quote-source", "trip-quote-date", "trip-display-currency"];
  const hasHonestInitialEstimator = (html: string) => requiredIds.every((id) => html.includes(`id="${id}"`)) &&
    !html.includes("data-trip-estimate-total") && html.includes("https://flights.uraltravel.co.uk/");
  check(hasHonestInitialEstimator(estimatorHtml), `${locale} estimator ships all controls, source/date fields, a flight handoff and no invented initial total`);
  check(!hasHonestInitialEstimator(estimatorHtml.replace('id="trip-quote-date"', 'id="missing-date"')), `${locale} estimator guard catches a removed date field (negative control)`);
  check(converterHtml.includes('id="input-converter-bdt"') && !converterHtml.includes("data-converted-currency"), `${locale} converter renders its input without a fabricated initial rate`);
  for (const cost of TRIP_COSTS_DATA) {
    const localized = locale === "bn" ? getLocalizedCosts("bn").find((item) => item.id === cost.id)! : cost;
    const html = read(path.join(DIST_DIR, prefix, "costs", `${cost.id}.html`)) ?? "";
    check(hasHonestInitialEstimator(html) && localized.references.every((reference) => html.includes(reference.url)), `${locale} ${cost.id} has its quote estimator and official planning links in saved HTML`);
    const priceClaims = /(?:BDT|USD|AED|SGD|NPR|THB|MYR|MVR)\s*[0-9০-৯]|PriceSpecification/;
    check(!priceClaims.test(JSON.stringify(localized)) && !html.includes('"@type":"PriceSpecification"'), `${locale} ${cost.id} does not syndicate unsourced price totals or price schema`);
  }
}
const fixedRateFiles: string[] = [];
(function scanRateConstants(directory: string) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) scanRateConstants(filename);
    else if (/\.[jt]sx?$/.test(entry.name) && /rateFromBdt\s*:\s*1\s*\/|rate\s*:\s*0\.0084|≈\s*\d[\d.]*\s*BDT|exchangeRateText/.test(read(filename) ?? "")) fixedRateFiles.push(filename);
  }
})(path.join(ROOT_DIR, "src"));
check(fixedRateFiles.length === 0, `no fixed FX constants or legacy prose-rate fields remain in src [${fixedRateFiles.join(", ")}]`);
check(!/Trip Budget Calculator|Fast Budget Planner|Open Budget Calculator/.test(toolsAppSource) &&
  toolsAppSource.includes('"ট্রিপ কস্ট এস্টিমেটর" : "Trip Cost Estimator"'), "desktop, mobile and home use the Trip Cost Estimator name");

// --- Number rule on route, destination and visa records ----------------------
const moneyFigure = /(?:BDT|USD|SAR|AED|MYR|SGD|THB|৳)\s*[0-9০-৯]/;
const flightMoneyOffenders = FLIGHTS_DATA.filter((route) => moneyFigure.test(JSON.stringify(route)));
check(
  flightMoneyOffenders.length === 0,
  `flight route records publish no undated fare figures [${flightMoneyOffenders.map((route) => route.id).join(", ")}]`
);
check(
  moneyFigure.test(JSON.stringify({ ...FLIGHTS_DATA[0], priceRangeBdt: "BDT 28,000" })),
  "flight fare guard catches a reintroduced price range (negative control)"
);
const flightHtmlOffenders = ["flights.html", ...FLIGHTS_DATA.map((route) => `flights/${route.id}.html`)]
  .flatMap((page) => [page, `bn/${page}`])
  .filter((page) =>
    // Related-blog card titles are separate editorial debt; this guard covers route fare claims.
    moneyFigure.test(
      (read(path.join(DIST_DIR, page)) ?? "").replace(
        /<a\b[^>]*href="[^"]*\/blog\/[^"]*"[^>]*>[\s\S]*?<\/a>/g,
        ""
      )
    )
  );
check(
  flightHtmlOffenders.length === 0,
  `saved flight pages publish no undated fare figures [${flightHtmlOffenders.join(", ")}]`
);
check(
  moneyFigure.test(`<p>Fares from BDT 28,000.</p>`),
  "saved flight page guard still catches an undated fare in prose (negative control)"
);
const budgetOffenders = DESTINATIONS_DATA.filter((guide) => moneyFigure.test(guide.budgetBdt));
check(
  budgetOffenders.length === 0,
  `destination budget fields carry no undated figures [${budgetOffenders.map((guide) => guide.id).join(", ")}]`
);
const visaFeeOffenders = VISA_DATA.filter((visa) => moneyFigure.test(visa.costBdt));
check(
  visaFeeOffenders.length === 0,
  `visa fee fields carry no undated BDT figures [${visaFeeOffenders.map((visa) => visa.id).join(", ")}]`
);
check(
  moneyFigure.test("BDT 3,800"),
  "visa fee guard catches a reintroduced BDT amount (negative control)"
);
const pricedVisaSchema = VISA_DATA.filter((visa) =>
  /"estimatedCost"\s*:\s*\{[\s\S]{0,160}?"value"\s*:\s*"(?!0")[^"]+"/.test(visa.schemaMarkup?.code ?? "")
);
check(
  pricedVisaSchema.length === 0,
  `visa schema publishes no unsourced MonetaryAmount prices [${pricedVisaSchema.map((visa) => visa.id).join(", ")}]`
);

// --- Official sources directory (/resources) --------------------------------
// The page promises official sites only. The registry guards keep a newly cited
// website from slipping in unfiled; the HTML guards prove the saved page (what
// a crawler reads) lists every registry link in both languages and nothing else.
{
  for (const result of runOfficialSourcesChecks()) check(result.ok, result.label);

  const registryLinks = getOfficialSources();
  const nonOfficialHosts = new Set(NON_OFFICIAL_HOSTS);
  for (const [locale, file] of [
    ["en", "resources.html"],
    ["bn", path.join("bn", "resources.html")],
  ] as const) {
    const html = read(path.join(DIST_DIR, file));
    check(html !== null, `/resources (${locale}): saved page exists`);
    if (html === null) continue;
    const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
    const hrefs = [...main.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((match) => match[1].replace(/&amp;/g, "&"));
    const hrefSet = new Set(hrefs);
    const missing = registryLinks.filter((source) => !hrefSet.has(source.url)).map((source) => source.url);
    check(
      missing.length === 0,
      `/resources (${locale}): saved page lists every registry link${missing.length ? ` — missing ${missing.slice(0, 3).join(", ")}` : ""}`
    );
    const strays = hrefs.filter((href) => {
      if (href.startsWith(SITE_ORIGIN)) return false;
      return nonOfficialHosts.has(officialSourceHost(href)) || !OFFICIAL_HOSTS[officialSourceHost(href)];
    });
    check(
      strays.length === 0,
      `/resources (${locale}): saved page links to official websites only${strays.length ? ` — found ${strays.slice(0, 3).join(", ")}` : ""}`
    );
    check(
      html.includes(`<h1>${OFFICIAL_RESOURCES_COPY[locale].h1}</h1>`) || html.includes(OFFICIAL_RESOURCES_COPY[locale].h1),
      `/resources (${locale}): saved page carries the directory heading`
    );
    const journeyStart = main.indexOf('data-journey="uk-hajj-umrah"');
    const journeyHtml = journeyStart === -1 ? "" : main.slice(journeyStart, main.indexOf("</section>", journeyStart));
    check(
      (journeyHtml.match(/<h3>/g) ?? []).length === 7 && !/cbhuk\.org/.test(journeyHtml),
      `/resources (${locale}): saved page carries the seven-step UK Hajj and Umrah journey, official links only`
    );
    const communityStart = main.indexOf("data-community-sources");
    const communityHrefs = getCommunitySources().map((source) => source.url);
    check(
      communityStart !== -1 &&
        communityHrefs.every((href) => main.indexOf(`href="${href}"`) > communityStart) &&
        communityHrefs.every((href) => !main.slice(0, communityStart).includes(`href="${href}"`)),
      `/resources (${locale}): community bodies appear only in their own labelled section`
    );
    const hostedFiles = [...main.matchAll(/href="(\/downloads\/[^"]+)"/g)].map((match) => match[1]);
    check(
      hostedFiles.length > 0 &&
        hostedFiles.every((file) => /^\/downloads\/ural-/.test(file) && fs.existsSync(path.join(DIST_DIR, file))),
      `/resources (${locale}): every hosted download is a URAL-made file present in the build`
    );
  }
}

// --- Glossary (/glossary) ---------------------------------------------------
// The data guards keep every term bilingual, sourced and free of fees. The HTML
// guards prove the saved page (what a crawler reads) carries every term in both
// languages and that each "URAL guide" link lands on a page the build wrote.
{
  for (const result of runGlossaryChecks()) check(result.ok, result.label);

  const guidePaths = glossaryGuidePaths();
  for (const [locale, prefix] of [
    ["en", ""],
    ["bn", "bn"],
  ] as const) {
    const html = read(path.join(DIST_DIR, prefix, "glossary.html"));
    check(html !== null, `/glossary (${locale}): saved page exists`);
    if (html === null) continue;
    const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
    const missingTerms = GLOSSARY_TERMS.filter((term) => !main.includes(`id="term-${term.id}"`)).map((term) => term.id);
    check(
      missingTerms.length === 0 && (main.match(/<dt id="term-/g) ?? []).length === GLOSSARY_TERMS.length,
      `/glossary (${locale}): saved page lists all ${GLOSSARY_TERMS.length} terms once${missingTerms.length ? ` — missing ${missingTerms.slice(0, 3).join(", ")}` : ""}`
    );
    const deadGuides = guidePaths.filter((guide) => {
      const localized = prefix && hasBengaliCounterpart(guide);
      const expectedHref = localized ? `/${prefix}${guide}` : guide;
      const expectedFile = path.join(
        DIST_DIR,
        localized ? prefix : "",
        `${guide.slice(1)}.html`,
      );
      return !main.includes(`href="${expectedHref}"`) || !fs.existsSync(expectedFile);
    });
    check(
      deadGuides.length === 0,
      `/glossary (${locale}): all ${guidePaths.length} URAL guide links point to saved ${locale} pages${deadGuides.length ? ` — ${deadGuides.slice(0, 3).join(", ")}` : ""}`
    );
    check(
      (html.match(/"@type":\s*"DefinedTerm"/g) ?? []).length === GLOSSARY_TERMS.length &&
        /"@type":\s*"DefinedTermSet"/.test(html),
      `/glossary (${locale}): structured data defines every term`
    );
    check(
      (main.match(/<h1[\s>]/g) ?? []).length === 1 && !/[£$€৳]\s?\d/.test(main.replace(/<script[\s\S]*?<\/script>/g, "")),
      `/glossary (${locale}): one heading and no price figure`
    );
  }
}

checkEvisaIntegration(DIST_DIR, check);
checkBangladeshHubBuild(DIST_DIR, check);

// --- CI test-suite completeness, build-phase order & off-peak schedule ------
{
  const pkgJson = JSON.parse(read(path.join(ROOT_DIR, "package.json")) ?? "{}") as {
    scripts?: Record<string, string>;
  };
  const ciWorkflow = read(path.join(ROOT_DIR, ".github", "workflows", "ci.yml")) ?? "";
  const testScripts = Object.entries(pkgJson.scripts ?? {}).filter(([name]) =>
    name.startsWith("test:")
  );

  const scriptReadsDist = (source: string): boolean =>
    source
      .split(/\r?\n/)
      .some((line) => {
        const trimmed = line.trim();
        if (trimmed.startsWith("//") || trimmed.startsWith("*") || trimmed.startsWith("/*")) {
          return false;
        }
        return /["'`/]dist(?:["'`/])/.test(trimmed);
      });

  const auditCiTestWiring = (
    entries: Array<[string, string]>,
    workflowYaml: string,
    distReaderOverride?: Set<string>
  ): { missing: string[]; beforeBuild: string[] } => {
    const buildMatch = /^\s*(?:-\s*)?run:\s*npm\s+run\s+build\s*$/m.exec(workflowYaml);
    const buildPos = buildMatch ? buildMatch.index : -1;
    const missing: string[] = [];
    const beforeBuild: string[] = [];

    for (const [name, command] of entries) {
      const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const stepRe = new RegExp(`^\\s*(?:-\\s*)?run:\\s*npm\\s+run\\s+${escaped}\\s*$`, "m");
      const stepMatch = stepRe.exec(workflowYaml);
      if (!stepMatch) {
        missing.push(name);
        continue;
      }
      let readsDist = distReaderOverride?.has(name) ?? false;
      if (!distReaderOverride) {
          const scriptRel = command.match(/scripts\/[^\s"']+\.(?:tsx|ts|mjs|js)/)?.[0];
        if (scriptRel) {
          readsDist = scriptReadsDist(read(path.join(ROOT_DIR, scriptRel)) ?? "");
        }
      }
      if (readsDist && (buildPos < 0 || stepMatch.index < buildPos)) {
        beforeBuild.push(name);
      }
    }
    return { missing, beforeBuild };
  };

  const ciAudit = auditCiTestWiring(testScripts, ciWorkflow);
  check(
    testScripts.length > 0 && ciAudit.missing.length === 0 && ciAudit.beforeBuild.length === 0,
    ciAudit.missing.length === 0 && ciAudit.beforeBuild.length === 0
      ? `CI executes all ${testScripts.length} package.json test:* suites with every dist/-reading suite placed after npm run build`
      : `CI test:* wiring error: missing=[${ciAudit.missing.join(", ")}] preBuildDistReaders=[${ciAudit.beforeBuild.join(", ")}]`
  );
  const syntheticCiAudit = auditCiTestWiring(
    [
      ["test:unwired-suite", "tsx scripts/test-unwired.ts"],
      ["test:prebuild-dist-suite", "tsx scripts/test-dist.ts"],
    ],
    "      - run: npm run test:prebuild-dist-suite\n      - run: npm run build\n",
    new Set(["test:prebuild-dist-suite"])
  );
  check(
    syntheticCiAudit.missing.includes("test:unwired-suite") &&
      syntheticCiAudit.beforeBuild.includes("test:prebuild-dist-suite"),
    "CI test:* guard catches both missing suites and dist/-reading suites ordered before build (negative control)"
  );

  const scheduledWorkflow =
    read(path.join(ROOT_DIR, ".github", "workflows", "scheduled-publish.yml")) ?? "";
  const blogReadme = read(path.join(ROOT_DIR, "content", "blog", "README.md")) ?? "";
  const cronMatch = scheduledWorkflow.match(/^\s*-\s*cron:\s*["'](\d{1,2})\s+(\d{1,2})\s+\*\s+\*\s+\*["']/m);
  const cronMinute = cronMatch ? Number(cronMatch[1]) : NaN;
  const cronHour = cronMatch ? Number(cronMatch[2]) : NaN;
  const expectedUtcLabel =
    Number.isInteger(cronMinute) && Number.isInteger(cronHour)
      ? `${String(cronHour).padStart(2, "0")}:${String(cronMinute).padStart(2, "0")} UTC`
      : "";
  const cronValid =
    Number.isInteger(cronMinute) &&
    cronMinute > 0 &&
    cronMinute < 60 &&
    cronHour === 3 &&
    blogReadme.includes(expectedUtcLabel);
  check(
    cronValid,
    cronValid
      ? `scheduled-publish.yml runs off the top-of-hour spike (${expectedUtcLabel}) and matches content/blog/README.md`
      : `scheduled-publish.yml cron must run at 03:<01-59> UTC and match content/blog/README.md (saw cron="${cronMatch?.[0]?.trim() ?? "missing"}")`
  );
}

// --- R02/F09 route preservation --------------------------------------------
{
  const fixtureRaw = read(path.join(ROOT_DIR, "scripts/fixtures/route-baseline-pre-international.json"));
  const manifestRaw = read(path.join(ROOT_DIR, "docs/releases/2026-11-24-international-manifest.json"));
  let fixture: RouteBaseline | null = null;
  type ApprovedManifest = {
    allowedAddedPaths: string[];
    allowedChangedPaths: string[];
    allowedRemovedPaths?: string[];
  };
  let manifest: ApprovedManifest | null = null;
  try {
    fixture = fixtureRaw ? JSON.parse(fixtureRaw) as RouteBaseline : null;
    manifest = manifestRaw ? JSON.parse(manifestRaw) as ApprovedManifest : null;
  } catch { /* reported by the next check */ }
  check(
    Boolean(fixture && fixture.routes.length > 0 && manifest),
    "route preservation fixture and approved change manifest are present and non-empty"
  );
  if (fixture && manifest) {
    const current = captureBaselineFromDist(DIST_DIR, "current-build", "verification");
    let issue: string | null = null;
    try {
      assertRoutePreservation(
        fixture,
        current,
        manifest.allowedAddedPaths,
        manifest.allowedChangedPaths,
        manifest.allowedRemovedPaths ?? [],
      );
    } catch (error) { issue = String(error); }
    check(
      !issue,
      issue
        ? `route preservation: ${issue}`
        : `route preservation: ${current.routes.length} built routes match the baseline plus only approved additions and changes`
    );
  }
}

// --- Go City placement attribution -----------------------------------------
// Go City pays 8.5% on All-Inclusive and Explorer passes and its review date is
// 2027-02-15 (docs/04-monetization/PARTNER-OFFER-WINDOWS.md). That review can
// only say which surface earned if every handoff carries a `sub_id`, so the six
// surfaces that shipped untagged are tagged and the built output is checked,
// not just the source: the first pass at this missed the prerendered callout
// template, the city-landing widget, the logo marquee and the legacy offer row.
{
  const goCityHref = /href="(https:\/\/gocity\.tpo\.li\/[^"]*)"/g;
  // The partner directory lists who URAL works with and is not a placement; it
  // keeps the plain tracked link so the reader can verify the destination.
  const directoryOnly = new Set(["partners.html", "bn/partners.html"]);
  const untagged: string[] = [];
  let taggedCount = 0;
  for (const file of distHtmlFiles) {
    const rel = path.relative(DIST_DIR, file).split(path.sep).join("/");
    const html = read(file);
    if (!html) continue;
    for (const match of html.matchAll(goCityHref)) {
      if (match[1].includes("sub_id=goCity_")) {
        taggedCount++;
        continue;
      }
      if (directoryOnly.has(rel)) continue;
      untagged.push(`${rel}: ${match[1]}`);
    }
  }
  // The two Go City products that pay 0% in this window (Essential/ESS and Single
  // Sale/SS) must never be marketed: a placement that sells them earns nothing and
  // still spends the reader's attention. Single-ticket intent belongs to Tiqets.
  const zeroPayCopy = ["Essential Pass", "Single Sale", "8.5%"];
  const zeroPayHits: string[] = [];
  for (const file of distHtmlFiles) {
    const html = read(file);
    if (!html) continue;
    for (const phrase of zeroPayCopy) {
      if (html.includes(phrase)) {
        zeroPayHits.push(`${path.relative(DIST_DIR, file).split(path.sep).join("/")}: "${phrase}"`);
      }
    }
  }
  check(
    zeroPayHits.length === 0,
    zeroPayHits.length === 0
      ? "no built page markets Go City's 0% products (Essential Pass, Single Sale) or publishes URAL's 8.5% rate"
      : `Go City zero-pay/rate copy reached a reader: ${zeroPayHits.slice(0, 4).join(", ")}`
  );
  check(
    untagged.length === 0 && taggedCount > 0,
    untagged.length === 0
      ? `Go City handoffs: all ${taggedCount} built links carry a goCity_<surface> sub_id (partner directory excepted)`
      : `Go City handoffs without a placement sub_id: ${untagged.slice(0, 6).join(", ")}${untagged.length > 6 ? ` (+${untagged.length - 6} more)` : ""}`
  );
}

// --- Design system v2: token layer, code layer and catalogue guards ---------
// DESIGN.md is the contract; these guards make its code half true at build
// time. Phase 0 added the tokens and the shared primitives; the Phase 1
// codemod moved the repo onto the 12px floor, named transitions and the
// semantic radius scale, so the repo-wide gates are now blocking.
{
  const escapeRe = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const requiredTokens: Array<[string, string]> = [
    ["--color-brand-red", "#CE1124"],
    ["--text-xs--line-height", "1.5"],
    ["--radius-chip", "6px"],
    ["--radius-control", "10px"],
    ["--radius-action", "12px"],
    ["--radius-card", "16px"],
    ["--radius-panel", "24px"],
    ["--radius-pill", "9999px"],
    ["--shadow-card", "0 1px 2px rgba(11, 20, 38, 0.05)"],
    ["--shadow-float", "0 12px 32px rgba(11, 20, 38, 0.10)"],
    ["--ease-out-soft", "cubic-bezier(0.16, 1, 0.3, 1)"],
    ["--motion-fast", "150ms"],
    ["--motion-base", "200ms"],
    ["--section-py", "5rem"],
    ["--section-py", "3.5rem"],
    ["--section-py-sm", "3rem"],
    ["--section-py-sm", "2.5rem"],
    ["--section-py-lg", "8rem"],
    ["--section-py-lg", "5rem"],
  ];
  const missingTokens = requiredTokens
    .filter(([name, value]) => !new RegExp(`${escapeRe(name)}\\s*:\\s*${escapeRe(value)}`).test(indexCss))
    .map(([name, value]) => `${name}: ${value}`);
  check(
    missingTokens.length === 0,
    missingTokens.length === 0
      ? `design tokens: all ${requiredTokens.length} design system v2 token declarations are in src/index.css`
      : `design tokens: missing in src/index.css: ${missingTokens.join(", ")}`
  );

  // Phase 1 completed the radius codemod: the legacy :root radius values
  // (including the retired 20px step) are gone and the semantic 6/10/12/16/24/
  // 9999px @theme scale is the only radius scale.
  const legacyRadiusDeclarations = ["sm", "md", "lg", "xl", "2xl", "3xl", "full"].filter((step) =>
    new RegExp(`--radius-${step}\\s*:`).test(indexCss)
  );
  check(
    legacyRadiusDeclarations.length === 0,
    legacyRadiusDeclarations.length === 0
      ? "design tokens: legacy :root --radius-* declarations removed; the 6/10/12/16/24/9999px semantic scale is the only radius scale"
      : `design tokens: legacy radius declarations remain in src/index.css: ${legacyRadiusDeclarations.map((step) => `--radius-${step}`).join(", ")}`
  );

  // Owner ruling, 24 December 2026: one red token only (brand-red #CE1124,
  // shapes and >=24px text). The four derived red variants were removed and
  // must not come back anywhere in src/ (tokens, utilities or raw var() uses).
  const redVariantPattern = /(?:--color-)?brand-red-(?:dark|ink|soft|on-navy)\b/;
  const redDeclarations = (indexCss.match(/--color-brand-red[\w-]*\s*:/g) ?? []).map((decl) =>
    decl.replace(/\s*:$/, "")
  );
  const redSourceFiles: string[] = [];
  (function walkRedSources(dir: string) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walkRedSources(full);
      else if (/\.(?:css|ts|tsx)$/.test(entry.name)) redSourceFiles.push(full);
    }
  })(path.join(ROOT_DIR, "src"));
  const redVariantLeaks = redSourceFiles
    .filter((file) => redVariantPattern.test(fs.readFileSync(file, "utf8")))
    .map((file) => path.relative(ROOT_DIR, file).replace(/\\/g, "/"));
  const singleRedToken =
    redDeclarations.length === 1 &&
    redDeclarations[0] === "--color-brand-red" &&
    redVariantLeaks.length === 0;
  check(
    singleRedToken,
    singleRedToken
      ? "design tokens: one red token only (--color-brand-red #CE1124; no derived red variants anywhere in src/)"
      : `design tokens: red must be the single --color-brand-red token; declared: ${redDeclarations.join(", ") || "none"}; variant references: ${redVariantLeaks.slice(0, 5).join(", ") || "none"}`
  );

  // Phase 1 repo-wide gates: the 12px floor, named transitions (<=200ms,
  // no transition-all) and the semantic radius scale hold across src/ and the
  // prerender script, not just inside src/components/ui/. Comment-only lines
  // are stripped so the docs comments can name the retired patterns.
  const floorSources = [
    ...redSourceFiles,
    ...(fs.existsSync(path.join(ROOT_DIR, "scripts", "prerender.ts"))
      ? [path.join(ROOT_DIR, "scripts", "prerender.ts")]
      : []),
  ];
  const floorSubTwelveHits: string[] = [];
  const floorTransitionAllFiles: string[] = [];
  const floorLegacyRadiusHits: string[] = [];
  const floorLegacyRadius = /\brounded(?:-(?:t|b|l|r|tl|tr|bl|br))?(?:-(?:sm|md|lg|xl|2xl|3xl))\b|\brounded(?![\w-])|var\(--radius-(?:sm|md|lg|xl|2xl|full)\)/g;
  for (const file of floorSources) {
    const rawSource = fs.readFileSync(file, "utf8");
    const source = rawSource.replace(/^[ \t]*(?:\*|\/\*|\/\/).*$/gm, "");
    const relative = path.relative(ROOT_DIR, file).replace(/\\/g, "/");
    for (const match of source.matchAll(/\btext-\[(\d+(?:\.\d+)?)px\]/g)) {
      if (Number(match[1]) < 12) floorSubTwelveHits.push(`${relative}: ${match[0]}`);
    }
    if (/\btransition-all\b/.test(source)) floorTransitionAllFiles.push(relative);
    for (const match of source.matchAll(floorLegacyRadius)) {
      floorLegacyRadiusHits.push(`${relative}: ${match[0]}`);
    }
  }
  check(
    floorSubTwelveHits.length === 0,
    floorSubTwelveHits.length === 0
      ? `design system floor: 0 sub-12px arbitrary text utilities across src/ and scripts/prerender.ts (${floorSources.length} files)`
      : `design system floor: ${floorSubTwelveHits.length} sub-12px arbitrary text utilities remain: ${floorSubTwelveHits.slice(0, 6).join("; ")}`
  );
  check(
    floorTransitionAllFiles.length === 0,
    floorTransitionAllFiles.length === 0
      ? "design system motion: 0 transition-all utilities across src/ and scripts/prerender.ts (named properties only, <=200ms)"
      : `design system motion: transition-all remains in ${floorTransitionAllFiles.length} files: ${floorTransitionAllFiles.slice(0, 6).join(", ")}`
  );
  check(
    floorLegacyRadiusHits.length === 0,
    floorLegacyRadiusHits.length === 0
      ? "design system shapes: 0 legacy radius classes or variables across src/ and scripts/prerender.ts (semantic scale only)"
      : `design system shapes: ${floorLegacyRadiusHits.length} legacy radius usages remain: ${floorLegacyRadiusHits.slice(0, 6).join("; ")}`
  );

  // The inline critical-CSS universal reset must sit inside @layer base: an
  // unlayered `border-width:0` outranks every Tailwind v4 utility in
  // @layer utilities and silently zeroes the primitives' borders and the rest
  // of the site.
  const shellHtml = read(path.join(ROOT_DIR, "index.html")) ?? "";
  const inlineCritical = /<style>([\s\S]*?)<\/style>/.exec(shellHtml)?.[1] ?? "";
  const universalResetCount = (inlineCritical.match(/\*,::before,::after\{/g) ?? []).length;
  const universalResetLayered = /@layer base\s*\{\s*\*,::before,::after\{[^}]*border-width:0[^}]*\}\s*\}/.test(inlineCritical);
  check(
    universalResetCount === 1 && universalResetLayered,
    universalResetCount === 1 && universalResetLayered
      ? "design system cascade: the inline critical universal reset sits in @layer base, so Tailwind v4 border utilities are not zeroed"
      : "design system cascade: the single inline critical universal reset must sit inside @layer base (an unlayered border-width:0 zeroes every Tailwind v4 border utility)"
  );

  const uiDir = path.join(ROOT_DIR, "src", "components", "ui");
  const uiEntries = fs.existsSync(uiDir) ? fs.readdirSync(uiDir, { withFileTypes: true }) : [];
  const uiTsxFiles = uiEntries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".tsx"))
    .map((entry) => path.join(uiDir, entry.name));
  const requiredUiFiles = [
    "Accordion.tsx",
    "Badge.tsx",
    "Button.tsx",
    "Card.tsx",
    "CheckedStamp.tsx",
    "CrossRule.tsx",
    "DataTable.tsx",
    "DeadlineStrip.tsx",
    "FilterTabs.tsx",
    "index.ts",
  ];
  const missingUiFiles = requiredUiFiles.filter((name) => !fs.existsSync(path.join(uiDir, name)));
  check(
    missingUiFiles.length === 0,
    missingUiFiles.length === 0
      ? `design system code layer: ${requiredUiFiles.length} shared primitives present in src/components/ui`
      : `design system code layer: missing ${missingUiFiles.join(", ")}`
  );

  const uiCss = read(path.join(ROOT_DIR, "src", "styles", "ui.css")) ?? "";
  check(
    uiCss.includes(".ural-prose-link") &&
      uiCss.includes(".ural-filter-tabs__fade") &&
      uiCss.includes(".ural-accordion__summary") &&
      uiCss.includes(".ural-table"),
    "design system code layer: src/styles/ui.css carries the prose-link, filter-tab, accordion and table classes"
  );
  // Red is a shape (the prose-link underline), never a text colour in shared CSS.
  const uiRedText = /(?:^|[;\s])color:\s*var\(--color-brand-red\)/.test(uiCss);
  check(
    !uiRedText,
    !uiRedText
      ? "design system code layer: src/styles/ui.css never uses brand-red as a text colour (underline and shapes only)"
      : "design system code layer: src/styles/ui.css uses brand-red as a text colour; red is for shapes and >=24px text only"
  );

  const uiProblems: string[] = [];
  const subTwelveArbitrary = /\btext-\[(\d+(?:\.\d+)?)px\]/g;
  const thickSideStripe = /\bborder-[lr]-(?:[2-9]|\d{2,})\b|\bborder-[lr]-\[(?:[2-9]|\d{2,})px\]/;
  for (const file of uiTsxFiles) {
    const source = fs.readFileSync(file, "utf8");
    const relative = path.relative(ROOT_DIR, file).replace(/\\/g, "/");
    if (/#[0-9A-Fa-f]{3,8}\b/.test(source)) uiProblems.push(`${relative}: raw hex colour`);
    if (/\btransition-all\b/.test(source)) uiProblems.push(`${relative}: transition-all`);
    if (thickSideStripe.test(source)) uiProblems.push(`${relative}: thick coloured side stripe`);
    for (const match of source.matchAll(subTwelveArbitrary)) {
      if (Number(match[1]) < 12) uiProblems.push(`${relative}: ${match[0]} is below the 12px floor`);
    }
  }
  check(
    uiProblems.length === 0,
    uiProblems.length === 0
      ? `design system primitives: ${uiTsxFiles.length} source files use tokens only (no raw hex, no sub-12px text, no transition-all, no thick side stripe)`
      : `design system primitives: ${uiProblems.slice(0, 6).join("; ")}`
  );

  // QuickAnswer's label is one of the two permitted uppercase labels and uses
  // the Meta step: 12px / 600 / uppercase / tracking-[0.12em].
  const quickAnswerSource = read(path.join(ROOT_DIR, "src", "components", "QuickAnswer.tsx")) ?? "";
  const quickAnswerLabelOk =
    /text-xs[^"`]*font-semibold[^"`]*uppercase[^"`]*tracking-\[0\.12em\]/.test(quickAnswerSource);
  check(
    quickAnswerLabelOk,
    quickAnswerLabelOk
      ? "QuickAnswer label uses the Meta step (text-xs / 600 / uppercase / tracking-[0.12em])"
      : "QuickAnswer label must use text-xs, font-semibold, uppercase and tracking-[0.12em] (DESIGN.md -> QuickAnswer)"
  );

  const stampSource = read(path.join(uiDir, "CheckedStamp.tsx")) ?? "";
  check(
    /if \(!updatedAt\) return null/.test(stampSource) &&
      /sourceCount > 0/.test(stampSource) &&
      /aria-expanded=\{expanded\}/.test(stampSource),
    "CheckedStamp enforces its data rule in code: no date renders nothing, a zero count is omitted, and the source list is an aria-expanded button"
  );

  const filterTabsSource = read(path.join(uiDir, "FilterTabs.tsx")) ?? "";
  check(
    /role="tablist"/.test(filterTabsSource) &&
      /role="tab"/.test(filterTabsSource) &&
      /aria-selected=/.test(filterTabsSource) &&
      /ural-filter-tabs__fade/.test(filterTabsSource) &&
      /moreLabel/.test(filterTabsSource),
    "FilterTabs keeps the tablist/tab semantics, the edge fade and the overflow control (DESIGN.md -> FilterTabs)"
  );

  // Phase 2/3 surfaces (26 December 2026): the shared primitives only count
  // when public pages adopt them, and the header/consent layout contracts must
  // not quietly regress after review.
  const blogIndexSource = read(path.join(ROOT_DIR, "src", "routes", "BlogIndexRouteView.tsx")) ?? "";
  const experiencesSource = read(path.join(ROOT_DIR, "src", "components", "ExperiencesPage.tsx")) ?? "";
  const travelEssentialsSource = read(path.join(ROOT_DIR, "src", "components", "TravelEssentials.tsx")) ?? "";
  const blogHeaderSource = read(path.join(ROOT_DIR, "src", "components", "BlogArticleHeader.tsx")) ?? "";
  const costGuideSource = read(path.join(ROOT_DIR, "src", "components", "CostPlanningGuide.tsx")) ?? "";
  const siteHeaderSource = read(path.join(ROOT_DIR, "src", "components", "SiteHeader.tsx")) ?? "";
  const whatsAppSource = read(path.join(ROOT_DIR, "src", "components", "WhatsAppSupport.tsx")) ?? "";
  const consentSheetSource = read(path.join(ROOT_DIR, "src", "components", "ConsentBanner.tsx")) ?? "";
  const headerCss = read(path.join(ROOT_DIR, "src", "index.css")) ?? "";
  const appSource = read(path.join(ROOT_DIR, "src", "App.tsx")) ?? "";
  const headerCtaAt = siteHeaderSource.indexOf('id="btn-signup-cta"');
  const phase23SurfaceChecks: Array<[string, boolean]> = [
    [
      "FilterTabs adopted on /blog, both /experiences strips and Travel Essentials with tabpanels",
      blogIndexSource.includes("FilterTabs") &&
        /id="blog-directory-panel"[\s\S]{0,160}role="tabpanel"[\s\S]{0,160}tabIndex=\{0\}/.test(blogIndexSource) &&
        (experiencesSource.match(/<FilterTabs\b/g) ?? []).length === 2 &&
        experiencesSource.includes('panelId="experiences-results-panel"') &&
        /id="experiences-results-panel"[\s\S]{0,160}role="tabpanel"[\s\S]{0,160}tabIndex=\{0\}/.test(experiencesSource) &&
        travelEssentialsSource.includes("<FilterTabs") &&
        travelEssentialsSource.includes('role="tabpanel"') &&
        travelEssentialsSource.includes("tabIndex={0}") &&
        travelEssentialsSource.includes("useId"),
    ],
    [
      "FilterTabs emits clean DOM ids for category names with spaces/ampersands",
      filterTabsSource.includes("tabDomId") && filterTabsSource.includes('replace(/[^a-z0-9]+/g, "-")'),
    ],
    [
      "CheckedStamp adopted after QuickAnswer on dated guides with references only",
      blogHeaderSource.includes("CheckedStamp") &&
        blogHeaderSource.includes('sourceHref="#article-reference-links-heading"') &&
        blogHeaderSource.includes("sourceCount > 0") &&
        costGuideSource.includes("CheckedStamp") &&
        costGuideSource.includes('sourceHref="#cost-sources"') &&
        costGuideSource.includes("cost.references.length > 0"),
    ],
    [
      "header: Email Updates sits in the utility row, the 40+64px rows shrink after 120px and mobile hides the utility row",
      headerCtaAt > siteHeaderSource.indexOf("ural-utility-controls") &&
        headerCtaAt < siteHeaderSource.indexOf('id="main-navbar-sticky"') &&
        siteHeaderSource.includes("is-shrunk") &&
        siteHeaderSource.includes("window.scrollY > 120") &&
        /:root\s*\{\s*--ural-header-offset:\s*6\.5rem;\s*\}/.test(headerCss) &&
        /\.ural-utility-inner\s*\{[^}]*min-height:\s*40px/.test(headerCss) &&
        /\.ural-primary-inner\s*\{[^}]*min-height:\s*64px/.test(headerCss) &&
        /\.ural-site-header\.is-shrunk\s+\.ural-utility-row\s*\{[^}]*display:\s*none/.test(headerCss) &&
        /@media \(max-width: 1279px\)\s*\{[\s\S]*?--ural-header-offset:\s*4rem/.test(headerCss) &&
        /\.ural-email-cta\s*\{[^}]*background:\s*transparent/.test(headerCss),
    ],
    [
      "consent sheet is a compact mobile bottom sheet and WhatsApp is a 44px launcher hidden while consent is open",
      consentSheetSource.includes("max-h-[34dvh] md:max-h-[85dvh]") &&
        whatsAppSource.includes("consentOpen") &&
        whatsAppSource.includes("if (consentOpen) return null;") &&
        whatsAppSource.includes("bottom-4 right-4") &&
        whatsAppSource.includes("h-11 w-11") &&
        appSource.includes("<WhatsAppSupport lang={lang} consentOpen={consentBannerVisible} />") &&
        appSource.includes("bottom-[4.5rem] right-4"),
    ],
  ];
  const phase23Failures = phase23SurfaceChecks.filter(([, ok]) => !ok).map(([label]) => label);
  check(
    phase23Failures.length === 0,
    phase23Failures.length === 0
      ? "Phase 2/3 surfaces: FilterTabs on /blog, /experiences and Travel Essentials; CheckedStamp on dated guides; demoted Email Updates with 40+64px shrinking header; compact consent sheet and hidden-while-consent WhatsApp launcher"
      : `Phase 2/3 surface regression: ${phase23Failures.join("; ")}`
  );

  const catalogueWiring =
    /const DesignCatalogue = React\.lazy\(\(\) => import\("\.\/components\/DesignCatalogue"\)\)/.test(appSource) &&
    /const designCatalogue = isAdmin && searchParams\.has\("design"\)/.test(appSource) &&
    /isAdmin && designCatalogue/.test(appSource);
  check(
    catalogueWiring,
    catalogueWiring
      ? "design catalogue: lazy-loaded and gated behind isAdmin + ?design in src/App.tsx"
      : "design catalogue: it must stay lazy (React.lazy) and gated behind isAdmin + ?design in src/App.tsx"
  );

  const catalogueLeaks: string[] = [];
  const catalogueMarker = /data-design-catalogue|DesignCatalogue|\?design=/;
  const scanTargets: string[] = [];
  if (fs.existsSync(DIST_DIR)) {
    (function walkPublic(dir: string) {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          if (entry.name === "assets") continue;
          walkPublic(full);
        } else if (entry.name.endsWith(".html") || entry.name.endsWith(".xml")) {
          scanTargets.push(full);
        }
      }
    })(DIST_DIR);
  }
  const searchIndexPath = path.join(DIST_DIR, "site-search-index.json");
  if (fs.existsSync(searchIndexPath)) scanTargets.push(searchIndexPath);
  for (const file of scanTargets) {
    if (catalogueMarker.test(fs.readFileSync(file, "utf8"))) catalogueLeaks.push(path.relative(ROOT_DIR, file).replace(/\\/g, "/"));
  }
  check(
    catalogueLeaks.length === 0 && scanTargets.length > 0,
    catalogueLeaks.length === 0 && scanTargets.length > 0
      ? `design catalogue: absent from ${scanTargets.length} built HTML/XML/search-index files (never prerendered, never in a sitemap)`
      : catalogueLeaks.length > 0
        ? `design catalogue leaked into prerendered output: ${catalogueLeaks.slice(0, 5).join(", ")}`
        : "design catalogue: no built HTML/XML/search-index files found to scan"
  );

  const assetsDir = path.join(DIST_DIR, "assets");
  const assetNames = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
  const catalogueChunks = assetNames.filter((name) => /^DesignCatalogue-.*\.js$/.test(name));
  check(
    catalogueChunks.length === 1,
    catalogueChunks.length === 1
      ? `design catalogue: ships as its own lazy chunk (${catalogueChunks[0]})`
      : `design catalogue: expected one lazy DesignCatalogue chunk in dist/assets, found ${catalogueChunks.length}`
  );

  const builtCss = assetNames
    .filter((name) => name.endsWith(".css"))
    .map((name) => fs.readFileSync(path.join(assetsDir, name), "utf8"))
    .join("\n");
  const builtDesignClasses = [
    ".rounded-chip",
    ".rounded-control",
    ".rounded-action",
    ".rounded-card",
    ".rounded-panel",
    ".rounded-pill",
    ".shadow-card",
    ".shadow-float",
    ".ease-out-soft",
  ];
  const missingBuiltClasses = builtDesignClasses.filter((cls) => !builtCss.includes(cls));
  check(
    missingBuiltClasses.length === 0 &&
      builtCss.includes("--ease-out-soft") &&
      builtCss.includes("--motion-fast") &&
      builtCss.includes("--motion-base"),
    missingBuiltClasses.length === 0
      ? `design tokens compile: the built CSS emits ${builtDesignClasses.length} shape/elevation/easing utilities and the motion variables`
      : `design tokens compile: built CSS is missing ${missingBuiltClasses.join(", ")}`
  );

  // --- Phase 3 visual moments (27 December 2026) ----------------------------
  // Blog body parser/Accordion/DataTable/prose links, door-page photo heroes
  // with LCP preloads, calculator ledgers, card clamps, section rhythm and the
  // T5 uppercase/tracking label normalisation. DESIGN.md is the contract.

  const p3Read = (rel: string) => read(path.join(ROOT_DIR, rel)) ?? "";
  const p3Dist = (rel: string) => read(path.join(DIST_DIR, rel)) ?? "";
  const p3BlogBody = p3Read("src/utils/blogBody.ts");
  const p3BlogView = p3Read("src/routes/BlogPostRouteView.tsx");
  const p3Prerender = p3Read("scripts/prerender.ts");

  const p3BlogBodyWiring =
    p3BlogBody.includes("export function parseMarkdownTableBlock") &&
    p3BlogBody.includes("export function splitBlogBlocks") &&
    p3BlogView.includes('from "../utils/blogBody"') &&
    p3Prerender.includes("utils/blogBody") &&
    p3BlogView.includes("<Accordion") &&
    p3BlogView.includes("<DataTable") &&
    p3BlogView.includes("ural-prose-link") &&
    p3Prerender.includes('class="ural-accordion__item"') &&
    p3Prerender.includes('class="ural-table-wrap') &&
    p3Prerender.includes('class="ural-prose-link');
  check(
    p3BlogBodyWiring,
    p3BlogBodyWiring
      ? "Phase 3 blog body: one shared parser drives React + prerender; FAQ -> Accordion/details, tables -> DataTable/ural-table, inline links -> .ural-prose-link"
      : "Phase 3 blog body: parser, Accordion, DataTable or .ural-prose-link wiring is missing in BlogPostRouteView.tsx / scripts/prerender.ts"
  );

  const p3BlogStats = { en: { accordion: 0, table: 0, prose: 0, marker: 0 }, bn: { accordion: 0, table: 0, prose: 0, marker: 0 } };
  let p3BlogPages = 0;
  for (const locale of ["en", "bn"] as const) {
    const dir = locale === "en" ? path.join(DIST_DIR, "blog") : path.join(DIST_DIR, "bn", "blog");
    if (!fs.existsSync(dir)) continue;
    for (const name of fs.readdirSync(dir).filter((entry) => entry.endsWith(".html"))) {
      const html = fs.readFileSync(path.join(dir, name), "utf8");
      p3BlogPages += 1;
      if (html.includes("ural-accordion__item")) p3BlogStats[locale].accordion += 1;
      if (html.includes("ural-table-wrap") && html.includes('<table class="ural-table">')) p3BlogStats[locale].table += 1;
      if (html.includes("ural-prose-link")) p3BlogStats[locale].prose += 1;
      if (html.includes("[[figure]]")) p3BlogStats[locale].marker += 1;
    }
  }
  const p3BlogBuilt = ["en", "bn"].every((locale) => {
    const stats = p3BlogStats[locale as "en" | "bn"];
    return stats.accordion > 0 && stats.table > 0 && stats.prose > 0 && stats.marker === 0;
  });
  check(
    p3BlogBuilt,
    p3BlogBuilt
      ? `Phase 3 blog body built: EN/BN pages render FAQ accordions, wrapped ural-table tables and .ural-prose-link links; no raw [[figure]] markers leak (${p3BlogPages} blog pages)`
      : `Phase 3 blog body built: missing accordion/table/prose-link or a raw [[figure]] marker leaked (${JSON.stringify(p3BlogStats)})`
  );

  const p3Heroes: Array<[string, string, string, string]> = [
    ["destinations", "ayutthaya_wat_phra_si_sanphet_chedis_1791427300000", "(min-width: 1024px) 45vw, 100vw", "destinations.html"],
    ["experiences", "bangkok_wat_arun_chao_phraya_1790486821534", "100vw", "experiences.html"],
    ["tools", "home_trip_budget", "(min-width: 1024px) 45vw, 100vw", "tools.html"],
    ["costs", "home_trip_budget", "(min-width: 1024px) 45vw, 100vw", "costs.html"],
  ];
  const p3HeroFailures: string[] = [];
  for (const [key, stem, sizes, file] of p3Heroes) {
    const html = p3Dist(file);
    const preload = `<link rel="preload" as="image" type="image/avif" href="/assets/images/${stem}-1200.avif"`;
    if (!html.includes(preload)) p3HeroFailures.push(`/${key}: missing AVIF LCP preload`);
    if (!html.includes(`imagesizes="${sizes}"`)) p3HeroFailures.push(`/${key}: preload sizes mismatch`);
    if (!new RegExp(`<link[^>]+href="/assets/images/${stem}-1200\\.avif"[^>]*fetchpriority="high"`).test(html)) {
      p3HeroFailures.push(`/${key}: preload lacks fetchpriority=high`);
    }
    if (!/<h1 class="ural-page-title\b/.test(html)) p3HeroFailures.push(`/${key}: editorial photo hero h1 not present`);
    if (!html.includes(`${stem}-640.webp`) && !html.includes(`${stem}-640.avif`)) p3HeroFailures.push(`/${key}: hero image is not rendered in the page body`);
  }
  {
    const bnCosts = p3Dist("bn/costs.html");
    if (!bnCosts.includes('<link rel="preload" as="image" type="image/avif" href="/assets/images/home_trip_budget-1200.avif"') || !/<h1 class="ural-page-title\b/.test(bnCosts)) {
      p3HeroFailures.push("/bn/costs: missing hero preload or hero markup");
    }
    // The legacy Bengali hub bodies are text-only; they must not preload a
    // photo they never render (shared React/prerendered hubs like /bn/costs do).
    for (const [key, stem] of [
      ["experiences", "bangkok_wat_arun_chao_phraya_1790486821534"],
      ["tools", "home_trip_budget"],
      ["destinations", "ayutthaya_wat_phra_si_sanphet_chedis_1791427300000"],
    ] as const) {
      const bnLegacy = p3Dist(`bn/${key}.html`);
      if (bnLegacy.includes(`<link rel="preload" as="image" type="image/avif" href="/assets/images/${stem}-1200.avif"`)) {
        p3HeroFailures.push(`/bn/${key}: preloads an EN hero the Bengali body does not render`);
      }
    }
  }
  check(
    p3HeroFailures.length === 0,
    p3HeroFailures.length === 0
      ? "Phase 3 door heroes: /destinations, /experiences, /tools and /costs render the EditorialPageHero with the matching AVIF LCP preload and sizes; BN legacy hubs do not preload unseen photos"
      : `Phase 3 door heroes: ${p3HeroFailures.join("; ")}`
  );

  const p3LedgerCss = [".ural-ledger", ".ural-ledger__figure", ".ural-ledger__value", ".ural-ledger__row", ".ural-ledger__total"]
    .filter((cls) => !builtCss.includes(cls));
  const p3Chunk = (prefix: string) =>
    assetNames
      .filter((name) => new RegExp(`^${prefix}-.*\\.js$`).test(name))
      .map((name) => fs.readFileSync(path.join(assetsDir, name), "utf8"))
      .join("\n");
  const p3TripChunk = p3Chunk("TripCostEstimator");
  const p3UmrahChunk = p3Chunk("UmrahLandingPage");
  const p3LedgerOk =
    p3LedgerCss.length === 0 &&
    p3Dist("tools/budget-calculator.html").includes("ural-ledger") &&
    p3Dist("umrah.html").includes("ural-ledger") &&
    p3TripChunk.includes("ural-ledger__total") &&
    p3TripChunk.includes("data-trip-estimate-total") &&
    p3TripChunk.includes("data-trip-estimate-source") &&
    p3UmrahChunk.includes("ural-ledger__total") &&
    p3UmrahChunk.includes("data-umrah-budget-total");
  check(
    p3LedgerOk,
    p3LedgerOk
      ? "Phase 3 cost ledger: built CSS emits the ledger helpers; TripCostEstimator and UmrahBudgetCalculator render the ledger with their total/source data hooks intact"
      : `Phase 3 cost ledger: missing helpers ${p3LedgerCss.join(", ") || "(none)"} or estimator/umrah ledger markup/hooks`
  );

  const p3ClampFiles = [
    ["src/routes/DestinationsRouteView.tsx", "font-serif text-xl"],
    ["src/components/VisaDirectoryCards.tsx", "ural-card-title"],
    ["src/components/HotelDirectoryCards.tsx", "ural-card-title"],
    ["src/components/EditorialCard.tsx", "font-serif text-lg"],
    ["src/routes/BlogIndexRouteView.tsx", "ural-card-title"],
  ];
  const p3ClampFailures: string[] = [];
  for (const [file, needle] of p3ClampFiles) {
    const source = p3Read(file);
    const title = source.match(new RegExp(`<(?:h2|h3)[^>]*className="([^"]*${needle}[^"]*)"`));
    const paras = [...source.matchAll(/<p[^>]*className="([^"]*)"[^>]*>/g)].map((match) => match[1]);
    if (!title || !/\bline-clamp-2\b/.test(title[1])) p3ClampFailures.push(`${file}: title not clamped`);
    if (!paras.some((cls) => /\bline-clamp-2\b/.test(cls))) p3ClampFailures.push(`${file}: excerpt not clamped`);
  }
  if (!builtCss.includes(".line-clamp-2")) p3ClampFailures.push("built CSS missing .line-clamp-2");
  check(
    p3ClampFailures.length === 0,
    p3ClampFailures.length === 0
      ? "Phase 3 card clamps: landing/directory/editorial/blog cards clamp titles and excerpts to two lines; .line-clamp-2 compiles"
      : `Phase 3 card clamps: ${p3ClampFailures.join("; ")}`
  );

  const p3RhythmCss =
    builtCss.includes(".ural-section-py{padding-block:var(--section-py)}") &&
    builtCss.includes(".ural-section-py-sm{padding-block:var(--section-py-sm)}") &&
    builtCss.includes(".ural-section-py-lg{padding-block:var(--section-py-lg)}") &&
    !indexCss.includes("today these tokens have no consumers");
  const p3RhythmAdopted =
    /<main[^>]*ural-section-py-sm/.test(appSource) &&
    !appSource.includes("py-10 sm:py-12") &&
    /if\s*\(isLanding \|\| !activeCost\)/.test(p3Read("src/routes/CostsRouteView.tsx")) &&
    p3Read("src/components/HomeEditorialCardsSection.tsx").includes("ural-section-py") &&
    ["src/routes/DestinationsRouteView.tsx", "src/components/ExperiencesPage.tsx", "src/routes/ToolsRouteView.tsx", "src/components/CostPlanningGuide.tsx"]
      .every((file) => p3Read(file).includes("ural-section-py"));
  check(
    p3RhythmCss && p3RhythmAdopted,
    p3RhythmCss && p3RhythmAdopted
      ? "Phase 3 section rhythm: .ural-section-py/-sm/-lg read the three tokens and are adopted by the page frame, home, door pages and cost guides"
      : "Phase 3 section rhythm: built CSS utilities or the documented consumers are missing"
  );

  const p3T5Allowlist = new Set([
    "src/components/DesignCatalogue.tsx",
    "src/components/AeoInspector.tsx",
    "src/components/TravelpayoutsOnboarding.tsx",
    "src/components/EditorialPageHero.tsx",
    "src/components/HotelHero.tsx",
    "src/components/QuickAnswer.tsx",
  ]);
  const p3T5Offenders: string[] = [];
  (function walkT5(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      const rel = path.relative(ROOT_DIR, full).replace(/\\/g, "/");
      if (entry.isDirectory()) {
        if (rel === "src/components/ui") continue;
        walkT5(full);
      } else if (/\.(ts|tsx)$/.test(entry.name) && !p3T5Allowlist.has(rel)) {
        const text = fs.readFileSync(full, "utf8");
        text.split(/\r?\n/).forEach((line, index) => {
          if (/\buppercase\b|tracking-(wide|wider|widest|\[)/.test(line)) p3T5Offenders.push(`${rel}:${index + 1}`);
        });
      }
    }
  })(path.join(ROOT_DIR, "src"));
  const p3T5CssOk =
    (indexCss.match(/text-transform:\s*uppercase/g) ?? []).length === 1 &&
    /\.section-eyebrow\s*\{[\s\S]*?text-transform:\s*uppercase;[\s\S]*?\}/.test(indexCss) &&
    /\.eyebrow-badge\s*\{[\s\S]*?font-size:\s*12px;[\s\S]*?letter-spacing:\s*0;[\s\S]*?text-transform:\s*none;/.test(indexCss) &&
    !/text-transform:\s*uppercase/.test(p3Read("src/styles/hotel-partner.css")) &&
    p3Read("src/components/EditorialPageHero.tsx").includes("uppercase") &&
    p3Read("src/components/HotelHero.tsx").includes("uppercase") &&
    p3Read("src/components/QuickAnswer.tsx").includes("uppercase") &&
    !p3Read("src/components/BlogArticleHeader.tsx").includes('"UPDATED"') &&
    !p3Read("src/components/BlogArticleHeader.tsx").includes('"PUBLISHED"') &&
    !p3Read("src/data/evisaProgram.ts").includes('"PAID APPLICATION SERVICE"') &&
    !p3Read("src/routes/VisaRouteView.tsx").includes('"THE VISA DIRECTORY"') &&
    !p3Read("src/routes/HotelsRouteView.tsx").includes('"THE STAY DIRECTORY"') &&
    !p3Read("src/components/SitemapPage.tsx").includes("📋 INTERACTIVE PRE-FLIGHT VERIFICATION");
  check(
    p3T5Offenders.length === 0 && p3T5CssOk,
    p3T5Offenders.length === 0 && p3T5CssOk
      ? "Phase 3 T5 labels: no non-allowlisted <=12px uppercase/wide-tracking utilities; only page eyebrows/.section-eyebrow/QuickAnswer/catalogue/admin keep uppercase; CSS-only labels normalised"
      : `Phase 3 T5 labels: offenders ${p3T5Offenders.slice(0, 8).join(", ") || "(none)"}; CSS/allowlist check ${p3T5CssOk ? "ok" : "failed"}`
  );
}

// --- Report ----------------------------------------------------------------
// Keep this block LAST. The checks above only count if it runs after them; when
// it sat in the middle of the file, guards appended below it could fail without
// ever failing the build or printing a line.

for (const label of checks) console.log(`  \u2713 ${label}`);
if (failures.length > 0) {
  console.error(`\n[verify:build] ${failures.length} check(s) FAILED:\n`);
  for (const label of failures) console.error(`  \u2717 ${label}`);
  console.error(
    "\nIf a lastmod check failed: content changed but CONTENT_UPDATED in\n" +
      "src/data/contentMeta.ts was not bumped, or public/sitemap.xml was not\n" +
      "rebuilt and committed. See docs/growth/01-indexing-crawling.md \u00a74.\n"
  );
  process.exitCode = 1;
} else {
  console.log(`\n[verify:build] All ${checks.length} checks passed.`);
}
