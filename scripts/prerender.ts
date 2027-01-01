import { rssPublicationDate } from "../src/utils/rssPublicationDate";
import { JapanBudget } from "../src/components/JapanBudget";
import { EgyptBudget } from "../src/components/EgyptBudget";
import { HomeEditorialCardsSection } from "../src/components/HomeEditorialCardsSection";
import { TravellerCheckNote } from "../src/components/TravellerCheckNote";
import { resolveBookingCtaUrl } from "../src/utils/bookingCta";
import { outboundLinkRel, withSubId } from "../src/utils/affiliateLinks";
import { resolveOfferTokens } from "../src/data/klook/bangkokArticleOffers";
import JourneyHelpPanel from "../src/components/JourneyHelpPanel";
import type { JourneyStage } from "../src/utils/journeyHelp";
import { buildWhiteLabelUrl } from "../src/utils/flightWhiteLabel";
import { FLIGHT_ROUTES } from "../src/data/flightRoutes";
import { getTravellerCheck } from "../src/utils/travellerChecks";
import { generateBlogCoverAltText } from "../src/utils/blogAltText";
import { linkifyCitations, citationAnchorId, CITATION_LINK_CLASS } from "../src/utils/citations";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { UmrahBudgetCalculator } from "../src/components/UmrahBudgetCalculator";
import { TripCostEstimator } from "../src/components/TripCostEstimator";
import { CurrencyConverter } from "../src/components/CurrencyConverter";
import { VISA_OFFICIAL_SOURCES } from "../src/data/visaOfficialSources";
import { VisaDirectoryCards } from "../src/components/VisaDirectoryCards";
import { DeadlineStrip } from "../src/components/ui";
import { getVisaDeadlineFact } from "../src/utils/visaDeadlines";
import { HotelDirectoryCards } from "../src/components/HotelDirectoryCards";
import { CostPlanningGuide, CostPlanningHub } from "../src/components/CostPlanningGuide";
import { EditorialPageHero } from "../src/components/EditorialPageHero";
import { DOOR_PAGE_HEROES } from "../src/data/doorPageHeroes";
import { BlogArticleHeader } from "../src/components/BlogArticleHeader";
import { BlogPlanningLinks, BlogPlanningHubs, BlogRelatedArticles } from "../src/components/BlogArticleNavigation";
import { TravelIntelligence } from "../src/components/AeoInspector";
import { getBlogAeoPanel } from "../src/utils/blogAeoPanel";
import { getArticleRelatedPosts, type ArticleLocale } from "../src/utils/blogPresentation";
import { getBlogCoverImage } from "../src/utils/blogCoverImages";
import { getBlogAeoSnippet50Words } from "../src/utils/blogSnippets";
import type { BlogPost } from "../src/types";
import fs from "node:fs";
import path from "node:path";
import { validateSitemapPair } from "./sitemapValidation";
import {
  FLIGHTS_DATA,
  HOTELS_DATA,
  VISA_DATA,
  DESTINATIONS_DATA,
  TRIP_COSTS_DATA,
  BLOG_DATA,
} from "../src/constants";
import { BLOG_SLUGS } from "../src/data/blogIndex";
import { getBlogHotelAffiliatePlacement } from "../src/utils/affiliatePlacement";
import { DESTINATION_HERO_IMAGES } from "../src/data/destinationHeroImages";
import { DESTINATION_OFFICIAL_SOURCES } from "../src/data/destinationOfficialSources";
import { SCHEDULED_BLOG_DIRECTORY } from "../src/data/scheduledBlogIndex.generated";
import { SCHEDULED_BLOG_IMAGE_MAP } from "../src/data/scheduledBlogSeo.generated";
// The English blog bodies were split out of constants.ts so the client can load
// them lazily on blog routes. This script runs in Node and deliberately imports
// them EAGERLY: the prerendered article HTML is the SEO surface, so the text has
// to be here. verify-build.ts fails if it ever stops being emitted.
import { BLOG_BODY } from "../src/data/blogContent";
// The visa-free pillar's content lives in one data file so the prerendered HTML
// (this script), the React page (src/routes/VisaFreeCountriesRouteView.tsx) and
// the FAQ schema can never disagree. See that file for the sourcing rules.
import {
  ALWAYS_CARRY,
  COMMONLY_MISREAD,
  LAST_VERIFIED as VISA_FREE_LAST_VERIFIED,
  REMOTE_VISA_FREE,
  REMOTE_VOA,
  USABLE_NOW,
  VISA_COUNT_RECONCILIATION,
  VISA_FREE_FAQS,
} from "../src/data/visaFreeData";
import {
  BANKING_CLUSTER_NODES,
  BANKING_ENDORSEMENT_STEPS,
  BANKING_HUB_CLOSING,
  BANKING_HUB_FAQS,
  BANKING_HUB_INTRO,
  BANKING_HUB_LASTMOD,
  BANKING_HUB_QUICK_ANSWER,
  BANKING_HUB_REFERENCES,
  BANKING_HUB_STATS,
  BANKING_NOC_COPY,
  BANKING_PAYMENT_METHODS,
  BANKING_RELATED_HUBS,
} from "../src/data/bankingHubData";
// The homepage's four FAQ pairs. One array drives the visible block in
// dist/index.html, the static FAQPage node, and the React render in App.tsx, so
// the marked-up answer and the visible answer cannot diverge.
import { getHomeFaqs, getHomeFaqHeading } from "../src/data/homeFaqs";
import { getHomePositioning } from "../src/data/homePositioning";
import {
  BASE_URL,
  breadcrumbSchema,
  webPageSchema,
  articleSchema,
  touristTripSchema,
  serviceSchema,
  collectionPageSchema,
  aboutPageSchema,
  faqPageNodeSchema,
  howToSchema,
  buildSchemaGraph,
  toIsoDate,
  modifiedOnOrAfterPublished,
} from "../src/utils/schema";
import { getAuthorProfile } from "../src/data/authorProfiles";
import {
  getVisibleBlogFaqSection,
  getVisibleBlogHowTos,
} from "../src/utils/blogStructuredData";
import { getSeoCopy, stripBrandSuffix } from "../src/utils/seoCopy";
import { parseMarkdownTableBlock, splitBlogBlocks } from "../src/utils/blogBody";
import { TOOL_PAGE_SEO, TOOL_SLUGS } from "../src/utils/toolRoutes";
import { buildResponsiveSrcSet, getResponsiveImageDimensions } from "../src/utils/imageAssets";
import { sortBlogsNewestFirst } from "../src/utils/blogOrdering";
import { SITE_SEARCH_ALIASES } from "../src/data/siteSearchAliases";
import { NAVIGATION_RECORDS } from "../src/data/navigation";
import { buildNavigation } from "../src/utils/navigation";
import { StaticSiteNavigation } from "../src/components/StaticSiteNavigation";
import BangladeshHubView from "../src/components/BangladeshHubView";
import UkHubView from "../src/components/UkHubView";
import { UkUmrahLandingPage } from "../src/components/UkUmrahLandingPage";
import { getDepartureHub } from "../src/data/departureHubs";
import { departureHubCollectionSchema } from "../src/utils/departureHubSchema";
import type { SiteSearchEntry, SiteSearchKind } from "../src/utils/siteSearch";
import {
  OFFICIAL_RESOURCES_COPY,
  OFFICIAL_RESOURCES_PATH,
  officialResourcesItems,
  renderOfficialResourcesStaticHtml,
} from "../src/utils/officialSourcesPage";
import { GLOSSARY_COPY, GLOSSARY_PATH, glossarySchema, renderGlossaryStaticHtml } from "../src/utils/glossaryPage";
import { renderAboutStaticHtml } from "../src/utils/aboutPage";
import { ABOUT_COPY } from "../src/utils/aboutCopy";
import { renderPartnersStaticHtml } from "../src/utils/partnersPage";
import { PARTNERS_META, PARTNERS_PATH } from "../src/utils/partnersMeta";
import { renderVisaAssistanceStaticHtml } from "../src/utils/visaAssistancePage";
import {
  VISA_ASSISTANCE_META,
  VISA_ASSISTANCE_PATH,
} from "../src/utils/visaAssistanceMeta";
import { HOTEL_GUIDE_DESTINATIONS } from "../src/data/hotelGuideDestinations";
import { TIQETS_TOP_ATTRACTIONS, TIQETS_CITY_STACKS } from "../src/data/tiqetsAttractionsData";
import {
  CONTENT_UPDATED,
  CONTENT_UPDATED_MAX_AGE_DAYS,
  UK_HUB_UPDATED,
} from "../src/data/contentMeta";
import {
  RADICAL_STORAGE_BLOG_PLACEMENTS,
  MULTI_PARTNER_BLOG_PLACEMENTS,
  TRAVELPAYOUTS_REFERRAL_BLOG_PLACEMENTS,
  AFFILIATE_OFFER_REGISTRY,
  buildTravelpayoutsReferralUrl,
  resolvePartnerUrl,
  sanitizeExpiredPromoText,
  AFFILIATE_LINKS,
  getAffiliateCtaButtonLabel,
  getBlogCtaDisclosure,
  goCityPlacementUrl,
  isSameOriginCtaHref,
} from "../src/components/AffiliatePartners";
import { EvisaArticleCta, EvisaBanner, EvisaBlogBanner, EvisaBlogContextLink, EvisaDestinationPlacement, EvisaHomeSection, EvisaVisaPanel, EvisaWidgetPrivacyNote } from "../src/components/EvisaPanels";
import type { EvisaBannerSize, EvisaCampaignKey } from "../src/data/evisaProgram";
import {
  KLOOK_HOTEL_BLOG_PLACEMENTS,
  KLOOK_HOTEL_COMMISSION_NOTE,
} from "../src/components/KlookHotelOffers";
import { KlookHotelSpotlight } from "../src/components/KlookHotelSpotlight";
import { HomeGuideNavigation } from "../src/components/HomeGuideNavigation";
import {
  HAJJ_UMRAH_FAQS,
  UK_UMRAH_FAQS,
  generateFAQSchema,
  getFaqSchemaForPage,
  getPreDepartureFaqSchema,
} from "../src/hooks/useSeoMeta";
import {
  BENGALI_BLOG_OVERRIDES,
  BENGALI_DESTINATION_HUB_FAQS,
  getBengaliRouteSeo,
  getLocalizedBlogs,
  getLocalizedCosts,
  getLocalizedDestinations,
  getLocalizedFlightFaqs,
  getLocalizedFlights,
  getLocalizedHajjFaqs,
  getLocalizedHotels,
  getLocalizedVisaFaqs,
  getLocalizedVisas,
} from "../src/data/bengaliContent";
import {
  BN_BREADCRUMB_LABELS,
  hasBengaliCounterpart,
  localizePublicSiteUrl,
  siteUrl,
  toBengaliPath,
  toEnglishBasePath,
} from "../src/utils/localeRoutes";
import { BENGALI_SEO_COPY, getBengaliSeoCopy } from "../src/utils/seoCopy";
import { getBnFaqSchemaForPage, BN_LANDING_FLIGHT_FAQS, BN_LANDING_HOTEL_FAQS, BN_LANDING_VISA_FAQS, BN_SERVICE_CONTACT_FAQS } from "../src/utils/bn-faq-schema";
import {
  DESTINATION_AFFILIATE_PARTNERS,
  DESTINATION_PARTNER_COPY,
  DESTINATION_RELATED_BLOG_SLUGS,
} from "../src/data/destinationResources";
import { CORE_PRIORITY_SEO_COPY } from "../src/utils/coreSeoCopy";
import { getBengaliAlternateHreflang, getPageAlternates, getPageLocaleProfile } from "../src/utils/pageLocale";

const ROOT_DIR = process.cwd();
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const DIST_DIR = path.join(ROOT_DIR, "dist");
const SEARCH_INDEX_ONLY = process.argv.includes("--search-index-only");
const OPTIMIZED_SOCIAL_IMAGES_DIR = path.join(ROOT_DIR, "src", "assets", "optimized-social");

const BLOG_IMAGE_MAP: Record<string, string> = {
  "uk-passport-umrah-visa-eta-evisa-waiver-step-by-step": "uk_umrah_visa_routes_20261227.jpg",
  "uk-visa-logistics-bangladeshi-passport-brp-evidence": "uk_brp_documents_20261227.jpg",
  "uk-to-saudi-flights-umrah-direct-or-connecting": "uk_saudi_route_20261227.jpg",
  "uk-to-dhaka-flights-diaspora-fare-sanity-gbp": "uk_dhaka_diaspora_20261227.jpg",
  "turn-travel-experience-into-income-without-a-website": "travel_stories_income_20261227.jpg",
  "abu-dhabi-vs-dubai-which-to-visit-2026": "abu_dhabi_corniche_20261227.jpg",
  "bangkok-day-trips-attractions-bangladesh-guide": "bangkok_day_trips_20261227.jpg",
  "travel-creator-resources": "travel_creator_resources_20261227.jpg",
  "kathmandu-to-coxs-bazar-flights-route-status-booking": "kathmandu_coxs_bazar_route_20261227.jpg",
  "coxs-bazar-travel-guide-flights-train-hotels-costs-bangladesh": "coxs_bazar_guide_20261227.jpg",
  "uae-golden-visa-bangladesh-guide-2026": "uae_golden_visa_20261227.jpg",
  "evisas-service-review-worth-paying-2026": "evisa_service_review_20261227.jpg",
  "pakistan-evisa-uk-passport-nadra-online-visa-walkthrough": "pakistan_evisa_islamabad_20261227.jpg",
  "travelpayouts-promo-offers-gigsky-yesim-airhelp-travel-guide": "travel_offers_checklist_20261227.jpg",
  "can-you-make-money-travel-affiliate-marketing-ural-experiment": "travel_affiliate_experiment_20261227.jpg",
  "uk-muslim-travellers-halal-china-japan-guide": "halal_china_japan_asia_20261227.jpg",
  "mount-fuji-lake-kawaguchiko-day-tour-from-tokyo": "destination_japan_fuji.jpg",
  "havana-cuba-travel-guide-bangladesh": "havana_gran_teatro_classic_cars_1791427200000.jpg",
  "chefchaouen-morocco-travel-guide-bangladesh": "chefchaouen_blue_fountain_alley_1791427400000.jpg",
  "hajj-rites-mina-arafah-muzdalifah-day-by-day": "mina_tent_city_arafah_dawn_1791000100000.jpg",
  "umrah-hajj-guide-bangladesh-nusuk-bdt-cost": "umrah_makkah_haram_guide_1790430007679.jpg",
  "makkah-madinah-hotel-zones-haramain-train-guide-bangladesh": "haramain_bullet_train_1790484312808.jpg",
  "hajj-registration-bangladesh-government-vs-private-package-cost": "mina_hajj_tents_1790484325661.jpg",
  "umrah-with-elderly-parents-bangladesh-wheelchair-medical-guide": "madinah_courtyard_umbrellas_1790484340720.jpg",
  "saudi-stopover-visa-96-hours-bangladesh-saudia-flynas-umrah": "saudi_stopover_aircraft_1790484351784.jpg",
  "nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit": "madinah_green_dome_1790484369923.jpg",
  "umrah-rules-for-women-bangladesh-mahram-visa-ladies-gates": "masjid_nabawi_arches_1790484388265.jpg",
  "dhaka-to-jeddah-madinah-open-jaw-flight-strategy-biman-saudia": "jeddah_airport_terminal_1790484400414.jpg",
  "ramadan-umrah-itikaf-guide-bangladesh-booking-budget": "ramadan_makkah_night_1790484415220.jpg",
  "wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules": "ihram_preparation_set_1790484426740.jpg",
  "official-zamzam-water-dates-gold-customs-rules-jeddah-dhaka-airport": "zamzam_ajwa_dates_1790484440926.jpg",
  "bangladeshi-halal-food-guide-makkah-madinah-budget-meals": "makkah_halal_cuisine_1790484456326.jpg",
  "makkah-madinah-badr-taif-historical-ziyarah-taxi-guide": "quba_mosque_taif_ziyarah_1790485732985.jpg",
  "umrah-dubai-10-day-combo-trip-dhaka-multi-city-guide": "dubai_umrah_combo_20261227.jpg",
  "abu-dhabi-sheikh-zayed-mosque-day-trip-from-dubai-guide": "sheikh_zayed_grand_mosque_1790485758750.jpg",
  "malaysia-islamic-heritage-putrajaya-halal-family-tour-guide": "putrajaya_pink_mosque_malaysia_1790485770212.jpg",
  "europe-uk-usa-sightseeing-skip-the-line-passes-bangladesh-guide": "paris_louvre_london_landmarks_1790485782111.jpg",
  "shariah-compliant-islamic-dual-currency-cards-bangladesh-umrah": "islamic_banking_card_makkah_1790486749439.jpg",
  "rfcd-account-vs-travel-quota-bangladesh-300-dollar-limit-fix": "rfcd_foreign_currency_banking_1790486762760.jpg",
  "cash-sar-usd-vs-dual-currency-card-dcc-fee-money-exchange-guide": "pos_card_terminal_currency_1790486792551.jpg",
  "thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide": "bangkok_wat_arun_chao_phraya_1790486821534.jpg",
  "malaysia-evisa-mdac-arrival-card-guide-bangladesh-klia-immigration": "kuala_lumpur_petronas_twilight_1790486835902.jpg",
  "fresh-bangladeshi-passport-travel-history-ladder-nepal-maldives-malaysia": "passport_travel_history_20261227.jpg",
  "singapore-4-day-budget-itinerary-mrt-simplygo-mustafa-halal-guide": "singapore_mrt_gardens_bay_1790520762227.jpg",
  "bumrungrad-bangkok-hospital-medical-checkup-visa-guide-bangladesh": "bangkok_medical_hospital_lobby_1790520775439.jpg",
  "best-travel-esim-and-schengen-travel-insurance-bangladesh-guide": "travel_esim_smartphone_insurance_1790520786938.jpg",
  "sri-lanka-maldives-combo-tour-from-bangladesh-eta-bdt-cost": "sri_lanka_nine_arch_train_1790520800518.jpg",
  "bangladesh-epassport-application-renewal-64-districts-fee-guide": "bangladesh_epassport_biometric_desk_1790520813052.jpg",
  "flight-delay-cancellation-lost-baggage-compensation-bangladesh-airhelp": "airport_departure_board_delay_claim_1790520824658.jpg",
  "top-airlines-from-dhaka-baggage-rules-biman-saudia-emirates-qatar-us-bangla": "airport_apron_unbranded_20261227.jpg",
  "dual-currency-card-endorsement-bangladesh": "dual_currency_card_bangladesh_20261227.jpg",
  "dhaka-airport-outbound-immigration-checklist-noc-go": "ural_hero_bg_1781543111624.jpg",
  "nepal-pokhara-itinerary-bangladesh": "nepal_destination_1781544132297.jpg",
  "nepal-vs-thailand-first-trip": "nepal_thailand_first_trip_20261227.jpg",
  "halal-food-guide-bangkok-bangladesh": "bangkok_halal_food_20261227.jpg",
  "top-budget-family-destinations-from-dhaka": "kl_destination_1781544164707.jpg",
  "hotel-savings-guide-bangkok-kl-dubai": "dubai_destination_1781544180311.jpg",
  "singapore-visa-guide-bangladesh-agents": "singapore_destination_1790387270177.jpg",
  "maldives-budget-trip-bangladesh-maafushi": "maldives_destination_1790387286896.jpg",
  "cheap-flight-booking-hacks-dhaka": "cheap_flights_dhaka_20261227.jpg",
  "bangladesh-travelers-iata-airport-codes-directory-guide": "airport_codes_directory_20261227.jpg",
  "chattogram-to-dubai-middle-east-direct-flights-cgp-dxb-biman-flydubai": "chattogram_dubai_flights_20261227.jpg",
  "dhaka-kolkata-train-bus-benapole-border-bdt-cost-guide": "dhaka_kolkata_benapole_border_train_1791500000000.jpg",
  ...SCHEDULED_BLOG_IMAGE_MAP,
};

function escapeHtml(str: string): string {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Same panel, links, accessible names and CSS roles as the interactive guide.
 * The disclosure is evergreen in both paths, so the cached HTML cannot retain
 * a time-limited rate claim. */
function renderKlookHotelSpotlight(city: string, guideId: string, lang: "en" | "bn"): string {
  return renderToStaticMarkup(
    React.createElement(KlookHotelSpotlight, { city, guideId, lang })
  );
}

function injectScheduledBlogDirectory(html: string): string {
  const marker = "<!-- SCHEDULED_BLOG_DIRECTORY -->";
  if (!html.includes(marker)) {
    throw new Error("The source homepage is missing the scheduled blog directory marker.");
  }
  const links = SCHEDULED_BLOG_DIRECTORY.map(
    (post) => `<li><a href="/blog/${escapeHtml(post.slug)}">${escapeHtml(post.title)}</a></li>`,
  ).join("\n            ");
  return html.replace(marker, `${links}${links ? "\n            " : ""}${marker}`);
}

/**
 * `**bold**` is authored inside body paragraphs. The React view renders it as
 * `<strong>`, so the crawlable HTML must carry the same emphasis instead of
 * either leaking the markers as literal text or silently dropping the bold.
 * Convert AFTER escaping: `*` is not escaped, so the markers survive escapeHtml.
 */
function renderInlineEmphasis(escapedText: string): string {
  return escapedText.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

/**
 * Inline markdown links in an already-HTML-escaped paragraph.
 *
 * House content links internal routes relatively (`[text](/blog/…)`). Without
 * this pass the static HTML ships the raw markdown, so the link is neither
 * clickable nor crawlable — the no-JS crawler and the first paint both read
 * literal brackets. Internal paths become locale-aware in-page anchors,
 * mirroring `renderInlineMarkdownLinks` in BlogPostRouteView.tsx (no
 * target="_blank"; Bengali pages get /bn/… only when the twin exists).
 * Absolute https URLs stay external with target="_blank".
 */
function renderInlineMarkdownLinksHtml(escapedText: string, bengali = false): string {
  return escapedText.replace(
    /\[([^\]]+)\]\((https:\/\/[^\s)]+|\/[^\s)]+)\)/g,
    (_match, text: string, target: string) => {
      if (target.startsWith("/")) {
        const href = bengali && hasBengaliCounterpart(target) ? toBengaliPath(target) : target;
        return `<a href="${href}" class="ural-prose-link cursor-pointer">${text}</a>`;
      }
      const rel = outboundLinkRel(target);
      return `<a href="${target}" target="_blank" rel="${rel}" class="ural-prose-link">${text}</a>`;
    },
  );
}

/**
 * Markdown tables inside a blog body.
 *
 * The body renderer used to treat every block as a paragraph, so an authored
 * pipe table (`| Item | Source |`) reached the reader as literal pipes on the
 * page and in the prerendered HTML — a table that was not a table. This emits
 * a real <table> with a header row, so crawlers and AI extractors get row/column
 * structure instead of a run-on sentence. Cells run through the same inline
 * pipeline as paragraphs (escaped, emphasis, markdown links).
 */
function renderMarkdownTableHtml(paragraph: string, bengali = false): string {
  const table = parseMarkdownTableBlock(paragraph);
  if (!table) return "";
  const cell = (text: string, tag: "th" | "td", scope?: string) =>
    `<${tag}${scope ? ` scope="${scope}"` : ""}>${renderInlineMarkdownLinksHtml(
      renderInlineEmphasis(escapeHtml(text)),
      bengali,
    )}</${tag}>`;
  const head = `<thead><tr>${table.header.map((text) => cell(text, "th", "col")).join("")}</tr></thead>`;
  const body = `<tbody>${table.rows
    .map(
      (row) =>
        `<tr>${row
          .map((text, index) => cell(text, index === 0 ? "th" : "td", index === 0 ? "row" : undefined))
          .join("")}</tr>`,
    )
    .join("")}</tbody>`;
  return `<div class="ural-table-wrap my-6 rounded-card border border-border-subtle bg-bg-white text-text-primary"><table class="ural-table">${head}${body}</table></div>`;
}

/**
 * Markdown section headings inside a blog body. The React view turns a lone
 * `## …` / `### …` block into a real <h2>/<h3> (BlogPostRouteView.tsx); the
 * prerendered HTML has to emit the same tags, otherwise a no-JS crawler reads
 * the literal "## " prefix and the article has no outline at all.
 */
function renderMarkdownHeadingHtml(paragraph: string, bengali = false): string {
  if (paragraph.includes("\n")) return "";
  if (/^##\s+/.test(paragraph) && paragraph.length < 200) {
    return `<h2>${renderInlineMarkdownLinksHtml(renderInlineEmphasis(escapeHtml(paragraph.replace(/^##\s+/, ""))), bengali)}</h2>`;
  }
  if (/^###\s+/.test(paragraph) && paragraph.length < 180) {
    return `<h3>${renderInlineMarkdownLinksHtml(renderInlineEmphasis(escapeHtml(paragraph.replace(/^###\s+/, ""))), bengali)}</h3>`;
  }
  return "";
}

/**
 * Plain-text rendering for surfaces that are mirrored into JSON-LD (FAQ answers,
 * HowTo steps). The schema is plain text, so the marked-up copy must match it
 * exactly — emphasis is dropped on both sides rather than added to one.
 */
function stripInlineEmphasis(text: string): string {
  return text.replace(/\*\*/g, "");
}

/**
 * Renders the homepage's visible FAQ block from its localized records.
 *
 * `src/index.html` carries only the marker, so the visible question and answer
 * text and the FAQPage node in the same document are generated from one array.
 * A missing marker throws rather than shipping a page whose schema describes text
 * the reader cannot see.
 */
function injectHomeFaq(html: string, lang: "en" | "bn" = "en"): string {
  const marker = "<!-- HOME_FAQ -->";
  if (!html.includes(marker)) {
    throw new Error("The source homepage is missing the home FAQ marker.");
  }
  const sections = getHomeFaqs(lang).map(
    (faq) =>
      `          <section>\n            <h3>${escapeHtml(faq.question)}</h3>\n            <p>${escapeHtml(faq.answer)}</p>\n          </section>`
  ).join("\n");
  const block = `        <section aria-labelledby="home-faqs">\n          <h2 id="home-faqs">${escapeHtml(
    getHomeFaqHeading(lang)
  )}</h2>\n${sections}\n        </section>`;
  return html.replace(marker, block);
}

/** Localize the existing first-paint hero without changing its image or layout. */
function localizeHomeHero(html: string, lang: "en" | "bn"): string {
  const copy = getHomePositioning(lang);
  return html
    .replace(/(<h1 class="pre-hydration-hero__title">)[\s\S]*?(<\/h1>)/, `$1${escapeHtml(copy.h1Lines[0])}<br /><span>${escapeHtml(copy.h1Lines[1])}</span>$2`)
    .replace(/(<p class="pre-hydration-hero__description">)[\s\S]*?(<\/p>)/, `$1${escapeHtml(copy.subtitle)}$2`)
    .replace('aria-label="Travel planning from anywhere"', `aria-label="${lang === "bn" ? "যেকোনো স্থান থেকে ভ্রমণ পরিকল্পনা" : "Travel planning from anywhere"}"`)
    .replace('href="/flights">Search Global Flights', `href="${lang === "bn" ? "/bn/flights" : "/flights"}">${lang === "bn" ? "গ্লোবাল ফ্লাইট খুঁজুন" : "Search Global Flights"}`)
    .replace('href="/hotels">Explore Global Hotels', `href="${lang === "bn" ? "/bn/hotels" : "/hotels"}">${lang === "bn" ? "হোটেল ও আবাসন খুঁজুন" : "Explore Global Hotels"}`);
}

function renderVisibleFaqHtml(
  section: ReturnType<typeof getVisibleBlogFaqSection>
): string {
  if (!section) return "";
  const items = section.questions
    .map(
      (faq, index) =>
        `<details class="ural-accordion__item" id="blog-faq-${index}"><summary class="ural-accordion__summary text-text-primary"><span class="text-base font-semibold leading-snug tracking-normal">${stripInlineEmphasis(
          escapeHtml(faq.question)
        )}</span><span class="ural-accordion__mark inline-flex h-5 w-5 shrink-0 items-center justify-center text-text-muted" aria-hidden="true"></span></summary><div class="pb-4 text-sm font-normal leading-normal text-text-secondary">${stripInlineEmphasis(
          escapeHtml(faq.answer)
        )}</div></details>`
    )
    .join("");
  return `<section aria-labelledby="blog-article-faq-heading"><h2 id="blog-article-faq-heading">${escapeHtml(section.heading)}</h2><div class="ural-accordion">${items}</div></section>`;
}

const UMRAH_GUIDE_SLUG = "umrah-hajj-guide-bangladesh-nusuk-bdt-cost";
const UMRAH_BUDGET_TABLE_MARKER = "[[UMRAH_BUDGET_TABLE]]";
const HAJJ_RESOURCE_DOWNLOAD_MARKER = "[[HAJJ_RESOURCE_DOWNLOAD]]";
const HAJJ_RESOURCE_DOWNLOAD_SLUG = "hajj-registration-bangladesh-government-vs-private-package-cost";

function renderUmrahBudgetTableHtml(locale: "en" | "bn"): string {
  const isBengali = locale === "bn";
  return `<section aria-labelledby="umrah-budget-table-heading"><h2 id="umrah-budget-table-heading">${
    isBengali ? "১০ দিনের DIY Umrah পরিকল্পনা-হিসাব" : "10-day DIY Umrah planning estimate"
  }</h2><p>${
    isBengali
      ? "১৪ অক্টোবর ২০২৬-এ রাখা চারজনের পরিবারের রুম-শেয়ারের পুরোনো reference বহাল আছে; ১৯ অক্টোবর ২০২৬-এ নতুন দাম যাচাই করা হয়নি।"
      : "The family-of-four-sharing reference carried forward on 14 October 2026 is retained; it was not re-priced on 19 October 2026."
  }</p><div class="ural-table-wrap my-6 rounded-card border border-border-subtle bg-bg-white text-text-primary"><table class="ural-table"><caption class="sr-only">${
    isBengali
      ? "আগের প্রকাশিত ১০ দিনের Umrah পরিকল্পনা-হিসাব ও quote তুলনার সীমাবদ্ধতা"
      : "Previously published 10-day Umrah estimate and comparison limitation"
  }</caption><thead><tr><th scope="col">${
    isBengali ? "পরিকল্পনার বিষয়" : "Planning item"
  }</th><th scope="col">${
    isBengali ? "প্রকাশিত অঙ্ক / অবস্থা" : "Published figure / status"
  }</th><th scope="col">${
    isBengali ? "ভিত্তি ও সীমাবদ্ধতা" : "Basis and limitation"
  }</th></tr></thead><tbody><tr><th scope="row">${
    isBengali ? "DIY Umrah মোট (জনপ্রতি)" : "DIY Umrah total (per person)"
  }</th><td>BDT 1,16,000–1,32,000</td><td>${
    isBengali
      ? "১০ দিন; চারজনের পরিবারের রুম-শেয়ার। আগের planning estimate, live quote নয়।"
      : "10 days; family of four sharing. Inherited planning estimate, not a live quote."
  }</td></tr><tr><th scope="row">${
    isBengali ? "এজেন্সি package-এর সঙ্গে তুলনা" : "Comparison with an agency package"
  }</th><td>${
    isBengali ? "একই ভিত্তির quote পাওয়া যায়নি" : "No matched quote captured"
  }</td><td>${
    isBengali
      ? "একই তারিখ, সময়কাল, room occupancy, flight ও অন্তর্ভুক্ত সেবা ধরে itemized quote ছাড়া সাশ্রয় অনুমান করা যাবে না।"
      : "Do not infer savings without an itemized quote on the same dates, duration, room occupancy, flight and inclusions."
  }</td></tr></tbody></table></div></section>`;
}

function renderHajjResourceDownloadHtml(locale: "en" | "bn"): string {
  const isBengali = locale === "bn";
  const heading = isBengali
    ? "URAL-এর Hajj প্রস্তুতি চেকলিস্ট"
    : "URAL’s Hajj preparation checklist";
  const description = isBengali
    ? "২ পৃষ্ঠার সহায়ক চেকলিস্ট। এটি URAL-এর সম্পাদনামূলক রিসোর্স—সরকারি ফর্ম নয়। মৌসুমভিত্তিক নিয়ম, দাম ও স্বাস্থ্য-নির্দেশনা hajj.gov.bd এবং সংশ্লিষ্ট সরকারি নোটিশে মিলিয়ে নিন।"
    : "A two-page planning aid. This is a URAL editorial resource, not a government form. Confirm season-specific rules, prices and health requirements against hajj.gov.bd and the relevant official notices.";
  const button = isBengali ? "PDF ডাউনলোড করুন" : "Download the PDF";
  const ariaLabel = isBengali
    ? "ইংরেজি ভাষার URAL Hajj প্রস্তুতি চেকলিস্ট PDF ডাউনলোড করুন"
    : "Download URAL’s English Hajj preparation checklist PDF";
  return `<section class="my-5 rounded-panel border border-emerald-300 bg-emerald-50 p-5 shadow-sm" aria-label="${
    isBengali ? "হজ প্রস্তুতির ডাউনলোড" : "Hajj preparation download"
  }"><p class="mb-1 text-xs font-bold text-emerald-900">${
    isBengali ? "ডাউনলোড রিসোর্স · ইংরেজি PDF" : "Download resource · English PDF"
  }</p><h2 class="font-serif text-lg font-bold leading-snug text-brand-navy">${escapeHtml(
    heading
  )}</h2><p class="mt-2 text-sm leading-relaxed text-slate-700">${escapeHtml(
    description
  )}</p><a href="/downloads/ural-hajj-preparation-checklist-2027-en.pdf" download="ural-hajj-preparation-checklist-2027-en.pdf" aria-label="${escapeHtml(
    ariaLabel
  )}" class="mt-4 inline-flex min-h-11 items-center justify-center rounded-panel bg-brand-navy px-4 py-2.5 text-sm font-bold text-white">${escapeHtml(
    button
  )}</a></section>`;
}

/**
 * Reads the pixel size straight out of a JPEG's SOF header.
 *
 * Why this exists: `og:image:width` and `og:image:height` are optional in the
 * Open Graph spec and mandatory in practice. LinkedIn in particular will accept a
 * page with no dimensions and then render no preview card at all — which is
 * exactly the "my link has no image" complaint. Twitter and Facebook are more
 * forgiving but crop badly when they have to guess.
 *
 * We read the real file instead of hard-coding 1200x630 because these covers are
 * NOT all one size: the generator emits 1200x670, 1200x896, 1200x655 and 1376x768
 * depending on the source photograph. A guessed ratio would letterbox or crop the
 * hero image on the platforms that trust the declared size.
 *
 * Returns null when the file is missing or unparseable, and the caller then emits
 * no dimension tags rather than a wrong claim.
 */
function readJpegSize(filePath: string): { width: number; height: number } | null {
  let buf: Buffer;
  try {
    buf = fs.readFileSync(filePath);
  } catch {
    return null;
  }
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = buf[offset + 1];
    // SOF0..SOF3, SOF5..SOF7, SOF9..SOF11, SOF13..SOF15 carry the frame size.
    // C4 (DHT), C8 (JPG) and CC (DAC) share the range but are not frame headers.
    const isFrameHeader =
      marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isFrameHeader) {
      return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7) };
    }
    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2;
      continue;
    }
    const segmentLength = buf.readUInt16BE(offset + 2);
    if (segmentLength < 2) return null;
    offset += 2 + segmentLength;
  }
  return null;
}

/**
 * Per-post social metadata. `og:image:alt` used to be one global sentence on every
 * page, which meant a screen reader on a shared LinkedIn card heard the site
 * strapline instead of a description of the photograph. The curated scene text in
 * `src/utils/blogAltText.ts` already describes each cover for humans, so the card
 * reuses it rather than inventing a second description that could drift.
 */
/**
 * Alt text for the shared branded OG image used by every non-article route.
 *
 * Articles override this with a description of their own photograph; hubs and
 * tool pages keep the strapline, which is what the template shipped before and is
 * accurate for a card that shows a brand graphic rather than a scene.
 */
const SOCIAL_DEFAULT_IMAGE_ALT =
  "URAL — Flights, Hotels, Umrah & Visa Guides for Bangladeshi Travelers";

function socialImageMeta(
  imageUrl: string,
  alt: string | undefined,
): string {
  const parts = [`<meta property="og:image" content="${escapeHtml(imageUrl)}" />`];
  // Resolve against `public/`, not `dist/`: the social JPEGs are copied into dist
  // by a later pass, so on a clean build dist/img/blog can still be empty when the
  // route records are assembled. `public/` is the committed source of truth and
  // holds exactly the bytes that will be served.
  const relative = imageUrl.startsWith(BASE_URL) ? imageUrl.slice(BASE_URL.length) : "";
  const onDisk = relative
    ? path.join(ROOT_DIR, "public", relative.replace(/^\//, ""))
    : "";
  const size = onDisk ? readJpegSize(onDisk) : null;
  if (size) {
    parts.push(`<meta property="og:image:width" content="${size.width}" />`);
    parts.push(`<meta property="og:image:height" content="${size.height}" />`);
  }
  parts.push(`<meta property="og:image:type" content="image/jpeg" />`);
  if (imageUrl.startsWith("https://")) {
    parts.push(`<meta property="og:image:secure_url" content="${escapeHtml(imageUrl)}" />`);
  }
  if (alt) parts.push(`<meta property="og:image:alt" content="${escapeHtml(alt)}" />`);
  return parts.join("\n    ");
}

function renderArticleReferencesHtml(
  references: { name: string; nameBn?: string; url: string }[] | undefined,
  locale: "en" | "bn",
  updatedAt?: string
): string {
  if (!references?.length) return "";
  const isBengali = locale === "bn";
  const checkedDateLabel = updatedAt
    ? new Intl.DateTimeFormat(isBengali ? "bn-BD" : "en-BD", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "Asia/Dhaka",
      }).format(new Date(`${updatedAt}T12:00:00+06:00`))
    : "";
  const links = references
    .map((reference, index) => {
      const referenceNumber = isBengali ? bnDigits(index + 1) : String(index + 1);
      return `<li id="${citationAnchorId(index + 1)}"><a href="${escapeHtml(reference.url)}" target="_blank" rel="noopener noreferrer"><span>[${referenceNumber}]</span> ${escapeHtml(
        isBengali ? (reference.nameBn || reference.name) : reference.name
      )}</a></li>`;
    })
    .join("");
  return `<section aria-labelledby="article-reference-links-heading"><h2 id="article-reference-links-heading">${
    isBengali ? "এই গাইডের তথ্যসূত্র" : "Sources for this guide"
  }</h2>${
    updatedAt
      ? `<p><time datetime="${escapeHtml(toIsoDate(updatedAt))}">${
          isBengali ? "তথ্যসূত্র দেখা হয়েছে: " : "References checked: "
        }${escapeHtml(checkedDateLabel)}</time></p>`
      : ""
  }<p>${
    isBengali
      ? "তালিকায় সরকারি, এয়ারলাইন্স, সংবাদমাধ্যম ও বুকিং-সংক্রান্ত সূত্র আছে; প্রতিটি link সব দাবির প্রমাণ নয়। ভ্রমণ বা বুকিংয়ের আগে সংশ্লিষ্ট কর্তৃপক্ষের live নির্দেশনা মিলিয়ে নিন।"
      : "The list includes government, airline, news and booking sources; not every link supports every claim. Confirm live details with the relevant authority or carrier before travel or booking."
  }</p><ol style="list-style: none; padding-left: 0">${links}</ol></section>`;
}

function renderCoxsBazarBookingCtaHtml(locale: "en" | "bn"): string {
  const isBengali = locale === "bn";
  const message = isBengali
    ? "আসসালামু আলাইকুম URAL, আন্তর্জাতিক কার্ড ছাড়া কাঠমান্ডু থেকে কক্সবাজার ভ্রমণ নিয়ে একটি প্রশ্ন আছে।"
    : "Hello URAL, I have a question about travelling from Kathmandu to Cox's Bazar without an international card.";
  const whatsappUrl = `https://wa.me/8801784385335?text=${encodeURIComponent(message)}`;
  return `<section aria-labelledby="cxb-bdt-booking-heading"><h2 id="cxb-bdt-booking-heading">${
    isBengali ? "আন্তর্জাতিক কার্ড ছাড়াই ভ্রমণ করছেন?" : "Travelling without an international card?"
  }</h2><p>${
    isBengali
      ? "BDT দামের জন্য এয়ারলাইন্স বা হোটেলের নিজের checkout মিলিয়ে দেখুন, আর কাউকে টাকা দেওয়ার আগে fare rule পড়ে নিন। কোনো ধাপ অস্পষ্ট হলে WhatsApp-এ আমাদের প্রশ্ন করুন।"
      : "For the BDT price, compare the airline's or hotel's own checkout, and confirm the fare rules before you pay anyone. Ask us on WhatsApp if a step is unclear."
  }</p><p><a href="${escapeHtml(whatsappUrl)}" target="_blank" rel="noopener noreferrer">${
    isBengali ? "WhatsApp-এ প্রশ্ন করুন →" : "Ask a question on WhatsApp →"
  }</a></p></section>`;
}

/**
 * Static twin of the React article-level affiliate next step.
 *
 * Every published post may declare an `affiliateCTA`; the React route renders it
 * after hydration. Without this function the crawlable HTML carried no
 * monetised next step for any post except one hardcoded slug, so a first-pass
 * crawl, an RSS reader or a failed widget chunk produced a dead end.
 *
 * One section, one action: the headline and body come from the post's own
 * fields (never re-written here), the button label from the shared helper, and
 * the disclosure is evergreen — it names the commission but never a rate or an
 * end date. A paused partner resolves through `resolvePartnerUrl`, and if that
 * resolution yields nothing the section is dropped rather than shipped as a
 * link to nowhere.
 */
/**
 * The Journey Help panel is chosen by stage and, until now, was rendered only by
 * the client view (`BlogPostRouteView`) — so it appeared in no shipped HTML at
 * all. Crawlers, AI answer engines and readers whose JavaScript is blocked or
 * slow never saw the reader's next step on any post, including the 24 Hajj &
 * Umrah pages it was built for.
 *
 * Rendering the same component into the static page fixes that with the same
 * mechanism the prerenderer already uses for the Umrah budget calculator, the
 * trip cost estimator and the currency converter. The React view draws into
 * `#root`, which replaces this markup on hydration, so the reader sees one panel,
 * never two — `verify:build` asserts the single occurrence.
 */
function renderJourneyHelpHtml(stage: string | undefined, isBn: boolean, slug: string): string {
  if (!stage) return "";
  return renderToStaticMarkup(
    React.createElement(JourneyHelpPanel, { stage: stage as JourneyStage, isBn, slug })
  );
}

function renderBlogAffiliateCtaHtml(
  cta: { provider: string; headline: string; body: string; campaign?: string } | undefined,
  locale: "en" | "bn",
  slug?: string
): string {
  if (!cta) return "";
  if (cta.provider === "evisas") {
    return renderToStaticMarkup(
      React.createElement(EvisaArticleCta, {
        cta: cta as NonNullable<BlogPost["affiliateCTA"]>,
        lang: locale,
      })
    );
  }
  const href = resolveBookingCtaUrl(cta.provider, { slug, locale });
  if (!href) return "";
  const label = getAffiliateCtaButtonLabel(cta.provider, locale);
  const linkAttrs = isSameOriginCtaHref(href)
    ? ""
    : ' target="_blank" rel="noopener noreferrer sponsored"';
  return `<section aria-labelledby="article-affiliate-cta"><h2 id="article-affiliate-cta">${escapeHtml(
    sanitizeExpiredPromoText(cta.headline)
  )}</h2><p>${escapeHtml(sanitizeExpiredPromoText(cta.body))}</p><p><a href="${escapeHtml(
    href
  )}"${linkAttrs}>${escapeHtml(
    label
  )}</a></p><p><em>${escapeHtml(getBlogCtaDisclosure(href, locale))}</em></p></section>`;
}

function renderCoxsBazarAuthorBioHtml(locale: "en" | "bn"): string {
  const isBengali = locale === "bn";
  const aboutHref = isBengali ? "/bn/about" : "/about";
  return `<aside aria-labelledby="blog-author-bio-heading"><h2 id="blog-author-bio-heading">${
    isBengali ? "লেখক সম্পর্কে" : "About the author"
  }</h2><p>${
    isBengali
      ? "ফারহান মোমেন URAL Travel-এর প্রতিষ্ঠাতা ও ট্রাভেল এডিটর। বাংলাদেশের ডিজিটাল কনটেন্ট ও SEO খাতে তাঁর ১৫ বছরের বেশি অভিজ্ঞতা রয়েছে; প্রকাশের আগে ভাড়া, ফি ও নিয়ম অফিশিয়াল সূত্রে যাচাই করেন।"
      : "Farhan Momen is URAL Travel's Founder and Travel Editor. He has 15+ years of experience in Bangladesh's digital content and SEO industry and verifies fares, fees and rules against official sources before publication."
  }</p><p><a href="${escapeHtml(aboutHref)}">${isBengali ? "সম্পূর্ণ বায়ো →" : "Full bio →"}</a></p></aside>`;
}

function renderAuthorBioHtml(
  profile: ReturnType<typeof getAuthorProfile>,
  locale: "en" | "bn",
  audience: "uk" | "bd" = "bd"
): string {
  if (!profile) return "";
  const isBengali = locale === "bn";
  const mediaLinks = profile.creativeWorks
    .map(
      (work) =>
        `<li><a href="${escapeHtml(work.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
          isBengali ? work.titleBn : work.titleEn
        )}</a></li>`
    )
    .join("");
  const portfolioHtml = profile.portfolioUrl
    ? `<p><a href="${escapeHtml(
        profile.portfolioUrl
      )}" target="_blank" rel="noopener noreferrer">${
        isBengali ? "পেশাগত পোর্টফোলিও দেখুন" : "View professional portfolio"
      }</a></p>`
    : "";
  const bio = isBengali
    ? profile.bioBn
    : audience === "uk"
      ? profile.bioEnUk
      : profile.bioEn;
  return `<aside aria-labelledby="blog-author-bio-heading"><h2 id="blog-author-bio-heading">${
    isBengali ? "লেখক সম্পর্কে" : "About the author"
  }</h2><p>${escapeHtml(bio)}</p><section><h3>${
    isBengali ? "নির্বাচিত সৃজনশীল ও মিডিয়া কাজ" : "Selected creative &amp; media work"
  }</h3><ul>${mediaLinks}</ul></section>${portfolioHtml}</aside>`;
}

function escapeXml(str: string): string {
  return escapeHtml(str);
}

const INTERNAL_ROUTE_ALIASES: Record<string, string> = {
  "/indexing": "/sitemap",
  // /pre-departure used to alias here too — it is a standalone canonical page
  // since the 2026-10 split (see the /pre-departure route entry below).
};

function normalizeInternalHref(rawPath: string): string {
  const pathname = String(rawPath || "/").split(/[?#]/, 1)[0] || "/";
  return INTERNAL_ROUTE_ALIASES[pathname] || pathname;
}

interface InternalLinkItem {
  href: string;
  text: string;
}

type BlogEntry = (typeof BLOG_DATA)[number];

const CATEGORY_HUB_LINKS: InternalLinkItem[] = [
  { href: "/flights", text: "Compare international flights from Dhaka" },
  { href: "/hotels", text: "Compare hotel areas and stays by destination" },
  { href: "/visa", text: "Check visa requirements for Bangladeshi travelers" },
  { href: "/destinations", text: "Explore destination itineraries from Bangladesh" },
  { href: "/costs", text: "Plan an international trip budget in BDT" },
];

const STANDALONE_PAGE_LINKS: Record<string, InternalLinkItem[]> = {
  "/umrah": [
    {
      href: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost",
      text: "Umrah & Hajj preparation, Nusuk and BDT cost guide",
    },
    {
      href: "/blog/nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit",
      text: "Nusuk app, Saudi Visa Bio and Rawdah permit guide",
    },
    {
      href: "/blog/makkah-madinah-hotel-zones-haramain-train-guide-bangladesh",
      text: "Makkah and Madinah hotel zones and Haramain train guide",
    },
    {
      href: "/blog/hajj-registration-bangladesh-government-vs-private-package-cost",
      text: "Official Bangladesh Hajj registration and package comparison",
    },
    {
      href: "/blog/saudi-stopover-visa-96-hours-bangladesh-saudia-flynas-umrah",
      text: "Saudi stopover visa and Umrah routing guide",
    },
    {
      href: "/blog/tawaf-sai-seven-circuits-step-by-step-guide",
      text: "Tawaf and Sa'i: where a circuit starts, ends and how to count it",
    },
    {
      href: "/blog/wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules",
      text: "Entering Ihram at Dhaka airport or at the Miqat",
    },
    {
      href: "/blog/hajj-umrah-accommodation-guide-makkah-madinah",
      text: "Hajj and Umrah Accommodation: How to Choose Where You Sleep",
    },
    {
      href: "/blog/makkah-hotel-sectors-abraj-al-bait-jabal-omar",
      text: "Makkah Hotel Sectors: Abraj Al-Bait, Jabal Omar or a Shuttle Zone",
    },
    {
      href: "/blog/where-to-stay-madinah-markazia-gate-guide",
      text: "Where to Stay in Madinah: Markazia Sides and the Gate You Will Use",
    },
    {
      href: "/blog/makkah-budget-shuttle-hotels-prayer-timing",
      text: "Budget Hotels in Makkah: Making a Shuttle Work at Prayer Time",
    },
    {
      href: "/blog/makkah-to-madinah-haramain-train-vs-bus-taxi",
      text: "Makkah to Madinah: Haramain Train, VIP Bus or Private Van",
    },
    {
      href: "/blog/family-elderly-umrah-hotels-ground-access",
      text: "Family and Elderly Umrah Hotels: Ground Access and Real Quad Rooms",
    },
    {
      href: "/blog/makkah-hotel-walking-time-vs-map-distance",
      text: "Makkah Walking Times: What Map Distance Does Not Tell You",
    },
    {
      href: "/blog/umrah-hajj-guide-united-kingdom-2026",
      text: "UK passport visa routes, Nusuk permits and ATOL checks",
    },
  ],
  "/banking": [
    {
      href: "/blog/dual-currency-card-endorsement-bangladesh",
      text: "Passport dollar endorsement and dual-currency card activation",
    },
    {
      href: "/blog/rfcd-account-vs-travel-quota-bangladesh-300-dollar-limit-fix",
      text: "RFCD account vs. travel quota and the USD 300 online-payment rule",
    },
    {
      href: "/blog/shariah-compliant-islamic-dual-currency-cards-bangladesh-umrah",
      text: "Shariah-compliant Islamic dual-currency cards for Umrah",
    },
    {
      href: "/blog/cash-sar-usd-vs-dual-currency-card-dcc-fee-money-exchange-guide",
      text: "Cash, card and choosing the local currency abroad",
    },
    {
      href: "/blog/dhaka-airport-outbound-immigration-checklist-noc-go",
      text: "Dhaka airport outbound immigration checklist for NOC and GO",
    },
  ],
  "/experiences": [
    { href: "/experiences/europe", text: "Europe, UK and US attraction passes and timed-entry guides" },
    { href: "/experiences/asia", text: "Asia and Dubai attraction passes and activity guides" },
    { href: "/blog/europe-uk-usa-sightseeing-skip-the-line-passes-bangladesh-guide", text: "Europe, UK and USA attraction passes for Bangladeshi travelers" },
    { href: "/blog/abu-dhabi-sheikh-zayed-mosque-day-trip-from-dubai-guide", text: "Abu Dhabi day trip from Dubai: mosque and attraction guide" },
    { href: "/blog/umrah-dubai-10-day-combo-trip-dhaka-multi-city-guide", text: "Umrah and Dubai multi-city itinerary from Dhaka" },
    { href: "/blog/singapore-4-day-budget-itinerary-mrt-simplygo-mustafa-halal-guide", text: "Singapore family itinerary with Sentosa and halal food" },
    { href: "/destinations/dubai-guide", text: "Plan a Dubai itinerary from Bangladesh" },
    { href: "/destinations/singapore-guide", text: "Explore the Singapore destination guide" },
  ],
  "/experiences/europe": [
    { href: "/blog/europe-uk-usa-sightseeing-skip-the-line-passes-bangladesh-guide", text: "Europe, UK and USA sightseeing and pass planning guide" },
    { href: "/attractions", text: "Browse the European attraction guide directory" },
    { href: "/destinations/london-guide", text: "London itinerary and landmark guide from Bangladesh" },
    { href: "/destinations/paris-guide", text: "Paris itinerary and timed-entry planning from Bangladesh" },
    { href: "/destinations/italy-guide", text: "Italy itinerary covering Rome, Milan and Venice" },
    { href: "/destinations/new-york-guide", text: "New York City itinerary and landmark guide" },
  ],
  "/experiences/asia": [
    { href: "/blog/abu-dhabi-sheikh-zayed-mosque-day-trip-from-dubai-guide", text: "Abu Dhabi day trip from Dubai: mosque and attraction guide" },
    { href: "/blog/umrah-dubai-10-day-combo-trip-dhaka-multi-city-guide", text: "Umrah and Dubai multi-city itinerary from Dhaka" },
    { href: "/blog/singapore-4-day-budget-itinerary-mrt-simplygo-mustafa-halal-guide", text: "Singapore family itinerary with Sentosa and halal food" },
    { href: "/destinations/dubai-guide", text: "Plan a Dubai itinerary from Bangladesh" },
    { href: "/destinations/thailand-guide", text: "Plan a Thailand and Bangkok itinerary from Bangladesh" },
    { href: "/destinations/singapore-guide", text: "Explore the Singapore destination guide" },
    { href: "/destinations/malaysia-guide", text: "Plan a Malaysia family itinerary from Bangladesh" },
  ],
  "/tools": [
    { href: "/tools/budget-calculator", text: "Trip Cost Estimator: Quotes, Travellers & Hotel Nights" },
    { href: "/tools/currency-converter", text: "Currency Converter: Dated BDT Reference Rates" },
    { href: "/tools/flight-delay-claim", text: "Flight Disruption Claim Check & Passenger-Rights Guide" },
    { href: "/tools/packing-checklist", text: "Smart Packing Checklist for Flights from Dhaka" },
    { href: "/blog/flight-delay-cancellation-lost-baggage-compensation-bangladesh-airhelp", text: "Flight delay, cancellation and baggage claim guide" },
    { href: "/blog/best-travel-esim-and-schengen-travel-insurance-bangladesh-guide", text: "Travel eSIM and insurance guide for Bangladeshi travelers" },
    { href: "/blog/dual-currency-card-endorsement-bangladesh", text: "Dual-currency card endorsement and travel quota guide" },
    { href: "/blog/dhaka-airport-outbound-immigration-checklist-noc-go", text: "Dhaka Airport outbound immigration checklist" },
  ],
  // Canonical /tools/<slug> pages share the tools guide set, with the most
  // relevant anchor first for each tool's intent.
  "/tools/currency-converter": [
    { href: "/blog/dual-currency-card-endorsement-bangladesh", text: "Dual-currency card endorsement and travel quota guide" },
    { href: "/costs", text: "Trip cost matrices in BDT by country" },
    { href: "/blog/flight-delay-cancellation-lost-baggage-compensation-bangladesh-airhelp", text: "Flight delay, cancellation and baggage claim guide" },
  ],
  "/tools/budget-calculator": [
    { href: "/costs", text: "Trip cost matrices in BDT by country" },
    { href: "/blog/dual-currency-card-endorsement-bangladesh", text: "Dual-currency card endorsement and travel quota guide" },
  ],
  "/tools/packing-checklist": [
    { href: "/blog/dhaka-airport-outbound-immigration-checklist-noc-go", text: "Dhaka Airport outbound immigration checklist" },
    { href: "/pre-departure", text: "Pre-departure checklist, baggage rules and embassy helplines" },
    { href: "/blog/best-travel-esim-and-schengen-travel-insurance-bangladesh-guide", text: "Travel eSIM and insurance guide for Bangladeshi travelers" },
  ],
  "/tools/flight-delay-claim": [
    { href: "/blog/flight-delay-cancellation-lost-baggage-compensation-bangladesh-airhelp", text: "Flight delay, cancellation and baggage claim guide" },
    { href: "/flights", text: "Compare international flights from Dhaka" },
    { href: "/contact", text: "Contact URAL with a question" },
  ],
  "/tools/airport-codes": [
    { href: "/blog/flight-delay-cancellation-lost-baggage-compensation-bangladesh-airhelp", text: "Flight delay, cancellation and baggage claim guide" },
    { href: "/flights", text: "Compare international flights from Dhaka" },
    { href: "/blog/dhaka-airport-outbound-immigration-checklist-noc-go", text: "Dhaka Airport outbound immigration checklist" },
  ],
  "/pre-departure": [
    { href: "/blog/dhaka-airport-outbound-immigration-checklist-noc-go", text: "Dhaka Airport outbound immigration checklist" },
    { href: "/blog/dual-currency-card-endorsement-bangladesh", text: "Dual-currency card endorsement and travel quota guide" },
    { href: "/tools/packing-checklist", text: "Smart packing checklist for flights from Dhaka" },
    { href: "/sitemap", text: "Complete site directory of every URAL guide" },
  ],
  "/contact": [
    { href: "/blog/dual-currency-card-endorsement-bangladesh", text: "Passport dollar endorsement and dual-currency card guide" },
    { href: "/blog/dhaka-airport-outbound-immigration-checklist-noc-go", text: "Dhaka Airport documents and outbound checklist" },
    { href: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost", text: "Umrah planning and BDT cost guide" },
  ],
};

const COUNTRY_TOPIC_ALIASES: Record<string, string[]> = {
  Nepal: ["nepal", "kathmandu", "pokhara"],
  Thailand: ["thailand", "bangkok", "pattaya"],
  Malaysia: ["malaysia", "kuala lumpur", "putrajaya", "klia"],
  UAE: ["uae", "dubai", "abu dhabi"],
  Singapore: ["singapore", "sentosa", "little india"],
  Maldives: ["maldives", "male", "maafushi", "hulhumale"],
};

/**
 * Country pages whose "Related" section must keep a specific post visible:
 * equal topic scores lose to the oldest index, which pushed the near-page-2
 * Thailand e-Visa guide out of the top three on all four Thailand money pages.
 * Pinned slugs render first, then the ranked three (deduped).
 */
const ROUTE_RELATED_BLOG_SLUGS: Record<string, string[]> = {
  "/visa/thailand-visa": ["thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide"],
  "/costs/thailand-costs": ["thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide"],
  "/flights/dhaka-bangkok": ["thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide"],
  "/hotels/bangkok-hotels": ["thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide"],
};

function findCountryForRoute(routePath: string): string | undefined {
  const [section, id] = routePath.split("/").filter(Boolean);
  if (!id) return undefined;
  if (section === "flights") return FLIGHTS_DATA.find((item) => item.id === id)?.country;
  if (section === "hotels") return HOTELS_DATA.find((item) => item.id === id)?.country;
  if (section === "visa") return VISA_DATA.find((item) => item.id === id)?.country;
  if (section === "destinations") return DESTINATIONS_DATA.find((item) => item.id === id)?.country;
  if (section === "costs") return TRIP_COSTS_DATA.find((item) => item.id === id)?.country;
  return undefined;
}

function getTripCrossLinks(country: string, currentPath: string): InternalLinkItem[] {
  const links: InternalLinkItem[] = [];
  const flight = FLIGHTS_DATA.find((item) => item.country === country);
  const hotel = HOTELS_DATA.find((item) => item.country === country);
  const visa = VISA_DATA.find((item) => item.country === country);
  const destination = DESTINATIONS_DATA.find((item) => item.country === country);
  const cost = TRIP_COSTS_DATA.find((item) => item.country === country);

  if (flight) {
    links.push({ href: `/flights/${flight.id}`, text: `Flights from ${flight.from.split(" (")[0]} to ${flight.to.split(" (")[0]}` });
  }
  if (hotel) {
    links.push({ href: `/hotels/${hotel.id}`, text: `Hotel neighborhoods in ${hotel.city}` });
  }
  if (visa) {
    links.push({ href: `/visa/${visa.id}`, text: `${country} visa requirements for Bangladeshi citizens` });
  }
  if (destination) {
    links.push({ href: `/destinations/${destination.id}`, text: `${country} itinerary from Bangladesh` });
  }
  if (cost) {
    links.push({ href: `/costs/${cost.id}`, text: `${country} trip cost breakdown in BDT` });
  }

  return links.filter((link) => link.href !== currentPath);
}

function getRelatedBlogsForRoute(country: string, routePath: string, limit = 3): BlogEntry[] {
  const aliases = COUNTRY_TOPIC_ALIASES[country] || [country.toLowerCase()];
  return BLOG_DATA.map((post, index) => {
    const explicitlyLinksHere = (post.internalLinks || []).some(
      (link) => normalizeInternalHref(link.path) === routePath
    );
    const text = ` ${post.slug} ${post.title} `
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ");
    const topicMatches = aliases.filter((alias) => {
      const normalizedAlias = alias.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
      return text.includes(` ${normalizedAlias} `);
    }).length;
    return { post, index, score: (explicitlyLinksHere ? 20 : 0) + topicMatches * 3 };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map((item) => item.post);
}

function renderLinkSection(id: string, heading: string, links: InternalLinkItem[]): string {
  if (links.length === 0) return "";
  return `<section aria-labelledby="${id}"><h2 id="${id}">${escapeHtml(heading)}</h2><ul>${links
    .map((link) => `<li><a href="${escapeHtml(link.href)}">${escapeHtml(link.text)}</a></li>`)
    .join("\n")}</ul></section>`;
}

/** Identical reading sections and canonical recommendations in both locales. */
function renderBlogReadingSectionsHtml(post: BlogPost, locale: ArticleLocale): string {
  const audience = getBlogAeoPanel(post.slug)?.audience ?? "bd";
  return renderToStaticMarkup(React.createElement(React.Fragment, null,
    React.createElement(BlogPlanningLinks, { post, locale }),
    React.createElement(BlogRelatedArticles, {
      posts: getArticleRelatedPosts(post.slug, BLOG_DATA, getLocalizedBlogs(locale)),
      locale,
      getCoverImage: getBlogCoverImage,
      getSnippet: getBlogAeoSnippet50Words,
      audience,
    }),
    React.createElement(BlogPlanningHubs, { locale, audience }),
  ));
}

/**
 * The article's own Essential Travel Insights panel, rendered into the shipped
 * HTML.
 *
 * Until now this panel existed only in the React view: no `dist/blog/*.html`
 * file contained `#travel-intelligence-panel`, so the block a crawler or an AI
 * answer engine never saw was the very block written for them — and the block
 * readers did see was a shared Bangladesh one, on every Hajj/Umrah article.
 * A post without its own `aeoSummary`/`aeoFacts` renders nothing here.
 */
function renderBlogAeoPanelHtml(post: BlogPost, locale: ArticleLocale): string {
  const panel = getBlogAeoPanel(post.slug);
  if (!panel) return "";
  const isBn = locale === "bn";
  return renderToStaticMarkup(React.createElement(TravelIntelligence, {
    pageTitle: post.title,
    quickAnswer: isBn ? (panel.summary.bn ?? panel.summary.en) : panel.summary.en,
    keyFacts: isBn ? panel.facts.bn : panel.facts.en,
    audience: panel.audience,
    audienceLabel: panel.audienceLabel.en,
    audienceLabelBn: panel.audienceLabel.bn,
    lang: isBn ? "bn" : "en",
  }));
}

function renderBlogLuggagePlacementHtml(slug: string, locale: ArticleLocale): string {
  const placement = RADICAL_STORAGE_BLOG_PLACEMENTS[slug];
  if (!placement) return "";
  const isBn = locale === "bn";
  const href = escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS.radicalStorage));
  return `<section aria-labelledby="luggage-storage-tip"><h2 id="luggage-storage-tip">${escapeHtml(isBn ? placement.headlineBn : placement.headlineEn)}</h2><p>${escapeHtml(isBn ? placement.bodyBeforeAnchorBn : placement.bodyBeforeAnchorEn)}<a href="${href}" target="_blank" rel="noopener noreferrer sponsored">${escapeHtml(isBn ? placement.anchorTextBn : placement.anchorTextEn)}</a>${escapeHtml(isBn ? placement.bodyAfterAnchorBn : placement.bodyAfterAnchorEn)} <a href="${href}" target="_blank" rel="noopener noreferrer sponsored">${escapeHtml(isBn ? placement.buttonLabelBn : placement.buttonLabelEn)}</a>.</p></section>`;
}

function renderDestinationRelatedBlogSection(
  destinationId: string,
  locale: "en" | "bn"
): string {
  const slugs = DESTINATION_RELATED_BLOG_SLUGS[destinationId] ?? [];
  const localizedPosts = getLocalizedBlogs(locale);
  const links = slugs
    .map((slug) => localizedPosts.find((post) => post.slug === slug))
    .filter((post): post is (typeof localizedPosts)[number] => Boolean(post))
    .map((post) => ({
      href: `${locale === "bn" ? "/bn" : ""}/blog/${post.slug}`,
      text: post.title,
    }));
  if (!links.length) return "";
  return renderLinkSection(
    `destination-related-blogs-${destinationId}`,
    locale === "bn" ? "সম্পর্কিত ভ্রমণ-লেখা" : "Related travel articles",
    links
  );
}

function renderDestinationPartnerSection(
  destinationId: string,
  locale: "en" | "bn"
): string {
  const partners = DESTINATION_AFFILIATE_PARTNERS[destinationId] ?? [];
  if (!partners.length) return "";
  const items = partners.map((partner) => {
    const copy = DESTINATION_PARTNER_COPY[partner];
    const label = locale === "bn" ? copy.ctaBn : copy.ctaEn;
    return `<li><a href="${escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS[partner]))}" target="_blank" rel="noopener noreferrer sponsored">${escapeHtml(label)}</a></li>`;
  }).join("\\n");
  const disclosure = locale === "bn"
    ? "এগুলো সহযোগী লিংক। লিংকের মাধ্যমে বুকিং হলে URAL কমিশন পেতে পারে—আপনার অতিরিক্ত খরচ ছাড়াই। গন্তব্যের তালিকা, প্রাপ্যতা, মূল্য ও শর্ত পার্টনারের সাইটে যাচাই করুন।"
    : "These are affiliate links. URAL may earn a commission if you book through them, at no extra cost to you. Check destination listings, availability, prices and terms on the partner site.";
  const heading = locale === "bn" ? "প্রাসঙ্গিক বুকিং পার্টনার" : "Relevant booking partners";
  return `<section aria-labelledby="destination-partners-${destinationId}"><h2 id="destination-partners-${destinationId}">${escapeHtml(heading)}</h2><p>${escapeHtml(disclosure)}</p><ul>${items}</ul></section>`;
}

function addInternalLinkSections(
  routes: PrerenderRoute[],
  bnRouteByCanonicalUrl?: Map<string, PrerenderRoute>
): void {
  const categoryHubPaths = new Set(CATEGORY_HUB_LINKS.map((link) => link.href));

  for (const route of routes) {
    // This index already renders its complete native guide links through the
    // shared React component; do not append a second static-only index.
    if (route.routePath === "/bangladesh") continue;
    let extraLinks = "";
    if (categoryHubPaths.has(route.routePath)) {
      const siblingHubs = CATEGORY_HUB_LINKS.filter((link) => link.href !== route.routePath);
      extraLinks = renderLinkSection(
        "related-planning-hubs",
        "Continue planning your trip",
        siblingHubs
      );
    } else {
      const country = findCountryForRoute(route.routePath);
      if (country) {
        const tripLinks = getTripCrossLinks(country, route.routePath);
        const destinationId = route.routePath.startsWith("/destinations/")
          ? route.routePath.split("/")[2]
          : undefined;
        const routePinnedSlugs = ROUTE_RELATED_BLOG_SLUGS[route.routePath];
        const relatedSlugs = routePinnedSlugs
          ? routePinnedSlugs
              .concat(getRelatedBlogsForRoute(country, route.routePath).map((post) => post.slug))
              .filter((slug, index, all) => all.indexOf(slug) === index)
          : getRelatedBlogsForRoute(country, route.routePath).map((post) => post.slug);
        const relatedSection = destinationId && DESTINATION_RELATED_BLOG_SLUGS[destinationId]
          ? renderDestinationRelatedBlogSection(destinationId, "en")
          : renderLinkSection(
              "related-destination-guides",
              `Related ${country} travel guides`,
              relatedSlugs
                .map((slug) => BLOG_DATA.find((post) => post.slug === slug))
                .filter((post): post is BlogEntry => post !== undefined)
                .map((post) => ({
                  href: `/blog/${post.slug}`,
                  text: post.title,
                }))
            );
        const partnerSection = destinationId
          ? renderDestinationPartnerSection(destinationId, "en")
          : "";
        extraLinks = `${renderLinkSection("complete-trip-links", `Complete your ${country} trip`, tripLinks)}${relatedSection}${partnerSection}`;
      } else if (route.routePath === "/sitemap") {
        const directoryLinks = routes
          .filter((entry) => entry.routePath !== "/sitemap")
          .map((entry) => ({ href: entry.routePath, text: entry.title }));
        extraLinks = renderLinkSection(
          "complete-page-directory",
          "Complete travel page directory",
          directoryLinks
        );
            } else if (STANDALONE_PAGE_LINKS[route.routePath]) {
              extraLinks = renderLinkSection(
                "related-standalone-guides",
                route.routePath === "/umrah"
                  ? "Related Umrah and Hajj guides"
                  : route.routePath === "/banking"
                    ? "Related money, card and NOC guides"
                    : route.routePath.startsWith("/experiences")
                      ? "Related attraction and destination guides"
                      : route.routePath.startsWith("/tools")
                        ? "Guides for using travel tools"
                        : route.routePath === "/pre-departure"
                          ? "Guides to read before you depart"
                          : "Helpful guides before you contact URAL",
                STANDALONE_PAGE_LINKS[route.routePath]
              );
            }
    }

    if (extraLinks) {
      route.bodyHtml = route.bodyHtml.replace("</article>", `${extraLinks}</article>`);
    }

    if (
      route.routePath !== "/" &&
      route.routePath !== "/sitemap" &&
      !route.routePath.startsWith("/blog/") &&
      !categoryHubPaths.has(route.routePath)
    ) {
      const parentHubPath =
        CATEGORY_HUB_LINKS.map((link) => link.href).find((hubPath) =>
          route.routePath.startsWith(`${hubPath}/`)
        ) ??
        (route.routePath.startsWith("/tools/")
          ? "/tools"
          : route.routePath.startsWith("/experiences/")
            ? "/experiences"
            : undefined);
      const ownHubLink = !parentHubPath
        ? undefined
        : parentHubPath === "/tools" || parentHubPath === "/experiences"
          ? { href: parentHubPath, text: stripBrandSuffix(getSeoCopy(parentHubPath, "", "").title) }
          : CATEGORY_HUB_LINKS.find((link) => link.href === parentHubPath);
      const sitewideHubLinks = [
        ...(ownHubLink ? [ownHubLink] : []),
        ...CATEGORY_HUB_LINKS.filter(
          (link) => link.href !== parentHubPath && link.href !== route.routePath
        ),
      ];
      const sitewideHubSection = renderLinkSection(
        "planning-hub-links",
        "More trip-planning hubs",
        sitewideHubLinks
      );
      route.bodyHtml = route.bodyHtml.replace("</article>", `${sitewideHubSection}</article>`);
    }

    if (route.bnUrl && bnRouteByCanonicalUrl && route.routePath !== "/uk") {
      const bnTwin = bnRouteByCanonicalUrl.get(route.bnUrl);
      const bnTitle = bnTwin?.title ? stripBrandSuffix(bnTwin.title) : "বাংলা সংস্করণ";
      const bnHref = toBengaliPath(route.routePath);
      const langLinks: InternalLinkItem[] =
        route.routePath === "/"
          ? [{ href: "/bn", text: "বাংলা ট্রাভেল ইন্টেলিজেন্স (বাংলা সংস্করণ)" }]
          : [
              { href: bnHref, text: bnTitle },
              { href: "/bn", text: "বাংলা ট্রাভেল ইন্টেলিজেন্স হোমপেইজ" },
            ];
      const langSection = renderLinkSection(
        "read-in-bengali",
        "বাংলায় পড়ুন — Read this page in Bengali",
        langLinks
      );
      if (route.bodyHtml.includes("</article>")) {
        route.bodyHtml = route.bodyHtml.replace("</article>", `${langSection}</article>`);
      } else {
        route.bodyHtml += langSection;
      }
    }
  }
}

/**
 * Bengali-side counterpart of `addInternalLinkSections`.
 *
 * The English shell gives every page two things the Bengali shell did not have:
 * a link back to its twin in the other language, and a sitewide block of the main
 * planning hubs. Without them a Bengali page was a dead end for a crawler — it
 * linked out to Bengali detail pages but never back to English, and the Bengali
 * homepage carried 20 crawlable hrefs against the English homepage's 110 because
 * the 50-guide directory that lives in index.html's `<nav>` had no Bengali twin.
 *
 * Additive only: this appends sections to `bodyHtml` after the article body, so it
 * cannot displace content the Bengali renderers already emit. Hub labels come from
 * `getBengaliRouteSeo`, never from `CATEGORY_HUB_LINKS.text`, so a Bengali page
 * stays Bengali; only the reciprocal English anchor is English, and it is the
 * English page's own title, which is what the anchor should describe.
 */
function addBengaliLinkSections(
  bnRoutes: PrerenderRoute[],
  enByPath: Map<string, PrerenderRoute>
): void {
  for (const route of bnRoutes) {
    const englishPath = toEnglishBasePath(route.routePath);
    if (englishPath === "/bangladesh") continue;
    const en = enByPath.get(englishPath);
    const sections: string[] = [];

    // 1. Reciprocal link to the English twin. English pages have carried the
    //    mirrored "বাংলায় পড়ুন" section since the locale split; without this the
    //    hreflang cluster existed in the <head> only, with no editorial path
    //    between the two language trees.
    if (englishPath === "/") {
      sections.push(
        renderLinkSection("read-in-english", "ইংরেজিতে পড়ুন — Read this page in English", [
          { href: "/", text: "URAL Travel Intelligence (English homepage)" },
        ])
      );
    } else {
      sections.push(
        renderLinkSection("read-in-english", "ইংরেজিতে পড়ুন — Read this page in English", [
          {
            href: englishPath,
            text: en ? stripBrandSuffix(en.title) : "English version",
          },
          { href: "/", text: "URAL Travel Intelligence English homepage" },
        ])
      );
    }

    // 2. The Bengali homepage gets the same all-guides directory the English
    //    homepage carries in index.html's <nav>. `bnDirectory` drops any English
    //    path without a Bengali twin, so no link here can 404.
    if (englishPath === "/") {
      sections.push(
        bnDirectory("সব বাংলা ট্রাভেল গাইড", BLOG_SLUGS.map((slug) => `/blog/${slug}`))
      );
    }

    // 3. Own section-hub backlink for child pages. The English shell prepends it
    //    inside the shared planning-hub-links builder; without a Bengali twin
    //    every /bn child page is a dead end for its own section (OWN-HUB audit).
    const ownHubEn = CATEGORY_HUB_LINKS.map((link) => link.href).find((hubPath) =>
      englishPath.startsWith(`${hubPath}/`)
    ) ?? (englishPath.startsWith("/tools/") ? "/tools" : undefined);
    if (ownHubEn) {
      const ownHubLabel = stripBrandSuffix(getBengaliSeoCopy(ownHubEn)?.title ?? "");
      if (ownHubLabel) {
        sections.push(
          bnLinkList("প্ল্যানিং ও বুকিং", [{ label: ownHubLabel, path: ownHubEn }])
        );
      }
    }

    // 4. Full Bengali site directory on /bn/sitemap — the same page-level
    //    generator the English /sitemap uses, so every /bn page gets a
    //    directory inbound (DIRECTORY audit). Titles are read before
    //    applySharedSeoCopy, exactly like the English generator does.
    if (route.routePath === "/bn/sitemap") {
      const bnDirectoryLinks = bnRoutes
        .filter((entry) => entry.routePath !== "/bn/sitemap")
        .map((entry) => ({ href: entry.routePath, text: entry.title }));
      sections.push(
        renderLinkSection("complete-page-directory", "সব বাংলা ট্রাভেল গাইড", bnDirectoryLinks)
      );
    }

    const sectionHtml = sections.filter(Boolean).join("");
    if (!sectionHtml) continue;
    route.bodyHtml = route.bodyHtml.includes("</article>")
      ? route.bodyHtml.replace("</article>", `${sectionHtml}</article>`)
      : route.bodyHtml + sectionHtml;
  }
}

interface PrerenderRoute {
  routePath: string; // e.g. "/" or "/blog/slug" — "/bn/blog/slug" for Bengali
  canonicalUrl: string;
  /** "en" (default) or "bn" — drives inLanguage, <html lang> and og:locale. */
  locale?: "en" | "bn";
  /** Schema language for this route; defaults from locale when omitted. */
  inLanguage?: string;
  /** English counterpart URL (own canonicalUrl for English routes). */
  enUrl?: string;
  /** Bengali counterpart URL — present only when the twin page was generated. */
  bnUrl?: string;
  title: string;
  description: string;
  imageUrl: string;
  /** Per-route social alt text. Defaults to the site strapline when absent. */
  imageAlt?: string;
  /** Open Graph object type. Blog posts are "article"; everything else "website". */
  ogType?: "website" | "article";
  /** Article-only Open Graph dates, ISO. Omitted on non-article routes. */
  articlePublished?: string;
  articleModified?: string;
  articleSection?: string;
  articleAuthor?: string;
  lcpImageUrl?: string;
  lcpImageSizes?: string;
  breadcrumbs: { name: string; url: string }[];
  extraGraphNodes: Record<string, unknown>[];
  bodyHtml: string;
  // ISO date (YYYY-MM-DD) for the sitemap <lastmod>. Blog posts carry their own
  // exact publish date; content-driven hub/route pages use CONTENT_DATA_LASTMOD
  // below, which is a committed date — so lastmod only moves when a human says
  // the content changed, never on a rebuild of unchanged pages, and it is
  // identical in local and CI builds.
  lastmod?: string;
}

// Fallback <lastmod> for data-driven pages. Deliberately a committed constant
// rather than a git lookup or the build date — see the long explanation in
// src/data/contentMeta.ts. Summary: Cloudflare Pages builds from a shallow
// checkout, so a git-derived value is unavailable there and the old "fall back
// to today" behaviour stamped the deploy date onto 77 unchanged URLs, while also
// making the local and CI sitemaps disagree.
const CONTENT_DATA_LASTMOD = CONTENT_UPDATED;

/**
 * Nudge, never fail: a stale lastmod under-signals to crawlers, so surface it in
 * the build log where a maintainer will actually see it. Kept non-fatal so a
 * forgotten bump can never block a deploy.
 */
function warnIfContentDateStale() {
  const updated = new Date(`${CONTENT_UPDATED}T00:00:00Z`).getTime();
  if (Number.isNaN(updated)) {
    console.warn(
      `[SEO Prerender] WARNING: CONTENT_UPDATED is not a parseable YYYY-MM-DD date ("${CONTENT_UPDATED}").`
    );
    return;
  }
  const ageDays = Math.floor((Date.now() - updated) / 86_400_000);
  if (ageDays > CONTENT_UPDATED_MAX_AGE_DAYS) {
    console.warn(
      `[SEO Prerender] WARNING: sitemap <lastmod> is ${ageDays} days old ` +
        `(CONTENT_UPDATED=${CONTENT_UPDATED}). If site content changed since then, ` +
        `bump CONTENT_UPDATED in src/data/contentMeta.ts.`
    );
  }
}

function getSocialImageSource(fileName: string): string {
  return path.join(OPTIMIZED_SOCIAL_IMAGES_DIR, fileName);
}

function copyStaticSeoImages() {
  const ogSrc = getSocialImageSource("ural_hero_bg_1781543111624.jpg");
  const targetDirs = [PUBLIC_DIR];
  if (fs.existsSync(DIST_DIR)) {
    targetDirs.push(DIST_DIR);
  }

  const expectedBlogImages = new Set(BLOG_DATA.map((post) => `${post.slug}.jpg`));
  for (const baseDir of targetDirs) {
    const blogImageDir = path.join(baseDir, "img", "blog");
    fs.mkdirSync(blogImageDir, { recursive: true });
    // The folder is generated and ignored by Git. Remove stale files when a
    // scheduled preview or retired post is no longer part of this build.
    for (const entry of fs.readdirSync(blogImageDir, { withFileTypes: true })) {
      if (entry.isFile() && entry.name.endsWith(".jpg") && !expectedBlogImages.has(entry.name)) {
        fs.unlinkSync(path.join(blogImageDir, entry.name));
      }
    }
    if (fs.existsSync(ogSrc)) {
      fs.copyFileSync(ogSrc, path.join(baseDir, "og-image.jpg"));
    }
    for (const post of BLOG_DATA) {
      const fileName =
        BLOG_IMAGE_MAP[post.slug] || "ural_hero_bg_1781543111624.jpg";
      const srcFile = getSocialImageSource(fileName);
      if (fs.existsSync(srcFile)) {
        fs.copyFileSync(
          srcFile,
          path.join(baseDir, "img", "blog", `${post.slug}.jpg`)
        );
      }
    }
  }
}

function stripContext(obj: unknown): Record<string, unknown> {
  if (!obj || typeof obj !== "object") return {};
  const { "@context": _ctx, ...rest } = obj as Record<string, unknown>;
  return rest;
}

function renderLandingFaqs(
  id: string,
  heading: string,
  faqSchema: ReturnType<typeof getFaqSchemaForPage>
): string {
  const questions = faqSchema?.mainEntity || [];
  if (!questions.length) return "";
  return `<section aria-labelledby="${id}"><h2 id="${id}">${escapeHtml(heading)}</h2>${questions
    .map(
      (question) =>
        `<section><h3>${escapeHtml(question.name)}</h3><p>${escapeHtml(question.acceptedAnswer.text)}</p></section>`
    )
    .join("\n")}</section>`;
}


function renderVisaDeadlineHtml(visa: Parameters<typeof getVisaDeadlineFact>[0]): string {
  const fact = getVisaDeadlineFact(visa);
  if (!fact) return "";
  return renderToStaticMarkup(
    React.createElement(DeadlineStrip, null, `${fact.label}: ${fact.value}`),
  );
}

function renderVisaOfficialSources(routeId: string): string {
  const sources = VISA_OFFICIAL_SOURCES[routeId] || [];
  if (!sources.length) return "";
  return `<section aria-labelledby="official-visa-sources"><h2 id="official-visa-sources">Official sources to verify current requirements</h2><p>Visa categories, document lists, fees and processing estimates can change. Check the destination authority's latest instructions before applying or booking.</p><ul>${sources
    .map((source) => `<li><a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.label)}</a></li>`)
    .join("")}</ul></section>`;
}

/** Share the actual components so static and interactive placements stay in step. */
function renderEvisaVisaBlockHtml(visaId: string, locale: "en" | "bn"): string {
  return renderToStaticMarkup(React.createElement(EvisaVisaPanel, { visaId, lang: locale }));
}

function renderEvisaBannerHtml(
  size: EvisaBannerSize,
  campaign?: EvisaCampaignKey,
  locale: "en" | "bn" = "en"
): string {
  return renderToStaticMarkup(React.createElement(EvisaBanner, {
    size,
    campaign,
    lang: locale,
    placement: "evisas_visa_hub_banner",
    showPersonalPageLink: !campaign,
  }));
}

function renderVisaRouteContext(routeId: string): string {
  const contextByRoute: Record<string, string> = {
    "nepal-visa": `<p>Nepal's Department of Immigration describes tourist visa on arrival and provides an online immigration portal. The department's current instructions explain the arrival-card and online-form or kiosk process, and set out the applicable tourist-visa categories and gratis eligibility. Check those official instructions close to travel: a saved fee table or old application receipt may no longer reflect the current visa year, charge or stay period. A tourist visa is for tourism; if your purpose is different, confirm the correct category before travel.</p>`,
    "thailand-visa": `<p>Use the official Thailand e-Visa portal together with the Royal Thai Embassy in Dhaka's current Bangladesh-facing visa information. The portal and local mission guidance are the places to confirm the category, submission method, documents, fees and any appointment or payment instructions that apply to your application. The supporting papers can depend on purpose, occupation, sponsorship and family circumstances; a checklist is a preparation aid, not an assurance of approval.</p>`,
    "malaysia-visa": `<p>Keep the Malaysia eVisa and arrival declaration as separate tasks. The official MYVISA portal is the source for the eVisa application and its current document, payment and approval instructions. Malaysia's official portal also publishes separate Malaysia Digital Arrival Card guidance, including its current submission window and passport conditions; it currently says to register the MDAC within three days before arrival. Recheck both details close to departure; an approved eVisa does not automatically complete a separate arrival-card requirement. Retain the approved visa notice and check that its details match your passport and itinerary.</p>`,
    "dubai-visa": `<p>The UAE Government describes several tourist-visa application channels, including the federal ICP and Dubai's GDRFA as well as airlines, hotels and licensed travel agents. Confirm which authority or sponsor handles the application and which emirate's process applies to the visa being issued. Before paying a provider, check its authorization, itemized charges, document-handling process and method for tracking the application. The BDT range and processing period in this guide are planning estimates, not an official offer or approval guarantee.</p>`,
    "singapore-visa": `<p>Singapore ICA publishes a country-specific entry-visa page for Bangladesh passport holders and the official supporting-document and application information. Check the latest ICA instructions and the applicable Dhaka submission channel rather than relying only on an agent checklist. The SG Arrival Card is a separate arrival declaration, not a visa; ICA publishes its own submission window and free e-service. Keep the visa decision and arrival declaration requirements distinct in your trip checklist.</p>`,
    "maldives-visa": `<p>Maldives Immigration states that tourists do not need pre-approval for a tourist visa, but they must meet the entry requirements for clearance on arrival. Its current page specifies an MRZ passport or travel document with at least one month's validity, a confirmed return journey, prepaid booking at a registered facility, and sufficient funds or approved sponsorship. It also requires each traveler to submit the free IMUGA Traveller Declaration within 96 hours before arrival. Meeting the listed requirements does not guarantee entry; immigration officers determine admissibility at the port of entry.</p>`,
    "kenya-visa": `<p>Kenya requires an electronic travel authorisation (eTA) approved before departure, and the application is made on the official portal at etakenya.go.ke. Its eligibility, how-to-apply, fees, general-information and FAQ pages, all checked on 25 December 2026, publish no fee for a Bangladeshi applicant, no guaranteed processing time and no nationality-specific exemption list. That is why this guide prints no amount: the fee appears at the payment step of your own application. Apply only on the official portal. A third party's price is a service charge on top of whatever the government charges, and some sites offering a 'Kenya visa' are not affiliated with the Kenyan government at all.</p>`,
    "sri-lanka-visa": `<p>Sri Lanka requires an electronic travel authorisation (ETA) approved before departure, and the application is made on the official portal at eta.gov.lk; there is no visa on arrival. Its notice, effective 25 May 2026 and checked 26 December 2026, grants a free 30-day ETA to 40 named nationalities, and Bangladesh is not among them. For every other nationality the portal states only that travellers remain subject to the general ETA rules, and its fee page prints no fee table. That is why this guide prints no amount: the fee appears at the payment step of your own application. GOV.UK's 'the ETA is free' applies to British citizens, and a third party's price is a service charge on top of whatever the government charges, not the fee itself.</p>`,
  };
  return contextByRoute[routeId] || "";
}

function renderVisaApplicationGuidance(): string {
  return `<section aria-labelledby="visa-application-guidance"><h2 id="visa-application-guidance">A careful application workflow for Bangladeshi travelers</h2>
    <p>Start by checking that the visa category matches the real reason for travel and the planned length of stay. Use the official authority's current instructions to confirm where an application must be submitted, whether an online form or appointment is required, which documents must be original, and which fees are payable to the government or a service provider. Do not treat a generic checklist as a substitute for country- or applicant-specific instructions.</p>
    <p>Prepare a consistent document set: names, passport numbers, travel dates and accommodation details should agree across the form and supporting papers. Submit clear, readable scans or copies in the format requested. Provide genuine financial, employment, study or sponsorship evidence when requested; do not alter documents or make unexplained deposits to fit an informal target. If a document is not in an accepted language, confirm whether an official translation or certification is required.</p>
    <p>After submission, save the receipt or reference number and use the official portal or authorized channel to check status. Processing estimates can change because of holidays, application volume or requests for more information, so leave a buffer and avoid relying on a promised decision date. Before departure, check the approved visa's name, validity dates, number of entries and permitted stay, and carry the supporting papers that may be requested at check-in or arrival. A visa does not remove the need to meet border-entry conditions.</p>
  </section>`;
}

// One entry per city pair: ktm-dhaka is the return leg of dhaka-kathmandu.
// The hub body and the hub CollectionPage schema both use this list.
function uniqueFlightRoutes(): typeof FLIGHTS_DATA {
  const seen = new Set<string>();
  return FLIGHTS_DATA.filter((route) => {
    const key = [route.from, route.to]
      .map((s) => s.split(" (")[0])
      .sort()
      .join("|");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

const isNonstopRoute = (route: (typeof FLIGHTS_DATA)[number]) => FLIGHT_ROUTES[route.id]?.hasNonstop === true;

function renderFlightsHubBody(title: string, description: string, faqSchema: ReturnType<typeof getFaqSchemaForPage>): string {
  const routeDirectory = uniqueFlightRoutes().map(
    (route) =>
      `<li><a href="/flights/${escapeHtml(route.id)}">${escapeHtml(route.from.split(" (")[0])} to ${escapeHtml(route.to.split(" (")[0])}</a> — ${isNonstopRoute(route) ? "Nonstop may be available" : "Check connections"}; ${escapeHtml(route.duration)}. Compare live fares for your dates.</li>`
  ).join("");
  return `<article>
    <h1>International Flights from Dhaka: Routes, Fares &amp; Airlines</h1>
    <p>${escapeHtml(description)}</p>
    <p>Use these Dhaka flight guides to compare the destinations covered, journey duration, airlines and booking guidance in one place. No fixed fare is published: prices and schedules change with travel dates, seat inventory, baggage choices and fare conditions, so compare live totals for your own dates. Before booking, check the full itinerary—not only the headline fare—including baggage, stopovers, transit requirements, change or cancellation terms, and arrival time. Travelers starting in Chattogram, Sylhet or another city should plan any separate domestic leg and allow a realistic connection buffer. Confirm the operating carrier and current departure details with the airline or booking provider.</p>
    <section id="direct-flights-from-dhaka"><h2>Possible nonstop routes from Dhaka</h2>
      <p>Availability and operating airlines change. Check current schedules for your dates.</p>
      <ul>${uniqueFlightRoutes().filter(isNonstopRoute).map((route) => `<li><a href="/flights/${escapeHtml(route.id)}">${escapeHtml(route.from)} to ${escapeHtml(route.to)}</a> — check current schedules</li>`).join("")}</ul>
      <p>For long-haul connections see <a href="/flights/dhaka-los-angeles">Dhaka to Los Angeles</a>. For Umrah planning see the <a href="/umrah">Umrah planner</a>.</p>
    </section>
    <section><h2>Dhaka international flight routes and fare guide</h2><ul>${routeDirectory}</ul></section>
    <section><h2>How to compare international flights from Bangladesh</h2>
      <p>Start with flexible dates where possible, then compare direct and connecting itineraries using the same passenger count and baggage allowance. A low displayed fare may exclude checked baggage, seat selection or payment fees, while a connection can add transit formalities and a longer journey. Check whether each segment is on one ticket, how missed connections are handled, and whether the fare permits changes. Keep passport validity and destination entry rules in view before committing to a non-refundable fare.</p>
      <p>Flight duration and booking windows in the linked guides are indicative and should be checked against current schedules. For trips during Eid, school holidays or the winter travel season, compare early and revisit fares before purchase rather than assuming a fixed discount window. If your itinerary includes a separate domestic flight to Dhaka, protect that connection with sufficient time and consider the consequences of delays.</p>
    </section>
    ${renderLandingFaqs("flights-hub-faqs", "Flight booking questions for travelers from Bangladesh", faqSchema)}
  </article>`;
}

function renderResponsiveSearchImage(src: string, alt: string, sizes: string, prioritize = false): string {
  const dimensions = getResponsiveImageDimensions(src);
  const loading = prioritize ? "eager" : "lazy";
  const fetchPriority = prioritize ? ' fetchpriority="high"' : "";
  return `<picture><source type="image/avif" srcset="${escapeHtml(buildResponsiveSrcSet(dimensions.src, "avif"))}" sizes="${escapeHtml(sizes)}"><source type="image/webp" srcset="${escapeHtml(buildResponsiveSrcSet(dimensions.src, "webp"))}" sizes="${escapeHtml(sizes)}"><img src="${escapeHtml(dimensions.src)}" width="${dimensions.width}" height="${dimensions.height}" alt="${escapeHtml(alt)}" loading="${loading}" decoding="async"${fetchPriority} class="h-full w-full object-cover"></picture>`;
}

function renderDestinationOfficialSources(destinationId: string, locale: "en" | "bn"): string {
  const sources = DESTINATION_OFFICIAL_SOURCES[destinationId] ?? [];
  const isUkGuide = destinationId === "japan-guide" || destinationId === "china-guide" || destinationId === "egypt-guide";
  const flightPlanner = isUkGuide && locale === "en"
    ? '<section aria-labelledby="destination-flight-planner"><h2 id="destination-flight-planner">Flights from the UK</h2><p>This guide does not display a live fare. Compare current routes and prices for your departure airport and dates.</p></section>'
    : locale === "bn"
    ? '<section aria-labelledby="destination-flight-planner"><h2 id="destination-flight-planner">ঢাকা থেকে ফ্লাইট খুঁজুন</h2><p>এই গাইডে লাইভ ভাড়া দেখানো হয় না। বর্তমান রুট ও বিকল্প দেখতে <a href="/bn/flights">সম্পূর্ণ ফ্লাইট প্ল্যানার খুলুন</a>।</p></section>'
    : '<section aria-labelledby="destination-flight-planner"><h2 id="destination-flight-planner">Flights from Dhaka</h2><p>This guide does not display a live fare. <a href="/flights">Open the full flight planner</a> to review current routes and options.</p></section>';
  if (!sources.length) return flightPlanner;
  const heading = locale === "bn" ? "ভ্রমণের আগে সরকারি ও পরিবহন-তথ্য যাচাই করুন" : "Check official and transport information before travel";
  const note = locale === "bn"
    ? "প্রবেশের নিয়ম, সময়সূচি ও পরিষেবা বদলাতে পারে। বুকিংয়ের আগে সংশ্লিষ্ট কর্তৃপক্ষের সর্বশেষ তথ্য দেখুন।"
    : "Entry rules, schedules and services can change. Check the relevant authority's current information before booking.";
  const links = sources.map((source) => {
    const label = locale === "bn" ? source.labelBn : source.labelEn;
    return `<li><a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a></li>`;
  }).join("");
  return `${flightPlanner}<section aria-labelledby="destination-official-sources"><h2 id="destination-official-sources">${heading}</h2><p>${note}</p><ul>${links}</ul></section>`;
}

function renderDestinationDirectoryCards(locale: "en" | "bn"): string {
  const guides = locale === "bn" ? getLocalizedDestinations("bn") : DESTINATIONS_DATA;
  return `<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">${guides.map((guide, index) => {
    const image = DESTINATION_HERO_IMAGES[guide.id];
    if (!image) return "";
    // English-only guides (no Bengali twin, e.g. japan-guide) must not emit a
    // /bn/ link to a page that does not exist; the shared gate falls back to
    // the real English path instead.
    const englishPath = `/destinations/${guide.id}`;
    const path =
      locale === "bn" && hasBengaliCounterpart(englishPath) ? `/bn${englishPath}` : englishPath;
    const title = guide.title || guide.country;
    const alt = locale === "bn" ? image.altBn : image.altEn;
    return `<a href="${escapeHtml(path)}" class="group overflow-hidden rounded-panel border border-slate-200 bg-white shadow-sm"><div class="relative aspect-[16/9] overflow-hidden bg-slate-100">${renderResponsiveSearchImage(image.src, alt, "(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw", locale === "bn" && index === 0)}<span class="absolute left-3 top-3 rounded-full border border-white/70 bg-white/95 px-2.5 py-1 text-xs font-semibold text-brand-navy">${escapeHtml(guide.country)}</span></div><div class="space-y-2 p-4 sm:p-5"><h2 class="font-serif text-xl font-bold text-brand-navy">${escapeHtml(title)}</h2><p class="line-clamp-3 text-sm leading-relaxed text-slate-600">${escapeHtml(guide.quickAnswer)}</p><span class="inline-flex items-center gap-2 pt-1 text-sm font-bold text-brand-navy">${locale === "bn" ? "গাইড খুলুন" : "Open destination guide"}</span></div></a>`;
  }).join("")}</div>`;
}

function renderHotelGuideDirectoryCards(locale: "en" | "bn"): string {
  return renderToStaticMarkup(React.createElement(HotelDirectoryCards, {
    guides: locale === "bn" ? getLocalizedHotels("bn") : HOTELS_DATA,
    isBn: locale === "bn",
  }));
}

function renderHotelsHubBody(title: string, description: string, faqSchema: ReturnType<typeof getFaqSchemaForPage>): string {
  const guideDetails = HOTELS_DATA.map(
    (guide) => `
      <section>
        <h3>${escapeHtml(guide.city)}, ${escapeHtml(guide.country)}</h3>
        <p>Compare ${guide.neighborhoods
          .map((area) => `<strong>${escapeHtml(area.name)}</strong> (${escapeHtml(area.vibe)})`)
          .join(", ")} against your itinerary, preferred pace and transport needs.</p>
        <p>These guides do not publish fixed nightly prices or property-specific offers. Check a current listing for your dates and occupancy, then review the final total, room details, payment timing and cancellation conditions.</p>
      </section>`
  ).join("");

  return `<article>
    <h1>Hotel Area Guides for Trips from Bangladesh</h1>
    <p>${escapeHtml(description)}</p>
    <p>Choosing an area depends on where you plan to go, how you expect to travel and what kind of stay suits your party. Use the linked city guides to compare neighborhood trade-offs and practical booking checks. We do not publish static nightly hotel rates: availability and checkout totals depend on exact dates, occupancy, room type, taxes, service charges, meals, currency and cancellation terms.</p>
    <section><h2>Hotel neighborhood guides by destination</h2>${renderHotelGuideDirectoryCards("en")}</section>
    <section><h2>Compare where to stay in each destination</h2>${guideDetails}</section>
    <section><h2>Hotel booking checklist for Bangladesh-based travelers</h2>
      <p>Before paying, confirm the property's full address, check-in and check-out arrangements, room occupancy, bed configuration, included meals and refund conditions. Compare the full checkout amount for the same dates, guest count and room type; do not rely on a headline nightly rate alone.</p>
      <p>Review the neighborhood against your itinerary and check the route to the places you expect to visit using current maps. Ask the property about any specific accessibility, child, luggage or arrival needs. Payment methods vary by property and booking platform, so check card acceptance and foreign-currency settings with your bank before relying on a particular payment method.</p>
    </section>
    ${renderLandingFaqs("hotels-hub-faqs", "Hotel booking questions for Bangladeshi travelers", faqSchema)}
    <nav aria-label="Related trip planning"><h2>Plan the rest of your trip</h2><ul><li><a href="/destinations">Destination guides</a></li><li><a href="/flights">Flight routes</a></li><li><a href="/visa">Visa guides</a></li><li><a href="/costs">Trip costs</a></li></ul></nav>
  </article>`;
}

function renderVisaHubBody(title: string, description: string, faqSchema: ReturnType<typeof getFaqSchemaForPage>): string {
  const directory = renderToStaticMarkup(React.createElement(VisaDirectoryCards, { guides: VISA_DATA, isBn: false }));
  const guideDetails = VISA_DATA.map(
    (guide) => `
      <section>
        <h3>${escapeHtml(guide.country)} visa requirements from Bangladesh</h3>
        <p>The current guide classifies the route as ${escapeHtml(guide.requirementType)} and provides fee guidance of ${escapeHtml(guide.costBdt)} with an indicative processing estimate of ${escapeHtml(guide.processingTime)}. It organizes the checklist into ${guide.documentChecklist.length} document groups (${guide.documentChecklist.map((group) => escapeHtml(group.category)).join(", ")}) and lays out ${guide.stepByStep.length} application steps. Open the destination guide for the complete checklist and sequence, then confirm the latest instructions with the official authority.</p>
      </section>`
  ).join("");

  return `<article>
    <h1>Visa Guides &amp; Travel Document Checklists</h1>
    <p>${escapeHtml(description)}</p>
    <p>If you only need to know which destinations a Bangladeshi passport can enter with nothing arranged in advance, start with <a href="/visa-free-countries">visa-free countries for Bangladeshi passport holders</a> — it separates the destinations you can actually use from the ones that only look easy.</p>
    <p>This visa hub brings together entry-route, fee, processing-time and document guidance for popular destinations for Bangladeshi passport holders. Start with the country-specific guide below to understand whether the route described is visa-free, visa on arrival, electronic or an advance application. Requirements depend on the travel purpose, passport and current policy; the amounts and timeframes shown are guidance from the underlying destination pages, not an approval guarantee. Immigration rules can change without notice, so verify the latest requirements and application channel with the destination's official immigration department, embassy or authorized portal before booking or applying.</p>
    <section><h2>Country visa guides and application routes</h2>${directory}</section>
    ${renderEvisaBannerHtml("horizontal")}
    <section><h2>Documents and steps by destination</h2>${guideDetails}</section>
    <section><h2>Before submitting a tourist visa application</h2>
      <p>Check that the visa category matches your real travel purpose and intended length of stay. Use the current application form and document list published by the official authority, and make sure names, passport numbers, dates and supporting bookings match across every document. If an application must be submitted through an embassy or authorized service provider, confirm the Dhaka jurisdiction, appointment process and payment instructions directly with that provider.</p>
      <p>Processing estimates are not guarantees: public holidays, peak demand, additional-document requests and individual circumstances can change the outcome. Avoid non-refundable travel commitments until you understand the relevant entry rules. Keep copies of submitted documents and the approval notice accessible during check-in and arrival. This directory is a starting point for research, not legal advice or a substitute for an official decision.</p>
    </section>
    ${renderLandingFaqs("visa-hub-faqs", "Visa questions for Bangladeshi passport holders", faqSchema)}
    <nav aria-label="Related trip planning"><h2>Plan the rest of your trip</h2><ul><li><a href="/destinations">Destination guides</a></li><li><a href="/flights">Flight routes</a></li><li><a href="/hotels">Hotel guides</a></li><li><a href="/costs">Trip costs</a></li></ul></nav>
  </article>`;
}

function renderDoorPageHeroHtml(
  key: "destinations" | "experiences" | "tools" | "costs",
  copy: { eyebrow: string; title: string; description: string },
  bengali = false
): string {
  const hero = DOOR_PAGE_HEROES[key];
  return renderToStaticMarkup(
    React.createElement(EditorialPageHero, {
      eyebrow: copy.eyebrow,
      title: copy.title,
      description: copy.description,
      imageSrc: hero.src,
      imageAlt: bengali ? hero.altBn : hero.altEn,
      imageSizes: hero.sizes,
    })
  );
}

function renderDestinationsHubBody(title: string, description: string, faqSchema: ReturnType<typeof getFaqSchemaForPage>): string {
  const guideDetails = DESTINATIONS_DATA.map(
    (guide) => `
      <section>
        <h3>${escapeHtml(guide.country)} itinerary from ${guide.id === "japan-guide" || guide.id === "china-guide" || guide.id === "egypt-guide" ? "the UK" : "Dhaka"}</h3>
        <p>The linked itinerary covers ${guide.itinerary.length} days, with stops including ${guide.itinerary.map((day) => escapeHtml(day.title)).join(", ")}. The page's local transport notes compare ${guide.localTransport.length} ways to move around or between its featured places. Use it to decide whether the pace fits your dates before checking current schedules and local access.</p>
      </section>`
  ).join("");

  return `<article>
    ${renderDoorPageHeroHtml("destinations", {
      eyebrow: "Plan a trip from Bangladesh",
      title: "Destination Guides from Bangladesh",
      description,
    })}
    <p>Use these destination guides to turn a broad idea into a practical trip plan from Bangladesh. Each linked page combines a day-by-day outline with seasonal context, local transport notes and budget context where available, so you can compare the pace and style of different destinations before deciding where to go. The outlines are starting points rather than fixed tours: adjust them for flight arrival times, family mobility, prayer and meal needs, local opening days and weather. Confirm entry requirements separately, then recheck transport schedules, attraction access and prices close to travel.</p>
    <section><h2>Destination itineraries for Bangladeshi travelers</h2>${renderDestinationDirectoryCards("en")}</section>
    <section><h2>Compare sample itineraries and local planning notes</h2>${guideDetails}</section>
    <section><h2>How to adapt an itinerary to your trip</h2>
      <p>Begin by setting the number of nights and identifying any fixed arrival or departure times. Avoid placing a long intercity transfer and several time-sensitive attractions on the same day. Check the actual location of each hotel against the itinerary, and leave room for traffic, rest and unexpected weather. For a multi-city trip, compare the time and total cost of road, rail and air connections rather than assuming the fastest option is the most convenient.</p>
      <p>Families and first-time travelers may prefer fewer hotel changes and a simpler route. Travelers with a specific interest—food, shopping, culture, nature or religious sites—can use the day outlines as a base and replace activities to suit their priorities. Budgets and seasonal notes are indicative; confirm current entry fees, transport fares and opening information with local operators or official destination sources.</p>
    </section>
    ${renderLandingFaqs("destinations-hub-faqs", "Planning an international trip from Bangladesh", faqSchema)}
  </article>`;
}

function renderCostsHubBody(title: string, description: string, faqSchema: ReturnType<typeof getFaqSchemaForPage>): string {
  return renderToStaticMarkup(React.createElement(CostPlanningHub, { costs: TRIP_COSTS_DATA, isBn: false }));
}

/**
 * Crawlable body for the Banking & Forex hub (/banking) in either locale.
 *
 * Every sentence is read from src/data/bankingHubData.ts, which the React page
 * also renders. The Bengali branch is written in Bengali and never machine
 * translated from the English one, so the two pages answer the same questions
 * in their own search language.
 */
function renderBankingHubSections(locale: "en" | "bn"): string {
  const isBn = locale === "bn";
  const copy = (en: string, bn: string) => (isBn ? bn : en);
  const href = (path: string) => escapeHtml(isBn ? toBengaliPath(path) : path);

  const stats = `<ul>${BANKING_HUB_STATS.map(
    (stat) =>
      `<li><strong>${escapeHtml(stat.value)}</strong> — ${escapeHtml(
        isBn ? stat.labelBn : stat.label
      )}</li>`
  ).join("")}</ul>`;

  const methods = BANKING_PAYMENT_METHODS.map((method) => {
    const title = escapeHtml(isBn ? method.labelBn : method.label);
    const bestFor = escapeHtml(isBn ? method.bestForBn : method.bestFor);
    const rule = escapeHtml(isBn ? method.ruleBn : method.rule);
    const watch = escapeHtml(isBn ? method.watchBn : method.watch);
    // A payment method no longer links to a deleted article, so these are optional.
    const label = escapeHtml((isBn ? method.nodeLabelBn : method.nodeLabel) ?? "");
    const nodeLink = method.nodeSlug
      ? `<p><a href="${href(`/blog/${method.nodeSlug}`)}">${label}</a></p>`
      : "";
    return `<h3>${title}</h3><p><strong>${copy(
      "Best for:",
      "কাদের জন্য:"
    )}</strong> ${bestFor}</p><p><strong>${copy(
      "The rule:",
      "যে নিয়মে চলে:"
    )}</strong> ${rule}</p><p><strong>${copy(
      "Where it snags:",
      "যেখানে আটকায়:"
    )}</strong> ${watch}</p>${nodeLink}`;
  }).join("\n");

  const steps = `<ol>${BANKING_ENDORSEMENT_STEPS.steps
    .map((step) => {
      const title = escapeHtml(isBn ? step.titleBn : step.title);
      const body = escapeHtml(isBn ? step.bodyBn : step.body);
      return `<li><strong>${title}</strong> — ${body}</li>`;
    })
    .join("")}</ol>`;

  const nodes = `<ul>${BANKING_CLUSTER_NODES.map((node) => {
    const title = escapeHtml(isBn ? node.titleBn : node.title);
    const description = escapeHtml(isBn ? node.descriptionBn : node.description);
    const kicker = escapeHtml(isBn ? node.kickerBn : node.kicker);
    return `<li><a href="${href(`/blog/${node.slug}`)}">${title}</a> (${kicker}) — ${description}</li>`;
  }).join("")}</ul>`;

  const related = `<ul>${BANKING_RELATED_HUBS.map(
    (hub) =>
      `<li><a href="${href(hub.path.split("?")[0])}${
        hub.path.includes("?") ? `?${escapeHtml(hub.path.split("?")[1])}` : ""
      }">${escapeHtml(isBn ? hub.labelBn : hub.label)}</a></li>`
  ).join("")}</ul>`;

  const faqs = BANKING_HUB_FAQS.map(
    (faq) =>
      `<h3>${escapeHtml(isBn ? faq.questionBn : faq.question)}</h3><p>${escapeHtml(
        isBn ? faq.answerBn : faq.answer
      )}</p>`
  ).join("\n");

  return `
    <section>
      <h2>${copy("Quick answer", "সংক্ষিপ্ত উত্তর")}</h2>
      <p>${escapeHtml(isBn ? BANKING_HUB_QUICK_ANSWER.bn : BANKING_HUB_QUICK_ANSWER.en)}</p>
      ${stats}
    </section>
    <section>
      <h2>${copy(
        "Four ways to pay for a trip from Bangladesh",
        "বিদেশ ভ্রমণের টাকা দেওয়ার চার উপায়"
      )}</h2>
      <p>${copy(
        "Pick by what you already hold, not by which sounds cheapest. Each route below states the rule it runs on and the point where it usually goes wrong.",
        "আপনার হাতে কী আছে তার ওপর উপায়টি নির্ভর করে — কোনটি শুনতে সস্তা তার ওপর নয়। প্রতিটি উপায়ে নিয়ম ও যে জায়গায় সমস্যা হয়, দুটোই আলাদা করে লেখা আছে।"
      )}</p>
      ${methods}
    </section>
    <section>
      <h2>${escapeHtml(
        isBn ? BANKING_ENDORSEMENT_STEPS.heading.bn : BANKING_ENDORSEMENT_STEPS.heading.en
      )}</h2>
      <p>${escapeHtml(
        isBn ? BANKING_ENDORSEMENT_STEPS.intro.bn : BANKING_ENDORSEMENT_STEPS.intro.en
      )}</p>
      ${steps}
    </section>
    <section>
      <h2>${escapeHtml(isBn ? BANKING_NOC_COPY.heading.bn : BANKING_NOC_COPY.heading.en)}</h2>
      ${BANKING_NOC_COPY.paragraphs
        .map((paragraph) => `<p>${escapeHtml(isBn ? paragraph.bn : paragraph.en)}</p>`)
        .join("")}
      <p><a href="${href(BANKING_NOC_COPY.linkPath)}">${escapeHtml(
        isBn ? BANKING_NOC_COPY.linkLabel.bn : BANKING_NOC_COPY.linkLabel.en
      )}</a></p>
    </section>
    <section>
      <h2>${copy(
        "The five guides in this cluster",
        "এই ক্লাস্টারের পাঁচটি বিস্তারিত গাইড"
      )}</h2>
      ${nodes}
      ${related}
    </section>
    <section>
      <h2>${copy(
        "Dollar endorsement, cards and NOC: common questions",
        "ডলার এনডোর্সমেন্ট, কার্ড ও NOC নিয়ে সাধারণ প্রশ্ন"
      )}</h2>
      ${faqs}
    </section>
    ${renderArticleReferencesHtml(
      BANKING_HUB_REFERENCES,
      locale,
      BANKING_HUB_LASTMOD.slice(0, 10)
    )}
    <section>
      <p>${escapeHtml(isBn ? BANKING_HUB_CLOSING.bn : BANKING_HUB_CLOSING.en)}</p>
      <p>${copy(
                  "URAL is an independent information platform, not an agency. This page explains the rules; it does not promise an approval.",
                  "URAL একটি স্বাধীন তথ্য প্ল্যাটফর্ম, এজেন্সি নয়। এই পাতাটি নিয়ম ব্যাখ্যা করে, অনুমোদনের নিশ্চয়তা দেয় না।",
      )}</p>
    </section>`;
}

function buildAllRoutes(): PrerenderRoute[] {
  const routes: PrerenderRoute[] = [];
  const defaultOgImage = `${BASE_URL}/og-image.jpg`;

  // 1. Home (/)
  // Every question here must be unique to the homepage. HAJJ_UMRAH_FAQS is
  // already emitted in full on /umrah and on each Hajj/Umrah blog post, so
  // borrowing from it made the same two Q&A pairs appear at three different
  // URLs — answer engines pick one URL per answer and drop the rest.
  //
  // The pairs come from src/data/homeFaqs.ts, which also renders the visible
  // #home-faqs block in index.html and the runtime schema in src/App.tsx.
  const homeFaq = stripContext(generateFAQSchema(getHomeFaqs("en")));
  homeFaq["inLanguage"] = getPageLocaleProfile("/", "en").languageTag;
  homeFaq["@id"] = `${BASE_URL}/#faq`;
  homeFaq["mainEntityOfPage"] = { "@id": `${BASE_URL}/#webpage` };

  routes.push({
    routePath: "/",
    canonicalUrl: `${BASE_URL}/`,
    title: getHomePositioning("en").title,
    description: getHomePositioning("en").description,
    imageUrl: defaultOgImage,
    lcpImageUrl: `/assets/images/clouds_boat_hero_1781438671378-1200.webp`,
    lcpImageSizes: "100vw",
    breadcrumbs: [{ name: "Home", url: `${BASE_URL}/` }],
    extraGraphNodes: [homeFaq],
    bodyHtml: `
      <h1>${escapeHtml(getHomePositioning("en").h1Lines.join(" "))}</h1>
      <p>${escapeHtml(getHomePositioning("en").subtitle)}</p>
    `,
  });

  // Step 4: Add the UK Hub view static generation.
  // English-only market hub: no /bn/uk page is generated, so it declares no
  // Bengali alternate. `bnUrl` stays unset and the head/sitemap writers read
  // that as "no twin" rather than inventing one.
  const ukHubCopy = CORE_PRIORITY_SEO_COPY["/uk"];
  if (!ukHubCopy) throw new Error("The /uk hub SERP copy is missing from CORE_PRIORITY_SEO_COPY");
  routes.push({
    routePath: "/uk",
    canonicalUrl: `${BASE_URL}/uk`,
    enUrl: `${BASE_URL}/uk`,
    // The hub's listing and head were repaired on this date; lastmod states that
    // change, not the shared blog-content date it used to inherit.
    lastmod: UK_HUB_UPDATED,
    title: ukHubCopy.title,
    description: ukHubCopy.description,
    imageUrl: defaultOgImage,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "United Kingdom Travel Hub", url: `${BASE_URL}/uk` },
    ],
    extraGraphNodes: [],
    bodyHtml: renderToStaticMarkup(React.createElement(UkHubView, { lang: "en" })),
  });

  // F02: the real departure hub is rendered by the same component as React.
  const bangladeshHub = getDepartureHub("bangladesh");
  if (!bangladeshHub) throw new Error("Bangladesh departure hub record is missing");
  routes.push({
    routePath: bangladeshHub.path,
    canonicalUrl: `${BASE_URL}${bangladeshHub.path}`,
    title: bangladeshHub.copy.en.title,
    description: bangladeshHub.copy.en.description,
    imageUrl: defaultOgImage,
    lcpImageUrl: `/assets/images/airport_apron_unbranded_20261227-1200.webp`,
    lcpImageSizes: "100vw",
    lastmod: bangladeshHub.updatedAt,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: bangladeshHub.copy.en.h1, url: `${BASE_URL}${bangladeshHub.path}` },
    ],
    extraGraphNodes: [departureHubCollectionSchema(bangladeshHub, "en")],
    bodyHtml: renderToStaticMarkup(React.createElement(BangladeshHubView, { lang: "en" })),
  });

  // 2. Umrah & Hajj Hub (/umrah)
  const umrahFaq = stripContext(
    generateFAQSchema(HAJJ_UMRAH_FAQS, {
      url: `${BASE_URL}/umrah`,
      name: "Umrah & Hajj Planning Hub from Bangladesh (2026)",
    })
  );
  umrahFaq["@id"] = `${BASE_URL}/umrah#faq`;
  umrahFaq["mainEntityOfPage"] = { "@id": `${BASE_URL}/umrah#webpage` };

  routes.push({
    routePath: "/umrah",
    canonicalUrl: `${BASE_URL}/umrah`,
    title: "Umrah Cost from Bangladesh: DIY Guide & Nusuk | URAL",
    description:
      "Plan Umrah from Dhaka with a BDT cost framework, Saudi visa and Nusuk guidance, Makkah–Madinah travel options, and a practical preparation checklist.",
    imageUrl: defaultOgImage,
    lcpImageUrl: `/assets/images/umrah_makkah_haram_guide_1790430007679-1200.webp`,
    lcpImageSizes: "100vw",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Umrah & Hajj Hub", url: `${BASE_URL}/umrah` },
    ],
    extraGraphNodes: [umrahFaq],
    bodyHtml: `
      <article>
        <h1>Umrah &amp; Hajj Guide from Bangladesh (2026): DIY BDT Cost Calculator, Nusuk &amp; Flights</h1>
        <p>Who this guide is for: families and independent travellers leaving Bangladesh who need to choose an eligible Umrah route, collect comparable quotes and plan the next booking step. Start with your visa route, then use the BDT worksheet. Hajj registration is a separate process.</p>
        ${renderToStaticMarkup(React.createElement(UmrahBudgetCalculator, { isBn: false }))}
        <section>
          <h2>Frequently Asked Questions on Umrah &amp; Hajj from Bangladesh</h2>
          ${HAJJ_UMRAH_FAQS.map(
            (f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`
          ).join("\n")}
        </section>
      </article>
    `,
  });

  // 2b. UK Umrah & Hajj Page (/uk/umrah) — English only
  const ukUmrahFaq = stripContext(
    generateFAQSchema(UK_UMRAH_FAQS, {
      url: `${BASE_URL}/uk/umrah`,
      name: "Umrah & Hajj from the UK: GBP Costs, ATOL Checks & Visa Routes (2026)",
    })
  );
  ukUmrahFaq["@id"] = `${BASE_URL}/uk/umrah#faq`;
  ukUmrahFaq["mainEntityOfPage"] = { "@id": `${BASE_URL}/uk/umrah#webpage` };
  ukUmrahFaq["inLanguage"] = "en-GB";

  routes.push({
    routePath: "/uk/umrah",
    canonicalUrl: `${BASE_URL}/uk/umrah`,
    title: "Umrah & Hajj from the UK: GBP Costs, ATOL & Visa Routes (2026) | URAL",
    description:
      "Plan Umrah from the UK: GBP cost bands, ATOL checks, UK departure airports, visa routes, MenACWY vaccine and 12 UK guides.",
    imageUrl: defaultOgImage,
    lcpImageUrl: `/assets/images/umrah_makkah_haram_guide_1790430007679-1200.webp`,
    lcpImageSizes: "100vw",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "United Kingdom Travel Hub", url: `${BASE_URL}/uk` },
      { name: "Umrah & Hajj from UK", url: `${BASE_URL}/uk/umrah` },
    ],
    extraGraphNodes: [ukUmrahFaq],
    bodyHtml: renderToStaticMarkup(React.createElement(UkUmrahLandingPage, { onNavigate: () => {}, coverImage: "/assets/images/umrah_makkah_haram_guide_1790430007679-1200.webp" })),
  });

  // 2c. Banking & Forex Hub (/banking)
  const bankingFaq = stripContext(
    generateFAQSchema(
      BANKING_HUB_FAQS.map((faq) => ({
        question: faq.question,
        answer: faq.answer,
      })),
      {
        url: `${BASE_URL}/banking`,
        name: "Banking & Forex Hub for Bangladeshi Travellers (2026)",
      }
    )
  );
  bankingFaq["@id"] = `${BASE_URL}/banking#faq`;
  bankingFaq["mainEntityOfPage"] = { "@id": `${BASE_URL}/banking#webpage` };

  routes.push({
    routePath: "/banking",
    canonicalUrl: `${BASE_URL}/banking`,
    title: "Dollar Endorsement Limit, Dual-Currency Card & NOC | URAL",
    description:
      "Bangladesh's passport dollar-endorsement limit, dual-currency cards, the USD 300 online-payment rule, RFCD accounts and NOC paperwork, with primary sources.",
    imageUrl: defaultOgImage,
    lastmod: BANKING_HUB_LASTMOD,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Money & Banking Hub", url: `${BASE_URL}/banking` },
    ],
    extraGraphNodes: [bankingFaq],
    bodyHtml: `
      <article>
        <h1>Dollar Endorsement, Dual-Currency Cards &amp; NOC: Bangladesh Banking Guide (2026)</h1>
        <p>${escapeHtml(BANKING_HUB_INTRO.en)}</p>
        ${renderBankingHubSections("en")}
      </article>
    `,
  });

  // 3. Flights Hub (/flights) + 6 Flight Routes (/flights/:id)
  const flightsHubTitle = "Flights from Dhaka: Compare Fares, Routes & Airlines (2026) | URAL";
  const flightsHubDesc =
    "Compare nonstop and connecting flights from Dhaka, with journey times, airline options and live fare checks for your own travel dates.";
  const flightsFaq = getFaqSchemaForPage("flights", undefined, true, `${BASE_URL}/flights`);
  routes.push({
    routePath: "/flights",
    canonicalUrl: `${BASE_URL}/flights`,
    title: flightsHubTitle,
    description: flightsHubDesc,
    imageUrl: defaultOgImage,
    lcpImageUrl: "/assets/images/flights_heathrow_b747_takeoff_20261101-1200.webp",
    lcpImageSizes: "(min-width: 1024px) 45vw, 100vw",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Flight Guides", url: `${BASE_URL}/flights` },
    ],
    extraGraphNodes: [
      collectionPageSchema({
        url: `${BASE_URL}/flights`,
        name: flightsHubTitle,
        description: flightsHubDesc,
        items: uniqueFlightRoutes().map((r) => ({
          name: `${r.from} to ${r.to} Flight Guide`,
          url: `${BASE_URL}/flights/${r.id}`,
          description: r.quickAnswer,
        })),
      }),
      ...(flightsFaq ? [stripContext(flightsFaq)] : []),
    ],
    bodyHtml: renderFlightsHubBody(flightsHubTitle, flightsHubDesc, flightsFaq),
  });

  for (const r of FLIGHTS_DATA) {
    const routeUrl = `${BASE_URL}/flights/${r.id}`;
    const title =
      r.id === "dhaka-kathmandu"
        ? "Dhaka to Kathmandu Flight Guide 2026: Price, Time & Visa | URAL"
        : r.id === "ktm-dhaka"
          ? "Kathmandu to Dhaka Flights: Price & Route Guide | URAL"
          : `Flights from Dhaka to ${r.to.split(" (")[0]} (${r.country}) 2026 | URAL`;
    const description = `Compare flights from ${r.from.split(" (")[0]} to ${r.to.split(" (")[0]}. Check schedules, baggage and current fares for your dates.`;
    const extraNodes: Record<string, unknown>[] = [];
    if (r.schemaMarkup?.code) {
      try {
        extraNodes.push(stripContext(JSON.parse(r.schemaMarkup.code)));
      } catch {
        // ignore
      }
    }
    const routeFaq = getFaqSchemaForPage("flights", r.id, false, routeUrl, FLIGHTS_DATA);
    if (routeFaq) extraNodes.push(stripContext(routeFaq));

    routes.push({
      routePath: `/flights/${r.id}`,
      canonicalUrl: routeUrl,
      title,
      description,
      imageUrl: defaultOgImage,
      lcpImageUrl: "/assets/images/flights_heathrow_b747_takeoff_20261101-1200.webp",
      lcpImageSizes: "(min-width: 1024px) 34vw, 100vw",
      breadcrumbs: [
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Flight Guides", url: `${BASE_URL}/flights` },
        { name: `${r.from.split(" (")[0]} to ${r.to.split(" (")[0]} Flight`, url: routeUrl },
      ],
      extraGraphNodes: extraNodes,
      bodyHtml: `
        <article>
          <h1>Flights from ${escapeHtml(r.from)} to ${escapeHtml(r.to)}</h1>
          <p>${escapeHtml(description)}</p>
          <p>${escapeHtml(r.quickAnswer || description)}</p>
          <p><strong>Fares:</strong> compare live totals for your dates | <strong>Journey duration:</strong> ${escapeHtml(r.duration)} | <strong>Airlines listed:</strong> ${escapeHtml(r.airlines.join(", "))}</p>
          <section>
            <h2>${escapeHtml(r.from.split(" (")[0])} to ${escapeHtml(r.to.split(" (")[0])} route facts</h2>
            <ul>${r.keyFacts.map((fact) => `<li><strong>${escapeHtml(fact.label)}:</strong> ${escapeHtml(fact.value)}</li>`).join("")}</ul>
          </section>
          <section>
            <h2>How to compare fares on this route</h2>
            <p>No fare band is published here because an undated range cannot be checked against today's market. Enter your own travel dates, passenger count, cabin and baggage allowance, then compare the same itinerary across providers. Compare the final payable amount after any booking, payment or seat-selection fees, and read the change and cancellation conditions before you pay. A connecting option may have a lower headline price but a longer total journey; make sure the transfer time is practical and that you understand who is responsible if a segment is delayed.</p>
            <p>If your dates are flexible, compare nearby departure days as well as different times. Fare inventory changes, and holidays or school breaks may affect availability. Use the airline or booking provider's current checkout total for the final decision, and record the date you checked it so the figure can be reviewed later.</p>
          </section>
          <section>
            <h2>Booking window and airline choice</h2>
            <p>Start comparing fares early and across dates; no fixed booking window guarantees the cheapest fare. Compare current schedules and prices, then balance fare against departure time, total travel duration, baggage and support if plans change. Airlines listed for this route include ${escapeHtml(r.airlines.join(", "))}; operating carriers, aircraft and schedules can vary by date, so confirm the carrier shown on each segment.</p>
            <p>Before choosing a direct or connecting itinerary, check the exact origin and destination airport codes on the ticket. If a connection is involved, verify whether all sectors are on one ticket, whether baggage is checked through, and whether you need permission to enter or transit the connection country. Do not assume a booking platform's itinerary summary replaces the airline's conditions.</p>
          </section>
          <section>
            <h2>Entry requirements and departure preparation</h2>
            <p>The current route data describes the entry requirement as: ${escapeHtml(r.visaRequirement)}. Visa rules depend on the traveler and can change; verify the latest instructions with the destination's official immigration authority or embassy before purchasing a non-refundable ticket. Check that passport details match the booking, understand the permitted stay and any pre-arrival form requirements, and carry the documents requested for your specific trip.</p>
            <p>Before departure, check your airline's current check-in time, baggage limits and airport instructions before travel. Keep the passport, ticket, visa or entry authorization, accommodation details and onward or return itinerary accessible. Requirements differ by destination and individual circumstances, so use the linked visa guide as a starting point and confirm with official sources.</p>
          </section>
          <section>
            <h2>Plan the full journey around this flight</h2>
            <p>Door-to-door timing includes more than the time in the air. Plan how you will reach your departure airport (${escapeHtml(r.from)}) from your starting point, allow the airline's required check-in time, and consider the time needed to collect bags and reach accommodation after landing. For this route, confirm the destination airport shown on the ticket (${escapeHtml(r.to)}) before arranging a pickup or choosing a hotel; airport names and codes matter when comparing transfer options. If you arrive late or have a connection, confirm the transfer plan and the accommodation's check-in arrangements in advance. Keep enough flexibility for traffic and schedule changes rather than planning a tight onward connection on a separate booking.</p>
          </section>
          <section><h2>Continue planning</h2><p><a href="${escapeHtml(FLIGHT_ROUTES[r.id].visaPath)}">${FLIGHT_ROUTES[r.id].visaPath === "/visa" ? "Browse visa guides" : "Visa guidance"}</a>${r.id === "dhaka-los-angeles" ? ' · <a href="https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html">Official US visitor visa guidance</a>' : ""} · <a href="${escapeHtml(FLIGHT_ROUTES[r.id].hotelPath)}">${FLIGHT_ROUTES[r.id].hotelPath === "/hotels" ? "Browse hotel guides" : "Where to stay"}</a></p></section>
          <section>
            <h2>Arrival and connection checklist</h2>
            <ol>
              <li>Confirm the airport code, operating carrier, departure time and terminal shown on the latest itinerary.</li>
              <li>Review cabin and checked-baggage allowances for every sector, especially when an itinerary combines more than one airline.</li>
              <li>Check transit rules for each connection point and leave enough time for any required security or immigration steps.</li>
              <li>Save the booking confirmation offline and keep the airline's contact and disruption instructions available.</li>
              <li>Plan the transfer from the arrival airport to your accommodation using current local information, and share your hotel address with your travel party.</li>
            </ol>
          </section>
          ${renderLandingFaqs("flight-route-faqs", "Questions about this flight route", routeFaq)}
        </article>
      `,
    });
  }

  // 4. Hotels Hub (/hotels) + 6 Hotel Guides (/hotels/:id)
  const hotelsHubTitle = "Hotel Area Guides for Bangladeshi Travelers | URAL";
  const hotelsHubDesc =
    "Compare hotel neighborhoods and practical booking checks in Kathmandu, Bangkok, Kuala Lumpur, Dubai, Singapore and the Maldives. Partner collections require you to re-enter your dates and guests before checking current availability and full terms.";
  const hotelsFaq = getFaqSchemaForPage("hotels", undefined, true, `${BASE_URL}/hotels`);
  routes.push({
    routePath: "/hotels",
    canonicalUrl: `${BASE_URL}/hotels`,
    title: hotelsHubTitle,
    description: hotelsHubDesc,
    imageUrl: defaultOgImage,
    lcpImageUrl: "/assets/images/hotel_directory_hero_20261112-1200.webp",
    lcpImageSizes: "(min-width: 1280px) 1200px, 100vw",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Hotel Neighborhoods", url: `${BASE_URL}/hotels` },
    ],
    extraGraphNodes: [
      collectionPageSchema({
        url: `${BASE_URL}/hotels`,
        name: hotelsHubTitle,
        description: hotelsHubDesc,
        items: HOTELS_DATA.map((h) => ({
          name: `Where to Stay in ${h.city} (${h.country})`,
          url: `${BASE_URL}/hotels/${h.id}`,
          description: h.quickAnswer,
        })),
      }),
      ...(hotelsFaq ? [stripContext(hotelsFaq)] : []),
    ],
    bodyHtml: renderHotelsHubBody(hotelsHubTitle, hotelsHubDesc, hotelsFaq),
  });

  for (const h of HOTELS_DATA) {
    const hotelUrl = `${BASE_URL}/hotels/${h.id}`;
    const title = `Where to Stay in ${h.city}: Neighborhoods & Booking Checklist | URAL`;
    const description =
      `Compare neighborhoods and booking terms in ${h.city}. No fixed nightly rates are published; check current totals, room terms and availability for your dates.`;
    const hotelFaq = getFaqSchemaForPage("hotels", h.id, false, hotelUrl, HOTELS_DATA);
    const extraNodes: Record<string, unknown>[] = hotelFaq ? [stripContext(hotelFaq)] : [];

    routes.push({
      routePath: `/hotels/${h.id}`,
      canonicalUrl: hotelUrl,
      title,
      description,
      imageUrl: defaultOgImage,
      lcpImageUrl: "/assets/images/hotel_guide_guest_room_20261101-1200.webp",
      lcpImageSizes: "(min-width: 1024px) 34vw, 100vw",
      breadcrumbs: [
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Hotel Neighborhoods", url: `${BASE_URL}/hotels` },
        { name: `${h.city} Hotels`, url: hotelUrl },
      ],
      extraGraphNodes: extraNodes,
      bodyHtml: `
        <article>
          <h1>Where to Stay in ${escapeHtml(h.city)}: Neighborhoods &amp; Booking Checklist</h1>
          <p>${escapeHtml(description)}</p>
          <p>${escapeHtml(h.quickAnswer || h.description || description)}</p>
          <h2 id="hotel-neighborhoods">Neighborhoods to compare in ${escapeHtml(h.city)}</h2>
          <ul>
            ${h.neighborhoods.map((area) => `<li><strong>${escapeHtml(area.name)}:</strong> ${escapeHtml(area.description)} (${escapeHtml(area.vibe)})</li>`).join("")}
          </ul>
          <h2 id="hotel-curated-stays">Practical planning checks</h2>
          <ul>${h.keyFacts.map((fact) => `<li><strong>${escapeHtml(fact.label)}:</strong> ${escapeHtml(fact.value)}</li>`).join("")}</ul>
          ${renderKlookHotelSpotlight(h.city, h.id, "en")}
          <section>
            <h2>Match the hotel area to your itinerary</h2>
            <p>Compare the areas above by planned activities, transport and preferred pace; no neighborhood is the universal best choice. Check each property's exact address against current maps. If you have mobility needs, children or an early departure, confirm room setup, access, luggage arrangements and check-in details directly with the property.</p>
          </section>
          <section>
            <h2>Check the current total and reservation conditions</h2>
            <p>This guide does not publish fixed nightly prices or property-specific offers. Compare the current total for the same dates, guest count, room type and number of nights. Check which taxes, service charges, meals and deposits are included; review the cancellation deadline, refund method, payment schedule and change conditions before paying.</p>
            <p>Availability and prices can change with dates, occupancy, room type and booking channel. Confirm the current provider listing and recent property details, and make sure the selected room meets your needs before confirming.</p>
          </section>
          <section>
            <h2>Payment and arrival planning for travelers from Bangladesh</h2>
            <p>Payment methods vary by booking platform and property. Before relying on a Bangladeshi debit or credit card, ask your bank about foreign-currency endorsement, online transactions and international usage controls. A “pay at property” option may still require a card guarantee or deposit, so read the policy instead of assuming payment can be made in BDT at arrival.</p>
            <p>Keep the reservation confirmation and property contact details available offline. Note the local address and check-in hours, and confirm what to do if your flight is delayed or arrives outside reception hours.</p>
          </section>
          ${renderLandingFaqs("hotel-guide-faqs", `Hotel questions about ${h.city}`, hotelFaq)}
        </article>
      `,
    });

    // Static jump nav: the React GuideJumpNav only exists after hydration, so
    // the crawlable hotel page carried no in-page links at all. Mirror its
    // labels here, keeping only anchors whose target id is present below
    // (the Klook section and FAQ block are conditional).
    const enHotelRoute = routes[routes.length - 1];
    const enJumpLinks = [
      { id: "hotel-neighborhoods", label: "Choose a neighborhood" },
      { id: "hotel-curated-stays", label: "Compare hotel areas and booking checks" },
      { id: "hotel-klook-check", label: "Browse Klook hotel collection" },
      { id: "hotel-guide-faqs", label: "FAQs and key answers" },
    ].filter((link) => enHotelRoute.bodyHtml.includes(`id="${link.id}"`));
    if (enJumpLinks.length) {
      enHotelRoute.bodyHtml = enHotelRoute.bodyHtml.replace(
        '<h2 id="hotel-neighborhoods">',
        `<nav aria-label="Sections in this guide"><ul>${enJumpLinks
          .map((link) => `<li><a href="#${link.id}">${escapeHtml(link.label)}</a></li>`)
          .join("")}</ul></nav>\n          <h2 id="hotel-neighborhoods">`
      );
    }
  }

  // 4b. Visa-Free Countries pillar (/visa-free-countries)
  //
  // The site's strongest natural link magnet: a factual, evergreen answer to
  // "which countries can a Bangladeshi passport visit without a visa". Built
  // entirely from src/data/visaFreeData.ts so the crawler HTML, the React page
  // and the structured data cannot drift apart.
  //
  // Editorial stance: the visa-free list is long but mostly unusable, because
  // reaching those destinations requires transiting a country a Bangladeshi
  // passport holder needs a visa for. That correction is the value of the page —
  // every competing article simply prints the list.
  const visaFreeTitle =
    "Visa-Free Countries for a Bangladeshi Passport (2026): What You Can Actually Use | URAL";
  const visaFreeDesc =
    "Which countries a Bangladeshi passport can enter without a prior visa in 2026 — the three usable directly from Dhaka, the full visa-free list, the transit-visa trap, and the destinations travellers wrongly assume are easy.";

  // Kept typed (not stripContext'd) so renderLandingFaqs can read .mainEntity;
  // the graph node below takes the stripped copy, as the visa hub does.
  const visaFreeFaqNode = generateFAQSchema(VISA_FREE_FAQS, {
    url: `${BASE_URL}/visa-free-countries`,
    name: "Visa-free travel on a Bangladeshi passport — common questions",
  });

  const renderVisaFreeEntry = (entry: (typeof USABLE_NOW)[number]) => `
            <section>
              <h3>${escapeHtml(entry.country)}</h3>
              <p><strong>${escapeHtml(entry.entry)}</strong> — maximum stay ${escapeHtml(entry.maxStay)}. Cost: ${escapeHtml(entry.cost)}. ${escapeHtml(entry.reach)}.</p>
              <p>${escapeHtml(entry.note)}</p>
              ${entry.caveat ? `<p>${escapeHtml(entry.caveat)}</p>` : ""}
              <p><small>Source: ${escapeHtml(entry.source)}</small></p>
            </section>`;

  const visaFreeTableRows = [...USABLE_NOW, ...COMMONLY_MISREAD];
  const renderVisaFreeTable = () => `
            <div class="overflow-x-auto"><table>
              <caption class="sr-only">Entry rules for a Bangladeshi passport, by destination</caption>
              <thead><tr><th scope="col">Country</th><th scope="col">Entry</th><th scope="col">Max stay</th><th scope="col">Cost</th><th scope="col">From Dhaka</th><th scope="col">Source</th></tr></thead>
              <tbody>${visaFreeTableRows
                .map(
                  (entry) =>
                    `<tr><th scope="row">${escapeHtml(entry.country)}</th><td>${escapeHtml(entry.entry)}</td><td>${escapeHtml(entry.maxStay)}</td><td>${escapeHtml(entry.cost)}</td><td>${escapeHtml(entry.reach)}</td><td>${escapeHtml(entry.source)}</td></tr>`
                )
                .join("\n")}</tbody>
            </table></div>`;

  const renderVisaCountTable = () => `
            <div class="overflow-x-auto"><table>
              <caption class="sr-only">Published visa-free counts and why they differ</caption>
              <thead><tr><th scope="col">Figure you will see</th><th scope="col">What it counts</th><th scope="col">Why it differs</th></tr></thead>
              <tbody>${VISA_COUNT_RECONCILIATION.map(
                (row) =>
                  `<tr><th scope="row">${escapeHtml(row.figure)}</th><td>${escapeHtml(row.counts)}</td><td>${escapeHtml(row.why)}</td></tr>`
              ).join("\n")}</tbody>
            </table></div>`;

  const visaFreeBodyHtml = `
    <article>
      <h1>Visa-Free Countries for a Bangladeshi Passport (2026)</h1>
      <section id="visa-free-answer" aria-labelledby="visa-free-answer-heading">
        <h2 id="visa-free-answer-heading">Quick Answer</h2>
        <p>Direct from Dhaka, only three destinations require nothing arranged in advance: Nepal and the Maldives on a free visa on arrival, and Sri Lanka with an online ETA approved before you fly, at a fee the official portal shows when you apply. The rest of the widely published list — Caribbean and Pacific island states — is genuinely visa-free, but reaching those countries means transiting a country that a Bangladeshi passport holder needs a visa for. The list is long; the usable part is not.</p>
      </section>
      <p>This page is for a Bangladeshi passport holder travelling from Dhaka. The rules change if you hold a second passport, a residence permit, or a valid US, UK, Schengen or Gulf visa.</p>
      <section aria-labelledby="visa-free-usable">
        <h2 id="visa-free-usable">Which destinations can you actually use from Dhaka?</h2>
        <p>The table below puts the three usable destinations next to the ones people assume are easy. Every row carries its own source. All three usable destinations have direct flights from Dhaka, and none require an embassy visit.</p>
        ${renderVisaFreeTable()}
        ${USABLE_NOW.map(renderVisaFreeEntry).join("\n")}
        <p>Full step-by-step checklists: <a href="/visa/nepal-visa">Nepal visa guide</a>, <a href="/visa/maldives-visa">Maldives visa guide</a>, and <a href="/visa">all visa guides for Bangladeshi citizens</a>.</p>
      </section>
      <section aria-labelledby="visa-free-remote">
        <h2 id="visa-free-remote">Why does the rest of the visa-free list mislead?</h2>
        <p>These destinations require no visa in advance for a Bangladeshi passport. But getting to them from Dhaka almost always means transiting the United States, the United Kingdom, Europe or the Gulf, and a Bangladeshi passport holder needs a visa for those transit countries. A visa-free destination you cannot legally reach is not visa-free in any useful sense.</p>
        <h3>Visa-free entry</h3>
        <p>${REMOTE_VISA_FREE.map((item) => escapeHtml(remoteListLabel(item))).join(", ")}.</p>
        <h3>Visa on arrival</h3>
        <p>${REMOTE_VOA.map((item) => escapeHtml(remoteListLabel(item))).join(", ")}.</p>
      </section>
      <section aria-labelledby="visa-free-transit">
        <h2 id="visa-free-transit">Do I need a transit visa to reach visa-free countries?</h2>
        <p>A visa-free destination is not a reachable one. Most routes from Dhaka to the Caribbean and Pacific destinations on this list run through the United States, the United Kingdom, the European Union or the Gulf — and entering or landing in those countries is itself a visa requirement for a Bangladeshi passport holder. So do not decide on the words "visa-free": the question is whether you can legally get there.</p>
        <h3>One rule: land, and that country's entry rules apply</h3>
        <p>An airport's transit zone has its own rules, but the moment your itinerary lands in a country, that country's full entry rules apply — visa, permitted stay, all of it. For a visa-free destination, the transit country is the one that decides whether the trip works.</p>
        <h3>Before you book, in order</h3>
        <ol>
          <li>List every country your routing lands in. On the airline's search results, a stopover and a transit are not the same thing.</li>
          <li>For each one, check the transit rule with that country's own immigration authority or its embassy in Dhaka.</li>
          <li>Separate the airside-only rule (where it exists) from the rule for entering the country — some charge a transit visa, some do not.</li>
          <li>Treat the destination as bookable only once the transit leg is solved.</li>
        </ol>
      </section>
      <section aria-labelledby="visa-free-counts">
        <h2 id="visa-free-counts">Why do the published counts differ?</h2>
        <p>Search the same question and you will find 16, 17, 35, 37, 49 and 70. None of them is simply wrong; each answers a slightly different question. The table shows what each figure counts and why it differs from the 35 used here.</p>
        ${renderVisaCountTable()}
        <p><small>The figures were recorded from published pages on 15 December 2026. They are claims, not verified counts. This page's own figure is 35 under the July 2026 Henley Passport Index definition; the number you can actually use from Dhaka is three.</small></p>
      </section>
      <section aria-labelledby="visa-free-misread">
        <h2 id="visa-free-misread">Which countries do people assume are easy, but are not?</h2>
        <p>None of these will admit an ordinary Bangladeshi passport without a visa arranged first, and all of them are commonly assumed to.</p>
        ${COMMONLY_MISREAD.map(
          (entry) => `<section>
              <h3>${escapeHtml(entry.country)}</h3>
              <p><strong>${escapeHtml(entry.entry)}</strong> — ${escapeHtml(entry.cost)}, ${escapeHtml(entry.maxStay)}.</p>
              <p>${escapeHtml(entry.note)}</p>
              ${entry.caveat ? `<p>${escapeHtml(entry.caveat)}</p>` : ""}
              <p><small>Source: ${escapeHtml(entry.source)}</small></p>
            </section>`
        ).join("\n")}
      </section>
      <section aria-labelledby="visa-free-carry">
        <h2 id="visa-free-carry">What should you carry, whatever the destination?</h2>
        <ul>${ALWAYS_CARRY.map((row) => `<li><strong>${escapeHtml(row.item)}</strong> — ${escapeHtml(row.detail)}</li>`).join("\n")}</ul>
      </section>
      ${renderLandingFaqs(
        "visa-free-faqs",
        "What else do travellers ask?",
        visaFreeFaqNode
      )}
      <section aria-labelledby="visa-free-verified">
        <h2 id="visa-free-verified">How this list was verified</h2>
        <p>Every rule on this page was cross-checked against the destination's immigration authority, embassy guidance and international passport indexing. Visa rules change often and rarely with notice, so confirm the current requirement on the destination's own immigration site or at its embassy in Dhaka before you book anything non-refundable. URAL does not process visa applications or issue visas.</p>
        <p><small>Last verified: <time datetime="${VISA_FREE_LAST_VERIFIED}">${VISA_FREE_LAST_VERIFIED}</time></small></p>
      </section>
    </article>
    `;

  routes.push({
    routePath: "/visa-free-countries",
    canonicalUrl: `${BASE_URL}/visa-free-countries`,
    title: visaFreeTitle,
    description: visaFreeDesc,
    imageUrl: defaultOgImage,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Visa Guides", url: `${BASE_URL}/visa` },
      { name: "Visa-Free Countries", url: `${BASE_URL}/visa-free-countries` },
    ],
    extraGraphNodes: [
      ...(visaFreeFaqNode ? [stripContext(visaFreeFaqNode)] : []),
      collectionPageSchema({
        url: `${BASE_URL}/visa-free-countries`,
        name: "Visa-free entry for Bangladeshi passport holders",
        description: visaFreeDesc,
        items: USABLE_NOW.map((entry) => ({
          name: `${entry.country} — ${entry.entry}`,
          url: `${BASE_URL}/visa`,
          description: entry.note,
        })),
      }),
    ],
    bodyHtml: visaFreeBodyHtml,
  });

  // 5. Visa Hub (/visa) + 6 Visa Guides (/visa/:id)
  const visaHubTitle = "Visa Requirements for Bangladeshi Citizens 2026: Guides & Checklists | URAL";
  const visaHubDesc =
    "Review visa routes, document checklists, application steps and fee guidance for Bangladeshi travelers. Verify current rules with official authorities.";
  const visaFaq = getFaqSchemaForPage("visa", undefined, true, `${BASE_URL}/visa`);
  routes.push({
    routePath: "/visa",
    canonicalUrl: `${BASE_URL}/visa`,
    title: visaHubTitle,
    description: visaHubDesc,
    imageUrl: defaultOgImage,
    lcpImageUrl: "/assets/images/visa_directory_hero_20261112-1200.webp",
    lcpImageSizes: "(min-width: 1280px) 1200px, 100vw",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Visa Guides", url: `${BASE_URL}/visa` },
    ],
    extraGraphNodes: [
      collectionPageSchema({
        url: `${BASE_URL}/visa`,
        name: visaHubTitle,
        description: visaHubDesc,
        items: VISA_DATA.map((v) => ({
          name: `${v.country} Visa Guide for Bangladeshis`,
          url: `${BASE_URL}/visa/${v.id}`,
          description: v.quickAnswer,
        })),
      }),
      ...(visaFaq ? [stripContext(visaFaq)] : []),
    ],
    bodyHtml: renderVisaHubBody(visaHubTitle, visaHubDesc, visaFaq),
  });

  for (const v of VISA_DATA) {
    const visaUrl = `${BASE_URL}/visa/${v.id}`;
    // The Saudi page deliberately publishes no fee and no document list, so the
    // generic sentence below would advertise exactly what it refuses to give.
    const saudiVisa = v.id === "saudi-arabia-visa";
    const title =
      v.id === "nepal-visa"
        ? "Nepal Visa for Bangladeshi Citizens 2026: Free Visa on Arrival Guide | URAL"
        : saudiVisa
          ? "Saudi Visa: Which Route Fits Your Passport (2026)"
          : `${v.country} Visa for Bangladeshi Travelers 2026 | URAL`;
    const description = saudiVisa
      ? "Explore Saudi Package Visa, airline stopover and other possible routes for Bangladeshi travellers. Check official eligibility and current terms before paying."
      : `Review the ${v.country} entry route, required documents and application steps for Bangladeshi travelers. Verify current rules and fees with official sources before applying.`;
    const extraNodes: Record<string, unknown>[] = [];
    if (v.schemaMarkup?.code) {
      try {
        extraNodes.push(stripContext(JSON.parse(v.schemaMarkup.code)));
      } catch {
        // ignore
      }
    }
    const vFaq = getFaqSchemaForPage("visa", v.id, false, visaUrl, VISA_DATA);
    if (vFaq) extraNodes.push(stripContext(vFaq));

    routes.push({
      routePath: `/visa/${v.id}`,
      canonicalUrl: visaUrl,
      title,
      description,
      imageUrl: defaultOgImage,
      lcpImageUrl: "/assets/images/visa_directory_hero_20261112-1200.webp",
      lcpImageSizes: "(min-width: 1280px) 1200px, 100vw",
      breadcrumbs: [
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Visa Guides", url: `${BASE_URL}/visa` },
        { name: `${v.country} Visa`, url: visaUrl },
      ],
      extraGraphNodes: extraNodes,
      bodyHtml: `
        <article>
          <h1>${escapeHtml(v.country)} Visa Requirements for Bangladeshi Citizens</h1>
          <p><a href="/visa">All visa guides</a></p>
          <details><summary>Jump to the section you need</summary><nav aria-label="Sections in this guide"><ul><li><a href="#visa-key-facts">Visa facts</a></li><li><a href="#visa-steps">Application steps</a></li><li><a href="#visa-documents">Document checklist</a></li>${v.id === "dubai-visa" ? `<li><a href="#visa-long-term-residence">Long-term residence</a></li>` : ""}<li><a href="#official-visa-sources">Official sources</a></li></ul></nav></details>
          ${saudiVisa ? `<p>For Umrah-specific planning, see the <a href="/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost">Umrah visa guide</a>.</p>` : ""}
          <p>${escapeHtml(description)}</p>
          <p>${escapeHtml(v.quickAnswer || description)}</p>
          ${renderVisaDeadlineHtml(v)}
          <p><strong>Entry route:</strong> ${escapeHtml(v.requirementType)} | <strong>Published fee/entry guidance:</strong> ${escapeHtml(v.costBdt)} | <strong>Indicative processing guidance:</strong> ${escapeHtml(v.processingTime)}</p>
          <p>Comparing this route with the rest of the region? See <a href="/visa-free-countries">which countries a Bangladeshi passport can enter without a prior visa</a>.</p>
          <p>These details are an editorial planning summary, not an official decision. Rules, fees, forms and processing windows can change; verify the current requirements with the linked authority before applying or making non-refundable plans.</p>
          <h2 id="visa-key-facts">Key visa facts</h2>
          <ul>${v.keyFacts.map((fact) => `<li><strong>${escapeHtml(fact.label)}:</strong> ${escapeHtml(fact.value)}</li>`).join("")}</ul>
          <h2 id="visa-documents">Documents to check</h2>
          ${v.documentChecklist.map((checklist) => `<section><h3>${escapeHtml(checklist.category)}</h3><ul>${checklist.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>`).join("")}
          ${renderEvisaVisaBlockHtml(v.id, "en")}
          ${v.id === "dubai-visa" ? `<section id="visa-long-term-residence"><h2>Moving, not visiting: long-term UAE residence</h2><p>This page covers entry for travel. If you mean to move to the UAE, check the guide that matches your situation.</p><ul><li><a href="/blog/uae-green-visa-freelancers-bangladesh-2027">Green visa: 5-year residence for skilled workers, freelancers and investors</a></li><li><a href="/blog/uae-jobseeker-retirement-visa-bangladesh-2027">Retirement residence, and what Bangladeshi jobseekers should know</a></li><li><a href="/blog/uae-blue-visa-bangladesh-2027">Blue visa: 10-year residence for environmental and sustainability contributors</a></li><li><a href="/blog/uae-golden-visa-bangladesh-guide-2026">Golden visa: long-term residence for investors, entrepreneurs and exceptional talent</a></li></ul><p>None of these routes is applied for through the tourist visa process described on this page.</p></section>` : ""}
          <h2 id="visa-steps">Application steps</h2>
          <ol>${v.stepByStep.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
          ${renderVisaRouteContext(v.id)}
          ${renderVisaApplicationGuidance()}
          <section aria-labelledby="visa-esim-transfer">
            <h2 id="visa-esim-transfer">${escapeHtml(v.country)} eSIM &amp; Airport Transfer</h2>
            <p>Pre-install a <a href="${escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS.yesim))}" target="_blank" rel="noopener noreferrer sponsored">Yesim Travel eSIM (App &amp; Web)</a> before you fly for your ${escapeHtml(v.country)} trip, and book private airport pickup via <a href="${escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS.getTransfer))}" target="_blank" rel="noopener noreferrer sponsored">GetTransfer.com</a>.</p>
          </section>
          ${renderVisaOfficialSources(v.id)}
          ${renderLandingFaqs("visa-guide-faqs", `${v.country} visa questions for Bangladeshi travelers`, vFaq)}
        </article>
      `,
    });
  }

  // Destinations Hub (/destinations) + data-driven Destination Guides (/destinations/:id)
  const destHubTitle = "Destination Guides from Bangladesh | URAL";
  const destHubDesc =
    "Browse destination guides from Bangladesh with practical itinerary outlines, local planning notes and links to existing travel tools.";
  const destFaq = getFaqSchemaForPage("destinations", undefined, true, `${BASE_URL}/destinations`);
  routes.push({
    routePath: "/destinations",
    canonicalUrl: `${BASE_URL}/destinations`,
    title: destHubTitle,
    description: destHubDesc,
    imageUrl: defaultOgImage,
    lcpImageUrl: DOOR_PAGE_HEROES.destinations.src,
    lcpImageSizes: DOOR_PAGE_HEROES.destinations.sizes,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Destinations", url: `${BASE_URL}/destinations` },
    ],
    extraGraphNodes: [
      collectionPageSchema({
        url: `${BASE_URL}/destinations`,
        name: destHubTitle,
        description: destHubDesc,
        items: DESTINATIONS_DATA.map((d) => ({
          // UK-market guides are written for readers planning from the UK, so
          // naming them "from Bangladesh" would mislabel the collection entry.
          name: `${d.country} destination guide from ${d.id === "japan-guide" || d.id === "china-guide" || d.id === "egypt-guide" ? "the UK" : "Bangladesh"}`,
          url: `${BASE_URL}/destinations/${d.id}`,
          description: d.quickAnswer,
        })),
      }),
      ...(destFaq ? [stripContext(destFaq)] : []),
    ],
    bodyHtml: renderDestinationsHubBody(destHubTitle, destHubDesc, destFaq),
  });

  for (const d of DESTINATIONS_DATA) {
    const destUrl = `${BASE_URL}/destinations/${d.id}`;
    const title =
      d.id === "nepal-guide"
        ? "Nepal Destination Guide from Bangladesh: Kathmandu & Pokhara | URAL"
        : d.id === "thailand-guide"
        ? "Bangkok Destination Guide from Bangladesh: Four-Day Plan | URAL"
        : d.id === "dubai-guide"
        ? "Dubai Destination Guide from Bangladesh: Four-Day Plan | URAL"
        : d.id === "maldives-guide"
        ? "Maldives Destination Guide from Bangladesh: Island Planning | URAL"
        : d.id === "london-guide"
        ? "London Destination Guide from Bangladesh: Landmarks & Planning | URAL"
        : d.id === "italy-guide"
        ? "Italy Itinerary from Bangladesh: Rome, Milan & Venice | URAL"
        : d.id === "paris-guide"
        ? "Paris Itinerary from Bangladesh: Landmarks & Planning | URAL"
        : d.id === "new-york-guide"
        ? "New York City Itinerary from Bangladesh: Landmarks & Planning | URAL"
        : d.id === "japan-guide"
        ? "Japan Tour Itinerary & Travel Plan from the UK | URAL"
        : d.id === "china-guide"
        ? "China Travel Guide from the UK: Shanghai & Beijing | URAL"
        : d.id === "egypt-guide"
        ? "Egypt Travel Guide from the UK: Cairo, Giza & Luxor | URAL"
        : `${d.country} Tour Itinerary & Travel Plan from Bangladesh | URAL`;
    const description =
      d.id === "nepal-guide"
        ? "Plan a flexible Nepal trip around Kathmandu, nearby heritage sites and Pokhara. Check current entry, transport, access and cost details for your dates."
        : d.id === "thailand-guide"
        ? "Plan a flexible four-day Bangkok visit with riverside sights, city neighborhoods and an optional day trip. Check current opening, transport and entry details for your dates."
        : d.id === "singapore-guide"
        ? "Plan four flexible days in Singapore around waterfront sights, a heritage neighborhood and optional Sentosa. Check current attraction access, transit and entry details for your dates."
        : d.id === "dubai-guide"
        ? "Plan a flexible four-day Dubai visit around Downtown, the Creek and an optional excursion. Check current attraction access, transport, tour terms and entry details for your dates."
        : d.id === "maldives-guide"
        ? "Plan a flexible Maldives stay around one island base, transfers and optional marine activities. Check current access, local rules, schedules and entry details for your dates."
        : d.id === "london-guide"
        ? "Plan a London visit around landmarks, museums, river experiences and local transport. Check current attraction, entry and transport details for your dates."
        : d.id === "italy-guide"
        ? "Plan a flexible six-day route through Rome, Milan and Venice. Compare current intercity transport, attraction access and official entry guidance for your travel dates."
        : d.id === "paris-guide"
        ? "Plan a flexible Paris itinerary around museums, landmarks and the Seine. Check current opening, ticket, transport and entry information for your dates."
        : d.id === "new-york-guide"
        ? "Plan New York City around harbor sights, parks, museums and selected neighborhoods. Check current attraction, transport and entry information for your dates."
        : d.id === "japan-guide"
        ? "Plan a Japan trip from the UK covering Tokyo, Osaka and Kyoto. Check 90-day visa-free visits for British citizens, the JR Pass, and seasonal planning."
        : d.id === "china-guide"
        ? "Plan a China trip from the UK covering Shanghai and Beijing. Check the visa-free entry for British passports, high-speed rail, and seasonal planning."
        : d.id === "egypt-guide"
        ? "Plan an Egypt trip from the UK covering Cairo, Giza and Luxor. Check visa on arrival, the Cairo digital visa, FCDO safety advice and seasonal planning."
        : `Find tourist route plans, day-by-day itineraries and local planning notes. Check current costs, access and schedules for your dates.`;
    const extraNodes: Record<string, unknown>[] = [
      touristTripSchema({
        url: destUrl,
        name: `${d.country} destination guide from ${d.id === "japan-guide" || d.id === "china-guide" || d.id === "egypt-guide" ? "the UK" : "Dhaka"}`,
        description,
        country: d.country,
        places: d.itinerary?.map((p) => p.title) || [d.country],
      }),
    ];
    const dFaq = getFaqSchemaForPage("destinations", d.id, false, destUrl, DESTINATIONS_DATA);
    if (dFaq) extraNodes.push(stripContext(dFaq));

    routes.push({
      routePath: `/destinations/${d.id}`,
      canonicalUrl: destUrl,
      title,
      description,
      imageUrl: defaultOgImage,
      lcpImageUrl: DESTINATION_HERO_IMAGES[d.id].src,
      lcpImageSizes: "100vw",
      breadcrumbs: [
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Destinations", url: `${BASE_URL}/destinations` },
        { name: `${d.country} Guide`, url: destUrl },
      ],
      extraGraphNodes: extraNodes,
      bodyHtml: `
        <article>
          <h1>${escapeHtml(title)}</h1>
          <p>${escapeHtml(d.quickAnswer || d.description || description)}</p>
          <p><strong>Best time to visit:</strong> ${escapeHtml(d.bestTimeToVisit)}</p>
          <h2>${escapeHtml(String(d.itinerary.length))}-day route outline</h2>
          <ol>${d.itinerary.map((day) => `<li><strong>Day ${escapeHtml(String(day.day))} — ${escapeHtml(day.title)}:</strong> ${day.activities.map(escapeHtml).join("; ")}</li>`).join("")}</ol>
          <h2>Local transport options</h2>
          <ul>${d.localTransport.map((option) => `<li>${escapeHtml(option)}</li>`).join("")}</ul>
          ${d.id === "japan-guide" ? renderToStaticMarkup(React.createElement(JapanBudget)) : d.id === "egypt-guide" ? renderToStaticMarkup(React.createElement(EgyptBudget)) : `<p><strong>Budget planning note:</strong> ${escapeHtml(d.budgetBdt)}. Review international flights and current entry rules separately.</p>`}
          ${d.id === "japan-guide" ? `<section><h2>Where to stay</h2><ul><li><a href="/hotels/tokyo-hotels">Tokyo hotel area guide</a></li><li><a href="/hotels/osaka-hotels">Osaka hotel area guide</a></li><li><a href="/hotels/kyoto-hotels">Kyoto hotel area guide</a></li></ul><p><a href="/blog/mount-fuji-lake-kawaguchiko-day-tour-from-tokyo">Mount Fuji and Lake Kawaguchiko day tour guide</a></p></section>` : d.id === "china-guide" ? `<section><h2>Where to stay</h2><ul><li><a href="/hotels/shanghai-hotels">Shanghai hotel area guide</a></li><li><a href="/hotels/beijing-hotels">Beijing hotel area guide</a></li></ul></section>` : ""}
          ${renderToStaticMarkup(React.createElement(EvisaDestinationPlacement, { guideId: d.id, lang: "en" }))}
          ${renderDestinationOfficialSources(d.id, "en")}
          ${d.id === "london-guide" ? '<p><a href="/experiences/europe?city=london">Explore London activities and experiences</a></p>' : d.id === "italy-guide" ? '<p><a href="/experiences/europe?city=rome-italy">Explore Italy activities and experiences</a></p>' : d.id === "paris-guide" ? '<p><a href="/experiences/europe?city=paris">Explore Paris activities and experiences</a></p>' : d.id === "new-york-guide" ? '<p><a href="/experiences/europe?city=new-york">Explore New York City activities and experiences</a></p>' : ""}
          <section>
            <h2>${escapeHtml(d.country)} key facts for ${d.id === "japan-guide" || d.id === "china-guide" || d.id === "egypt-guide" ? "UK travellers" : "travelers from Bangladesh"}</h2>
            <ul>${d.keyFacts.map((fact) => `<li><strong>${escapeHtml(fact.label)}:</strong> ${escapeHtml(fact.value)}</li>`).join("")}</ul>
          </section>
          ${renderLandingFaqs(`${d.id}-faqs`, `${d.country} itinerary questions for ${d.id === "japan-guide" || d.id === "china-guide" || d.id === "egypt-guide" ? "UK travellers" : "Bangladeshi travelers"}`, dFaq)}
        </article>
      `,
    });
  }

  // 7. Costs Hub (/costs) + 6 Cost Guides (/costs/:id)
  const costsHubTitle = "Trip Budget Guides: Six Destinations & Quote Planning | URAL";
  const costsHubDesc =
    "Plan trip costs for Nepal, Thailand, Malaysia, Dubai, Singapore and the Maldives using current quotes, clear units and a dated cost estimator.";
  const costsFaq = getFaqSchemaForPage("costs", undefined, true, `${BASE_URL}/costs`);
  routes.push({
    routePath: "/costs",
    canonicalUrl: `${BASE_URL}/costs`,
    title: costsHubTitle,
    description: costsHubDesc,
    imageUrl: defaultOgImage,
    lcpImageUrl: DOOR_PAGE_HEROES.costs.src,
    lcpImageSizes: DOOR_PAGE_HEROES.costs.sizes,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Trip Costs", url: `${BASE_URL}/costs` },
    ],
    extraGraphNodes: [
      collectionPageSchema({
        url: `${BASE_URL}/costs`,
        name: costsHubTitle,
        description: costsHubDesc,
        items: TRIP_COSTS_DATA.map((c) => ({
          name: `${c.country} 5-Day Trip Cost Breakdown in BDT`,
          url: `${BASE_URL}/costs/${c.id}`,
          description: c.quickAnswer,
        })),
      }),
      ...(costsFaq ? [stripContext(costsFaq)] : []),
    ],
    bodyHtml: renderCostsHubBody(costsHubTitle, costsHubDesc, costsFaq),
  });

  for (const c of TRIP_COSTS_DATA) {
    const costUrl = `${BASE_URL}/costs/${c.id}`;
    const title = `${c.country} Trip Budget Planning | URAL`;
    const description = c.quickAnswer;
    const extraNodes: Record<string, unknown>[] = [];
    const cFaq = getFaqSchemaForPage("costs", c.id, false, costUrl, TRIP_COSTS_DATA);
    if (cFaq) extraNodes.push(stripContext(cFaq));

    routes.push({
      routePath: `/costs/${c.id}`,
      canonicalUrl: costUrl,
      title,
      description,
      imageUrl: defaultOgImage,
      breadcrumbs: [
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Trip Costs", url: `${BASE_URL}/costs` },
        { name: `${c.country} Costs`, url: costUrl },
      ],
      extraGraphNodes: extraNodes,
      bodyHtml: renderToStaticMarkup(React.createElement(CostPlanningGuide, { cost: c, isBn: false })),
      lastmod: c.updatedAt,
    });
  }

  // 8. Experiences Hub (/experiences) + Regional Pages (/experiences/europe, /experiences/asia)
  const klookExpActive = AFFILIATE_OFFER_REGISTRY.klook.status === "active";
  const klookHotelsExpActive =
    klookExpActive && AFFILIATE_OFFER_REGISTRY.klookHotels.status === "active";
  routes.push({
    routePath: "/experiences",
    canonicalUrl: `${BASE_URL}/experiences`,
    title: "Europe, UK, USA & Asian Attraction Passes (Tiqets & Klook Hub) | URAL",
    description:
      "Browse attraction and activity listings for Europe, the UK, the USA and Asia. Compare current dates, inclusions, checkout totals, entry instructions and cancellation terms before booking.",
    imageUrl: defaultOgImage,
    lcpImageUrl: DOOR_PAGE_HEROES.experiences.src,
    lcpImageSizes: DOOR_PAGE_HEROES.experiences.sizes,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Attractions & Passes", url: `${BASE_URL}/experiences` },
    ],
    extraGraphNodes: [],
    bodyHtml: `
      <article>
        ${renderDoorPageHeroHtml("experiences", {
          eyebrow: "Attractions & passes",
          title: "Europe, UK, USA & Asian Attraction Passes (Tiqets & Klook Hub)",
          description:
            "Browse attraction and activity listings for Europe, the UK, the USA and Asia. Before booking, compare the specific dates, inclusions, checkout totals, entry instructions and cancellation terms shown by the relevant operator.",
        })}
        <section aria-labelledby="experiences-region-directory">
          <h2 id="experiences-region-directory">Browse attraction and activity guides by region</h2>
          <ul>
            <li><a href="/experiences/europe">Europe, UK &amp; US attraction passes (Paris, London, Rome, Milan, Venice &amp; New York)</a></li>
            <li><a href="/experiences/asia">Asia &amp; Dubai attraction passes and activity guides (Dubai, Abu Dhabi, Bangkok, Singapore &amp; Kuala Lumpur)</a></li>
            <li><a href="/attractions">European attraction guide directory</a></li>
          </ul>
        </section>
        <section aria-labelledby="luggage-storage-tip">
          <h2 id="luggage-storage-tip">Museum Bag-Ban Rule, Go City All-Inclusive &amp; Explorer Passes &amp; Luggage Storage</h2>
          <p>Major European, UK, and US attractions (Louvre, Eiffel Tower, Colosseum, Vatican, British Museum, and Statue of Liberty) strictly prohibit suitcases and large backpacks inside security. Store your bags for ~€5/day per bag (with €3,000 security guarantee) at verified hotels and shops near major stations via <a href="${escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS.radicalStorage))}" target="_blank" rel="noopener noreferrer sponsored">Radical Storage luggage storage network</a>, bundle 3 to 10+ city landmarks with <a href="${escapeHtml(goCityPlacementUrl("article_museum_security_paragraph"))}" target="_blank" rel="noopener noreferrer sponsored">Go City All-Inclusive &amp; Explorer Passes</a>, browse Klook's curated hotel collection via <a href="${escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS.klookHotels))}" target="_blank" rel="noopener noreferrer sponsored">Klook Global Hotels</a>, or book sightseeing tours on <a href="${escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS.klook))}" target="_blank" rel="noopener noreferrer sponsored">Klook Activities</a>.</p>
        </section>
      </article>
    `,
    lastmod: CONTENT_DATA_LASTMOD,
  });

  routes.push({
    routePath: "/experiences/europe",
    canonicalUrl: `${BASE_URL}/experiences/europe`,
    title: "Europe, UK & US Attraction Passes: Tiqets Guides | URAL",
    description:
      "Plan timed-entry museum, landmark and river-cruise tickets in Paris, London, Rome, Milan, Venice and New York. Check current slots and terms before booking.",
    imageUrl: defaultOgImage,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Attractions & Passes", url: `${BASE_URL}/experiences` },
      { name: "Europe, UK & US Attraction Passes", url: `${BASE_URL}/experiences/europe` },
    ],
    extraGraphNodes: [],
    bodyHtml: `
      <article>
        <h1>Europe, UK &amp; US Attraction Passes &amp; Timed-Entry Guides</h1>
        <p>Plan timed-entry museum, landmark, observation-deck and river-cruise tickets in Paris, London, Rome, Milan, Venice and New York before departing from Bangladesh. High-demand venues enforce mandatory arrival windows, so confirm available time slots, included areas, checkout totals, entry rules and cancellation policies on the provider page before booking.</p>
        <section aria-labelledby="europe-city-coverage">
          <h2 id="europe-city-coverage">Covered European, UK and US cities</h2>
          <ul>
            <li><strong>Paris:</strong> Louvre Museum timed entry, Eiffel Tower lift access and Seine river cruises — pair with the <a href="/destinations/paris-guide">Paris destination guide</a>.</li>
            <li><strong>London:</strong> London Eye, Tower of London, Westminster highlights and Thames river trips — pair with the <a href="/destinations/london-guide">London destination guide</a>.</li>
            <li><strong>Rome, Milan &amp; Venice:</strong> Colosseum and Roman Forum, Vatican Museums, Duomo di Milano and Venice canal passes — pair with the <a href="/destinations/italy-guide">Italy destination guide</a>.</li>
            <li><strong>New York City:</strong> Statue of Liberty ferry access, Manhattan observation decks and museum passes — pair with the <a href="/destinations/new-york-guide">New York City destination guide</a>.</li>
          </ul>
        </section>
        <section aria-labelledby="europe-partner-options">
          <h2 id="europe-partner-options">Ticket, multi-attraction pass and bag-storage options</h2>
          <p>Compare single-attraction timed-entry tickets on <a href="${escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS.tiqets))}" target="_blank" rel="noopener noreferrer sponsored">Tiqets</a>, check multi-attraction city pass inclusions on <a href="${escapeHtml(goCityPlacementUrl("article_city_pass_paragraph"))}" target="_blank" rel="noopener noreferrer sponsored">Go City</a>, and review short-term bag drop locations near stations via <a href="${escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS.radicalStorage))}" target="_blank" rel="noopener noreferrer sponsored">Radical Storage</a> when museums restrict cabin suitcases or large backpacks. URAL may earn a commission on qualifying partner bookings at no extra cost to you.</p>
          <p>Looking for Asia or Middle East trips instead? <a href="/experiences/asia">Browse Asia and Dubai attraction passes</a> or return to the <a href="/experiences">all-regions experiences hub</a>.</p>
        </section>
      </article>
    `,
    lastmod: CONTENT_DATA_LASTMOD,
  });

  routes.push({
    routePath: "/experiences/asia",
    canonicalUrl: `${BASE_URL}/experiences/asia`,
    title: "Asia & Dubai Attraction Passes & Activity Guides | URAL",
    description:
      "Browse Klook and partner activity listings in Dubai, Abu Dhabi, Bangkok, Singapore and Kuala Lumpur. Compare dates, inclusions, totals and booking terms.",
    imageUrl: defaultOgImage,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Attractions & Passes", url: `${BASE_URL}/experiences` },
      { name: "Asia & Dubai Attraction Passes", url: `${BASE_URL}/experiences/asia` },
    ],
    extraGraphNodes: [],
    bodyHtml: `
      <article>
        <h1>Asia &amp; Dubai Attraction Passes &amp; Activity Guides</h1>
        <p>Plan attraction entries, day tours, airport rail transfers and family activities across Dubai, Abu Dhabi, Bangkok, Singapore and Kuala Lumpur. Before paying with an endorsed dual-currency card, check the exact travel date, pickup window, included admissions, checkout currency total and cancellation rules on the listing page.</p>
        <section aria-labelledby="asia-city-coverage">
          <h2 id="asia-city-coverage">Covered Middle East and Asian hubs</h2>
          <ul>
            <li><strong>Dubai &amp; Abu Dhabi:</strong> Burj Khalifa observation decks, desert safari excursions, Museum of the Future and Abu Dhabi day tours — pair with the <a href="/destinations/dubai-guide">Dubai destination guide</a>.</li>
            <li><strong>Bangkok &amp; Thailand:</strong> Chao Phraya river cruises, Safari World, city temple tours and airport rail links — pair with the <a href="/destinations/thailand-guide">Thailand destination guide</a>.</li>
            <li><strong>Singapore &amp; Kuala Lumpur:</strong> Gardens by the Bay, Sentosa attractions, KLIA Ekspres transfers and Genting day trips — pair with the <a href="/destinations/singapore-guide">Singapore guide</a> and <a href="/destinations/malaysia-guide">Malaysia guide</a>.</li>
          </ul>
        </section>
        <section aria-labelledby="asia-partner-options">
          <h2 id="asia-partner-options">Activity and booking options</h2>
          <p>Review current dates, inclusions and cancellation terms${klookExpActive ? ` on <a href="${escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS.klook))}" target="_blank" rel="noopener noreferrer sponsored">Klook Activities</a>` : ""}${klookHotelsExpActive ? `, compare property stays via <a href="${escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS.klookHotels))}" target="_blank" rel="noopener noreferrer sponsored">Klook Hotels</a>` : ""}${klookExpActive ? "," : ""} or compare regional tours and rail passes on <a href="${escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS.kkday))}" target="_blank" rel="noopener noreferrer sponsored">KKday</a>. URAL may earn a commission on qualifying partner bookings; confirm the final total and operator conditions before checkout.</p>
          <p>Planning a Schengen, UK or US itinerary? <a href="/experiences/europe">Browse Europe, UK and US attraction passes</a> or return to the <a href="/experiences">all-regions experiences hub</a>.</p>
        </section>
      </article>
    `,
    lastmod: CONTENT_DATA_LASTMOD,
  });

  // 8a. Attractions Hub (/attractions) — static directory over the editorial
  // attraction pages. /attractions used to ship only as an edge 301 to
  // /experiences, so no static hub existed for the detail pages to point at
  // (audit HUB-CHILD / OWN-HUB). Owner approved prerendering the hub
  // (Batch 3 L07 option a, 2026-11-11); city pages stay client-only.
  const attractionsHubTitle = "European Attractions & Skip-the-Line Passes (Tiqets) | URAL";
  const attractionsHubDesc = "Skip the line in Paris, London, Rome, Milan, Venice, and New York with official Tiqets passes. Louvre, Eiffel Tower, Colosseum, Duomo, and 59 curated attractions across 9 European cities for Bangladeshi travelers.";
  routes.push({
    routePath: "/attractions",
    canonicalUrl: `${BASE_URL}/attractions`,
    title: attractionsHubTitle,
    description: attractionsHubDesc,
    imageUrl: defaultOgImage,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "European Attractions", url: `${BASE_URL}/attractions` },
    ],
    extraGraphNodes: [
      collectionPageSchema({
        url: `${BASE_URL}/attractions`,
        name: attractionsHubTitle,
        description: attractionsHubDesc,
        items: TIQETS_TOP_ATTRACTIONS.map((a) => {
          const stack = TIQETS_CITY_STACKS.find((c) => c.cityId === a.cityId);
          return {
            name: `${a.title} — ${stack?.cityName ?? ""}`,
            url: `${BASE_URL}/attractions/${a.cityId}:${a.productId}`,
          };
        }),
      }),
    ],
    bodyHtml: `<article>
      <h1>European Attractions &amp; Skip-the-Line Passes (Tiqets)</h1>
      <p>${escapeHtml(attractionsHubDesc)}</p>
      <section aria-labelledby="attraction-guide-directory"><h2 id="attraction-guide-directory">Attraction guide directory</h2><ul>
        ${TIQETS_TOP_ATTRACTIONS.map((a) => {
          const stack = TIQETS_CITY_STACKS.find((c) => c.cityId === a.cityId);
          return `<li><a href="/attractions/${a.cityId}:${a.productId}">${escapeHtml(a.title)}${stack ? ` — ${escapeHtml(stack.cityName)}` : ""}</a></li>`;
        }).join("\n")}
      </ul></section>
      <p>Looking for activity and pass options beyond this directory? <a href="/experiences">Browse the attraction &amp; activity passes hub</a>.</p>
    </article>`,
    lastmod: CONTENT_DATA_LASTMOD,
  });

  // 8c. Attraction detail pages (/attractions/:cityId:attractionId) — one
  // static, indexable URL per attraction (the old /attractions?city= query
  // URLs now 301 here at the edge). These are client-rendered SPA routes but
  // are listed in sitemap.xml so Google can discover and crawl them.
  for (const attraction of TIQETS_TOP_ATTRACTIONS) {
    const cityStack = TIQETS_CITY_STACKS.find((c) => c.cityId === attraction.cityId);
    if (!cityStack) continue;
    const routePath = `/attractions/${attraction.cityId}:${attraction.productId}`;
    routes.push({
      routePath,
      canonicalUrl: `${BASE_URL}${routePath}`,
      title: `${attraction.title} — Tickets & Passes | URAL`,
      description: `${attraction.title} in ${cityStack.cityName} — Skip-the-line tickets & Tiqets passes for Bangladeshi travelers. Book instantly before your trip from Dhaka.`,
      imageUrl: defaultOgImage,
      breadcrumbs: [
        { name: "Home", url: `${BASE_URL}/` },
        { name: "European Attractions", url: `${BASE_URL}/attractions` },
        { name: cityStack.cityName, url: `${BASE_URL}/attractions/${attraction.cityId}` },
        { name: attraction.title, url: `${BASE_URL}${routePath}` },
      ],
      extraGraphNodes: [
        touristTripSchema({
          url: `${BASE_URL}${routePath}`,
          name: attraction.title,
          description: `${attraction.title} — ${cityStack.cityName}, ${attraction.country}`,
          country: attraction.country,
          places: [cityStack.cityName],
          inLanguage: "en-BD",
        }),
      ],
      bodyHtml: `\n      <article>\n        <h1>${escapeHtml(attraction.title)}</h1>\n        <p>${escapeHtml(attraction.title)} in ${escapeHtml(cityStack.cityName)} — book skip-the-line tickets via Tiqets.</p>\n        <p>Browse the <a href="/attractions">complete European attractions directory</a> for every attraction guide URAL publishes.</p>\n      </article>\n    `,
      lastmod: CONTENT_DATA_LASTMOD,
    });
  }

  // 8b. KKday Hotel & Stay Deals (/kkday-hotels). Klook is the primary hotel
  // search on /hotels/:city; KKday stays live on this dedicated page.
  // Affiliate URL mirrors AFFILIATE_LINKS.kkdayHotels in src/components/AffiliatePartners.tsx.
  routes.push({
    routePath: "/kkday-hotels",
    canonicalUrl: `${BASE_URL}/kkday-hotels`,
    title: "KKday Hotel & Stay Deals for Bangladeshi Travelers | URAL",
    description:
      "Compare hotels and stays on KKday from Bangladesh, with city guides for Kathmandu, Bangkok, Kuala Lumpur, Singapore, Maldives and Dubai. Check cancellation terms before paying.",
    imageUrl: defaultOgImage,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "KKday Hotel & Stay Deals", url: `${BASE_URL}/kkday-hotels` },
    ],
    bodyHtml: `
      <article>
        <h1>KKday Hotel &amp; Stay Deals</h1>
        <p>Compare hotels and stays on KKday before you book. Check the final price, cancellation terms, and voucher details on KKday before you pay. This is an affiliate link: URAL may earn a commission at no extra cost to you.</p>
        <p><a href="${escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS.kkdayHotels))}" target="_blank" rel="noopener noreferrer sponsored">Search hotels on KKday</a></p>
        <h2>Before you book</h2>
        <ul>
          <li>Make sure the guest name matches your passport exactly.</li>
          <li>Compare the final price including taxes and fees, not just the room rate.</li>
          <li>Read the cancellation and change policy before paying.</li>
          <li>Check check-in and check-out times and how to reach the hotel from the airport.</li>
          <li>For families, confirm the maximum occupancy of the room you pick.</li>
        </ul>
        <h2>Cards and currency</h2>
        <p>Check which currency KKday shows prices in and what your card charges on foreign transactions. See our <a href="/blog/dual-currency-card-endorsement-bangladesh">dual-currency card and passport endorsement guide</a>.</p>
        <h2>Hotel guides by city</h2>
        <ul>
          <li><a href="/hotels/kathmandu-hotels">Kathmandu &amp; Pokhara</a></li>
          <li><a href="/hotels/bangkok-hotels">Bangkok</a></li>
          <li><a href="/hotels/kuala-lumpur-hotels">Kuala Lumpur</a></li>
          <li><a href="/hotels/singapore-hotels">Singapore</a></li>
          <li><a href="/hotels/maldives-hotels">Maldives</a></li>
          <li><a href="/hotels/dubai-hotels">Dubai</a></li>
        </ul>
      </article>
    `,
    extraGraphNodes: [],
  });

  // 9. Tools Hub (/tools)
  const toolsFaq = getFaqSchemaForPage("tools", undefined, true, `${BASE_URL}/tools`);
  routes.push({
    routePath: "/tools",
    canonicalUrl: `${BASE_URL}/tools`,
    title: "Travel Tools: Trip Cost Estimator, Currency & Checklists | URAL",
    description:
      "Plan with a quote-based Trip Cost Estimator, dated currency conversion, packing checklist, airport-code lookup and flight-disruption guidance.",
    imageUrl: defaultOgImage,
    lcpImageUrl: DOOR_PAGE_HEROES.tools.src,
    lcpImageSizes: DOOR_PAGE_HEROES.tools.sizes,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Travel Tools", url: `${BASE_URL}/tools` },
    ],
    extraGraphNodes: [
      serviceSchema({
        url: `${BASE_URL}/tools`,
        idSuffix: "service-travel-tools",
        name: "Travel Tools & Flight Disruption Check",
        description:
          "Use quote-based travel planning tools and review the details that may affect a flight-disruption claim.",
        serviceType: "Travel Planning & Flight Disruption Information",
      }),
      ...(toolsFaq ? [stripContext(toolsFaq)] : []),
    ],
    bodyHtml: `
      <article>
        ${renderDoorPageHeroHtml("tools", {
          eyebrow: "Travel planning tools",
          title: "Travel Tools",
          description: "Build a quote-based trip estimate, convert BDT using dated reference rates, look up airport codes and prepare a packing checklist.",
        })}
        ${renderToStaticMarkup(React.createElement(TripCostEstimator, { isBn: false }))}
        <section><h2>Flight Disruption Checks</h2><p>You can check which details may affect a flight-disruption claim. AirHelp is an optional service; review the provider’s eligibility rules, terms and fees.</p></section>
        ${renderLandingFaqs("tools-hub-faqs", "Travel planning tool questions for Bangladeshi travelers", toolsFaq)}
      </article>
    `,
  });

  // 9b. Canonical tool sub-pages (/tools/<slug>) — one static, indexable URL
  // per tool (the old /tools?tab= query URLs now301 here at the edge).
  for (const toolSlug of TOOL_SLUGS) {
    const meta = TOOL_PAGE_SEO[toolSlug];
    const toolPath = `/tools/${toolSlug}`;
    routes.push({
      routePath: toolPath,
      canonicalUrl: `${BASE_URL}${toolPath}`,
      // Titles/descriptions are re-derived from PRIORITY_SEO_COPY (same
      // TOOL_PAGE_SEO source) by applySharedSeoCopy below.
      title: meta.titleEn,
      description: meta.descriptionEn,
      imageUrl: defaultOgImage,
      breadcrumbs: [
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Travel Tools", url: `${BASE_URL}/tools` },
        { name: meta.nameEn, url: `${BASE_URL}${toolPath}` },
      ],
      // WebPage + BreadcrumbList nodes are attached automatically in
      // prerenderDistHtmlFiles (no CollectionPage/FAQ graph on tool pages).
      extraGraphNodes: [],
      bodyHtml: `
      <article>
        <h1>${escapeHtml(meta.h1En)}</h1>
        <p>${escapeHtml(meta.subEn)}</p>
        ${toolSlug === "budget-calculator" ? renderToStaticMarkup(React.createElement(TripCostEstimator, { isBn: false })) : toolSlug === "currency-converter" ? renderToStaticMarkup(React.createElement(CurrencyConverter, { isBn: false })) : ""}
        <section>
          <h2>How to use this tool</h2>
          <p>${escapeHtml(meta.descriptionEn)}</p>
        </section>
      </article>
    `,
    });
  }

  // 10. Pre-Departure Hub (/pre-departure) — split from /sitemap (2026-10) so
  // the checklist intent and the directory intent each keep one canonical URL.
  const preDepartureFaqSchema = getPreDepartureFaqSchema({
    url: `${BASE_URL}/pre-departure`,
  });
  const preDepartureFaq = stripContext(preDepartureFaqSchema);
  preDepartureFaq["@id"] = `${BASE_URL}/pre-departure#faq`;
  preDepartureFaq["mainEntityOfPage"] = { "@id": `${BASE_URL}/pre-departure#webpage` };

  routes.push({
    routePath: "/pre-departure",
    canonicalUrl: `${BASE_URL}/pre-departure`,
    title: "Dhaka Airport (DAC) Pre-Departure Checklist & Helplines | URAL",
    description:
      "Interactive pre-flight checklist for Bangladeshi travelers: passport endorsement, NOC/GO, digital arrival cards, cabin & Zamzam baggage rules and Bangladesh Embassy emergency numbers.",
    imageUrl: defaultOgImage,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Pre-Departure Hub", url: `${BASE_URL}/pre-departure` },
    ],
    extraGraphNodes: [preDepartureFaq],
    bodyHtml: `
      <article>
        <h1>Dhaka Airport (DAC) Pre-Departure Checklist &amp; Traveler Emergency Hub</h1>
        <p>Everything a Bangladeshi traveler needs in the final 72 hours before flying out of Dhaka (DAC) — verify your immigration documents, check cabin &amp; Zamzam baggage rules, save Bangladesh Embassy emergency numbers, then jump to the complete site directory for any country guide.</p>
        ${renderLandingFaqs("predeparture-faqs", "Dhaka Airport pre-departure and baggage questions", preDepartureFaqSchema)}
      </article>
    `,
  });

  // 10b. Official sources directory (/resources) — every official website the
  // guides cite, grouped by topic and country. Body shared with the React view.
  routes.push({
    routePath: OFFICIAL_RESOURCES_PATH,
    canonicalUrl: `${BASE_URL}${OFFICIAL_RESOURCES_PATH}`,
    title: OFFICIAL_RESOURCES_COPY.en.seoTitle,
    description: OFFICIAL_RESOURCES_COPY.en.seoDescription,
    imageUrl: defaultOgImage,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: OFFICIAL_RESOURCES_COPY.en.breadcrumb, url: `${BASE_URL}${OFFICIAL_RESOURCES_PATH}` },
    ],
    extraGraphNodes: [
      collectionPageSchema({
        url: `${BASE_URL}${OFFICIAL_RESOURCES_PATH}`,
        name: OFFICIAL_RESOURCES_COPY.en.h1,
        description: OFFICIAL_RESOURCES_COPY.en.seoDescription,
        items: officialResourcesItems("en"),
      }),
    ],
    bodyHtml: renderOfficialResourcesStaticHtml("en"),
  });

  // 10c. Glossary (/glossary) — plain meanings of the terms used across the
  // site, each linked to a URAL guide and an official source.
  routes.push({
    routePath: GLOSSARY_PATH,
    canonicalUrl: `${BASE_URL}${GLOSSARY_PATH}`,
    title: GLOSSARY_COPY.en.seoTitle,
    description: GLOSSARY_COPY.en.seoDescription,
    imageUrl: defaultOgImage,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: GLOSSARY_COPY.en.breadcrumb, url: `${BASE_URL}${GLOSSARY_PATH}` },
    ],
    extraGraphNodes: [glossarySchema("en", `${BASE_URL}${GLOSSARY_PATH}`)],
    bodyHtml: renderGlossaryStaticHtml("en"),
  });

  // 11. Site Directory (/sitemap) — directory-only since the split; the
  // pre-departure FAQs moved to /pre-departure so the two URLs never compete.
  routes.push({
    routePath: "/sitemap",
    canonicalUrl: `${BASE_URL}/sitemap`,
    title: "Complete URAL Travel Site Directory & Guide Index | URAL",
    description:
      "Every URAL page in one place: flights, visas, hotels, BDT budgets, destination itineraries, Umrah preparation, travel tools and the full blog index for Bangladeshi travelers.",
    imageUrl: defaultOgImage,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Site Directory", url: `${BASE_URL}/sitemap` },
    ],
    extraGraphNodes: [],
    bodyHtml: `
      <article>
        <h1>Complete URAL Travel Site Directory &amp; Guide Index</h1>
        <p>Every page URAL publishes for Bangladeshi travelers — flights, visas, hotels, BDT budgets, destination itineraries, Umrah preparation, travel tools and embassy helplines — linked directly below.</p>
      </article>
    `,
  });

  // 12. Contact Hub (/contact)
  const contactFaq = getFaqSchemaForPage("contact", undefined, true, `${BASE_URL}/contact`);
  routes.push({
    routePath: "/contact",
    canonicalUrl: `${BASE_URL}/contact`,
    title: "Contact URAL — Travel Information Desk in Dhaka",
    description:
      "Ask URAL about routes, visa requirements or trip planning on +8801784385335. We explain your options and point you to the official portal or provider.",
    imageUrl: defaultOgImage,
    // The hero photo is the page's LCP element and is rendered client-side, so
    // this preload is what decides the fetch. Emitted as AVIF (see the comment
    // block in prerenderDistHtmlFiles); keep it in step with ResponsiveImage's
    // first <source> or supporting browsers download the image twice.
    lcpImageUrl: `/assets/images/contact_support_desk_agent_1791600000000-1200.webp`,
    lcpImageSizes: "100vw",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Contact Us", url: `${BASE_URL}/contact` },
    ],
    extraGraphNodes: [
      serviceSchema({
        url: `${BASE_URL}/contact`,
        idSuffix: "service-travel-information",
        name: "Travel Information & Planning Help Desk",
        description:
                    "Independent travel information and planning support for outbound travellers: route research, visa requirement checklists with official sources and dates, and budget estimation. URAL publishes researched guides, links official portals and affiliate partners, and answers questions on WhatsApp or by email.",
        serviceType: "Travel Information",
      }),
      ...(contactFaq ? [stripContext(contactFaq)] : []),
    ],
    bodyHtml: `
      <article>
        <h1>Contact URAL — Travel Information Desk (+8801784385335)</h1>
        <p>Message our desk at <a href="https://wa.me/8801784385335">+8801784385335</a> or <a href="mailto:support@uraltravel.co.uk">support@uraltravel.co.uk</a> with a question about routes, visa requirements or planning. We explain your options and link the official source or the partner that provides the service, where the application is completed.</p>
        <section>
          <h2>Official URAL Social Media &amp; Community Channels</h2>
          <ul>
            <li><a href="https://web.facebook.com/uraltravelbd/" target="_blank" rel="me noopener noreferrer">Facebook — @uraltravelbd (URAL Travel Bangladesh)</a></li>
            <li><a href="https://www.instagram.com/uraltravelbd/" target="_blank" rel="me noopener noreferrer">Instagram — @uraltravelbd</a></li>
            <li><a href="https://www.linkedin.com/company/ural-travel-bangladesh" target="_blank" rel="me noopener noreferrer">LinkedIn — URAL Travel Bangladesh</a></li>
            <li><a href="https://www.tiktok.com/@uraltravelbd" target="_blank" rel="me noopener noreferrer">TikTok — @uraltravelbd</a></li>
            <li><a href="https://wa.me/8801784385335" target="_blank" rel="noopener noreferrer">WhatsApp Support Desk — +8801784385335</a></li>
            <li><a href="mailto:support@uraltravel.co.uk">Official Support Email — support@uraltravel.co.uk</a></li>
          </ul>
        </section>
        ${renderLandingFaqs("contact-desk-faqs", "Questions about asking URAL a travel question", contactFaq)}
      </article>
    `,
  });

  // 11a-iv. Our Partners (/partners) — who URAL links to, and why.
  // The body is not written here: it is rendered from PARTNERS_COPY so the
  // prerendered page and the React view cannot drift (see partnersPage.ts).
  routes.push({
    routePath: PARTNERS_PATH,
    canonicalUrl: `${BASE_URL}${PARTNERS_PATH}`,
    title: PARTNERS_META.en.seoTitle,
    description: PARTNERS_META.en.seoDescription,
    imageUrl: defaultOgImage,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: PARTNERS_META.en.breadcrumb, url: `${BASE_URL}${PARTNERS_PATH}` },
    ],
    extraGraphNodes: [],
    bodyHtml: renderPartnersStaticHtml("en"),
  });

  // 11a-v. Visa Assistance (/visa-assistance) — what eVisas is, and where URAL stops.
  // The body is rendered from VISA_ASSISTANCE_COPY; the apply link comes from the
  // eVisas programme module, which is also what removes it when paused.
  routes.push({
    routePath: VISA_ASSISTANCE_PATH,
    canonicalUrl: `${BASE_URL}${VISA_ASSISTANCE_PATH}`,
    title: VISA_ASSISTANCE_META.en.seoTitle,
    description: VISA_ASSISTANCE_META.en.seoDescription,
    imageUrl: defaultOgImage,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      {
        name: VISA_ASSISTANCE_META.en.breadcrumb,
        url: `${BASE_URL}${VISA_ASSISTANCE_PATH}`,
      },
    ],
    extraGraphNodes: [],
    bodyHtml: renderVisaAssistanceStaticHtml("en"),
  });

  // 11b. About / Editorial Standards (/about)
  //
  // This route existed in the app but was never prerendered, which meant the
  // page holding the founder profile, the Organization and Person entities and
  // the editorial-policy story was invisible to search engines — and 404'd for
  // anyone who refreshed it or opened a shared link, because no about.html was
  // written. It was later prerendered from an inline template literal here,
  // which drifted from the React view and left the Bengali twin with nothing.
  // Both halves now read ABOUT_COPY through renderAboutStaticHtml / AboutRouteView.
  routes.push({
    routePath: "/about",
    canonicalUrl: `${BASE_URL}/about`,
    title: "About URAL Travel Intelligence | Farhan Momen, Founder & Travel Editor",
    description:
            "URAL is an independent travel-intelligence publisher in Dhaka — not a travel agency. Who writes it, how each guide is sourced and dated, and how the site stays independent.",
    imageUrl: defaultOgImage,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "About", url: `${BASE_URL}/about` },
    ],
    extraGraphNodes: [
      aboutPageSchema({
        url: `${BASE_URL}/about`,
        name: "About URAL Travel Intelligence | Farhan Momen, Founder & Travel Editor",
        description:
          "URAL is an independent travel-intelligence publisher in Dhaka — not a travel agency. Who writes it, how each guide is sourced and dated, and how the site stays independent.",
      }),
    ],
    bodyHtml: renderAboutStaticHtml("en"),
  });

  // 12. Privacy & Cookie Policy (/privacy)
  routes.push({
    routePath: "/privacy",
    canonicalUrl: `${BASE_URL}/privacy`,
    title: "Privacy & Cookie Policy | URAL Travel Intelligence",
    description:
      "Official Privacy and Cookie Policy of URAL Travel Intelligence. Learn how we handle visitor telemetry, Google Tag Manager, GA4 Consent Mode v2, and affiliate disclosures.",
    imageUrl: defaultOgImage,
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Privacy & Cookie Policy", url: `${BASE_URL}/privacy` },
    ],
    extraGraphNodes: [
      webPageSchema({
        url: `${BASE_URL}/privacy`,
        name: "Privacy & Cookie Policy | URAL Travel Intelligence",
        description:
          "Official Privacy and Cookie Policy of URAL Travel Intelligence. Learn how we handle visitor telemetry, Google Tag Manager, GA4 Consent Mode v2, and affiliate disclosures.",
      }),
    ],
    bodyHtml: `
      <article>
        <h1>Privacy &amp; Cookie Policy — URAL Travel Intelligence</h1>
        <p>This Privacy and Cookie Policy outlines how URAL Travel Intelligence collects, processes, and protects visitor data, our Google Consent Mode v2 compliance architecture, and our commercial affiliate partner relationships.</p>
        <section>
          <h2>1. Data Controller &amp; Editorial Identity</h2>
          <p>URAL Travel Intelligence (https://uraltravel.co.uk) is an independent travel intelligence publisher. Designated privacy and support email: <a href="mailto:support@uraltravel.co.uk">support@uraltravel.co.uk</a>. We do not sell flight tickets directly or process passenger credit card transactions on our infrastructure.</p>
        </section>
        <section>
          <h2>2. Google Tag Manager &amp; Consent Mode v2</h2>
          <p>We deploy Google Tag Manager (GTM-TMPVL82B) with Consent Mode v2 default denial. Analytical and marketing storage are only activated after explicit user consent.</p>
        </section>
        <section>
          <h2>3. Affiliate Partnerships &amp; FTC Transparency</h2>
          <p>URAL participates in Travelpayouts, Aviasales, Klook, KKday, Airalo, and other affiliate programs. Outbound links may earn referral commissions at zero added cost to visitors.</p>
        </section>
        ${renderToStaticMarkup(React.createElement(EvisaWidgetPrivacyNote, { lang: "en" }))}
      </article>
    `,
  });

  // 13. Blog Hub (/blog) + individual Blog Guides (/blog/:slug)
  const blogHubTitle =
    "URAL Travel Blog: Visa Checklists, Umrah & Trip Budget Guides";
  const blogHubDesc =
    "Practical travel guides for global travelers: visa checklists, DIY Umrah planning, destination itineraries and smart trip budgets — sourced, dated and updated by URAL editors.";
  routes.push({
    routePath: "/blog",
    canonicalUrl: `${BASE_URL}/blog`,
    title: blogHubTitle,
    description: blogHubDesc,
    imageUrl: defaultOgImage,
    lcpImageUrl: `/assets/images/blog_editorial_hero_banner_1790429994056-1200.webp`,
    lcpImageSizes: "100vw",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Travel Guides", url: `${BASE_URL}/blog` },
    ],
    extraGraphNodes: [
      collectionPageSchema({
        url: `${BASE_URL}/blog`,
        name: blogHubTitle,
        description: blogHubDesc,
        includeNumberOfItems: false,
        items: sortBlogsNewestFirst(BLOG_DATA).map((p) => ({
          name: p.title,
          url: `${BASE_URL}/blog/${p.slug}`,
          description: p.summary,
        })),
      }),
    ],
    bodyHtml: `
      <article>
        <h1>${escapeHtml(blogHubTitle)}</h1>
        <p>${escapeHtml(blogHubDesc)}</p>
        <ul>
          ${sortBlogsNewestFirst(BLOG_DATA).map(
            (p) =>
              `<li><a href="/blog/${p.slug}">${escapeHtml(p.title)}</a> — ${escapeHtml(p.summary)}</li>`
          ).join("\n")}
        </ul>
      </article>
    `,
  });

  for (const post of BLOG_DATA) {
    const postUrl = `${BASE_URL}/blog/${post.slug}`;
    const postLcpImageUrl = getBlogCoverImage(post.slug);
    const postImgUrl = `${BASE_URL}/img/blog/${post.slug}.jpg`;
    const title = `${post.title} | URAL Travel Blog`;
    const description = post.summary;
    const blogBody = BLOG_BODY[post.slug] || post.content || "";
    const visibleFaqSection = getVisibleBlogFaqSection(post.slug, blogBody, "en");
    const visibleHowTos = getVisibleBlogHowTos(post.slug, blogBody, "en");
    const postAudience = getBlogAeoPanel(post.slug)?.audience ?? "bd";
    const postLanguage = postAudience === "uk" ? "en-GB" : "en-BD";

    const extraNodes: Record<string, unknown>[] = [
      articleSchema({
        url: postUrl,
        headline: post.title,
        description: post.summary,
        slug: post.slug,
        datePublished: post.date,
        dateModified: post.updatedAt || post.date,
        authorRaw: post.author,
        articleSection: post.category,
        imageUrl: postImgUrl,
        imageCaption: generateBlogCoverAltText({
          title: post.title,
          category: post.category,
          slug: post.slug,
          lang: "en",
        }),
        inLanguage: postLanguage,
        audience: postAudience,
      }),
    ];

    if (visibleFaqSection) {
      extraNodes.push(
        faqPageNodeSchema({
          url: postUrl,
          faqs: visibleFaqSection.questions,
          inLanguage: postLanguage,
        })
      );
    }
    for (const howTo of visibleHowTos) {
      extraNodes.push(
        howToSchema({
          url: postUrl,
          idSuffix: howTo.idSuffix,
          name: howTo.name,
          steps: howTo.steps,
          inLanguage: postLanguage,
        })
      );
    }

    const refPlacement = TRAVELPAYOUTS_REFERRAL_BLOG_PLACEMENTS[post.slug];
    // Per-placement `sub_id` (creator_hub, post_bangkok_food...), so a referral
    // signup in the Travelpayouts report names the page that produced it. Built
    // through the same helper the React callout uses - a static HTML copy of the
    // bare URL would silently be the only untagged link on the page.
    const travelpayoutsReferralUrl = escapeHtml(buildTravelpayoutsReferralUrl(post.slug));
    const travelpayoutsReferralHtml = refPlacement
      ? `<section aria-labelledby="travel-creators-referral"><h2 id="travel-creators-referral">${escapeHtml(refPlacement.headlineEn)}</h2><p>${escapeHtml(refPlacement.bodyBeforeAnchorEn)}<a href="${travelpayoutsReferralUrl}" target="_blank" rel="noopener noreferrer sponsored">${escapeHtml(refPlacement.anchorTextEn)}</a>${escapeHtml(refPlacement.bodyAfterAnchorEn)} <a href="${travelpayoutsReferralUrl}" target="_blank" rel="noopener noreferrer sponsored">${escapeHtml(refPlacement.buttonLabelEn)}</a>.</p><p><em>${escapeHtml(refPlacement.disclosureEn)}</em></p></section>`
      : "";

    const radicalStorageHtml = renderBlogLuggagePlacementHtml(post.slug, "en");
    const multiPlacement = MULTI_PARTNER_BLOG_PLACEMENTS[post.slug];
    // Go City resolves through `goCityPlacementUrl` so the crawlable page and the
    // hydrated React callout carry the SAME surface tag; two renderers inventing
    // two tags would split one placement across two report rows.
    const multiPrimaryRaw = multiPlacement
      ? multiPlacement.primaryPartner === "goCity"
        ? goCityPlacementUrl(`blogcallout_${post.slug}_primary`)
        : resolveBookingCtaUrl(multiPlacement.primaryPartner, { slug: post.slug, locale: "en" })
      : "";
    const multiPrimaryAttrs = isSameOriginCtaHref(multiPrimaryRaw)
      ? ""
      : ' target="_blank" rel="noopener noreferrer sponsored"';
    const multiPartnerHtml = multiPlacement
      ? `<section aria-labelledby="partner-travel-tools"><h2 id="partner-travel-tools">${escapeHtml(multiPlacement.headlineEn)}</h2><p>${escapeHtml(multiPlacement.bodyBeforeAnchorEn)}<a href="${escapeHtml(multiPrimaryRaw)}"${multiPrimaryAttrs}>${escapeHtml(multiPlacement.anchorTextEn)}</a>${escapeHtml(multiPlacement.bodyAfterAnchorEn)} <a href="${escapeHtml(multiPrimaryRaw)}"${multiPrimaryAttrs}>${escapeHtml(multiPlacement.primaryButtonEn)}</a>${
          multiPlacement.secondaryPartner && multiPlacement.secondaryButtonEn
            ? ` · <a href="${escapeHtml(
                multiPlacement.secondaryPartner === "goCity"
                  ? goCityPlacementUrl(`blogcallout_${post.slug}_secondary`)
                  : resolvePartnerUrl(AFFILIATE_LINKS[multiPlacement.secondaryPartner])
              )}" target="_blank" rel="noopener noreferrer sponsored">${escapeHtml(multiPlacement.secondaryButtonEn)}</a>`
            : ""
        }.</p></section>`
      : "";
    // The article-level affiliate next step used to be emitted for one slug only
    // (the Umrah Cost guide), so every other post's `affiliateCTA` existed after
    // hydration and nowhere else: a no-JS reader, a crawler reading first-pass
    // HTML or a browser that failed to load the widget chunk saw no monetised
    // next step at all. Render it for every post that defines one, from the same
    // fields and the same label helper the React route uses.
    const affiliateCtaHtml = renderBlogAffiliateCtaHtml(post.affiliateCTA, "en", post.slug);
    const journeyHelpHtml = renderJourneyHelpHtml(post.journeyStage, false, post.slug);
    const klookHotelPlacement = KLOOK_HOTEL_BLOG_PLACEMENTS[post.slug];
    const klookHotelHtml =
      klookHotelPlacement && AFFILIATE_OFFER_REGISTRY.klook.status === "active" && AFFILIATE_OFFER_REGISTRY.klookHotels.status === "active"
        ? `<section aria-labelledby="klook-hotel-quote"><h2 id="klook-hotel-quote">${escapeHtml(klookHotelPlacement.headlineEn)}</h2><p>${escapeHtml(klookHotelPlacement.bodyEn)}</p><p><a href="${escapeHtml(withSubId(resolvePartnerUrl(AFFILIATE_LINKS.klookHotels), `klook_blogcallout_${post.slug}`))}" data-affiliate-placement="${escapeHtml(getBlogHotelAffiliatePlacement(post.slug))}" target="_blank" rel="noopener noreferrer sponsored">${escapeHtml(klookHotelPlacement.buttonEn)}</a></p><p><em>${escapeHtml(KLOOK_HOTEL_COMMISSION_NOTE.en)}</em></p></section>`
        : "";

    routes.push({
      routePath: `/blog/${post.slug}`,
      canonicalUrl: postUrl,
      title,
      description,
      imageUrl: postImgUrl,
      imageAlt: generateBlogCoverAltText({
        title: post.title,
        category: post.category,
        slug: post.slug,
        lang: "en",
      }),
      ogType: "article",
      articlePublished: toIsoDate(post.date),
      articleModified: modifiedOnOrAfterPublished(post.date, post.updatedAt),
      articleSection: post.category,
      articleAuthor: post.author,
      inLanguage: postLanguage,
      lcpImageUrl: postLcpImageUrl,
      lcpImageSizes: "(max-width: 767px) 100vw, 840px",
      breadcrumbs: [
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Travel Guides", url: `${BASE_URL}/blog` },
        { name: post.title, url: postUrl },
      ],
      extraGraphNodes: extraNodes,
      lastmod: modifiedOnOrAfterPublished(post.date, post.updatedAt),
      bodyHtml: `
        <article>
          ${renderToStaticMarkup(React.createElement(BlogArticleHeader, {
            post, canonicalPost: post, locale: "en", coverImage: postLcpImageUrl,
          }))}
          ${splitBlogBlocks(resolveOfferTokens(blogBody, "en"))
            .map((para) => {
              const trimmedPara = String(para).trim();
              if (post.slug === UMRAH_GUIDE_SLUG && trimmedPara === UMRAH_BUDGET_TABLE_MARKER) {
                return renderUmrahBudgetTableHtml("en");
              }
              if (post.slug === HAJJ_RESOURCE_DOWNLOAD_SLUG && trimmedPara === HAJJ_RESOURCE_DOWNLOAD_MARKER) {
                return renderHajjResourceDownloadHtml("en");
              }
              if (getTravellerCheck(trimmedPara)) {
                return renderToStaticMarkup(React.createElement(TravellerCheckNote, { paragraph: trimmedPara }));
              }
              const faqSection = getVisibleBlogFaqSection(post.slug, trimmedPara, "en");
              if (faqSection) return renderVisibleFaqHtml(faqSection);
              const tableHtml = renderMarkdownTableHtml(trimmedPara);
              if (tableHtml) return tableHtml;
              const headingHtml = renderMarkdownHeadingHtml(trimmedPara);
              if (headingHtml) return headingHtml;
              if (trimmedPara === "[[figure]]") {
                const fig = post.inlineFigure;
                if (!fig) return "";
                const dims = getResponsiveImageDimensions(fig.imageSrc);
                return `<figure><img src="${escapeHtml(dims.src)}" srcset="${escapeHtml(
                  buildResponsiveSrcSet(dims.src, "webp")
                )}" sizes="(max-width: 767px) 100vw, 840px" width="${dims.width}" height="${dims.height}" loading="lazy" alt="${escapeHtml(fig.altEn)}"><figcaption>${escapeHtml(fig.captionEn)}</figcaption></figure>`;
              }
              // `**bold**` is authored in the body and the React view renders it as
              // <strong>. Emit the same tag here so a no-JS crawler reads the
              // sentence the reader sees, emphasis included. FAQ answers keep the
              // markers stripped because they are mirrored into plain-text JSON-LD.
              return `<p>${linkifyCitations(
                renderInlineMarkdownLinksHtml(
                  renderInlineEmphasis(escapeHtml(sanitizeExpiredPromoText(String(para)))),
                ),
                post.references?.length ?? 0,
                CITATION_LINK_CLASS
              )}</p>`;
            })
            .join("\n")}
          ${renderBlogAeoPanelHtml(post, "en")}
          ${renderArticleReferencesHtml(post.references, "en", post.updatedAt)}
          ${post.slug === "kathmandu-to-coxs-bazar-flights-route-status-booking" ? renderCoxsBazarAuthorBioHtml("en") : renderAuthorBioHtml(getAuthorProfile(post.author), "en", postAudience)}
          ${renderToStaticMarkup(React.createElement(EvisaBlogContextLink, { slug: post.slug, lang: "en" }))}
          ${radicalStorageHtml}
          ${multiPartnerHtml}
          ${klookHotelHtml}
          ${travelpayoutsReferralHtml}
          ${affiliateCtaHtml}
          ${post.slug === "kathmandu-to-coxs-bazar-flights-route-status-booking" ? renderCoxsBazarBookingCtaHtml("en") : ""}
          ${journeyHelpHtml}
          ${renderBlogReadingSectionsHtml(post, "en")}
          ${renderToStaticMarkup(React.createElement(EvisaBlogBanner, { slug: post.slug, lang: "en" }))}
        </article>
      `,
    });
  }

  return routes;
}


// ===========================================================================
// Bengali (/bn) route generation
//
// Bengali is a real, crawlable locale sub-directory: /bn/umrah mirrors /umrah.
// Each Bengali route is a twin of its English counterpart carrying:
//   - a Bengali title/meta description/H1 (src/data/bengaliContent.ts)
//   - a genuinely Bengali body built from the localized data — an English-bodied
//     page on a bn-BD URL would be a cloaking/quality problem
//   - a self-referential canonical (/bn/... never /umrah)
//   - en-bd / bn-bd / x-default hreflang tags whose three values are identical
//     on both members of the pair (valid reciprocal return tags)
//
// Coverage (src/data/bengaliContent.ts): all BLOG_DATA blogs, 6 flights, 6 hotels,
// 6 visas, 6 trip-cost guides and the Hajj/Umrah FAQs. Hub and static pages use
// the hand-written BENGALI_SEO_COPY. /destinations/* has no Bengali data yet, so
// no /bn route is generated for it and its hreflang cluster is withheld — see
// DEFERRED_BN_GROUPS in src/utils/localeRoutes.ts.
// ===========================================================================

/**
 * Bengali digits for counts and durations in rendered Bengali bodies.
 *
 * The hand-written Bengali content uses Bengali digits for counts and durations
 * ("৫ দিন", "১৫,০০০ দোকান") while leaving BDT amounts and app names in Latin.
 * Rendered bodies must follow the same rule, otherwise a page mixes "৫ দিনের
 * রুট" in its prose with "5 দিনের" in its heading.
 */
const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
function bnDigits(value: number | string): string {
  return String(value).replace(/[0-9]/g, (digit) => BN_DIGITS[Number(digit)]);
}

/**
 * Renders one entry of the remote visa-free / visa-on-arrival lists.
 *
 * The detail used to be baked into the name string ("Cambodia (USD 30, 30
 * days)"). It is now a separate field so the Bengali list can carry its own
 * wording, so this reproduces the original form exactly for English and the
 * same shape for Bengali.
 */
function remoteListLabel(
  item: { name: string; nameBn: string; detail?: string; detailBn?: string },
  bengali = false
): string {
  const base = bengali ? item.nameBn : item.name;
  const detail = bengali ? item.detailBn : item.detail;
  return detail ? `${base} (${detail})` : base;
}

function bnSection(heading: string, inner: string): string {
  return `<section><h2>${escapeHtml(heading)}</h2>${inner}</section>`;
}

function bnFactList(rows: { label: string; value?: string }[]): string {
  const items = rows
    .filter((row) => row.value && String(row.value).trim())
    .map(
      (row) =>
        `<li><strong>${escapeHtml(row.label)}:</strong> ${escapeHtml(String(row.value))}</li>`
    )
    .join("");
  return `<ul>${items}</ul>`;
}

/** Bengali link list. Paths without a Bengali counterpart are dropped (no 404s). */
function bnLinkList(
  heading: string,
  links: { label: string; path: string }[]
): string {
  const items = links
    // Resolve aliases BEFORE the availability check and the /bn conversion.
    // The English renderer already does this (normalizeInternalHref in the blog
    // link builder); the Bengali one did not, so a Bengali link to the
    // /pre-departure alias became /bn/pre-departure — a 404 — even though
    // /pre-departure aliases to /sitemap, which does have a Bengali page. Three
    // blog pages shipped that broken link. Every Bengali internal link is built
    // here, so fixing the order here fixes all of them.
    .map((link) => ({ ...link, path: normalizeInternalHref(link.path) }))
    .filter((link) => link.label && hasBengaliCounterpart(link.path))
    .map(
      (link) =>
        `<li><a href="${escapeHtml(toBengaliPath(link.path))}">${escapeHtml(link.label)}</a></li>`
    )
    .join("");
  return items ? bnSection(heading, `<ul>${items}</ul>`) : "";
}

function bnFaqList(
  heading: string,
  faqs: { question: string; answer: string }[]
): string {
  if (!faqs.length) return "";
  return bnSection(
    heading,
    faqs
      .map(
        (faq) =>
          `<h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p>`
      )
      .join("")
  );
}

/** Turns the Bengali blog body (plain text with blank-line paragraphs) into HTML. */
function bnParagraphs(
  text: string,
  figureHtml?: string,
  slug?: string,
  referenceCount = 0
): string {
  return splitBlogBlocks(resolveOfferTokens(String(text || ""), "bn"))
    .map((rawParagraph) => {
      if (
        slug === UMRAH_GUIDE_SLUG &&
        rawParagraph.trim() === UMRAH_BUDGET_TABLE_MARKER
      ) {
        return renderUmrahBudgetTableHtml("bn");
      }
      if (
        slug === HAJJ_RESOURCE_DOWNLOAD_SLUG &&
        rawParagraph.trim() === HAJJ_RESOURCE_DOWNLOAD_MARKER
      ) {
        return renderHajjResourceDownloadHtml("bn");
      }
      if (getTravellerCheck(rawParagraph)) {
        return renderToStaticMarkup(React.createElement(TravellerCheckNote, { paragraph: rawParagraph }));
      }
      const faqSection = getVisibleBlogFaqSection(slug || "", rawParagraph, "bn");
      if (faqSection) return renderVisibleFaqHtml(faqSection);
      const tableHtmlBn = renderMarkdownTableHtml(rawParagraph, true);
      if (tableHtmlBn) return tableHtmlBn;
      const headingHtml = renderMarkdownHeadingHtml(rawParagraph.trim(), true);
      if (headingHtml) return headingHtml;
      const paragraph = rawParagraph.replace(/\n/g, " ").trim();
      if (!paragraph) return "";
      return paragraph === "[[figure]]"
        ? figureHtml ?? ""
        : `<p>${linkifyCitations(
            renderInlineMarkdownLinksHtml(renderInlineEmphasis(escapeHtml(paragraph)), true),
            referenceCount,
            CITATION_LINK_CLASS
          )}</p>`;
    })
    .filter(Boolean)
    .join("");
}

/** Directory section: links to the Bengali twins of the given English paths. */
function bnDirectory(heading: string, englishPaths: string[]): string {
  const links = englishPaths
    .map((path) => ({ path, copy: getBengaliRouteSeo(path) }))
    .filter((entry) => entry.copy)
    .map((entry) => ({ label: entry.copy!.h1, path: entry.path }));
  return bnLinkList(heading, links);
}

/** Cross-links to the same country's flight/hotel/visa/cost Bengali pages. */
function bnCountryCrossLinks(
  country: string,
  currentEnglishPath: string
): { label: string; path: string }[] {
  const links: { label: string; path: string }[] = [];
  const flight = FLIGHTS_DATA.find((item) => item.country === country);
  const hotel = HOTELS_DATA.find((item) => item.country === country);
  const visa = VISA_DATA.find((item) => item.country === country);
  const cost = TRIP_COSTS_DATA.find((item) => item.country === country);
  const push = (path: string, label: string) => {
    if (path !== currentEnglishPath) links.push({ label, path });
  };
  if (flight) push(`/flights/${flight.id}`, "ঢাকা থেকে ফ্লাইট: সময়, এয়ারলাইন্স ও BDT ভাড়া");
  if (hotel) push(`/hotels/${hotel.id}`, "হোটেল এলাকা, হালাল খাবার ও রুম ভাড়া");
  if (visa) push(`/visa/${visa.id}`, "ভিসার নিয়ম, ডকুমেন্ট চেকলিস্ট ও ফি");
  if (cost) push(`/costs/${cost.id}`, "৫ দিনের সম্পূর্ণ BDT খরচের হিসাব");
  if (country === "Thailand") {
    push("/blog/thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide", "অনলাইনে Thailand e-Visa করার নিয়ম (thaievisa.go.th গাইড)");
  }
  return links;
}

/**
 * Bengali crawl body for the /destinations hub.
 *
 * The English hub carries about 1,180 words. A Bengali hub that only listed
 * destination links would be a thin page - the exact failure this programme exists to fix -
 * so all four of its sections are written in Bengali rather than translated
 * sentence for sentence: an orientation paragraph, the guide directory with the
 * best-time and budget notes read from the Bengali data, a comparison section
 * describing each route's shape, and planning advice.
 *
 * The directory is gated on getBengaliRouteSeo(), the same check the route
 * builder uses, so a destination without Bengali copy can never be linked from
 * here as a Bengali page.
 */
function bnDestinationsHubBody(): string {
  const guides = getLocalizedDestinations("bn").filter(
    (guide) => getBengaliRouteSeo(`/destinations/${guide.id}`) !== null
  );
  const guideDetails = guides
    .map(
      (guide) => `
      <section>
        <h3>ঢাকা থেকে ${escapeHtml(guide.country)}: রুটের ধরন</h3>
        <p>এই গাইডে ${bnDigits(guide.itinerary.length)} দিনের রুট আছে — থামার জায়গাগুলোর মধ্যে ${guide.itinerary
        .map((day) => escapeHtml(day.title))
        .join(", ")}। স্থানীয় যাতায়াতের অংশে ${bnDigits(guide.localTransport.length)}টি বিকল্প তুলনা করা হয়েছে। বাজেট-সংক্রান্ত তথ্যসহ বিস্তারিত দেখতে গাইডটি খুলুন।</p>
      </section>`
    )
    .join("");
  return `
    <p>নিচের গাইডগুলো একটা সাধারণ ইচ্ছাকে কাজের ভ্রমণ পরিকল্পনায় বদলে দিতে সাহায্য করবে। প্রতিটি পাতায় দিনভিত্তিক রুট, যাওয়ার উপযুক্ত সময়, স্থানীয় যাতায়াতের বিকল্প আর যেখানে তথ্য আছে সেখানে বাজেট-সংক্রান্ত প্রসঙ্গ দেওয়া হয়েছে — তাই কোথায় যাবেন ঠিক করার আগেই কোন যাত্রার গতি ও ধরন আপনার সঙ্গে মানাবে, সেটা মিলিয়ে নিতে পারবেন।</p>
    <p>এগুলো ধরা-বাঁধা ট্যুর নয়, শুরুর খসড়া। ফ্লাইট কখন পৌঁছাবে, পরিবারের কারও হাঁটার সমস্যা আছে কি না, নামাজ ও খাবারের সময়, স্থানীয় বন্ধের দিন আর আবহাওয়া — এসব মিলিয়ে নিজের মতো বদলে নিন। ভিসা ও প্রবেশের নিয়ম আলাদাভাবে যাচাই করুন, আর রওনা হওয়ার আগে যাতায়াতের সময়সূচি, টিকিটের দাম ও খোলা-বন্ধের সময় আবার মিলিয়ে নিন।</p>
    <section><h2>বাংলাদেশি ভ্রমণকারীদের জন্য গন্তব্য গাইড</h2>${renderDestinationDirectoryCards("bn")}</section>
    <section><h2>কোন রুট কেমন — এক নজরে তুলনা</h2>${guideDetails}</section>
    <section><h2>রুটটা নিজের মতো সাজিয়ে নেওয়ার উপায়</h2>
      <p>শুরু করুন রাতের সংখ্যা আর ফ্লাইটের নির্দিষ্ট সময় দিয়ে। একই দিনে দীর্ঘ আন্তঃনগর যাত্রা আর সময়-বাঁধা একাধিক দর্শনীয় স্থান একসাথে রাখবেন না। প্রতিটি হোটেলের আসল অবস্থান রুটের সঙ্গে মিলিয়ে দেখুন, আর যানজট, বিশ্রাম ও খারাপ আবহাওয়ার জন্য বাড়তি সময় রেখে দিন। একাধিক শহরে গেলে সড়ক, রেল ও বিমান — তিনটিরই সময় ও মোট খরচ তুলনা করুন; সবচেয়ে দ্রুত বিকল্পটাই যে সবচেয়ে সুবিধাজনক, তা ধরে নেবেন না।</p>
      <p>পরিবার নিয়ে গেলে বা প্রথমবার বিদেশ যাওয়ার সময় হোটেল বারবার বদলানো কম রাখাই ভালো। খাবার, কেনাকাটা, সংস্কৃতি, প্রকৃতি বা ধর্মীয় স্থান — কোনটায় আগ্রহ বেশি সেটা ঠিক করে নিলে দিনের রুট থেকে অপ্রয়োজনীয় অংশ বাদ দিয়ে নিজের মতো সাজিয়ে নিতে পারবেন। এখানে দেওয়া বাজেট ও ঋতুর তথ্য আনুমানিক; টিকিটের দাম, স্থানীয় যাতায়াতের ভাড়া আর খোলা-বন্ধের সময় নির্ভরযোগ্য সূত্র থেকে মিলিয়ে নিন।</p>
    </section>
    ${bnFaqList("বাংলাদেশ থেকে আন্তর্জাতিক ভ্রমণ পরিকল্পনা: সাধারণ প্রশ্ন", BENGALI_DESTINATION_HUB_FAQS)}`;
}

/** Bengali crawl body for one route — always ends with internal links. */
function buildBengaliBody(
  englishPath: string,
  h1: string,
  description: string
): string {
  if (englishPath === "/bangladesh") {
    return renderToStaticMarkup(React.createElement(BangladeshHubView, { lang: "bn" }));
  }
  if (englishPath === "/") {
    const source = fs.readFileSync(path.join(ROOT_DIR, "index.html"), "utf8");
    const hero = source.match(/<section class="hero-bg pre-hydration-hero"[\s\S]*?<\/section>/)?.[0];
    if (!hero) throw new Error("The source homepage is missing the first-paint hero");
    return `${localizeHomeHero(hero, "bn")}${renderToStaticMarkup(React.createElement(HomeGuideNavigation, { lang: "bn" }))}<article><h2>ভ্রমণ পরিকল্পনার গাইড ও পরবর্তী ধাপ</h2>
      <p>বিশ্বজুড়ে ফ্লাইট খুঁজুন, হোটেল সেবাদাতার লিংক দেখুন এবং আপনার পাসপোর্ট ও যাত্রার স্থান অনুযায়ী শর্ত যাচাই করতে সংশ্লিষ্ট গাইড ব্যবহার করুন। বাংলাদেশভিত্তিক গাইডে ঢাকা থেকে রুট, পাসপোর্টের চেকলিস্ট ও BDT বাজেট ইনপুট বজায় রয়েছে।</p>
      ${renderToStaticMarkup(React.createElement(EvisaHomeSection, { lang: "bn" }))}
      ${renderToStaticMarkup(React.createElement(HomeEditorialCardsSection, { lang: "bn" }))}
      ${bnLinkList("মূল ভ্রমণ পরিকল্পনা", [
        { label: "ঢাকা থেকে ফ্লাইট রুটের গাইড", path: "/flights" },
        { label: "হোটেল ও আবাসনের গাইড", path: "/hotels" },
        { label: "বাংলাদেশি পাসপোর্টের ভিসা চেকলিস্ট", path: "/visa" },
        { label: "গন্তব্যভিত্তিক ভ্রমণ গাইড", path: "/destinations" },
        { label: "বাংলাদেশ থেকে ওমরাহ ও হজের পরিকল্পনা", path: "/umrah" },
        { label: "BDT ইনপুটে ভ্রমণ বাজেট", path: "/costs" },
        { label: "ভ্রমণের টুলস", path: "/tools" },
        { label: "ভ্রমণের অভিজ্ঞতা ও আকর্ষণ", path: "/experiences" },
        { label: "সব ট্রাভেল ও ওমরাহ গাইড", path: "/blog" },
      ])}
      ${injectHomeFaq("<!-- HOME_FAQ -->", "bn")}</article>`;
  }
  const segments = englishPath.split("/").filter(Boolean);
  const [group, id] = segments;
  const parts: string[] = [
    `<h1>${escapeHtml(h1)}</h1>`,
    `<p>${escapeHtml(description)}</p>`,
  ];
  if (englishPath === "/privacy") {
    parts.push(renderToStaticMarkup(React.createElement(EvisaWidgetPrivacyNote, { lang: "bn" })));
  }
  if (englishPath === "/kkday-hotels") {
    // Same direct hotel affiliate CTA as the English page (AFFILIATE_LINKS.kkdayHotels).
    parts.push(
      `<p><a href="${escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS.kkdayHotels))}" target="_blank" rel="noopener noreferrer sponsored">KKday-তে হোটেল খুঁজুন</a></p>`,
      `<p>এটি একটি অ্যাফিলিয়েট লিংক; বুকিংয়ে আমরা কমিশন পেতে পারি, আপনার খরচ বাড়ে না।</p>`,
      `<h2>বুকিংয়ের আগে যা দেখে নিন</h2>`,
      `<ul>
        <li>পাসপোর্টের নামের সঙ্গে বুকিংয়ের নাম হুবহু মিলিয়ে নিন।</li>
        <li>কর ও ফি সহ চূড়ান্ত দাম দেখুন, আলাদা কোনো চার্জ আছে কিনা জেনে নিন।</li>
        <li>বাতিল ও পরিবর্তনের শর্ত (cancellation policy) পড়ুন।</li>
        <li>চেক-ইন ও চেক-আউটের সময় এবং বিমানবন্দর থেকে যাতায়াতের সুবিধা জেনে নিন।</li>
        <li>পরিবার নিয়ে গেলে রুমে সর্বোচ্চ কতজন থাকতে পারেন, তা মিলিয়ে নিন।</li>
      </ul>`,
      `<h2>টাকা ও কার্ড</h2>
      <p>KKday-তে দাম কোন মুদ্রায় দেখাচ্ছে এবং আপনার কার্ডে বিদেশি লেনদেনের চার্জ কত, তা আগে থেকে জেনে রাখুন। বিস্তারিত দেখুন: <a href="/bn/blog/dual-currency-card-endorsement-bangladesh">Dual-Currency Card ও পাসপোর্ট এনডোর্সমেন্ট গাইড</a>।</p>`,
      `<h2>কোথায় থাকবেন</h2>
      <p>এলাকা ঠিক করতে আগে শহরের গাইড দেখুন, তারপর KKday-তে সেই এলাকার দাম মিলিয়ে নিন।</p>`
    );
  }
  const englishPathsIn = (prefix: string, ids: string[]) =>
    ids.map((value) => `${prefix}/${value}`);

  if (group === "blog" && !id) {
    const postPaths = sortBlogsNewestFirst(BLOG_DATA).map((post) => `/blog/${post.slug}`);
    const directory = bnDirectory(
      "সব বাংলা ট্রাভেল গাইড",
      postPaths
    );
    parts.push(
      `<p>এই সূচিতে বাংলাদেশি ভ্রমণকারীদের জন্য ভিসা ও ইমিগ্রেশন, ফ্লাইট, হোটেল, পরিবারের বাজেট, হজ-ওমরাহ, জিয়ারত এবং খাবার নিয়ে বাংলা গাইড আছে। যে বিষয়ে পরিকল্পনা করছেন, সেই গাইডটি খুলে ধাপ, খরচ ও প্রয়োজনীয় নথির বিস্তারিত দেখুন।</p>`
    );
    parts.push(
      `<p>ভিসার শর্ত, ফি ও বুকিংয়ের নিয়ম বদলাতে পারে। টিকিট বা হোটেল চূড়ান্ত করার আগে সংশ্লিষ্ট সরকারি কর্তৃপক্ষ ও সেবাদাতার সর্বশেষ তথ্য মিলিয়ে নিন।</p>`
    );
    if (directory) parts.push(directory);
    return `<article>${parts.join("")}</article>`;
  }

  if (group === "blog" && id) {
    const override = BENGALI_BLOG_OVERRIDES[id];
    if (override) {
      const bnPost = BLOG_DATA.find((post) => post.slug === id);
      const localizedPost = getLocalizedBlogs("bn").find((post) => post.slug === id);
      if (!bnPost || !localizedPost) throw new Error(`Missing Bengali article data for ${id}`);
      // Replace the generic SEO-description opening with the full shared header.
      parts.length = 0;
      parts.push(renderToStaticMarkup(React.createElement(BlogArticleHeader, {
        post: localizedPost, canonicalPost: bnPost, locale: "bn", coverImage: getBlogCoverImage(id),
      })));
      const bnFig = bnPost?.inlineFigure;
      const bnFigureHtml = bnFig
        ? (() => {
            const dims = getResponsiveImageDimensions(bnFig.imageSrc);
            return `<figure><img src="${escapeHtml(dims.src)}" srcset="${escapeHtml(
              buildResponsiveSrcSet(dims.src, "webp")
            )}" sizes="(max-width: 767px) 100vw, 840px" width="${dims.width}" height="${dims.height}" loading="lazy" alt="${escapeHtml(bnFig.altBn)}"><figcaption>${escapeHtml(bnFig.captionBn)}</figcaption></figure>`;
          })()
        : undefined;
      parts.push(
        bnParagraphs(
          override.content,
          bnFigureHtml,
          id,
          (override.references || bnPost?.references)?.length ?? 0
        )
      );
      parts.push(
        renderArticleReferencesHtml(
          override.references || bnPost?.references,
          "bn",
          bnPost?.updatedAt
        )
      );
      parts.push(
        id === "kathmandu-to-coxs-bazar-flights-route-status-booking"
          ? renderCoxsBazarAuthorBioHtml("bn")
          : renderAuthorBioHtml(getAuthorProfile(bnPost?.author), "bn")
      );
      parts.push(renderBlogLuggagePlacementHtml(id, "bn"));
      parts.push(renderToStaticMarkup(React.createElement(EvisaBlogContextLink, { slug: id, lang: "bn" })));
      const refPlacementBn = TRAVELPAYOUTS_REFERRAL_BLOG_PLACEMENTS[id];
      if (refPlacementBn) {
        // Same SubID as the English sibling: the report should tell us which PAGE
        // produced a signup, not which language the visitor happened to read.
        const referralUrlBn = escapeHtml(buildTravelpayoutsReferralUrl(id));
        parts.push(
          bnSection(
            refPlacementBn.headlineBn,
            `<p>${escapeHtml(refPlacementBn.bodyBeforeAnchorBn)}<a href="${referralUrlBn}" target="_blank" rel="noopener noreferrer sponsored">${escapeHtml(refPlacementBn.anchorTextBn)}</a>${escapeHtml(refPlacementBn.bodyAfterAnchorBn)} <a href="${referralUrlBn}" target="_blank" rel="noopener noreferrer sponsored">${escapeHtml(refPlacementBn.buttonLabelBn)}</a>.</p><p><em>${escapeHtml(refPlacementBn.disclosureBn)}</em></p>`
          )
        );
      }
      const multiPlacementBn = MULTI_PARTNER_BLOG_PLACEMENTS[id];
      if (multiPlacementBn) {
        // Mirror the English renderer: the Bengali static page must carry the
        // same partner next step as /blog/<slug>, using the placement's own
        // Bengali copy (the React callout already renders it after hydration;
        // without this block the crawlable BN page silently had none).
        const multiRawBn =
          multiPlacementBn.primaryPartner === "goCity"
            ? goCityPlacementUrl(`blogcallout_${id}_primary`)
            : resolveBookingCtaUrl(multiPlacementBn.primaryPartner, { slug: id, locale: "bn" });
        const multiUrlBn = escapeHtml(multiRawBn);
        const multiAttrsBn = isSameOriginCtaHref(multiRawBn)
          ? ""
          : ' target="_blank" rel="noopener noreferrer sponsored"';
        const multiSecondaryBn =
          multiPlacementBn.secondaryPartner && multiPlacementBn.secondaryButtonBn
            ? ` · <a href="${escapeHtml(
                multiPlacementBn.secondaryPartner === "goCity"
                  ? goCityPlacementUrl(`blogcallout_${id}_secondary`)
                  : resolvePartnerUrl(AFFILIATE_LINKS[multiPlacementBn.secondaryPartner])
              )}" target="_blank" rel="noopener noreferrer sponsored">${escapeHtml(multiPlacementBn.secondaryButtonBn)}</a>`
            : "";
        parts.push(
          bnSection(
            multiPlacementBn.headlineBn,
            `<p>${escapeHtml(multiPlacementBn.bodyBeforeAnchorBn)}<a href="${multiUrlBn}"${multiAttrsBn}>${escapeHtml(multiPlacementBn.anchorTextBn)}</a>${escapeHtml(multiPlacementBn.bodyAfterAnchorBn)} <a href="${multiUrlBn}"${multiAttrsBn}>${escapeHtml(multiPlacementBn.primaryButtonBn)}</a>${multiSecondaryBn}.</p>`
          )
        );
      }
      {
        // Same matched next step as the English static page, from the Bengali
        // override's affiliateCTA (falling back to the English CTA exactly as
        // getLocalizedBlogs does) and rendered by the same shared helper.
        const blogCtaBn =
          override.affiliateCTA !== undefined ? override.affiliateCTA : bnPost?.affiliateCTA;
        const blogCtaHtmlBn = renderBlogAffiliateCtaHtml(blogCtaBn || undefined, "bn", id);
        if (blogCtaHtmlBn) parts.push(blogCtaHtmlBn);
      }
      const klookHotelPlacementBn = KLOOK_HOTEL_BLOG_PLACEMENTS[id];
      if (
        klookHotelPlacementBn &&
        AFFILIATE_OFFER_REGISTRY.klook.status === "active" &&
        AFFILIATE_OFFER_REGISTRY.klookHotels.status === "active"
      ) {
        parts.push(
          bnSection(
            klookHotelPlacementBn.headlineBn,
            `<p>${escapeHtml(klookHotelPlacementBn.bodyBn)}</p>` +
              `<p><a href="${escapeHtml(withSubId(resolvePartnerUrl(AFFILIATE_LINKS.klookHotels), `klook_blogcallout_${id}`))}" data-affiliate-placement="${escapeHtml(getBlogHotelAffiliatePlacement(id))}" target="_blank" rel="noopener noreferrer sponsored">${escapeHtml(klookHotelPlacementBn.buttonBn)}</a></p>` +
              `<p><em>${escapeHtml(KLOOK_HOTEL_COMMISSION_NOTE.bn)}</em></p>`
          )
        );
      }
      if (id === "kathmandu-to-coxs-bazar-flights-route-status-booking") {
        parts.push(renderCoxsBazarBookingCtaHtml("bn"));
      }
      // Same panel, same position as the English page and the React view.
      {
        const journeyHelpHtmlBn = renderJourneyHelpHtml(
          localizedPost?.journeyStage,
          true,
          id
        );
        if (journeyHelpHtmlBn) parts.push(journeyHelpHtmlBn);
      }
      {
        const aeoPanelHtmlBn = renderBlogAeoPanelHtml(localizedPost, "bn");
        if (aeoPanelHtmlBn) parts.push(aeoPanelHtmlBn);
      }
      parts.push(renderBlogReadingSectionsHtml(localizedPost, "bn"));
      parts.push(renderToStaticMarkup(React.createElement(EvisaBlogBanner, { slug: id, lang: "bn" })));
    }
    return `<article>${parts.join("")}</article>`;
  }

  if (group === "flights") {
    if (id) {
      const route = getLocalizedFlights("bn").find((item) => item.id === id);
      if (route) {
        parts.push(
          bnFactList([
            { label: "যাত্রার সময়", value: route.flightDuration || route.duration },
            { label: "এয়ারলাইন্স", value: route.airlines.join(", ") },
            { label: "ভাড়া যাচাই", value: "আপনার তারিখের লাইভ ভাড়া তুলনা করুন" },
            { label: "বুকিংয়ের উপযুক্ত সময়", value: route.bestTimeToBook },
            { label: "ভিসা প্রয়োজন", value: route.visaRequirement },
          ])
        );
        parts.push(
          bnLinkList(
            "এই ট্রিপের বাকি পরিকল্পনা",
            [{ label: "ভিসা গাইড", path: FLIGHT_ROUTES[route.id].visaPath }, { label: "থাকার গাইড", path: FLIGHT_ROUTES[route.id].hotelPath }]
          )
        );
        if (route.id === "dhaka-los-angeles") parts.push(`<p><a href="https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html">US visitor visa-এর সরকারি নির্দেশনা</a></p>`);
        const localizedRouteFaqs = getLocalizedFlightFaqs(route.id);
        if (localizedRouteFaqs?.length) {
          parts.push(bnFaqList("এই রুট সম্পর্কে সাধারণ প্রশ্ন", localizedRouteFaqs));
        }
      }
      const guidance = bnGuidanceFor(group);
      if (guidance.length) {
        parts.push(
          bnSection(
            "ব্যবহারিক পরামর্শ",
            guidance.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")
          )
        );
      }


    } else {
      const seenPairs = new Set<string>();
      const hubRoutes = getLocalizedFlights("bn").filter((route) => {
        const key = [route.from, route.to]
          .map((part) => part.split(" (")[0])
          .sort()
          .join("|");
        if (seenPairs.has(key)) return false;
        seenPairs.add(key);
        return true;
      });
      const nonstopRoutes = hubRoutes.filter(isNonstopRoute);
      const nonstopItems = nonstopRoutes
        .map(
          (route) =>
            `<li><a href="/bn/flights/${escapeHtml(route.id)}">${escapeHtml(route.from.split(" (")[0])} → ${escapeHtml(route.to.split(" (")[0])}</a> — আপনার তারিখের সময়সূচি যাচাই করুন</li>`
        )
        .join("");
      parts.push(
        bnDirectory(
          "সব ফ্লাইট রুট গাইড",
          englishPathsIn("/flights", FLIGHTS_DATA.map((route) => route.id))
        ),
        `<p>নির্দিষ্ট ভাড়া এখানে প্রকাশ করা হয় না: তারিখ, আসন, ব্যাগেজ ও টিকিটের শর্ত অনুযায়ী দাম বদলায়। রুট গাইডে যাত্রার সময় ও এয়ারলাইন্স দেখে নিন, তারপর নিজের তারিখের লাইভ মোট ভাড়া তুলনা করুন।</p>`,
        bnSection(
          "ঢাকা (DAC) থেকে সরাসরি বিকল্প",
          `<p>নিচের রুটে সরাসরি বিকল্প থাকতে পারে। সময়সূচি ও পরিচালনাকারী এয়ারলাইন তারিখ অনুযায়ী বদলায়; বুকিংয়ের আগে যাচাই করুন।</p>` +
            (nonstopItems ? `<ul>${nonstopItems}</ul>` : "") +
            `<h3>সৌদি আরব (ওমরাহ ও হজ)</h3><p>জেদ্দা ও মদিনার বর্তমান সরাসরি ফ্লাইট যাচাই করুন। <a href="/bn/blog/dhaka-to-jeddah-madinah-open-jaw-flight-strategy-biman-saudia">ওপেন-জ টিকিট গাইড</a> এবং <a href="/bn/umrah">DIY ওমরাহ প্ল্যানার</a> দেখুন।</p>` +
            `<h3>যেসব রুটে সংযোগ যাচাই করবেন</h3><p>আমেরিকা, কানাডা ও ইউরোপের অনেক গন্তব্যে সাধারণত সংযোগ লাগে, প্রায়ই উপসাগরীয় হাব হয়ে। দীর্ঘ-দূরত্বের পরিকল্পনার জন্য <a href="/bn/flights/dhaka-los-angeles">ঢাকা থেকে লস অ্যাঞ্জেলেস</a> গাইড দেখুন।</p>`
        ),
        bnSection(
          "বাংলাদেশ থেকে আন্তর্জাতিক ফ্লাইট কীভাবে তুলনা করবেন",
          `<p>সম্ভব হলে নমনীয় তারিখ নিয়ে শুরু করুন, তারপর একই যাত্রীসংখ্যা ও ব্যাগেজ ভাতা রেখে সরাসরি ও সংযোগী বিকল্প মিলিয়ে দেখুন। কম দেখানো ভাড়ায় চেকড ব্যাগেজ, সিট সিলেকশন বা পেমেন্ট ফি বাদ থাকতে পারে, আর সংযোগে ট্রানজিট আনুষ্ঠানিকতা ও বেশি সময় যোগ হয়। প্রতিটি সেগমেন্ট এক টিকিটে আছে কি না, সংযোগ হাতছাড়া হলে কী হবে এবং ভাড়ায় পরিবর্তন অনুমোদিত কি না—এগুলো যাচাই করুন।</p>` +
            `<p>গাইডে দেওয়া যাত্রার সময় ও বুকিং উইন্ডো নির্দেশক; বর্তমান সময়সূচির সঙ্গে মিলিয়ে নিন। ঈদ, স্কুল ছুটি বা শীতের মৌসুমে নির্দিষ্ট ছাড়ের সময় ধরে না নিয়ে আগে ও পরে দুবার দাম দেখুন। ঢাকার বাইরে থেকে এলে আলাদা দেশীয় ফ্লাইটের সংযোগের জন্য যথেষ্ট সময় রাখুন এবং দেরি হলে কী হবে জেনে নিন।</p>`
        ),
        bnLinkList("ভ্রমণের বাকি পরিকল্পনা", [
          { label: "ভিসার চেকলিস্ট ও সরকারি পোর্টাল", path: "/visa" },
          { label: "ট্রিপ কস্ট এস্টিমেটর ও গন্তব্যের বাজেট", path: "/costs" },
          { label: "হোটেল এলাকা ও বুকিং যাচাই", path: "/hotels" },
          { label: "ওমরাহ পরিকল্পনা ও নুসুক ধাপ", path: "/umrah" },
          { label: "ব্যবহারিক ভ্রমণ গাইড", path: "/blog" },
        ]),
        bnFaqList("ফ্লাইট বুকিং নিয়ে প্রশ্ন", BN_LANDING_FLIGHT_FAQS)
      );
    }
    return `<article>${parts.join("")}</article>`;
  }

  if (group === "hotels") {
    if (id) {
      const hotel = getLocalizedHotels("bn").find((item) => item.id === id);
      if (hotel) {
        parts.push(
          bnFactList([{ label: "শহর", value: hotel.city }, { label: "দেশ", value: hotel.country }])
        );
        const areas = hotel.neighborhoods
          .map((area) => `<li><strong>${escapeHtml(area.name)}:</strong> ${escapeHtml(area.description)} (${escapeHtml(area.vibe)})</li>`)
          .join("");
        if (areas) parts.push(`<section id="hotel-neighborhoods"><h2>কোন এলাকাগুলো তুলনা করবেন</h2><ul>${areas}</ul></section>`);
        const checks = hotel.keyFacts
          .map((fact) => `<li><strong>${escapeHtml(fact.label)}:</strong> ${escapeHtml(fact.value)}</li>`)
          .join("");
        if (checks) parts.push(`<section id="hotel-curated-stays"><h2>বুকিংয়ের আগে যাচাই করুন</h2><ul>${checks}</ul></section>`);
        parts.push(renderKlookHotelSpotlight(hotel.city, hotel.id, "bn"));
        parts.push(
          bnLinkList(
            "এই ট্রিপের বাকি পরিকল্পনা",
            bnCountryCrossLinks(hotel.country, englishPath)
          )
        );
      }
      const guidance = bnGuidanceFor(group);
      if (guidance.length) {
        parts.push(
          bnSection(
            "ব্যবহারিক পরামর্শ",
            guidance.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")
          )
        );
      }

    } else {
      parts.push(
        `<section><h2>গন্তব্য অনুযায়ী হোটেল এলাকা গাইড</h2>${renderHotelGuideDirectoryCards("bn")}</section>`,
        `<section><h2>বুকিংয়ের আগে যা যাচাই করবেন</h2><p>একই তারিখ, অতিথিসংখ্যা ও রুমের ধরন ধরে মোট দাম তুলনা করুন। ঠিকানা, চেক-ইনের সময়, বিছানার ব্যবস্থা, খাবার, কর ও চার্জ, পেমেন্ট এবং বাতিল ও ফেরতের শর্ত নিশ্চিত করুন। মানচিত্রে যাতায়াতের রুট দেখুন; শিশু, লাগেজ বা চলাচলের বিশেষ প্রয়োজন থাকলে সরাসরি হোটেলের সঙ্গে মিলিয়ে নিন।</p></section>`,
        bnLinkList("ভ্রমণের বাকি পরিকল্পনা", [{ label: "গন্তব্য গাইড", path: "/destinations" }, { label: "ফ্লাইট রুট", path: "/flights" }, { label: "ভিসা গাইড", path: "/visa" }, { label: "ভ্রমণ খরচ", path: "/costs" }]),
        bnFaqList("হোটেল বুকিং নিয়ে সাধারণ প্রশ্ন", BN_LANDING_HOTEL_FAQS)
      );
    }
    if (id) {
      // Static jump nav, mirroring the English hotel guides: the React
      // GuideJumpNav only exists after hydration. Keep only anchors whose
      // target id is present in the assembled body.
      const bnJoined = parts.join("");
      const bnJumpLinks = [
        { id: "hotel-neighborhoods", label: "এলাকা বেছে নিন" },
        { id: "hotel-curated-stays", label: "হোটেল এলাকা ও বুকিং যাচাই করুন" },
        { id: "hotel-klook-check", label: "Klook হোটেল তালিকা দেখুন" },
      ].filter((link) => bnJoined.includes(`id="${link.id}"`));
      if (bnJumpLinks.length) {
        parts.splice(
          2,
          0,
          `<nav aria-label="এই গাইডের অংশসমূহ"><ul>${bnJumpLinks
            .map((link) => `<li><a href="#${link.id}">${escapeHtml(link.label)}</a></li>`)
            .join("")}</ul></nav>`
        );
      }
    }
    return `<article>${parts.join("")}</article>`;
  }

  if (group === "visa") {
    if (id) {
      const visa = getLocalizedVisas("bn").find((item) => item.id === id);
      if (visa) {
        parts.push(`<p><a href="/bn/visa">সব ভিসা গাইড</a></p>`);
        if (id === "saudi-arabia-visa") parts.push(`<p>ওমরাহ পরিকল্পনার বিস্তারিত <a href="/bn/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost">ওমরাহ ভিসা গাইডে</a> দেখুন।</p>`);
        parts.push(renderVisaDeadlineHtml(visa));
        parts.push(
          bnFactList([
            { label: "ভিসার ধরন", value: visa.requirementType },
            { label: "আনুমানিক খরচ", value: visa.costBdt },
            { label: "প্রসেসিং সময়", value: visa.processingTime },
          ])
        );
        const contentLang = (text: string) => /[\u0980-\u09ff]/.test(text) ? "bn" : "en";
        parts.push(`<section id="visa-key-facts"><h2>এক নজরে ভিসার তথ্য</h2><ul>${visa.keyFacts.map((fact) => `<li lang="${contentLang(fact.label + fact.value)}"><strong>${escapeHtml(fact.label)}:</strong> ${escapeHtml(fact.value)}</li>`).join("")}</ul></section>`);
        parts.push(`<section id="visa-steps"><h2>আবেদনের ধাপ</h2><ol>${visa.stepByStep.map((step) => `<li lang="${contentLang(step)}">${escapeHtml(step)}</li>`).join("")}</ol></section>`);
        parts.push(`<section id="visa-documents"><h2>ডকুমেন্ট চেকলিস্ট</h2>${visa.documentChecklist.map((group) => `<section><h3 lang="${contentLang(group.category)}">${escapeHtml(group.category)}</h3><ul>${group.items.map((item) => `<li lang="${contentLang(item)}">${escapeHtml(item)}</li>`).join("")}</ul></section>`).join("")}</section>`);
        parts.push(renderEvisaVisaBlockHtml(visa.id, "bn"));
        if (visa.id === "dubai-visa") parts.push(`<section id="visa-long-term-residence"><h2>কাজ নয়, বসবাস: দীর্ঘমেয়াদি UAE রেসিডেন্স</h2><p>এই পাতাটি ভ্রমণের উদ্দেশ্যে প্রবেশের নিয়ম ব্যাখ্যা করে। দেশে বসবাসের ইচ্ছা থাকলে নিচের গাইডগুলো আপনার পরিস্থিতির সঙ্গে মিলিয়ে দেখুন।</p><ul><li><a href="/bn/blog/uae-green-visa-freelancers-bangladesh-2027">গ্রিন ভিসা: দক্ষ কর্মী, ফ্রিল্যান্সার ও বিনিয়োগকারীদের জন্য ৫ বছরের রেসিডেন্স</a></li><li><a href="/bn/blog/uae-jobseeker-retirement-visa-bangladesh-2027">অবসরকালীন রেসিডেন্স, এবং চাকরি খুঁজতে আসা বাংলাদেশিদের কী জানা দরকার</a></li><li><a href="/bn/blog/uae-blue-visa-bangladesh-2027">ব্লু ভিসা: পরিবেশ ও টেকসই উন্নয়নে অবদান রাখাদের ১০ বছরের রেসিডেন্স</a></li><li><a href="/bn/blog/uae-golden-visa-bangladesh-guide-2026">গোল্ডেন ভিসা: বিনিয়োগকারী, উদ্যোক্তা ও প্রতিভাজনদের জন্য দীর্ঘমেয়াদি রেসিডেন্স</a></li></ul><p>এই পথগুলোর কোনোটি এই পাতার পর্যটন ভিসা প্রক্রিয়ায় আবেদন করা যায় না।</p></section>`);
        parts.push(`<section id="official-visa-sources"><h2>বর্তমান নিয়ম যাচাইয়ের সরকারি সূত্র</h2><ul>${(VISA_OFFICIAL_SOURCES[visa.id] ?? []).map((source) => `<li><a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer" lang="en">${escapeHtml(source.label)}</a></li>`).join("")}</ul></section>`);
        parts.push(
          bnLinkList(
            "এই ট্রিপের বাকি পরিকল্পনা",
            bnCountryCrossLinks(visa.country, englishPath)
          )
        );
      }
      const localizedVisaFaqs = getLocalizedVisaFaqs(id);
      if (localizedVisaFaqs?.length) {
        parts.push(bnFaqList("ভিসা সম্পর্কে সাধারণ প্রশ্ন", localizedVisaFaqs));
      }
      const guidance = bnGuidanceFor(group);
      if (guidance.length) {
        parts.push(
          bnSection(
            "ব্যবহারিক পরামর্শ",
            guidance.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")
          )
        );
      }

    } else {
      parts.push(
        `<section><h2>দেশ অনুযায়ী ভিসা গাইড</h2>${renderToStaticMarkup(React.createElement(VisaDirectoryCards, { guides: getLocalizedVisas("bn"), isBn: true }))}</section>`,
        renderEvisaBannerHtml("horizontal", undefined, "bn"),
        `<section><h2>আবেদনের আগে সরকারি নিয়ম দেখুন</h2><p>ভ্রমণের উদ্দেশ্য ও পাসপোর্ট অনুযায়ী ভিসার ধরন বেছে নিন। সরকারি পোর্টাল বা দূতাবাসে বর্তমান নথি, ফি, পেমেন্ট ও প্রসেসিং নির্দেশনা যাচাই করুন। অনুমোদন নিশ্চিত নয়; অফেরতযোগ্য বুকিংয়ের আগে শর্ত বুঝে নিন।</p><p><a href="/bn/visa-free-countries">বাংলাদেশি পাসপোর্টে ভিসা ছাড়া প্রবেশের গাইড</a></p></section>`,
        bnFaqList("ভিসা নিয়ে সাধারণ প্রশ্ন", BN_LANDING_VISA_FAQS),
        bnLinkList("ভ্রমণের বাকি পরিকল্পনা", [{ label: "গন্তব্য গাইড", path: "/destinations" }, { label: "ফ্লাইট রুট", path: "/flights" }, { label: "হোটেল গাইড", path: "/hotels" }, { label: "ভ্রমণ খরচ", path: "/costs" }])
      );
    }
    return `<article>${parts.join("")}</article>`;
  }

  if (group === "costs") {
    const costs = getLocalizedCosts("bn");
    const cost = costs.find((item) => item.id === id);
    return cost
      ? renderToStaticMarkup(React.createElement(CostPlanningGuide, { cost, isBn: true }))
      : renderToStaticMarkup(React.createElement(CostPlanningHub, { costs, isBn: true }));
  }

  if (group === "destinations") {
    if (id) {
      const destination = getLocalizedDestinations("bn").find((item) => item.id === id);
      if (destination) {
        // Cross-links match on the English country string, which is what the
        // flights/hotels/visa/costs datasets use. Bengali country names such as
        // "সংযুক্ত আরব আমিরাত" would match nothing and silently drop the links.
        const englishCountry =
          DESTINATIONS_DATA.find((entry) => entry.id === id)?.country ??
          destination.country;

        const days = destination.itinerary
          .map(
            (day) =>
              `<li><strong>দিন ${bnDigits(day.day)} — ${escapeHtml(day.title)}:</strong> ${day.activities.map(escapeHtml).join("; ")}</li>`
          )
          .join("");
        if (days) {
          parts.push(
            bnSection(
              `${bnDigits(destination.itinerary.length)} দিনের রুট পরিকল্পনা`,
              `<ol>${days}</ol>`
            )
          );
        }

        const transport = destination.localTransport
          .filter((option) => option && option.trim())
          .map((option) => `<li>${escapeHtml(option)}</li>`)
          .join("");
        if (transport) {
          parts.push(bnSection("স্থানীয় যাতায়াত", `<ul>${transport}</ul>`));
        }

        parts.push(
          bnSection(
            "বাজেট পরিকল্পনার নোট",
            `<p>${escapeHtml(destination.budgetBdt)}। আন্তর্জাতিক বিমানভাড়া ও সাম্প্রতিক ভিসা নিয়ম আলাদাভাবে মিলিয়ে নিন।</p>`
          )
        );
        parts.push(renderDestinationOfficialSources(id, "bn"));
        parts.push(renderToStaticMarkup(React.createElement(EvisaDestinationPlacement, { guideId: id, lang: "bn" })));

        parts.push(
          bnSection(
            `${escapeHtml(destination.country)} সম্পর্কে জরুরি তথ্য`,
            bnFactList(destination.keyFacts)
          )
        );

        parts.push(
          bnFaqList(
            `${escapeHtml(destination.country)} ভ্রমণ নিয়ে সাধারণ প্রশ্ন`,
            destination.faqs
          )
        );

        parts.push(
          bnLinkList(
            "এই ট্রিপের বাকি পরিকল্পনা",
            bnCountryCrossLinks(englishCountry, englishPath)
          )
        );
        parts.push(renderDestinationRelatedBlogSection(id, "bn"));
        parts.push(renderDestinationPartnerSection(id, "bn"));
        if (id === "london-guide") {
          parts.push(
            bnSection(
              "লন্ডনের আকর্ষণ ও কার্যক্রম",
              '<p><a href="/bn/experiences/europe?city=london">লন্ডনের কার্যক্রম ও অভিজ্ঞতা দেখুন</a></p>'
            )
          );
        } else if (id === "italy-guide") {
          parts.push(
            bnSection(
              "ইতালির আকর্ষণ ও কার্যক্রম",
              '<p><a href="/bn/experiences/europe?city=rome-italy">ইতালির কার্যক্রম ও অভিজ্ঞতা দেখুন</a></p>'
            )
          );
        } else if (id === "paris-guide") {
          parts.push(
            bnSection(
              "প্যারিসের আকর্ষণ ও কার্যক্রম",
              '<p><a href="/bn/experiences/europe?city=paris">প্যারিসের কার্যক্রম ও অভিজ্ঞতা দেখুন</a></p>'
            )
          );
        } else if (id === "new-york-guide") {
          parts.push(
            bnSection(
              "নিউ ইয়র্ক সিটির আকর্ষণ ও কার্যক্রম",
              '<p><a href="/bn/experiences/europe?city=new-york">নিউ ইয়র্ক সিটির কার্যক্রম ও অভিজ্ঞতা দেখুন</a></p>'
            )
          );
        }
      }
    } else {
      parts.push(bnDestinationsHubBody());
    }
    return `<article>${parts.join("")}</article>`;
  }

  if (group === "umrah") {
    parts.push(renderToStaticMarkup(React.createElement(UmrahBudgetCalculator, { isBn: true })));
    parts.push(
      bnFaqList("উমরাহ ও হজ: সাধারণ প্রশ্ন", getLocalizedHajjFaqs("bn"))
    );
    parts.push(
      bnLinkList("সম্পর্কিত গাইড", [
        { label: "ধাপে ধাপে DIY ওমরাহ ও BDT বাজেট গাইড", path: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost" },
        { label: "Nusuk অ্যাপ, Saudi Visa Bio ও Rawdah পারমিট গাইড", path: "/blog/nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit" },
        { label: "মক্কা-মদিনা হোটেল জোন ও Haramain ট্রেন গাইড", path: "/blog/makkah-madinah-hotel-zones-haramain-train-guide-bangladesh" },
        { label: "বাংলাদেশ থেকে হজ নিবন্ধন ও প্যাকেজ গাইড", path: "/blog/hajj-registration-bangladesh-government-vs-private-package-cost" },
        { label: "তাওয়াফ ও সাঈ: এক চক্কর কোথায় শুরু, কোথায় শেষ", path: "/blog/tawaf-sai-seven-circuits-step-by-step-guide" },
        { label: "ঢাকা বিমানবন্দরে না মিকাতে ইহরাম", path: "/blog/wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules" },
        { label: "হজ্জ ও ওমরাহর আবাসন: কোথায় ঘুমাবেন তা কীভাবে ঠিক করবেন", path: "/blog/hajj-umrah-accommodation-guide-makkah-madinah" },
        { label: "মক্কার হোটেল সেক্টর: আবরাজ আল-বাইত, জাবাল ওমর নাকি শাটল জোন", path: "/blog/makkah-hotel-sectors-abraj-al-bait-jabal-omar" },
        { label: "মদিনায় কোথায় থাকবেন: মারকাজিয়ার পাশ ও আপনার গেট", path: "/blog/where-to-stay-madinah-markazia-gate-guide" },
        { label: "মক্কার বাজেট শাটল হোটেল: নামাজের সময়ে শাটল কীভাবে কাজ করে", path: "/blog/makkah-budget-shuttle-hotels-prayer-timing" },
        { label: "মক্কা থেকে মদিনা: হারামাইন ট্রেন, ভিআইপি বাস নাকি প্রাইভেট ভ্যান", path: "/blog/makkah-to-madinah-haramain-train-vs-bus-taxi" },
        { label: "পরিবার ও বয়স্কদের হোটেল: গ্রাউন্ড অ্যাক্সেস ও আসল কোয়াড রুম", path: "/blog/family-elderly-umrah-hotels-ground-access" },
        { label: "মক্কার হাঁটার সময়: ম্যাপের দূরত্ব যেটা বলে না", path: "/blog/makkah-hotel-walking-time-vs-map-distance" },
      ])
    );
    return `<article>${parts.join("")}</article>`;
  }

  // The visa-free pillar has its own hand-written Bengali body, because it is
  // the site's strongest link magnet and its Bengali page was the worst ratio
  // on the site: 1,755 English crawlable words against 55. Every field comes
  // from the `bn` twin held next to the English original in
  // src/data/visaFreeData.ts, so the two languages cannot drift apart.
  if (englishPath === "/visa-free-countries") {
    const bnEntryCard = (
      entry: (typeof USABLE_NOW)[number] | (typeof COMMONLY_MISREAD)[number],
      withSource = false
    ) =>
      `<section><h3>${escapeHtml(entry.bn.country)}</h3>` +
      `<p><strong>${escapeHtml(entry.bn.entry)}</strong> — ${escapeHtml(
        entry.bn.cost
      )}, ${escapeHtml(entry.bn.maxStay)}।</p>` +
      `<p>${escapeHtml(entry.bn.note)}</p>` +
      (entry.bn.caveat ? `<p>${escapeHtml(entry.bn.caveat)}</p>` : "") +
      (withSource ? `<p><small>সূত্র: ${escapeHtml(entry.bn.source)}</small></p>` : "") +
      `</section>`;

    const bnTableRows = [...USABLE_NOW, ...COMMONLY_MISREAD];
    const bnDestinationTable = () =>
      `<div class="overflow-x-auto"><table>` +
      `<caption class="sr-only">বাংলাদেশি পাসপোর্টে প্রবেশের নিয়ম, গন্তব্য অনুযায়ী</caption>` +
      `<thead><tr><th scope="col">দেশ</th><th scope="col">প্রবেশের ধরন</th><th scope="col">সর্বোচ্চ অবস্থান</th><th scope="col">খরচ</th><th scope="col">ঢাকা থেকে</th><th scope="col">সূত্র</th></tr></thead>` +
      `<tbody>${bnTableRows
        .map(
          (entry) =>
            `<tr><th scope="row">${escapeHtml(entry.bn.country)}</th><td>${escapeHtml(entry.bn.entry)}</td><td>${escapeHtml(entry.bn.maxStay)}</td><td>${escapeHtml(entry.bn.cost)}</td><td>${escapeHtml(entry.bn.reach)}</td><td>${escapeHtml(entry.bn.source)}</td></tr>`
        )
        .join("\n")}</tbody></table></div>`;

    const bnCountTable = () =>
      `<div class="overflow-x-auto"><table>` +
      `<caption class="sr-only">একই প্রশ্নে প্রকাশিত ভিন্ন সংখ্যা এবং তার কারণ</caption>` +
      `<thead><tr><th scope="col">প্রকাশিত সংখ্যা</th><th scope="col">কী গোনা হয়</th><th scope="col">কেন আলাদা</th></tr></thead>` +
      `<tbody>${VISA_COUNT_RECONCILIATION.map(
        (row) =>
          `<tr><th scope="row">${escapeHtml(row.figureBn)}</th><td>${escapeHtml(row.countsBn)}</td><td>${escapeHtml(row.whyBn)}</td></tr>`
      ).join("\n")}</tbody></table></div>`;

    parts.push(
      bnSection(
        "সংক্ষিপ্ত উত্তর",
        `<p>ঢাকা থেকে সরাসরি, আগে কিছু না করে যাওয়া যায় মাত্র তিনটি গন্তব্যে — নেপাল ও মালদ্বীপে ফ্রি ভিসা অন অ্যারাইভালে, আর শ্রীলংকায় উড়ার আগেই অনুমোদিত অনলাইন ETA-তে (ফি সরকারি পোর্টালে আবেদনের সময় দেখানো হয়)। বাকি যে তালিকাটি সব জায়গায় দেখা যায় — ক্যারিবিয়ান ও প্রশান্ত মহাসাগরের দ্বীপরাষ্ট্র — সেগুলো সত্যিই ভিসা-মুক্ত, কিন্তু সেখানে পৌঁছাতে এমন দেশ দিয়ে ট্রানজিট করতে হয় যার জন্য বাংলাদেশি পাসপোর্টধারীর ভিসা লাগে। তালিকাটি লম্বা; ব্যবহারযোগ্য অংশটি নয়।</p>` +
          `<p>এই পাতাটি বাংলাদেশি পাসপোর্টধারী ভ্রমণার্থীর জন্য, যিনি ঢাকা থেকে যাচ্ছেন। দ্বিতীয় পাসপোর্ট, বৈধ রেসিডেন্স পারমিট বা আমেরিকা, ব্রিটেন, শেনজেন অঞ্চল বা উপসাগরীয় দেশের বৈধ ভিসা থাকলে নিয়ম বদলাতে পারে।</p>`
      )
    );

    parts.push(
      bnSection(
        "ঢাকা থেকে কোন গন্তব্যগুলো সত্যিই ব্যবহার করা যায়?",
        `<p>নিচের সারণিতে তিনটি ব্যবহারযোগ্য গন্তব্য এবং যেগুলো সহজ ভাবা হয় কিন্তু নয় — দুটোই একসঙ্গে আছে। প্রতিটি সারির সূত্র দেওয়া। তিনটিতেই ঢাকা থেকে সরাসরি ফ্লাইট আছে, আর কোনোটিতেই দূতাবাসে যেতে হয় না।</p>` +
          bnDestinationTable() +
          USABLE_NOW.map((entry) => bnEntryCard(entry)).join("\n")
      )
    );

    parts.push(
      bnSection(
        "কেন ভিসা-মুক্ত তালিকার বাকি অংশটি বিভ্রান্তিকর?",
        `<p>এই গন্তব্যগুলোতে আগে থেকে ভিসা লাগে না। কিন্তু ঢাকা থেকে সেখানে পৌঁছাতে প্রায় সবসময় আমেরিকা, ব্রিটেন, ইউরোপ বা উপসাগরীয় দেশ দিয়ে ট্রানজিট করতে হয়, আর ওই ট্রানজিট দেশে ঢুকতে বাংলাদেশি পাসপোর্টধারীর ভিসা লাগে। যে ভিসা-মুক্ত গন্তব্যে বৈধভাবে পৌঁছানোই যায় না, তা কোনো কাজে আসে না।</p>` +
          `<h3>সম্পূর্ণ ভিসা-মুক্ত</h3><p>${REMOTE_VISA_FREE.map((item) =>
            escapeHtml(remoteListLabel(item, true))
          ).join(", ")}।</p>` +
          `<h3>অন-অ্যারাইভাল ভিসা</h3><p>${REMOTE_VOA.map((item) =>
            escapeHtml(remoteListLabel(item, true))
          ).join(", ")}।</p>`
      )
    );

    parts.push(
      bnSection(
        "ভিসা-মুক্ত দেশে পৌঁছাতে ট্রানজিট ভিসা লাগবে কি?",
        `<p>গন্তব্য ভিসা-মুক্ত হওয়া মানে সেখানে পৌঁছানো যাবে — এমনটি নয়। এই তালিকার ক্যারিবিয়ান ও প্রশান্ত মহাসাগরীয় গন্তব্যগুলোতে ঢাকা থেকে যাওয়ার রুটের বেশিরভাগই আমেরিকা, ব্রিটেন, ইউরোপীয় ইউনিয়ন বা উপসাগরীয় দেশ দিয়ে যায় — আর ওই দেশে ঢুকতে বা নামতে বাংলাদেশি পাসপোর্টধারীর ভিসা লাগে। তাই 'ভিসা লাগে না' এই শব্দদ্বয়ে সিদ্ধান্ত নেবেন না: আসল প্রশ্ন হলো সেখানে বৈধভাবে পৌঁছানো যায় কি না।</p>` +
          `<h3>নামলেই সে দেশের প্রবেশের নিয়ম প্রযোজ্য</h3>` +
          `<p>এয়ারপোর্টের ট্রানজিট জোনের নিয়ম আলাদা হতে পারে, কিন্তু যাত্রাপথে কোথাও নামলে সে দেশের পুরো প্রবেশের নিয়মই প্রযোজ্য — ভিসা, অবস্থানের মেয়াদ, সব। ভিসা-মুক্ত গন্তব্যের ক্ষেত্রে সফরটি সফল হবে কি না, তা মূলত ট্রানজিট দেশটিই ঠিক করে।</p>` +
          `<h3>চেকলিস্ট — বুক করার আগে</h3>` +
          `<ol><li>আপনার রুটে কোন কোন দেশে নামছেন তা লিখে ফেলুন। এয়ারলাইনসের সার্চে স্টপওভার আর ট্রানজিট আলাদা জিনিস — দুটো আলাদা করে দেখুন।</li>` +
          `<li>প্রতিটি নামার দেশের ট্রানজিট নিয়ম সেই দেশের নিজস্ব ইমিগ্রেশন কর্তৃপক্ষ বা ঢাকার দূতাবাস থেকে যাচাই করুন।</li>` +
          `<li>শুধু এয়ারসাইডে থাকার নিয়ম (যদি থাকে) আলাদা করে নিন — কিছু দেশে ট্রানজিট ভিসা লাগে, কিছুতে লাগে না।</li>` +
          `<li>ট্রানজিটের অংশটি সমাধান না হওয়া পর্যন্ত গন্তব্যটি বুকযোগ্য হিসেবে মনে করবেন না।</li></ol>`
      )
    );

    parts.push(
      bnSection(
        "একই প্রশ্নে প্রকাশিত সংখ্যাগুলো কেন আলাদা?",
        `<p>একই প্রশ্নের উত্তরে অনলাইনে ১৬, ১৭, ৩৫, ৩৭, ৪৯ ও ৭০ — সবগুলোই দেখা যায়। কোনোটিই নিছক ভুল নয়; প্রতিটি আলাদা প্রশ্নের উত্তর দিচ্ছে। নিচের সারণি দেখায় কোন সংখ্যা কী গোনে, আর কেন সেটি এই পাতার ৩৫ থেকে আলাদা।</p>` +
          bnCountTable() +
          `<p><small>সংখ্যাগুলো ১৫ ডিসেম্বর ২০২৬-এ প্রকাশিত পাতাগুলো থেকে নেওয়া দাবি — যাচাই করা গণনা নয়। এই পাতার নিজের সংখ্যা হেনলি পাসপোর্ট সূচকের জুলাই ২০২৬ সংস্করণ অনুযায়ী ৩৫, আর ঢাকা থেকে বাস্তবে ব্যবহারযোগ্য সংখ্যা তিন।</small></p>`
      )
    );

    parts.push(
      bnSection(
        "কোন দেশগুলো সহজ ভাবা হয়, কিন্তু সহজ নয়?",
        COMMONLY_MISREAD.map((entry) => bnEntryCard(entry, true)).join("\n")
      )
    );

    parts.push(
      bnSection(
        "গন্তব্য যেটিই হোক, সঙ্গে কী রাখা উচিত?",
        `<ul>${ALWAYS_CARRY.map(
          (row) =>
            `<li><strong>${escapeHtml(row.itemBn)}</strong> — ${escapeHtml(
              row.detailBn
            )}</li>`
        ).join("\n")}</ul>`
      )
    );

    parts.push(
      bnFaqList(
        "আরও কী জানতে চান ভ্রমণার্থীরা?",
        VISA_FREE_FAQS.map((faq) => ({
          question: faq.questionBn,
          answer: faq.answerBn,
        }))
      )
    );

    parts.push(
      bnSection(
        "এই তালিকা কীভাবে যাচাই করা হয়েছে",
        `<p>এই পাতার প্রতিটি নিয়ম গন্তব্য দেশের ইমিগ্রেশন কর্তৃপক্ষ, দূতাবাসের নির্দেশনা ও আন্তর্জাতিক পাসপোর্ট সূচকের সঙ্গে মিলিয়ে দেখা হয়েছে। ভিসার নিয়ম প্রায়ই বদলায় এবং আগাম জানানো হয় না, তাই অফেরতযোগ্য কিছু বুক করার আগে গন্তব্য দেশের নিজস্ব ইমিগ্রেশন সাইট বা ঢাকার দূতাবাস থেকে সর্বশেষ শর্তটি যাচাই করে নিন। URAL ভিসার আবেদন প্রক্রিয়া করে না বা ভিসা ইস্যু করে না।</p><p><small>সর্বশেষ যাচাই: <time datetime="${VISA_FREE_LAST_VERIFIED}">${VISA_FREE_LAST_VERIFIED}</time></small></p>`
      )
    );

    parts.push(
      bnLinkList("প্রতিটি গন্তব্যের বিস্তারিত চেকলিস্ট", [
        { label: "নেপাল ভিসা গাইড", path: "/visa/nepal-visa" },
        { label: "মালদ্বীপ ভিসা গাইড", path: "/visa/maldives-visa" },
        { label: "বাংলাদেশি নাগরিকদের জন্য সব ভিসা গাইড", path: "/visa" },
      ])
    );

    return `<article>${parts.join("")}</article>`;
  }

  if (englishPath === "/pre-departure") {
    // Hand-written Bengali body mirroring the English hub's verified facts
    // (FE Circular 33 quota, DAC timings, cabin/Zamzam rules) — never a
    // machine translation, per the BN content policy in bnGuidanceFor.
    parts.push(
      bnSection(
        "ঢাকা বিমানবন্দর (DAC): যা যা মিলিয়ে নিন",
        bnFactList([
          {
            label: "পাসপোর্ট ও কাগজপত্র",
            value:
              "ফেরার তারিখ থেকে অন্তত ৬ মাস মেয়াদের পাসপোর্ট, ছাপানো রিটার্ন টিকিট, হোটেল ভাউচার, বৈধ ভিসা বা ই-ভিসা এবং পেশার প্রমাণ (NOC-সহ আইডি কার্ড, GO, ট্রেড লাইসেন্স বা স্টুডেন্ট আইডি)।",
          },
          {
            label: "রিপোর্টিং সময়",
            value:
              "আন্তর্জাতিক ফ্লাইটের নির্ধারিত সময়ের ৩.৫–৪ ঘণ্টা আগে (টার্মিনাল ১, ২ বা ৩)।",
          },
          {
            label: "ক্যাবিন ব্যাগ ও পাওয়ার ব্যাংক",
            value:
              "হ্যান্ড ক্যারি সর্বোচ্চ ৭ কেজি; তরল, অ্যারোসল ও জেল ১০০ মিলিলিটারের ছোট কনটেইনারে। পাওয়ার ব্যাংক সর্বোচ্চ ২০,০০০ mAh (১০০Wh) এবং স্পেয়ার ব্যাটারি শুধু হ্যান্ড ব্যাগে—চেক-ইন ব্যাগে নয়; mAh ক্ষমতা বডিতে স্পষ্ট লেখা থাকতে হবে।",
          },
          {
            label: "মুদ্রা ও সোনা",
            value:
              "বছরে সর্বোচ্চ USD ১৮,০০০ পর্যন্ত এনডোর্স (FE সার্কুলার ৩৩): ডুয়াল-কারেন্সি কার্ড ও নগদ ডলার। ফেরার সময় ব্যক্তিগত সোনার অলংকার ১০০ গ্রাম ও মোবাইল ফোন সর্বোচ্চ ২টি পর্যন্ত শুল্কমুক্ত (Green Channel)।",
          },
          {
            label: "জামজাম পানি",
            value:
              "ইউমরাহ বা হজ ভিসাসহ যাত্রীরা অফিসিয়াল সিলবন্ধ ৫ লিটারের ১ কার্টন স্ট্যান্ডার্ড চেক-ইন ভাতার বাইরে বিনামূল্যে আনতে পারেন (জেদ্দা/মদিনা থেকে)।",
          },
          {
            label: "ডিজিটাল আরাইভাল কার্ড",
            value:
              "ছাড়ার ৭২ ঘণ্টার মধ্যে মালয়েশিয়া (MDAC), সিঙ্গাপুর (SGAC/MyICA), মালদ্বীপ (IMUGA) ও থাইল্যান্ড (TDAC)-এর ফর্ম পূরণ করুন; উমরাহযাত্রীদের জন্য Saudi Visa Bio ও Nusuk অ্যাপে রেজিস্ট্রেশন প্রয়োজন।",
          },
        ])
      )
    );
    parts.push(
      bnSection(
        "হারানো পাসপোর্ট বা জরুরি অবস্থা",
        `<p>বিদেশে পাসপোর্ট হারালে বা চুরি হলে প্রথমে স্থানীয় পুলিশে জিডি (GD) করান, তারপর নিকটবর্তী বাংলাদেশ দূতাবাস বা হাই কমিশনে (কাঠমান্ডু, ব্যাংকক, কুয়ালালামপুর, সিঙ্গাপুর, মালে, আবুধাবি/দুবাই, রিয়াদ/জেদ্দা) হারানো পাসপোর্টের কপি ও এনআইডি নিয়ে ইমার্জেন্সি ট্রাভেল পারমিট (ট্রাভেল পাস) নিন—এতেই ঢাকা ফেরার ব্যবস্থা হয়।</p>`
      )
    );
    parts.push(
      bnLinkList("প্রস্তুতির টুলস ও সূচি", [
        { label: "এয়ারপোর্ট কোড ডিরেক্টরি (IATA)", path: "/tools/airport-codes" },
        { label: "স্মার্ট প্যাকিং চেকলিস্ট", path: "/tools/packing-checklist" },
        { label: "কারেন্সি কনভার্টার (BDT)", path: "/tools/currency-converter" },
        { label: "ট্রিপ কস্ট এস্টিমেটর", path: "/tools/budget-calculator" },
        { label: "ফ্লাইট-সমস্যার দাবি যাচাই (AirHelp)", path: "/tools/flight-delay-claim" },
        { label: "সম্পূর্ণ সাইট ডিরেক্টরি", path: "/sitemap" },
      ])
    );
    return `<article>${parts.join("")}</article>`;
  }

  if (group === "tools") {
    if (!id || id === "budget-calculator") parts.push(renderToStaticMarkup(React.createElement(TripCostEstimator, { isBn: true })));
    if (id === "currency-converter") parts.push(renderToStaticMarkup(React.createElement(CurrencyConverter, { isBn: true })));
    // Hub and the six /tools/<slug> twins both land here (id is the slug).
    const toolLinks = [
      { label: "কারেন্সি কনভার্টার (BDT থেকে বিদেশি মুদ্রা)", path: "/tools/currency-converter" },
      { label: "ট্রিপ কস্ট এস্টিমেটর", path: "/tools/budget-calculator" },
      { label: "স্মার্ট প্যাকিং চেকলিস্ট", path: "/tools/packing-checklist" },
      { label: "ফ্লাইট-সমস্যার দাবি যাচাই (AirHelp)", path: "/tools/flight-delay-claim" },
      { label: "এয়ারপোর্ট কোড ডিরেক্টরি (IATA)", path: "/tools/airport-codes" },
    ];
    parts.push(
      bnLinkList(id ? "আরও ফ্রি টুল" : "সব ফ্রি ট্রাভেল টুল", toolLinks)
    );
    const guidance = bnGuidanceFor("tools");
    if (guidance.length) {
      parts.push(
        bnSection(
          "কীভাবে ব্যবহার করবেন",
          guidance.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")
        )
      );
    }
    const related: { label: string; path: string }[] =
      id === "airport-codes" || id === "flight-delay-claim"
        ? [{ label: "ঢাকা থেকে আন্তর্জাতিক ফ্লাইট গাইড", path: "/flights" }]
        : id === "currency-converter" || id === "budget-calculator"
          ? [{ label: "দেশভিত্তিক ভ্রমণ খরচ (BDT)", path: "/costs" }]
            : id === "packing-checklist"
              ? [{ label: "প্রি-ডিপার্চার চেকলিস্ট ও ব্যাগেজ নিয়ম", path: "/pre-departure" }]
              : [];
    if (related.length) parts.push(bnLinkList("সম্পর্কিত পরিকল্পনা", related));
    return `<article>${parts.join("")}</article>`;
  }

  if (englishPath === OFFICIAL_RESOURCES_PATH) {
    // Same registry and section order as the English page, Bengali labels.
    return renderOfficialResourcesStaticHtml("bn", h1);
  }

  if (englishPath === GLOSSARY_PATH) {
    // Same terms and order as the English page, Bengali names and definitions.
    return renderGlossaryStaticHtml("bn", h1);
  }

  if (englishPath === "/about") {
    // Same sections, same order and same destinations as the English page —
    // ABOUT_COPY holds both languages, so the Bengali body cannot fall through
    // to the generic article builder and lose most of the page again.
    return renderAboutStaticHtml("bn", h1);
  }

  if (englishPath === PARTNERS_PATH) {
    // Same table, facts and source dates as the English page — PARTNERS_COPY
    // holds both languages.
    return renderPartnersStaticHtml("bn", h1);
  }

  if (englishPath === VISA_ASSISTANCE_PATH) {
    // Same sections, facts and dated snapshot as the English page —
    // VISA_ASSISTANCE_COPY holds both languages.
    return renderVisaAssistanceStaticHtml("bn", h1);
  }

  if (englishPath === "/sitemap") {
    // The Bengali site directory: grouped hub links so the static twin works
    // as an actual index (and survives without JS), not just an intro + 6 hubs.
    parts.push(
      bnLinkList("প্ল্যানিং ও বুকিং", [
        { label: "ফ্লাইট গাইড", path: "/flights" },
        { label: "হোটেল গাইড", path: "/hotels" },
        { label: "ভিসা গাইড", path: "/visa" },
        { label: "ভ্রমণ খরচ (BDT)", path: "/costs" },
        { label: "গন্তব্য ও ইটিনারারি", path: "/destinations" },
        { label: "উমরাহ প্ল্যানার", path: "/umrah" },
      ])
    );
    parts.push(
      bnLinkList("ফ্রি টুলস ও প্রি-ডিপার্চার", [
        { label: "ট্রাভেল টুলস হাব", path: "/tools" },
        { label: "কারেন্সি কনভার্টার (BDT)", path: "/tools/currency-converter" },
        { label: "ট্রিপ কস্ট এস্টিমেটর", path: "/tools/budget-calculator" },
        { label: "স্মার্ট প্যাকিং চেকলিস্ট", path: "/tools/packing-checklist" },
        { label: "ফ্লাইট-সমস্যার দাবি যাচাই (AirHelp)", path: "/tools/flight-delay-claim" },
        { label: "এয়ারপোর্ট কোড ডিরেক্টরি (IATA)", path: "/tools/airport-codes" },
        { label: "প্রি-ডিপার্চার হাব", path: "/pre-departure" },
      ])
    );
    parts.push(
      bnLinkList("পড়ার জায়গা", [
        { label: "সব বাংলা ট্রাভেল ব্লগ", path: "/blog" },
        { label: "এক্সপিরিয়েন্স ও টিকিট হাব", path: "/experiences" },
        { label: "ইউরোপ, যুক্তরাজ্য ও যুক্তরাষ্ট্রের আকর্ষণ পাস", path: "/experiences/europe" },
        { label: "এশিয়া ও দুবাই আকর্ষণ পাস ও অ্যাক্টিভিটি", path: "/experiences/asia" },
        { label: "আমাদের সম্পর্কে", path: "/about" },
        { label: "আমাদের পার্টনাররা", path: "/partners" },
        { label: "ভিসা সহায়তা (eVisas)", path: "/visa-assistance" },
        { label: "যোগাযোগ", path: "/contact" },
      ])
    );
    return `<article>${parts.join("")}</article>`;
  }

  if (group === "experiences") {
    const klookBnActive = AFFILIATE_OFFER_REGISTRY.klook.status === "active";
    if (id === "europe") {
      parts.push(
        bnSection(
          "প্যারিস, লন্ডন, রোম, মিলান, ভেনিস ও নিউ ইয়র্কের নির্ধারিত সময়ের টিকিট",
          `<p>ইউরোপ, যুক্তরাজ্য ও যুক্তরাষ্ট্রের জনপ্রিয় জাদুঘর, প্রাসাদ ও ভিউপয়েন্টে প্রবেশের জন্য প্রায়ই আগে থেকে নির্ধারিত সময়ের (timed-entry) টিকিট প্রয়োজন হয়। ঢাকা থেকে রওনা হওয়ার আগে <a href="${escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS.tiqets))}" target="_blank" rel="noopener noreferrer sponsored">Tiqets</a> ও <a href="${escapeHtml(goCityPlacementUrl("article_city_pass_paragraph_bn"))}" target="_blank" rel="noopener noreferrer sponsored">Go City</a>-তে আপনার পছন্দের তারিখ, অন্তর্ভুক্ত সুবিধা, মোট মূল্য ও বাতিলের শর্ত মিলিয়ে নিন। বড় ব্যাগ নিয়ে জাদুঘরে প্রবেশ নিষিদ্ধ থাকলে স্টেশনের কাছে <a href="${escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS.radicalStorage))}" target="_blank" rel="noopener noreferrer sponsored">Radical Storage</a>-এর শর্ত দেখে নিতে পারেন। যোগ্য পার্টনার বুকিংয়ে আপনার অতিরিক্ত খরচ ছাড়াই URAL কমিশন পেতে পারে।</p>`
        ),
        bnLinkList("শহরভিত্তিক গন্তব্য গাইড ও সম্পর্কিত পাতা", [
          { label: "সব অঞ্চলের অ্যাক্টিভিটি ও আকর্ষণ হাব", path: "/experiences" },
          { label: "এশিয়া ও দুবাই আকর্ষণ পাস ও অ্যাক্টিভিটি গাইড", path: "/experiences/asia" },
          { label: "ইউরোপীয় আকর্ষণ ডিরেক্টরি (Tiqets)", path: "/attractions" },
          { label: "লন্ডন ভ্রমণ পরিকল্পনা গাইড", path: "/destinations/london-guide" },
          { label: "প্যারিস ভ্রমণ পরিকল্পনা গাইড", path: "/destinations/paris-guide" },
          { label: "ইতালি (রোম, মিলান ও ভেনিস) ভ্রমণ গাইড", path: "/destinations/italy-guide" },
          { label: "নিউ ইয়র্ক সিটি ভ্রমণ পরিকল্পনা গাইড", path: "/destinations/new-york-guide" },
          { label: "ইউরোপ, UK ও USA দর্শনীয় স্থান ও পাস গাইড", path: "/blog/europe-uk-usa-sightseeing-skip-the-line-passes-bangladesh-guide" },
        ])
      );
      return `<article>${parts.join("")}</article>`;
    }
    if (id === "asia") {
      parts.push(
        bnSection(
          "দুবাই, আবুধাবি, ব্যাংকক, সিঙ্গাপুর ও কুয়ালালামপুরের অ্যাক্টিভিটি পরিকল্পনা",
          `<p>দুবাইয়ের বুর্জ খলিফা ও ডেজার্ট সাফারি, আবুধাবি ডে-ট্রিপ, ব্যাংকক রিভার ক্রুজ, সিঙ্গাপুরের গার্ডেনস বাই দ্য বে ও সেন্তোসা এবং কুয়ালালামপুরের KLIA Ekspres বা গেন্টিং ভ্রমণের আগে${klookBnActive ? ` <a href="${escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS.klook))}" target="_blank" rel="noopener noreferrer sponsored">Klook</a> ও` : ""} <a href="${escapeHtml(resolvePartnerUrl(AFFILIATE_LINKS.kkday))}" target="_blank" rel="noopener noreferrer sponsored">KKday</a>-তে তারিখ, পিকআপ সময়, কী অন্তর্ভুক্ত, চূড়ান্ত মূল্য ও বাতিলের নিয়ম যাচাই করুন। যোগ্য পার্টনার বুকিংয়ে আপনার অতিরিক্ত খরচ ছাড়াই URAL কমিশন পেতে পারে।</p>`
        ),
        bnLinkList("শহরভিত্তিক গন্তব্য গাইড ও সম্পর্কিত পাতা", [
          { label: "সব অঞ্চলের অ্যাক্টিভিটি ও আকর্ষণ হাব", path: "/experiences" },
          { label: "ইউরোপ, যুক্তরাজ্য ও যুক্তরাষ্ট্রের আকর্ষণ পাস গাইড", path: "/experiences/europe" },
          { label: "দুবাই ভ্রমণ পরিকল্পনা গাইড", path: "/destinations/dubai-guide" },
          { label: "থাইল্যান্ড ও ব্যাংকক ভ্রমণ গাইড", path: "/destinations/thailand-guide" },
          { label: "সিঙ্গাপুর ভ্রমণ পরিকল্পনা গাইড", path: "/destinations/singapore-guide" },
          { label: "মালয়েশিয়া পারিবারিক ভ্রমণ গাইড", path: "/destinations/malaysia-guide" },
          { label: "দুবাই থেকে আবুধাবি শেখ জায়েদ মসজিদ ডে-ট্রিপ গাইড", path: "/blog/abu-dhabi-sheikh-zayed-mosque-day-trip-from-dubai-guide" },
          { label: "ওমরাহ ও দুবাই ১০ দিনের মাল্টি-সিটি গাইড", path: "/blog/umrah-dubai-10-day-combo-trip-dhaka-multi-city-guide" },
        ])
      );
      return `<article>${parts.join("")}</article>`;
    }
    parts.push(
      bnLinkList("অঞ্চলভিত্তিক আকর্ষণ ও অ্যাক্টিভিটি গাইড", [
        { label: "ইউরোপ, যুক্তরাজ্য ও যুক্তরাষ্ট্রের আকর্ষণ পাস গাইড", path: "/experiences/europe" },
        { label: "এশিয়া ও দুবাই আকর্ষণ পাস ও অ্যাক্টিভিটি গাইড", path: "/experiences/asia" },
        { label: "ইউরোপীয় আকর্ষণ ডিরেক্টরি (Tiqets)", path: "/attractions" },
        { label: "দুবাই ভ্রমণ পরিকল্পনা গাইড", path: "/destinations/dubai-guide" },
        { label: "সিঙ্গাপুর ভ্রমণ পরিকল্পনা গাইড", path: "/destinations/singapore-guide" },
        { label: "সব বাংলা ট্রাভেল গাইড", path: "/blog" },
      ])
    );
    return `<article>${parts.join("")}</article>`;
  }

  // The Banking & Forex hub has its own bilingual body: the Bengali page is not
  // a translation of the English one but answers the same questions in Bengali.
  if (englishPath === "/banking") {
    parts.push(renderBankingHubSections("bn"));
    return `<article>${parts.join("")}</article>`;
  }

  // Attraction hub (/attractions) and detail pages (/attractions/:cityId:attractionId).
  if (englishPath === "/attractions" || englishPath.startsWith("/attractions/")) {
    // City pages are client-only (not prerendered, not in the sitemap), so the
    // old "view by city" links targeted routes that do not exist statically
    // (audit BROKEN — Batch 3 L07). The indexable set is this hub plus the
    // editorial detail pages; link those instead.
    const productLinks = TIQETS_TOP_ATTRACTIONS.map((a) => {
      const stack = TIQETS_CITY_STACKS.find((c) => c.cityId === a.cityId);
      return {
        label: `${a.titleBn || a.title} — ${stack?.cityNameBn || stack?.cityName || ""}`,
        path: `/attractions/${a.cityId}:${a.productId}`,
      };
    });
    parts.push(
      bnSection(
        "৯টি ইউরোপীয় শহরের আকর্ষণ",
        `<p>লন্ডন, প্যারিস, রোম, মিলান, ভেনিস, আমস্টারডাম, ফ্লোরেন্স, লিসবন ও নিউ ইয়র্কের ৫৯টি কিউরেটেড আকর্ষণের টিকিট ও পাস Tiqets-এ উপলব্ধ। স্কিপ-দ্য-লাইন প্রবেশ, সময়াক্রান্ত স্লট ও মুছে ফলাও ভাউচারের সুবিধা পান।</p>` +
          (englishPath === "/attractions"
            ? bnLinkList("সব আকর্ষণ ও পাস", productLinks)
            : bnLinkList("সব আকর্ষণ ও পাস", [
                { label: getBengaliRouteSeo("/attractions")?.h1 || "", path: "/attractions" },
              ]))
      )
    );
    if (englishPath.startsWith("/attractions/") && englishPath.split("/").length === 4) {
      const [, cityId, attractionId] = englishPath.split("/");
      const attraction = TIQETS_TOP_ATTRACTIONS.find(
        (a) => a.cityId === cityId && a.productId === attractionId
      );
      if (attraction) {
        parts.push(
          `<p>${escapeHtml(attraction.titleBn || attraction.title)} — স্কিপ-দ্য-লাইন টিকেট এখনই বুক করুন।</p>`
        );
      }
    }
    return `<article>${parts.join("")}</article>`;
  }

  if (englishPath === "/contact") {
    parts.push(
      bnFactList([
        { label: "চ্যানেল", value: "WhatsApp বা contact form" },
        { label: "ফোন", value: "+8801784385335" },
        { label: "পরিচয়", value: "স্বাধীন প্ল্যাটফর্ম · এজেন্সি নয়" },
        { label: "সাড়া দেওয়ার সময়", value: "ঢাকার সময়ে 15 থেকে 30 মিনিট" },
      ]),
      bnLinkList("এই পাতা থেকে যা করা যায়", [
        { label: "ফ্লাইট গাইড", path: "/flights" },
        { label: "ভিসা গাইড", path: "/visa" },
        { label: "ভ্রমণ খরচ", path: "/costs" },
        { label: "উমরাহ প্ল্যানার", path: "/umrah" },
        { label: "ট্রাভেল ব্লগ", path: "/blog" },
      ]),
      bnFaqList("যোগাযোগ নিয়ে প্রশ্নোত্তর", BN_SERVICE_CONTACT_FAQS)
    );
    return `<article>${parts.join("")}</article>`;
  }

  // Home + static/hub pages: Bengali intro plus a directory of the main hubs.
  const hubLinks = [
    { label: "ফ্লাইট গাইড", path: "/flights" },
    { label: "হোটেল গাইড", path: "/hotels" },
    { label: "ভিসা গাইড", path: "/visa" },
    { label: "ভ্রমণ খরচ", path: "/costs" },
    { label: "উমরাহ প্ল্যানার", path: "/umrah" },
    { label: "সব ট্রাভেল ব্লগ", path: "/blog" },
  ];
  parts.push(bnLinkList("কোথা থেকে শুরু করবেন", hubLinks));
  return `<article>${parts.join("")}</article>`;
}

/**
 * Hub/static pages have no data-driven Bengali metadata, so their copy comes
 * from BENGALI_SEO_COPY (src/utils/seoCopy.ts). Returns null when the path has
 * no Bengali copy at all — those routes are simply not localised yet.
 */
function bengaliStaticCopy(
  englishPath: string
): { title: string; description: string; h1: string } | null {
  if (englishPath === "/bangladesh") {
    const hub = getDepartureHub("bangladesh");
    return hub ? { title: hub.copy.bn.title, description: hub.copy.bn.description, h1: hub.copy.bn.h1 } : null;
  }
  const copy = BENGALI_SEO_COPY[englishPath];
  if (!copy) return null;
  return {
    title: copy.title,
    description: copy.description,
    h1: copy.title.replace(/\s*\|\s*URAL\s*$/i, "").trim(),
  };
}

/**
 * Bengali long-form sections per route group.
 *
 * The English detail pages carry hand-written boilerplate ("How to compare
 * fares…", "Booking window…"). Machine-translating those walls of text would
 * produce exactly the thin, duplicated content the SEO audit warns about, so the
 * Bengali pages get their own concise guidance instead — written once per group,
 * factual, and with no claims that the data does not support.
 */
function bnGuidanceFor(group: string): string[] {
  if (group === "flights") {
    return [
      "টিকিট কেনার আগে একই যাত্রার তারিখ, যাত্রীসংখ্যা, কেবিন ও ব্যাগেজ ভাতা রেখে একাধিক এয়ারলাইন্স ও এজেন্সির দাম তুলনা করুন। শুধু হেডলাইন ভাড়া নয়—বুকিং ফি, পেমেন্ট চার্জ ও সিট সিলেকশন ফি যোগ করার পর চূড়ান্ত মোট কত পড়ছে সেটাই আসল দাম।",
      "কানেক্টিং ফ্লাইটে সময় কম মনে হলেও ট্রান্সফার এয়ারপোর্ট, ব্যাগেজ এক টিকিটে চেক-থ্রু হবে কি না, আর দেরি হলে দায় কার—এগুলো আগে নিশ্চিত করুন। বুকিংয়ের পরে এয়ারলাইন্সের নিজস্ব নিয়মই চূড়ান্ত, তাই নন-রিফান্ডেবল টিকিট কাটার আগে পরিবর্তন ও বাতিলের শর্ত পড়ে নিন।",
      "পাসপোর্টের তথ্য টিকিটের সাথে হুবহু মিলিয়ে নিন এবং গন্তব্যের সর্বশেষ ভিসা/এন্ট্রি নিয়ম সংশ্লিষ্ট অফিসিয়াল দূতাবাস বা ইমিগ্রেশন ওয়েবসাইট থেকে যাচাই করুন। ভিসার নিয়ম বদলায়—এই গাইড শুরুর পয়েন্ট, চূড়ান্ত প্রমাণ নয়।",
    ];
  }
  if (group === "hotels") {
    return [
      "রুম বুক করার আগে এলাকার নিরাপত্তা, মেট্রো বা স্টেশনের দূরত্ব এবং আশপাশে হালাল খাবারের ব্যবস্থা আছে কি না দেখে নিন। ঢাকার বাইরে বাজেট হোটেলে অবস্থান (location) সাধারণত রুমের সাইজের চেয়ে বেশি গুরুত্বপূর্ণ।",
      "চেক-ইন ও চেক-আউটের সময়, বাতিলকরণের শর্ত এবং অতিরিক্ত রিসোর্ট ফি বা ট্যাক্স আলাদা করে পড়ুন—বুকিং সাইটের যে দাম দেখছেন তার সাথে চূড়ান্ত বিল সবসময় এক নাও হতে পারে।",
      "মার্কিন ডলারে প্রি-পেইড বুকিং করার আগে কার্ডে ইন্টারন্যাশনাল লেনদেন চালু ও ৩ডি-সিকিউর অ্যাকটিভ করা আছে কি না নিশ্চিত করুন; অনেক বুকিং নিশ্চিত হয়েও কার্ড ডিক্লাইনের কারণে বাতিল হয়ে যায়।",
    ];
  }
  if (group === "visa") {
    return [
      "আবেদন করার আগে পাসপোর্টের মেয়াদ (সাধারণত যাত্রার পর অন্তত ৬ মাস), দুই কপি ছবি, ব্যাংক স্টেটমেন্ট, এনওসি/ট্রেড লাইসেন্স এবং ট্রাভেল ইনস্যুরেন্স—এই ডকুমেন্টগুলো প্রস্তুত রাখুন। ফরম্যাট বা মেয়াদ সংক্রান্ত নিয়ম দেশভেদে আলাদা, তাই অফিসিয়াল সাইটের সর্বশেষ নির্দেশনা মানুন।",
      "ভিসা ফি ও সার্ভিস চার্জের পাশাপাশি প্রসেসিং সময় হিসাব করে টিকিটের তারিখ ঠিক করুন। অনেক ক্ষেত্রে ভিসা না পাওয়া পর্যন্ত নন-রিফান্ডেবল টিকিট কেনা ঝুঁকিপূর্ণ।",
      "এই পাতার তথ্য ২০২৬ সালের যাচাইকৃত সারসংক্ষেপ। নিয়ম বা ফি পরিবর্তিত হলে সংশ্লিষ্ট দেশের ইমিগ্রেশন বা দূতাবাসের ওয়েবসাইটই চূড়ান্ত সূত্র হিসেবে বিবেচ্য।",
    ];
  }
  if (group === "destinations") {
    return [
      "এই রুটটা একটা খসড়া, চূড়ান্ত সূচি নয়। ফ্লাইট কখন পৌঁছাবে, পরিবারের কারও হাঁটার সমস্যা আছে কি না, নামাজের সময় আর স্থানীয় বন্ধের দিন — এসব মিলিয়ে দিনের ক্রম বদলে নিন। এক দিনে দুটোর বেশি দূরের জায়গা রাখবেন না; একটা বাদ দিলে বাকিটা আরামে দেখা যায়।",
      "রওনা হওয়ার আগে প্রবেশের নিয়ম আলাদাভাবে যাচাই করে নিন — ভিসা লাগবে কি না, কত দিনের, আর ব্যাংক স্টেটমেন্ট বা স্পনসরের কাগজ দরকার কি না। অনেক দেশে এই নিয়ম বছরের মধ্যেই বদলায়, তাই পুরনো ব্লগ বা ফোরামের পোস্টের ওপর ভরসা না করে অফিসিয়াল সূত্র দেখুন।",
      "খরচ দুটো ভাগে ভাবুন: আগেই যেগুলো লাগে (বিমানভাড়া, ভিসা ফি, কিছু অ্যাট্রাকশনের টিকিট) আর জায়গায় গিয়ে যেগুলো লাগে (হোটেল, খাবার, স্থানীয় যাতায়াত, কেনাকাটা)। এখানে দেওয়া বাজেট দ্বিতীয় ভাগের, আর বিনিময় হার ও মৌসুমি দাম অনুযায়ী ১৫–২৫% ওঠানামা করতে পারে।",
    ];
  }
  if (group === "costs") {
    return [
      "খরচের হিসাবটি জনপ্রতি এবং ন্যূনতম থেকে মিড-রেঞ্জ ধরে করা; সিজন, এয়ারলাইন্সের ভাড়া ও রুমের ধরন অনুযায়ী চূড়ান্ত বাজেট ১৫–২৫% ওঠানামা করতে পারে।",
      "বাজেটে জরুরি খরচের জন্য ১০% আলাদা রাখুন—এয়ারপোর্ট ট্যাক্সি, অতিরিক্ত ব্যাগেজ, রিসোর্ট ফি বা অসুস্থতার মতো খরচ প্রায়ই হিসাবের বাইরে থাকে।",
      "পরিবারের সঙ্গে ভ্রমণ করলে ফ্লাইট ও থাকার খরচে গ্রুপ ডিসকাউন্ট, আর অফ-সিজনে হোটেলে উল্লেখযোগ্য ছাড় পাওয়া যায়—তারিখ নমনীয় থাকলে খরচ অনেক কমতে পারে।",
    ];
  }
  if (group === "tools") {
    return [
      "URAL-এর নিজস্ব ক্যালকুলেটর ও চেকলিস্ট বিনামূল্যে; AirHelp-এর মতো তৃতীয় পক্ষের পরিষেবার আলাদা শর্ত ও ফি থাকতে পারে। কোনো দাবি-সেবা বেছে নিলে তার বর্তমান শর্ত আগে পড়ুন।",
      "কারেন্সি রেট ও ভিসার সম্ভাবনা আনুমানিক সূচক। চূড়ান্ত রেট আপনার ব্যাংক, কার্ড কোম্পানি বা এক্সচেঞ্জ হাউসের হিসাবই ভিত্তি, আর ভিসার সিদ্ধান্ত সংশ্লিষ্ট দেশের কর্তৃপক্ষের।",
      "ফ্লাইটের রুট, operating carrier ও ঘটনার বিবরণ প্রযোজ্য নিয়মকে প্রভাবিত করে। এই পাতা যোগ্যতা বা পেআউট নির্ধারণ করে না; AirHelp ব্যবহার করলে তাদের বর্তমান শর্ত ও ফি যাচাই করুন।",
    ];
  }
  return [];
}

/** Builds the Bengali twin of every English route that has Bengali content. */
function buildBengaliRoutes(enRoutes: PrerenderRoute[]): PrerenderRoute[] {
  const bnRoutes: PrerenderRoute[] = [];
  for (const en of enRoutes) {
    const englishPath = toEnglishBasePath(en.routePath);
    if (!hasBengaliCounterpart(englishPath)) continue;
    // Precedence, mirrored exactly in src/App.tsx so the prerendered <title>
    // and the client-rendered one can never drift:
    //   1. hand-written Bengali SERP copy (BENGALI_SEO_COPY — all 35 localised
    //      hubs and detail guides, written for search intent)
    //   2. copy generated from the Bengali data (flights/hotels/visa/costs/blogs)
    //   3. nothing -> no Bengali page for this route
    // The generated H1 is preferred for the on-page heading in both cases.
    const generated = getBengaliRouteSeo(englishPath);
    const handWritten = bengaliStaticCopy(englishPath);
    if (!generated && !handWritten) continue;
    const copy = {
      title: handWritten?.title ?? generated!.title,
      description: handWritten?.description ?? generated!.description,
      h1: generated?.h1 ?? handWritten!.h1,
    };

    const bnPath = toBengaliPath(englishPath);
    const canonicalUrl = `${BASE_URL}${bnPath === "/bn" ? "/bn/" : bnPath}`;
    const bnHomeUrl = `${BASE_URL}/bn/`;

    const isBlogHub = englishPath === "/blog";
    const breadcrumbs = en.breadcrumbs.map((crumb, index) => {
      const isLast = index === en.breadcrumbs.length - 1;
      const localizedCrumbName = BN_BREADCRUMB_LABELS[crumb.name] || crumb.name;
      if (isLast && !isBlogHub) return { name: copy.h1, url: canonicalUrl };
      return {
        name: localizedCrumbName,
        url: index === 0 ? bnHomeUrl : localizePublicSiteUrl(crumb.url, "bn"),
      };
    });

    const extraGraphNodes: Record<string, unknown>[] = [];
    const segments = englishPath.split("/").filter(Boolean);
    if (englishPath === "/") {
      const faq = stripContext(generateFAQSchema(getHomeFaqs("bn")));
      faq["@id"] = `${canonicalUrl}#faq`;
      faq["mainEntityOfPage"] = { "@id": `${canonicalUrl}#webpage` };
      extraGraphNodes.push(faq);
    } else if (englishPath === "/bangladesh") {
      const hub = getDepartureHub("bangladesh");
      if (!hub) throw new Error("Bangladesh departure hub record is missing");
      extraGraphNodes.push(departureHubCollectionSchema(hub, "bn"));
    } else if (segments[0] === "blog" && segments[1]) {
      const localizedPost = getLocalizedBlogs("bn").find(
        (item) => item.slug === segments[1]
      );
      const sourcePost = BLOG_DATA.find((item) => item.slug === segments[1]);
        const bnArticleSection = localizedPost?.category || "Bangladesh Outbound Travel Guides";
      extraGraphNodes.push(
        articleSchema({
          url: canonicalUrl,
          headline: copy.h1,
          description: copy.description,
          slug: segments[1],
          datePublished: sourcePost?.date,
          dateModified: sourcePost?.updatedAt || sourcePost?.date,
          authorRaw: sourcePost?.author,
          articleSection: bnArticleSection,
          imageCaption: generateBlogCoverAltText({
            title: copy.h1,
            category: bnArticleSection,
            slug: segments[1],
            lang: "bn",
          }),
          inLanguage: "bn-BD",
        })
      );
      const localizedBody =
        localizedPost?.content || BENGALI_BLOG_OVERRIDES[segments[1]]?.content || "";
      const visibleFaqSection = getVisibleBlogFaqSection(
        segments[1],
        localizedBody,
        "bn"
      );
      if (visibleFaqSection) {
        extraGraphNodes.push(
          faqPageNodeSchema({
            url: canonicalUrl,
            faqs: visibleFaqSection.questions,
            inLanguage: "bn-BD",
          })
        );
      }
      for (const howTo of getVisibleBlogHowTos(segments[1], localizedBody, "bn")) {
        extraGraphNodes.push(
          howToSchema({
            url: canonicalUrl,
            idSuffix: howTo.idSuffix,
            name: howTo.name,
            steps: howTo.steps,
            inLanguage: "bn-BD",
          })
        );
      }
    } else if (englishPath === "/destinations") {
      // The hub's four landing answers, written in Bengali and marked bn-BD.
      // The English hub's own FAQPage node is never copied here, so an English
      // answer cannot end up on a Bengali page.
      const bnHubFaq = stripContext(
        generateFAQSchema(BENGALI_DESTINATION_HUB_FAQS, {
          url: canonicalUrl,
          name: copy.title,
        })
      );
      bnHubFaq["@id"] = `${canonicalUrl}#faq`;
      bnHubFaq["mainEntityOfPage"] = { "@id": `${canonicalUrl}#webpage` };
      bnHubFaq["inLanguage"] = "bn-BD";
      extraGraphNodes.push(bnHubFaq);
    } else if (englishPath === "/visa-free-countries") {
      // Built from the Bengali answers only, never from the English node, so an
      // English question cannot reach the Bengali page.
      const bnVisaFreeFaq = stripContext(
        generateFAQSchema(
          VISA_FREE_FAQS.map((faq) => ({
            question: faq.questionBn,
            answer: faq.answerBn,
          })),
          { url: canonicalUrl, name: copy.title }
        )
      );
      if (bnVisaFreeFaq) {
        bnVisaFreeFaq["@id"] = `${canonicalUrl}#faq`;
        bnVisaFreeFaq["mainEntityOfPage"] = { "@id": `${canonicalUrl}#webpage` };
        bnVisaFreeFaq["inLanguage"] = "bn-BD";
        extraGraphNodes.push(bnVisaFreeFaq);
      }
    } else if (englishPath === "/banking") {
      // Built from the Bengali answers only, never from the English node, so an
      // English question cannot reach the Bengali page.
      const bnBankingFaq = stripContext(
        generateFAQSchema(
          BANKING_HUB_FAQS.map((faq) => ({
            question: faq.questionBn,
            answer: faq.answerBn,
          })),
          { url: canonicalUrl, name: copy.title }
        )
      );
      bnBankingFaq["@id"] = `${canonicalUrl}#faq`;
      bnBankingFaq["mainEntityOfPage"] = { "@id": `${canonicalUrl}#webpage` };
      bnBankingFaq["inLanguage"] = "bn-BD";
      extraGraphNodes.push(bnBankingFaq);
    } else if (englishPath === "/umrah") {
      const bnUmrahFaq = stripContext(
        generateFAQSchema(getLocalizedHajjFaqs("bn"), {
          url: canonicalUrl,
          name: copy.title,
        })
      );
      bnUmrahFaq["@id"] = `${canonicalUrl}#faq`;
      bnUmrahFaq["mainEntityOfPage"] = { "@id": `${canonicalUrl}#webpage` };
      bnUmrahFaq["inLanguage"] = "bn-BD";
      extraGraphNodes.push(bnUmrahFaq);
    } else if (englishPath === "/flights") {
      extraGraphNodes.push(
        collectionPageSchema({
          url: canonicalUrl,
          name: copy.title,
          description: copy.description,
          inLanguage: "bn-BD",
          items: getLocalizedFlights("bn").map((r) => ({
            name:
              getBengaliSeoCopy(`/flights/${r.id}`)?.title ||
              `${r.from} থেকে ${r.to} ফ্লাইট গাইড`,
            url: siteUrl(`/flights/${r.id}`, "bn"),
            description: r.quickAnswer,
          })),
        })
      );
      const bnFlightsFaq = stripContext(
        getBnFaqSchemaForPage("flights", undefined, true, canonicalUrl)
      );
      if (bnFlightsFaq) {
        bnFlightsFaq["@id"] = `${canonicalUrl}#faq`;
        bnFlightsFaq["mainEntityOfPage"] = { "@id": `${canonicalUrl}#webpage` };
        bnFlightsFaq["inLanguage"] = "bn-BD";
        extraGraphNodes.push(bnFlightsFaq);
      }
    } else if (englishPath === "/hotels") {
      extraGraphNodes.push(
        collectionPageSchema({
          url: canonicalUrl,
          name: copy.title,
          description: copy.description,
          inLanguage: "bn-BD",
          items: getLocalizedHotels("bn").map((h) => ({
            name:
              getBengaliSeoCopy(`/hotels/${h.id}`)?.title ||
              `${h.city} হোটেল গাইড (${h.country})`,
            url: siteUrl(`/hotels/${h.id}`, "bn"),
            description: h.quickAnswer,
          })),
        })
      );
      const bnHotelsFaq = stripContext(
        getBnFaqSchemaForPage("hotels", undefined, true, canonicalUrl)
      );
      if (bnHotelsFaq) {
        bnHotelsFaq["@id"] = `${canonicalUrl}#faq`;
        bnHotelsFaq["mainEntityOfPage"] = { "@id": `${canonicalUrl}#webpage` };
        bnHotelsFaq["inLanguage"] = "bn-BD";
        extraGraphNodes.push(bnHotelsFaq);
      }
    } else if (englishPath === "/visa") {
      extraGraphNodes.push(
        collectionPageSchema({
          url: canonicalUrl,
          name: copy.title,
          description: copy.description,
          inLanguage: "bn-BD",
          items: getLocalizedVisas("bn").map((v) => ({
            name:
              getBengaliSeoCopy(`/visa/${v.id}`)?.title ||
              `${v.country} ভিসা গাইড`,
            url: siteUrl(`/visa/${v.id}`, "bn"),
            description: v.quickAnswer,
          })),
        })
      );
      const bnVisaFaq = stripContext(
        getBnFaqSchemaForPage("visa", undefined, true, canonicalUrl)
      );
      if (bnVisaFaq) {
        bnVisaFaq["@id"] = `${canonicalUrl}#faq`;
        bnVisaFaq["mainEntityOfPage"] = { "@id": `${canonicalUrl}#webpage` };
        bnVisaFaq["inLanguage"] = "bn-BD";
        extraGraphNodes.push(bnVisaFaq);
      }
    } else if (englishPath === "/costs") {
      extraGraphNodes.push(
        collectionPageSchema({
          url: canonicalUrl,
          name: copy.title,
          description: copy.description,
          inLanguage: "bn-BD",
          items: getLocalizedCosts("bn").map((c) => ({
            name:
              getBengaliSeoCopy(`/costs/${c.id}`)?.title ||
              `${c.country} ভ্রমণ খরচ (BDT)`,
            url: siteUrl(`/costs/${c.id}`, "bn"),
            description: c.quickAnswer,
          })),
        })
      );
      const bnCostsFaq = stripContext(
        getBnFaqSchemaForPage("costs", undefined, true, canonicalUrl)
      );
      if (bnCostsFaq) {
        bnCostsFaq["@id"] = `${canonicalUrl}#faq`;
        bnCostsFaq["mainEntityOfPage"] = { "@id": `${canonicalUrl}#webpage` };
        bnCostsFaq["inLanguage"] = "bn-BD";
        extraGraphNodes.push(bnCostsFaq);
      }
    } else if (englishPath === "/blog") {
      extraGraphNodes.push(
        collectionPageSchema({
          url: canonicalUrl,
          name: copy.title,
          description: copy.description,
          inLanguage: "bn-BD",
          includeNumberOfItems: false,
          items: sortBlogsNewestFirst(getLocalizedBlogs("bn"), BLOG_DATA).map((p) => ({
              name: p.title,
              url: siteUrl(`/blog/${p.slug}`, "bn"),
              description: p.summary,
            })),
        })
      );
    } else if (englishPath === "/tools") {
      extraGraphNodes.push(
        serviceSchema({
          url: canonicalUrl,
          idSuffix: "service-travel-tools",
          name: "Bangladesh Outbound Travel Tools & Flight Disruption Check",
          description: copy.description,
          serviceType: "Travel Planning & Flight Disruption Information",
        })
      );
    } else if (englishPath === "/contact") {
      extraGraphNodes.push(
        serviceSchema({
          url: canonicalUrl,
          idSuffix: "service-travel-information",
          name: "ট্রাভেল ইনফরমেশন ও পরিকল্পনা সহায়তা ডেস্ক",
          description:
            "বিদেশগামী ভ্রমণকারীদের জন্য স্বাধীন ভ্রমণ তথ্য ও পরিকল্পনা সহায়তা: রুট যাচাই, সরকারি সূত্র ও তারিখসহ ভিসার শর্তের চেকলিস্ট, এবং বাজেটের আনুমানিক হিসাব। URAL যাচাই করা তথ্য প্রকাশ করে, অফিশিয়াল পোর্টাল ও অ্যাফিলিয়েট পার্টনারের লিংক দেয়, আর প্রশ্ন ও পরামর্শের জন্য WhatsApp ও ইমেইল চ্যানেল রাখে।",
          serviceType: "ভ্রমণ তথ্য",
        })
      );
      const bnContactFaq = stripContext(
        getBnFaqSchemaForPage("contact", undefined, true, canonicalUrl)
      );
      if (bnContactFaq) {
        bnContactFaq["@id"] = `${canonicalUrl}#faq`;
        bnContactFaq["mainEntityOfPage"] = { "@id": `${canonicalUrl}#webpage` };
        bnContactFaq["inLanguage"] = "bn-BD";
        extraGraphNodes.push(bnContactFaq);
      }
    } else if (englishPath === GLOSSARY_PATH) {
      extraGraphNodes.push(glossarySchema("bn", canonicalUrl));
    } else if (englishPath === OFFICIAL_RESOURCES_PATH) {
      extraGraphNodes.push(
        collectionPageSchema({
          url: canonicalUrl,
          name: OFFICIAL_RESOURCES_COPY.bn.h1,
          description: OFFICIAL_RESOURCES_COPY.bn.seoDescription,
          items: officialResourcesItems("bn"),
          inLanguage: "bn-BD",
        })
      );
    } else if (englishPath === "/about") {
      extraGraphNodes.push(
        aboutPageSchema({
          url: canonicalUrl,
          name: ABOUT_COPY.bn.h1,
          description: ABOUT_COPY.bn.intro,
          inLanguage: "bn-BD",
        })
      );
    } else if (englishPath === "/privacy") {
      extraGraphNodes.push(
        webPageSchema({
          url: canonicalUrl,
          name: copy.title,
          description: copy.description,
          inLanguage: "bn-BD",
        })
      );
    } else if (
      segments.length === 2 &&
      ["flights", "hotels", "visa", "costs", "destinations"].includes(segments[0])
    ) {
      // English FAQ and TouristTrip nodes must never be copied onto a Bengali
      // detail page. FAQs and destination-trip data are rebuilt from localized
      // Bengali content: destination guides, plus the visa guides and flight
      // routes whose overrides now ship Bengali faqs (their bodies render an
      // FAQ section from those). Hotels/costs overrides still carry English
      // faqs only, so those bodies render no FAQ section at all.
      for (const node of en.extraGraphNodes) {
        if (node["@type"] !== "FAQPage" && node["@type"] !== "TouristTrip") {
          extraGraphNodes.push(node);
        }
      }
      if (segments[0] === "destinations") {
        const destination = getLocalizedDestinations("bn").find(
          (item) => item.id === segments[1]
        );
        if (destination) {
          extraGraphNodes.push(
            stripContext(
              touristTripSchema({
                url: canonicalUrl,
                name: `${destination.country} গন্তব্য গাইড`,
                description: destination.quickAnswer,
                country: destination.country,
                places: destination.itinerary.map((day) => day.title),
                inLanguage: "bn-BD",
              })
            )
          );
        }
      if (destination && destination.faqs.length) {
        const bnFaq = stripContext(
          generateFAQSchema(destination.faqs, {
            url: canonicalUrl,
            name: copy.title,
          })
        );
        bnFaq["@id"] = `${canonicalUrl}#faq`;
        bnFaq["mainEntityOfPage"] = { "@id": `${canonicalUrl}#webpage` };
        bnFaq["inLanguage"] = "bn-BD";
        extraGraphNodes.push(bnFaq);
        }
      } else if (segments[0] === "visa") {
        const localizedVisaFaqs = getLocalizedVisaFaqs(segments[1]);
        if (localizedVisaFaqs?.length) {
          const bnVisaGuideFaq = stripContext(
            generateFAQSchema(localizedVisaFaqs, {
              url: canonicalUrl,
              name: copy.title,
            })
          );
          bnVisaGuideFaq["@id"] = `${canonicalUrl}#faq`;
          bnVisaGuideFaq["mainEntityOfPage"] = { "@id": `${canonicalUrl}#webpage` };
          bnVisaGuideFaq["inLanguage"] = "bn-BD";
          extraGraphNodes.push(bnVisaGuideFaq);
        }
      } else if (segments[0] === "flights") {
        const localizedRouteFaqs = getLocalizedFlightFaqs(segments[1]);
        if (localizedRouteFaqs?.length) {
          const bnRouteGuideFaq = stripContext(
            generateFAQSchema(localizedRouteFaqs, {
              url: canonicalUrl,
              name: copy.title,
            })
          );
          bnRouteGuideFaq["@id"] = `${canonicalUrl}#faq`;
          bnRouteGuideFaq["mainEntityOfPage"] = { "@id": `${canonicalUrl}#webpage` };
          bnRouteGuideFaq["inLanguage"] = "bn-BD";
          extraGraphNodes.push(bnRouteGuideFaq);
        }
      }
    } else if (
      segments.length >= 2 &&
      segments[0] === "attractions"
    ) {
      // Attraction hub (/attractions) and detail pages (/attractions/:cityId:attractionId).
      // Attraction details are editorial referral pages. Keep trip context, but do not
      // mark partner-sold tickets as URAL Product/Offer listings.
      if (segments.length === 2) {
        // /attractions landing — collection page over all city stacks.
        extraGraphNodes.push(
          collectionPageSchema({
            url: canonicalUrl,
            name: copy.title,
            description: copy.description,
            inLanguage: "bn-BD",
            items: TIQETS_CITY_STACKS.map((c) => ({
              name: c.cityNameBn || c.cityName,
              url: siteUrl(`/attractions/${c.cityId}`, "bn"),
              description: c.bundleTitleBn || c.bundleTitle,
            })),
          })
        );
      } else if (segments.length === 3) {
        // /attractions/:cityId:attractionId — tourist-trip context, not a merchant product.
        const [, cityId, attractionId] = segments;
        const attraction = TIQETS_TOP_ATTRACTIONS.find(
          (a) => a.cityId === cityId && a.productId === attractionId
        );
        const cityStack = TIQETS_CITY_STACKS.find((c) => c.cityId === cityId);
        if (attraction && cityStack) {
          const productUrl = siteUrl(
            `/attractions/${cityId}:${attractionId}`,
            "bn"
          );
          extraGraphNodes.push(
            touristTripSchema({
              url: productUrl,
              name: attraction.titleBn || attraction.title,
              description: `${attraction.titleBn || attraction.title} — ${cityStack.cityNameBn || cityStack.cityName}`,
              country: attraction.country,
              places: [cityStack.cityNameBn || cityStack.cityName],
              inLanguage: "bn-BD",
            })
          );
        }
      }
    }

    // The cover photograph is shared between locales, but the alt text is not:
    // Bengali readers get the Bengali scene description, and the Open Graph card
    // carries it too. Falling back to `en.imageAlt` would put English alt text on
    // a Bengali card.
    const bnBlogSlug = englishPath.startsWith("/blog/") ? englishPath.split("/")[2] : "";
    const bnPost = bnBlogSlug
      ? getLocalizedBlogs("bn").find((item) => item.slug === bnBlogSlug)
      : undefined;
    const bnImageAlt = bnBlogSlug
      ? generateBlogCoverAltText({
          title: bnPost?.title ?? copy.h1,
          category: bnPost?.category ?? "Hajj & Umrah",
          slug: bnBlogSlug,
          lang: "bn",
        })
      : en.imageAlt;

    const bnBodyHtml = buildBengaliBody(englishPath, copy.h1, copy.description);
    // Bengali twins normally share the EN LCP image. The legacy Bengali hub
    // bodies differ: /bn/experiences and /bn/tools are text-only (preloading a
    // photo they never show would waste the LCP fetch), while /bn/destinations
    // keeps the directory's first photo card as its LCP instead of the EN photo
    // hero the React page gained in Phase 3. The shared React/prerendered hubs
    // (e.g. /bn/costs) and detail pages render the EN-designated image.
    const bnLegacyDestinationsLcp =
      englishPath === "/destinations"
        ? {
            url: DESTINATION_HERO_IMAGES[DESTINATIONS_DATA[0].id].src,
            sizes: "(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw",
          }
        : null;
    const bnTextOnlyHub = englishPath === "/experiences" || englishPath === "/tools";
    const bnLcpUrl = bnLegacyDestinationsLcp
      ? bnLegacyDestinationsLcp.url
      : bnTextOnlyHub
        ? undefined
        : en.lcpImageUrl;
    const bnLcpSizes = bnLegacyDestinationsLcp
      ? bnLegacyDestinationsLcp.sizes
      : bnTextOnlyHub
        ? undefined
        : en.lcpImageSizes;
    bnRoutes.push({
      routePath: bnPath,
      canonicalUrl,
      locale: "bn",
      title: copy.title,
      description: copy.description,
      imageUrl: en.imageUrl,
      imageAlt: bnImageAlt,
      ogType: en.ogType,
      articlePublished: en.articlePublished,
      articleModified: en.articleModified,
      articleSection: en.articleSection,
      articleAuthor: en.articleAuthor,
      lcpImageUrl: bnLcpUrl,
      lcpImageSizes: bnLcpSizes,
      breadcrumbs,
      extraGraphNodes,
      bodyHtml: bnBodyHtml,
      lastmod: en.lastmod,
    });
  }
  return bnRoutes;
}

function applySharedSeoCopy(
  routes: PrerenderRoute[],
  locale: "en" | "bn" = "en"
) {
  for (const route of routes) {
    const seoCopy = getSeoCopy(
      route.routePath,
      route.title,
      route.description,
      locale
    );
    route.title = seoCopy.title;
    route.description = seoCopy.description;
    // Strip trailing "| URAL" / "| URAL Blog" brand suffixes from prerendered H1s
    // so static HTML matches the clean React detail-page headings.
    route.bodyHtml = route.bodyHtml.replace(
      /<h1([^>]*)>([\s\S]*?)<\/h1>/i,
      (_match, attrs, inner) => `<h1${attrs}>${stripBrandSuffix(inner)}</h1>`
    );

    for (const node of route.extraGraphNodes) {
      const type = node["@type"];
      if (type === "WebPage" || type === "CollectionPage") {
        node.name = route.title;
        node.description = route.description;
      }
    }
  }
}

function renderSitemapXml(routesToRender: PrerenderRoute[]): string {
  // Weak crawl-priority hints. The homepage and the five category hubs are the
  // freshest, most important entry points; individual guides and blog posts
  // change less often. These are hints only — Google largely ignores priority,
  // but a truthful changefreq/priority costs nothing and never hurts.
  const isHub = (p: string) =>
    p === "/" ||
    ["/flights", "/hotels", "/visa", "/destinations", "/costs", "/blog"].includes(p);

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routesToRender
  .map((r) => {
    const englishPath = toEnglishBasePath(r.routePath);
    const lastmod = r.lastmod || CONTENT_DATA_LASTMOD;
    const hub = isHub(englishPath);
    const changefreq = hub ? "weekly" : "monthly";
    const priority = englishPath === "/" ? "1.0" : hub ? "0.9" : "0.7";
    // Sitemap annotations come from the same scoped policy as the saved head
    // and the mounted client, so a route can never publish a one-sided pair.
    const alternates = getPageAlternates(r.routePath, Boolean(r.bnUrl))
      .map((a) => `\n    <xhtml:link rel="alternate" hreflang="${escapeXml(a.hreflang)}" href="${escapeXml(a.href)}" />`)
      .join("");
    return `  <url>
    <loc>${escapeXml(r.canonicalUrl)}</loc>
    <lastmod>${escapeXml(lastmod)}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${alternates}
  </url>`;
  })
  .join("\n")}
</urlset>
`;
}

function writeSitemaps(directory: string, routes: PrerenderRoute[]) {
  // Both formats use the exact same route set and order. Text URLs must not be
  // XML-escaped: a literal query-string ampersand remains an ampersand here.
  const xml = renderSitemapXml(routes);
  const text = `${routes.map((route) => route.canonicalUrl).join("\n")}\n`;
  // Fail the build instead of deploying flattened text, malformed XML or a
  // backup that has drifted out of sync with the XML sitemap.
  validateSitemapPair(xml, text);
  fs.writeFileSync(path.join(directory, "sitemap.xml"), xml, "utf8");
  fs.writeFileSync(path.join(directory, "sitemap.txt"), text, "utf8");
}

function generateSitemaps(routes: PrerenderRoute[]) {
  // The committed public/ sitemap is the static-content snapshot checked by CI.
  // Scheduled pages are generated into dist only, so a publish date does not
  // require a second commit merely to keep that snapshot reproducible.
  const scheduledSlugs = new Set(SCHEDULED_BLOG_DIRECTORY.map((post) => post.slug));
  const scheduledPaths = new Set(
    [...scheduledSlugs].flatMap((slug) => [`/blog/${slug}`, `/bn/blog/${slug}`]),
  );
  const publicRoutes = routes.filter((route) => !scheduledPaths.has(route.routePath));
  writeSitemaps(PUBLIC_DIR, publicRoutes);
  if (fs.existsSync(DIST_DIR)) {
    writeSitemaps(DIST_DIR, routes);
  }
}

/**
 * IndexNow submission — notifies Bing, Yandex, Seznam and Naver that URLs have
 * changed, so they recrawl promptly. Best-effort: a failed submission never
 * breaks the build or blocks deployment; IndexNow is a notification channel,
 * not a prerequisite for going live.
 *
 * OPT-IN, OFF BY DEFAULT — because it used to run on *every* build. That meant
 * every pull-request and preview build announced unmerged URLs to four search
 * engines, and every local/CI build made an outbound request it could not
 * complete (in restricted CI it only ever logged "fetch failed"). A notification
 * channel belongs to a production deploy, so it now runs only when the build is
 * explicitly allowed to: `INDEXNOW_SUBMIT=1` in the production environment.
 *
 * The key file `public/uralindexnow2026bangladesh83pages.txt` holds the opaque
 * credential. Its contents MUST equal the `key` value sent to the API — never
 * rename the file or "fix" the number in it (it is not a page count).
 */
async function submitIndexNow(urls: string[]): Promise<void> {
  if (process.env.INDEXNOW_SUBMIT !== "1") {
    console.log(
      "[IndexNow] skipped — set INDEXNOW_SUBMIT=1 to notify Bing, Yandex, Seznam and Naver (production deploys only)."
    );
    return;
  }
  const keyFile = path.join(PUBLIC_DIR, "uralindexnow2026bangladesh83pages.txt");
  let key: string;
  try {
    key = fs.readFileSync(keyFile, "utf8").trim();
  } catch {
    console.log("[IndexNow] key file not found — skipping submission");
    return;
  }
  if (!key) {
    console.log("[IndexNow] empty key — skipping submission");
    return;
  }

  const host = BASE_URL.replace(/^https?:\/\//, "");
  const payload = {
    host,
    key,
    keyLocation: `${BASE_URL}/uralindexnow2026bangladesh83pages.txt`,
    urlList: urls,
  };

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
    });
    const body = await res.text();
    console.log(
      `[IndexNow] submitted ${urls.length} URL(s) — HTTP ${res.status}: ${body.slice(0, 200)}`,
    );
  } catch (err) {
    console.log(
      `[IndexNow] submission failed: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
}

function renderRssXml(posts: typeof BLOG_DATA): string {
  const scheduledSlugs = new Set(SCHEDULED_BLOG_DIRECTORY.map((post) => post.slug));
  const rssItems = posts.map((post) => {
    const postUrl = `${BASE_URL}/blog/${post.slug}`;
    const pubDate = rssPublicationDate(post.date, scheduledSlugs.has(post.slug));
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(postUrl)}</link>
      <guid isPermaLink="true">${escapeXml(postUrl)}</guid>
      <pubDate>${escapeXml(pubDate)}</pubDate>
      <category>${escapeXml(post.category)}</category>
      <description>${escapeXml(post.summary)}</description>
    </item>`;
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>URAL — Flights, Hotels, Umrah &amp; Visa Guides for Bangladeshi Travelers</title>
    <link>${BASE_URL}/</link>
    <description>Verified outbound travel intelligence, DIY Umrah &amp; Hajj guides, e-Visa checklists, and BDT trip budgets for Bangladeshi passport holders departing Dhaka (DAC).</description>
    <language>en-bd</language>
    <atom:link href="${BASE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${rssItems}
  </channel>
</rss>
`;
}

function generateRssXml() {
  // Keep committed public/rss.xml reproducible from static content. The deployed
  // dist feed is complete and includes every due scheduled article.
  const scheduledSlugs = new Set(SCHEDULED_BLOG_DIRECTORY.map((post) => post.slug));
  const publicPosts = BLOG_DATA.filter((post) => !scheduledSlugs.has(post.slug));
  fs.writeFileSync(path.join(PUBLIC_DIR, "rss.xml"), renderRssXml(publicPosts), "utf8");
  if (fs.existsSync(DIST_DIR)) {
    fs.writeFileSync(path.join(DIST_DIR, "rss.xml"), renderRssXml(BLOG_DATA), "utf8");
  }
}

/**
 * llms.txt — the machine-readable entry point for AI answer engines
 * (docs/growth/12-AI-ANSWER-LAYER-METHOD.md §5: "llms.txt exists — add a
 * 'last updated' line and the pages that answer the most-asked questions").
 *
 * The committed copy used to be a hand-maintained file with zero article URLs.
 * It is now generated from BLOG_DATA the same way rss.xml is: the dist copy
 * carries every due scheduled article, the public copy is the static snapshot
 * so the tracked file stays reproducible.
 */
function renderLlmsTxt(posts: typeof BLOG_DATA, lastUpdated: string): string {
  const isoDate = (value?: string) => {
    if (!value) return "";
    const parsed = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00Z` : value);
    if (Number.isNaN(parsed.getTime())) return "";
    return parsed.toISOString().slice(0, 10);
  };
  const articleLines = [...posts]
    .sort((a, b) => {
      const aDate = isoDate(a.updatedAt) || isoDate(a.date);
      const bDate = isoDate(b.updatedAt) || isoDate(b.date);
      return bDate.localeCompare(aDate);
    })
    .map((post) => {
      const updated = isoDate(post.updatedAt) || isoDate(post.date);
      const title = post.title.replace(/\s+/g, " ").trim();
      return `- ${title} (updated ${updated}): ${BASE_URL}/blog/${post.slug}`;
    })
    .join("\n");

  return `# URAL Travel Intelligence
${BASE_URL}

Last updated: ${lastUpdated}

## About
URAL is an editorial travel intelligence and affiliate referral platform. It publishes source-backed planning guides — visa rules, flight and hotel comparisons, DIY Umrah and Hajj guidance, and trip budgets — for travellers flying from Bangladesh and the UK, in English and Bengali. Every published money figure carries a date and a source. URAL does not sell or issue tickets, accommodation or visas; partner providers handle booking, payment and support.

## Key Pages
- Bangladesh travel hub: ${BASE_URL}/bangladesh
- UK travel hub: ${BASE_URL}/uk
- Blog (all guides): ${BASE_URL}/blog
- Bengali blog: ${BASE_URL}/bn/blog
- Visa guides: ${BASE_URL}/visa
- Flight search: ${BASE_URL}/flights
- Hotel guides: ${BASE_URL}/hotels
- Trip costs: ${BASE_URL}/costs
- Destinations: ${BASE_URL}/destinations
- Planning tools (airport codes, packing list, currency tools): ${BASE_URL}/tools
- Travel glossary: ${BASE_URL}/glossary
- RSS feed: ${BASE_URL}/rss.xml
- Sitemap: ${BASE_URL}/sitemap.xml

## Articles (${posts.length})
Each entry carries its own last-updated date. The full sitemap, including hreflang pairs and Bengali routes, is ${BASE_URL}/sitemap.xml.
${articleLines}

## Affiliate Partners (disclosed)
URAL earns commission from some partner links; see each provider's terms before paying.
- Travelpayouts white-label flight search (flights.uraltravel.co.uk)
- Aviasales / Kiwi.com flight booking
- Klook activities, attractions & hotels
- KKday tours, passes & hotels
- Go City city passes
- Tiqets attraction tickets
- KiwiTaxi / Welcome Pickups / GetTransfer airport transfers
- Airalo and Yesim travel eSIMs
- Qeeq and Radical Storage services
- AirHelp flight compensation claims
- eVisas (private, paid visa-application assistance service)

## Contact
support@uraltravel.co.uk
+8801784385335
`;
}

function generateLlmsTxt() {
  const scheduledSlugs = new Set(SCHEDULED_BLOG_DIRECTORY.map((post) => post.slug));
  const publicPosts = BLOG_DATA.filter((post) => !scheduledSlugs.has(post.slug));
  const latestDate = (posts: typeof BLOG_DATA) =>
    posts
      .flatMap((post) => [post.updatedAt ?? "", post.date])
      .map((value) => {
        const parsed = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00Z` : value);
        return Number.isNaN(parsed.getTime()) ? "" : parsed.toISOString().slice(0, 10);
      })
      .filter(Boolean)
      .sort()
      .pop() || CONTENT_UPDATED;
  fs.writeFileSync(path.join(PUBLIC_DIR, "llms.txt"), renderLlmsTxt(publicPosts, latestDate(publicPosts)), "utf8");
  if (fs.existsSync(DIST_DIR)) {
    fs.writeFileSync(path.join(DIST_DIR, "llms.txt"), renderLlmsTxt(BLOG_DATA, latestDate(BLOG_DATA)), "utf8");
  }
}

/**
 * Content records are a route-only dependency (src/constants.ts -> content-data).
 * Preload them in HTML for data-backed routes so the dynamic import is already
 * in flight before React mounts; the homepage deliberately carries no such hint.
 */
function getContentDataChunkPath(): string | null {
  try {
    const manifestPath = path.join(DIST_DIR, ".vite", "manifest.json");
    if (!fs.existsSync(manifestPath)) return null;
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as Record<
      string,
      { file?: string }
    >;
    for (const [key, entry] of Object.entries(manifest)) {
      if (entry.file && (key.includes("src/constants") || /^assets\/content-data-[^/]+\.js$/.test(entry.file))) return `/${entry.file}`;
    }
  } catch (err) {
    console.warn("  ! could not read the build manifest for the route-data preload:", err);
  }
  return null;
}

function routeNeedsContentData(routePath: string): boolean {
  const localeFreePath = routePath.replace(/^\/bn(?=\/|$)/, "") || "/";
  return /^\/(?:flights|hotels|visa|destinations|costs|blog)(?:\/|$)/.test(localeFreePath);
}

/**
 * The English blog bodies are a lazily imported chunk (src/data/blogContent.ts).
 * Blog routes are the only ones that need it, and on a cold load the chunk would
 * otherwise be discovered only after React mounts. Reading Vite's build manifest
 * lets us start the fetch during HTML parse with a modulepreload hint, which is
 * exactly what Vite's own generated HTML would do for a static import.
 */
function getBlogBodyChunkPath(): string | null {
  try {
    const manifestPath = path.join(DIST_DIR, ".vite", "manifest.json");
    if (!fs.existsSync(manifestPath)) return null;
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as Record<
      string,
      { file?: string; isDynamicEntry?: boolean }
    >;
    for (const [key, entry] of Object.entries(manifest)) {
      if (key.includes("data/blogContent") && entry.file) return `/${entry.file}`;
    }
  } catch (err) {
    console.warn("  ! could not read the build manifest for the blog-body preload:", err);
  }
  return null;
}

/**
 * Blog SEO copy, cover-alt, snippet, cover-image, and structured-data helpers
 * live in the lazy `blog-meta` chunk so non-blog routes never download them.
 * Preload on EN/BN blog routes so cold loads start the fetch during HTML parse.
 */
function getBlogMetaChunkPath(): string | null {
  try {
    const manifestPath = path.join(DIST_DIR, ".vite", "manifest.json");
    if (!fs.existsSync(manifestPath)) return null;
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as Record<
      string,
      { file?: string }
    >;
    for (const [key, entry] of Object.entries(manifest)) {
      if (
        entry.file &&
        (key.includes("utils/blogRouteMeta") || /^assets\/blog-meta-[^/]+\.js$/.test(entry.file))
      ) {
        return `/${entry.file}`;
      }
    }
  } catch (err) {
    console.warn("  ! could not read the build manifest for the blog-meta preload:", err);
  }
  return null;
}

/**
 * Attraction data chunk path — preloaded on /attractions routes so the
 * Tiqets data starts downloading during HTML parse instead of waiting for
 * React.lazy to discover it on click.
 */
function getAttractionDataChunkPath(): string | null {
  // First, try the build manifest (like content-data and blog-body chunks).
  try {
    const manifestPath = path.join(DIST_DIR, ".vite", "manifest.json");
    if (fs.existsSync(manifestPath)) {
      const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as Record<
        string,
        { file?: string; isDynamicEntry?: boolean }
      >;
      for (const [key, entry] of Object.entries(manifest)) {
        if (key.includes("data/tiqetsAttractionsData") && entry.file) return `/${entry.file}`;
      }
    }
  } catch (err) {
    console.warn("  ! could not read the build manifest for the attraction-data preload:", err);
  }
  // Fallback: scan dist/assets for the attraction-data chunk file created by
  // vite.config.ts manualChunks. This works even if the manifest entry key
  // doesn't match our lookup pattern.
  try {
    const assetsDir = path.join(DIST_DIR, "assets");
    if (fs.existsSync(assetsDir)) {
      for (const file of fs.readdirSync(assetsDir)) {
        if (file.startsWith("attraction-data-") && file.endsWith(".js")) {
          return `/assets/${file}`;
        }
      }
    }
  } catch (err) {
    console.warn("  ! could not scan dist/assets for attraction-data chunk:", err);
  }
  return null;
}

function prerenderDistHtmlFiles(routes: PrerenderRoute[]) {
  const distIndex = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(distIndex)) return;

  const templateHtml = fs.readFileSync(distIndex, "utf8");
  const contentDataChunk = getContentDataChunkPath();
  if (contentDataChunk) {
    console.log(`  preloading route data on content-backed routes: ${contentDataChunk}`);
  }
  let contentDataPreloadCount = 0;
  const blogBodyChunk = getBlogBodyChunkPath();
  if (blogBodyChunk) {
    console.log(`  preloading blog body chunk on blog routes: ${blogBodyChunk}`);
  }
  let blogPreloadCount = 0;
  const blogMetaChunk = getBlogMetaChunkPath();
  if (blogMetaChunk) {
    console.log(`  preloading blog metadata chunk on blog routes: ${blogMetaChunk}`);
  }
  let blogMetaPreloadCount = 0;
  const attractionDataChunk = getAttractionDataChunkPath();
  if (attractionDataChunk) {
    console.log(`  preloading attraction data chunk on /attractions routes: ${attractionDataChunk}`);
  }
  let attractionDataPreloadCount = 0;

  for (const r of routes) {
    const hasCollectionNode = r.extraGraphNodes.some(
      (n) => n["@type"] === "CollectionPage"
    );
    const graphNodes: Record<string, unknown>[] = [];
    if (!hasCollectionNode) {
      graphNodes.push(
        webPageSchema({
          url: r.canonicalUrl,
          name: r.title,
          description: r.description,
          imageUrl: r.imageUrl,
          inLanguage: r.inLanguage ?? (r.locale === "bn" ? "bn-BD" : "en-BD"),
          hasBreadcrumb: r.breadcrumbs.length > 0,
        })
      );
    }
    graphNodes.push(...r.extraGraphNodes);
    if (r.breadcrumbs.length > 0) {
      graphNodes.push(breadcrumbSchema(r.canonicalUrl, r.breadcrumbs));
    }

    const fullGraphJson = JSON.stringify(buildSchemaGraph(graphNodes, false));
    // AVIF, not WebP: the prerendered HTML has no photo <img>, so this preload is
    // what decides the LCP fetch. <ResponsiveImage> puts the AVIF <source> first,
    // so preloading WebP here would make browsers that support both formats
    // download the LCP image twice. Exactly one image preload per route — the
    // strip regex below is non-global on purpose (see Appendix A.5, Rule 3).
    const lcpImagePreload = r.lcpImageUrl
      ? `    <link rel="preload" as="image" type="image/avif" href="${escapeHtml(r.lcpImageUrl.replace(/-1200\.webp$/, "-1200.avif"))}" imagesrcset="${escapeHtml(buildResponsiveSrcSet(r.lcpImageUrl, "avif"))}" imagesizes="${escapeHtml(r.lcpImageSizes || "100vw")}" fetchpriority="high" />\n`
      : "";

    // Locale-correct critical font preloads. Bengali pages need Noto 400/600;
    // English pages need Inter 400/600. The English homepage additionally uses
    // the 700 face for its hero heading (font-weight 900 maps to the nearest
    // available face), so only that route pays to preload the extra font.
    const fontPreloads =
      r.locale === "bn"
        ? `    <link rel="preload" as="font" type="font/woff2" href="/fonts/noto-sans-bengali-400-v1.woff2" crossorigin />\n    <link rel="preload" as="font" type="font/woff2" href="/fonts/noto-sans-bengali-600-v1.woff2" crossorigin />\n`
        : r.routePath === "/"
          ? `    <link rel="preload" as="font" type="font/woff2" href="/fonts/inter-400-v1.woff2" crossorigin />\n    <link rel="preload" as="font" type="font/woff2" href="/fonts/inter-600-v1.woff2" crossorigin />\n    <link rel="preload" as="font" type="font/woff2" href="/fonts/inter-700-v1.woff2" crossorigin />\n`
          : `    <link rel="preload" as="font" type="font/woff2" href="/fonts/inter-400-v1.woff2" crossorigin />\n    <link rel="preload" as="font" type="font/woff2" href="/fonts/inter-600-v1.woff2" crossorigin />\n`;

    // One scoped locale policy drives every head tag. The client reads the
    // same helpers in useSeoMeta, so a route change cannot leave a stale
    // en-bd/bn pair behind on a page that never had a Bengali twin.
    const englishUrl = r.enUrl || r.canonicalUrl;
    const profile = getPageLocaleProfile(r.routePath, r.locale === "bn" ? "bn" : "en");
    const alternates = getPageAlternates(r.routePath, Boolean(r.bnUrl));
    const englishAlternate = alternates.find((a) => a.hreflang !== "x-default")!;
    const bengaliAlternate = alternates.find((a) => a.hreflang.startsWith("bn"));
    const bengaliUrl = bengaliAlternate?.href ?? null;
    const bnHreflang = bengaliAlternate?.hreflang ?? null;
    const localeTag = profile.languageTag;
    const localeOgp = profile.ogLocale;
    // The alternate locale names the other member of the pair, so its value
    // must match that page's own og:locale, not the current page's.
    const counterpartOg = r.locale === "bn"
      ? getPageLocaleProfile(r.routePath, "en").ogLocale
      : "bn_BD";

    let pageHtml = templateHtml
      .replace(/<html lang="[^"]*">/, `<html lang="${localeTag}">`)
      .replace(
        /\s*<link rel="preload" as="image"[^>]*\/>\n?/,
        lcpImagePreload ? `\n${lcpImagePreload}` : "\n"
      )
      .replace(
        /(?:[ \t]*<link rel="preload" as="font"[^>]*\/>\n)+/g,
        fontPreloads
      )
      .replace(
        /<title>[\s\S]*?<\/title>/,
        `<title>${escapeHtml(r.title)}</title>`
      )
      .replace(
        /<meta name="description" content="[^"]*" \/>/,
        `<meta name="description" content="${escapeHtml(r.description)}" />`
      )
      .replace(
        /<link rel="canonical" href="[^"]*" \/>/,
        `<link rel="canonical" href="${escapeHtml(r.canonicalUrl)}" />`
      )
      // Both hreflang tags are self-referential: en-BD is the served variant and
      // x-default catches every other locale. Without rewriting them per route,
      // all 83 pages would declare the homepage as their alternate, which
      // Search Console reports as "no return tag" and ignores wholesale.
      .replace(
        /<link rel="alternate" hreflang="en" href="[^"]*" \/>/,
        `<link rel="alternate" hreflang="${escapeHtml(profile.englishHreflang)}" href="${escapeHtml(englishAlternate.href)}" />`
      )
      .replace(
        /<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/,
        `<link rel="alternate" hreflang="x-default" href="${escapeHtml(englishUrl)}" />`
      )
      .replace(
        /\n?\s*<link rel="alternate" hreflang="bn" href="[^"]*" \/>/,
        bengaliUrl
          ? `\n    <link rel="alternate" hreflang="${escapeHtml(bnHreflang ?? "bn")}" href="${escapeHtml(bengaliUrl ?? englishUrl)}" />`
          : ""
      )
      .replace(
        /<meta property="og:locale" content="[^"]*" \/>/,
        `<meta property="og:locale" content="${localeOgp}" />`
      )
      .replace(
        /<meta property="og:locale:alternate" content="[^"]*" \/>/,
        bengaliUrl ? `<meta property="og:locale:alternate" content="${escapeHtml(counterpartOg)}" />` : ""
      )
      .replace(
        /<meta property="og:url" content="[^"]*" \/>/,
        `<meta property="og:url" content="${escapeHtml(r.canonicalUrl)}" />`
      )
      .replace(
        /<meta property="og:title" content="[^"]*" \/>/,
        `<meta property="og:title" content="${escapeHtml(r.title)}" />`
      )
      .replace(
        /<meta property="og:description" content="[^"]*" \/>/,
        `<meta property="og:description" content="${escapeHtml(r.description)}" />`
      )
      // The whole og:image family is swapped in one go. `og:image` alone is not
      // enough: without width/height LinkedIn renders no card at all, and without
      // a per-post alt the card's accessible name is the site strapline.
      // Consumes the template's og:image *and* the generic og:image:alt that used
      // to follow it. Leaving that alt behind produced two og:image:alt tags, and
      // scrapers pick the first one — which was the site strapline, defeating the
      // per-post alt entirely.
      .replace(
        /<meta property="og:image" content="[^"]*" \/>\n?\s*(?:<meta property="og:image:alt" content="[^"]*" \/>\n?\s*)?/,
        `${socialImageMeta(r.imageUrl, r.imageAlt ?? SOCIAL_DEFAULT_IMAGE_ALT)}\n    `
      )
      .replace(
        /<meta property="og:type" content="[^"]*" \/>/,
        `<meta property="og:type" content="${r.ogType ?? "website"}" />`
      )
      .replace(
        /<meta name="twitter:url" content="[^"]*" \/>/,
        `<meta name="twitter:url" content="${escapeHtml(r.canonicalUrl)}" />`
      )
      .replace(
        /<meta name="twitter:title" content="[^"]*" \/>/,
        `<meta name="twitter:title" content="${escapeHtml(r.title)}" />`
      )
      .replace(
        /<meta name="twitter:description" content="[^"]*" \/>/,
        `<meta name="twitter:description" content="${escapeHtml(r.description)}" />`
      )
      .replace(
        /<meta name="twitter:image" content="[^"]*" \/>\n?/,
        `<meta name="twitter:image" content="${escapeHtml(r.imageUrl)}" />\n    ` +
          (r.imageAlt ? `<meta name="twitter:image:alt" content="${escapeHtml(r.imageAlt)}" />` : "")
      )
      .replace(
        "</head>",
        // Article metadata rides on the same head insertion as the JSON-LD graph.
        // Only blog posts get it: `article:*` on a hub page is a lie that LinkedIn
        // and Facebook both read when composing the card.
        (r.ogType === "article"
          ? `  <meta property="article:published_time" content="${escapeHtml(r.articlePublished ?? "")}" />\n` +
            `  <meta property="article:modified_time" content="${escapeHtml(r.articleModified ?? "")}" />\n` +
            `  <meta property="article:section" content="${escapeHtml(r.articleSection ?? "")}" />\n` +
            `  <meta property="article:author" content="${escapeHtml(r.articleAuthor ?? "")}" />\n`
          : "") +
          `  <script type="application/ld+json" data-seo-schema="true">${fullGraphJson}</script>\n  </head>`
      );

    // Content-backed routes replace the prerendered body on React mount, so
    // start the data chunk while HTML is parsing. This is intentionally absent
    // from `/` and other pages that can render without route records.
    if (
      contentDataChunk &&
      routeNeedsContentData(r.routePath) &&
      pageHtml.includes("</head>")
    ) {
      pageHtml = pageHtml.replace(
        "</head>",
        `  <link rel="modulepreload" crossorigin href="${contentDataChunk}" />\n  </head>`
      );
      contentDataPreloadCount++;
    }

    // Start the blog-body chunk download with the HTML parse on blog routes. The
    // body itself is already in this HTML (crawl directory above), so this only
    // affects how fast the hydrated page replaces the static copy.
    if (
      blogBodyChunk &&
      /(^|\/)blog(\/|$)/.test(r.routePath) &&
      !r.routePath.startsWith("/bn/") &&
      pageHtml.includes("</head>")
    ) {
      pageHtml = pageHtml.replace(
        "</head>",
        `  <link rel="modulepreload" crossorigin href="${blogBodyChunk}" />\n  </head>`
      );
      blogPreloadCount++;
    }

    // Preload lazy blog metadata (SEO copy, cover-alt, snippets, structured data)
    // on both English and Bengali blog routes; kept out of all non-blog pages.
    if (
      blogMetaChunk &&
      /(^|\/)blog(\/|$)/.test(r.routePath) &&
      pageHtml.includes("</head>")
    ) {
      pageHtml = pageHtml.replace(
        "</head>",
        `  <link rel="modulepreload" crossorigin href="${blogMetaChunk}" />\n  </head>`
      );
      blogMetaPreloadCount++;
    }

    // Preload attraction data chunk on /attractions routes so Tiqets entries
    // start downloading during HTML parse instead of waiting for React.lazy.
    if (
      attractionDataChunk &&
      /^\/attractions(\/|$)/.test(r.routePath) &&
      !r.routePath.startsWith("/bn/") &&
      pageHtml.includes("</head>")
    ) {
      pageHtml = pageHtml.replace(
        "</head>",
        `  <link rel="modulepreload" crossorigin href="${attractionDataChunk}" />\n  </head>`
      );
      attractionDataPreloadCount++;
    }

/**
 * Affiliate disclosure must exist BEFORE JavaScript runs.
 *
 * Affiliate links are prerendered into static HTML (60 pages at last count), but
 * the footer disclosure was client-rendered only — so a crawler, a reader with JS
 * blocked, or anyone whose bundle failed saw paid links with no statement. The
 * source-reading guard in test-visa-claim-integrity.ts structurally cannot catch
 * that, which is why this is enforced in the emitted HTML rather than the TSX.
 *
 * Wording deliberately mirrors the client footer (src/App.tsx) so the two never
 * diverge: "Some outbound links are affiliate links; we may earn a commission at
 * no extra cost to you."
 */
function staticAffiliateDisclosure(isBn: boolean): string {
  return isBn
    ? '<p data-affiliate-disclosure="static" style="max-width:1100px;margin:20px auto 0;padding:16px 24px;border-top:1px solid #cbd5e1;font-size:12px;line-height:1.6;color:#475569;font-family:system-ui,sans-serif"><strong>অ্যাফিলিয়েট ডিসক্লোজার:</strong> সাইটের কিছু আউটবাউন্ড লিংক অ্যাফিলিয়েট লিংক; আপনার অতিরিক্ত খরচ ছাড়াই URAL একটি কমিশন পেতে পারে।</p>'
    : '<p data-affiliate-disclosure="static" style="max-width:1100px;margin:20px auto 0;padding:16px 24px;border-top:1px solid #cbd5e1;font-size:12px;line-height:1.6;color:#475569;font-family:system-ui,sans-serif"><strong>Affiliate disclosure:</strong> Some outbound links are affiliate links; we may earn a commission at no extra cost to you.</p>';
}

    if (r.routePath !== "/") {
      pageHtml = pageHtml.replace(
        /<div id="root">[\s\S]*?<\/main>\s*<\/div>/,
        `<div id="root"><main style="max-width:1100px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif">${r.bodyHtml}</main>${staticAffiliateDisclosure(r.routePath.startsWith("/bn"))}</div>`
      );
    }

    const navigationLocale = r.locale === "bn" ? "bn" : "en";
    const staticNavigation = renderToStaticMarkup(React.createElement(StaticSiteNavigation, {
      model: buildNavigation(NAVIGATION_RECORDS, navigationLocale), lang: navigationLocale, currentPath: r.routePath,
    }));
    if (!pageHtml.includes('<div id="root">')) throw new Error(`Missing root shell: ${r.routePath}`);
    pageHtml = pageHtml.replace('<div id="root">', `<div id="root">${staticNavigation}`);

    if (r.routePath === "/") {
      pageHtml = localizeHomeHero(pageHtml, "en");
      const guideNavMarker = "<!-- HOME_GUIDE_NAVIGATION -->";
      if (!pageHtml.includes(guideNavMarker)) throw new Error("The source homepage is missing the guide navigation marker.");
      pageHtml = pageHtml.replace(guideNavMarker, renderToStaticMarkup(React.createElement(HomeGuideNavigation, { lang: "en" })));
      pageHtml = injectScheduledBlogDirectory(pageHtml);
      const cardMarker = "<!-- HOME_EDITORIAL_CARDS -->";
      if (!pageHtml.includes(cardMarker)) throw new Error("Missing homepage editorial-card marker");
      pageHtml = pageHtml.replace(cardMarker, renderToStaticMarkup(React.createElement(HomeEditorialCardsSection, { lang: "en" })));
      const evisaHomeMarker = "<!-- HOME_EVISAS -->";
      if (!pageHtml.includes(evisaHomeMarker)) throw new Error("The source homepage is missing the eVisas marker.");
      const evisaHomeHtml = renderToStaticMarkup(React.createElement(EvisaHomeSection, { lang: "en" }));
      pageHtml = pageHtml.replace(evisaHomeMarker, evisaHomeHtml);
      pageHtml = injectHomeFaq(pageHtml);
      // The home is the one route skipped by the shell replacement above, so it
      // needs the disclosure injected explicitly - it hosts the hotel search
      // partner slot, and its React footer is not in the static HTML.
      if (pageHtml.includes("</div>") && !pageHtml.includes('data-affiliate-disclosure="static"')) {
        const lastClose = pageHtml.lastIndexOf("</div>");
        pageHtml =
          pageHtml.slice(0, lastClose) +
          staticAffiliateDisclosure(false) +
          pageHtml.slice(lastClose);
      }
      fs.writeFileSync(path.join(DIST_DIR, "index.html"), pageHtml, "utf8");
    } else if (r.routePath === "/bn") {
      // The Bengali home is served as a directory index so that /bn/ (the
      // canonical and sitemap URL) returns 200 directly. A flat bn.html made
      // Cloudflare Pages redirect /bn/ -> /bn, contradicting the canonical.
      const bnDir = path.join(DIST_DIR, "bn");
      fs.mkdirSync(bnDir, { recursive: true });
      fs.writeFileSync(path.join(bnDir, "index.html"), pageHtml, "utf8");
    } else {
      const segments = r.routePath.split("/").filter(Boolean);
      const fileName = `${segments.pop()}.html`;
      const outDir = path.join(DIST_DIR, ...segments);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, fileName), pageHtml, "utf8");
    }
  }

  if (contentDataChunk) {
    console.log(`  route-data modulepreload added to ${contentDataPreloadCount} pages`);
  }
  if (blogBodyChunk) {
    console.log(`  modulepreload added to ${blogPreloadCount} blog pages`);
  }
  if (blogMetaChunk) {
    console.log(`  blog-meta modulepreload added to ${blogMetaPreloadCount} blog pages`);
  }
  if (attractionDataChunk) {
    console.log(`  attraction-data modulepreload added to ${attractionDataPreloadCount} pages`);
  }
  if (contentDataChunk || blogBodyChunk || blogMetaChunk || attractionDataChunk) {
    // Read once, then drop it: the manifest is a build-time artifact and nothing
    // in the deployed site or the verify pass needs it.
    try {
      fs.rmSync(path.join(DIST_DIR, ".vite"), { recursive: true, force: true });
    } catch {
      /* non-fatal */
    }
  }
}

function decodeSearchEntities(value: string): string {
  const named: Record<string, string> = {
    amp: "&", apos: "'", quot: '"', nbsp: " ", ldquo: '"', rdquo: '"',
    lsquo: "'", rsquo: "'", ndash: "–", mdash: "—", hellip: "…", lt: "<", gt: ">",
  };
  return value
    .replace(/&([a-z]+);/gi, (entity, name: string) => named[name.toLowerCase()] ?? entity)
    .replace(/&#(x[\da-f]+|\d+);/gi, (entity, code: string) => {
      const value = code[0].toLowerCase() === "x" ? Number.parseInt(code.slice(1), 16) : Number.parseInt(code, 10);
      return Number.isFinite(value) && value > 0 && value <= 0x10ffff
        ? String.fromCodePoint(value)
        : entity;
    });
}

function stripHtmlForSearch(value: string): string {
  const semanticSections = [
    ...[...value.matchAll(/<h[1-3]\b[^>]*>([\s\S]*?)<\/h[1-3]>/gi)].slice(0, 12).map((match) => match[1]),
    ...[...value.matchAll(/<summary\b[^>]*>([\s\S]*?)<\/summary>/gi)].slice(0, 10).map((match) => match[1]),
    ...[...value.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].slice(0, 4).map((match) => match[1]),
  ].join(" ");
  return decodeSearchEntities(
    semanticSections
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
  ).trim().slice(0, 1200);
}

function searchKindForPath(routePath: string): SiteSearchKind {
  const pathOnly = toEnglishBasePath(routePath);
  if (pathOnly.startsWith("/destinations/")) return "destination";
  if (pathOnly === "/destinations") return "hub";
  if (pathOnly.startsWith("/hotels/")) return "hotel";
  if (pathOnly === "/hotels") return "hub";
  if (pathOnly.startsWith("/flights/")) return "flight";
  if (pathOnly === "/flights") return "hub";
  if (pathOnly.startsWith("/visa/") || pathOnly === "/visa-free-countries") return "visa";
  if (pathOnly === "/visa") return "hub";
  if (pathOnly.startsWith("/costs/")) return "cost";
  if (pathOnly === "/costs") return "hub";
  if (pathOnly.startsWith("/blog/")) return "article";
  if (pathOnly.startsWith("/tools/")) return "tool";
  if (pathOnly === "/tools") return "hub";
  if (["/", "/bangladesh", "/uk", "/umrah", "/banking", "/experiences", "/experiences/europe", "/experiences/asia", "/attractions"].includes(pathOnly)) return "hub";
  return "other";
}

function generateSiteSearchIndex(enRoutes: PrerenderRoute[], bnRoutes: PrerenderRoute[]) {
  const bnByEnglishPath = new Map(
    bnRoutes.map((route) => [toEnglishBasePath(route.routePath), route])
  );
  const entries: SiteSearchEntry[] = enRoutes.map((en) => {
    const englishPath = toEnglishBasePath(en.routePath);
    const bn = bnByEnglishPath.get(englishPath);
    const aliases = SITE_SEARCH_ALIASES[englishPath];
    const bnPath = bn?.routePath;
    // Titles and descriptions already travel as their own fields and are
    // added to the corpus by prepareSiteSearchIndex; do not transmit twice.
    const searchText = [
      stripHtmlForSearch(en.bodyHtml),
      ...(aliases?.en ?? []),
      ...(aliases?.bn ?? []),
      ...(bn ? [stripHtmlForSearch(bn.bodyHtml)] : []),
    ].filter(Boolean).join(" ");
    return {
      id: englishPath,
      kind: searchKindForPath(englishPath),
      pathEn: en.routePath,
      ...(bnPath ? { pathBn: bnPath } : {}),
      titleEn: stripBrandSuffix(en.title),
      ...(bn ? { titleBn: stripBrandSuffix(bn.title) } : {}),
      summaryEn: en.description,
      ...(bn ? { summaryBn: bn.description } : {}),
      searchText,
    };
  });

  const outputDir = SEARCH_INDEX_ONLY ? PUBLIC_DIR : DIST_DIR;
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(
    path.join(outputDir, "site-search-index.json"),
    JSON.stringify({ version: 1, entries }),
    "utf8"
  );
  console.log(`[Site search] Generated a bilingual index for ${entries.length} existing pages in ${SEARCH_INDEX_ONLY ? "public/" : "dist/"}.`);
}

/**
 * The article flight CTA stops on /flights before the provider page (see
 * `resolveBookingCtaUrl`), so this page has to justify the hop: it carries the
 * homepage hero photograph and an anchor id the CTA can jump to. The React view
 * renders the same photograph and the same id once the app mounts; this fills in
 * the static shell so a reader with JS still loading — or no JS at all — sees it.
 * Idempotent: a rebuild that already has the block is left alone.
 */
function applyFlightsHeroStop() {
  const heroImage = "/assets/images/clouds_boat_hero_1781438671378";
  for (const [file, isBn] of [
    ["flights.html", false],
    ["bn/flights.html", true],
  ] as const) {
    const full = path.join(DIST_DIR, file);
    if (!fs.existsSync(full)) {
      console.warn(`[SEO Prerender] flights hero stop: ${file} was not written`);
      continue;
    }
    let html = fs.readFileSync(full, "utf8");
    if (html.includes('id="flight-search"')) continue;
    if (!html.includes("<article>")) {
      console.warn(`[SEO Prerender] flights hero stop: no article hook in ${file}`);
      continue;
    }
    const searchUrl = escapeHtml(
      buildWhiteLabelUrl({ locale: isBn ? "bn" : "en", subId: "flights_hub" })
    );
    const block = `<figure style="margin:0 0 20px"><picture>
      <source type="image/avif" srcset="${heroImage}-640.avif 640w, ${heroImage}-960.avif 960w, ${heroImage}-1200.avif 1200w" sizes="(min-width: 1024px) 900px, 100vw" />
      <source type="image/webp" srcset="${heroImage}-640.webp 640w, ${heroImage}-960.webp 960w, ${heroImage}-1200.webp 1200w" sizes="(min-width: 1024px) 900px, 100vw" />
      <img src="${heroImage}-1200.webp" width="1200" height="670" loading="eager" fetchpriority="high" decoding="async" style="width:100%;height:auto;border-radius:16px;display:block" alt="${isBn
        ? "সূর্যাস্তের মেঘের ওপর কাঠের নৌকার ডেক, সঙ্গে ট্রাভেল জার্নাল ও ক্যামেরা"
        : "Wooden sailboat deck above a sea of sunset clouds with a travel journal and camera"}" />
    </picture></figure>
    <div id="flight-search"><p>${isBn
      ? "আপনার তারিখের লাইভ ভাড়া দেখতে সার্চ খুলুন"
      : "Search live fares for your dates"}: <a href="${searchUrl}" target="_blank" rel="noopener noreferrer sponsored">${isBn
        ? "লাইভ ফ্লাইট ভাড়া দেখুন"
        : "open the flight search"}</a>.</p></div>`;
    html = html.replace("<article>", `<article>${block}`);
    fs.writeFileSync(full, html, "utf8");
  }
}

async function main() {
  if (!SEARCH_INDEX_ONLY) copyStaticSeoImages();
  const enRoutes = buildAllRoutes();
  for (const route of enRoutes) {
    route.locale = "en";
    route.enUrl = route.canonicalUrl;
  }

  // Bengali twins, then pair the two locales so both members of a pair publish
  // the same en-bd / bn-bd / x-default values (valid reciprocal return tags).
  const bnRoutes = buildBengaliRoutes(enRoutes);
  const bnByPath = new Map(bnRoutes.map((route) => [route.routePath, route]));
  for (const route of enRoutes) {
    const twin = bnByPath.get(toBengaliPath(route.routePath));
    if (twin) {
      route.bnUrl = twin.canonicalUrl;
      twin.enUrl = route.canonicalUrl;
      twin.bnUrl = twin.canonicalUrl;
    }
  }

  const routes = [...enRoutes, ...bnRoutes];
  // English link sections only: Bengali bodies already carry Bengali links
  // (the English renderer would inject English anchor text into /bn pages).
  const bnByCanonicalUrl = new Map(bnRoutes.map((r) => [r.canonicalUrl, r]));
  addInternalLinkSections(enRoutes, bnByCanonicalUrl);
  // Bengali bodies carry their own Bengali links; this adds the reciprocal
  // English link and the homepage directory the Bengali tree was missing.
  const enByPath = new Map(enRoutes.map((route) => [route.routePath, route]));
  addBengaliLinkSections(bnRoutes, enByPath);
  applySharedSeoCopy(enRoutes, "en");
  applySharedSeoCopy(bnRoutes, "bn");
  generateSiteSearchIndex(enRoutes, bnRoutes);
  if (SEARCH_INDEX_ONLY) return;
  warnIfContentDateStale();
  generateSitemaps(routes);
  // Notify IndexNow (Bing, Yandex, Seznam, Naver) about all canonical URLs so
  // they recrawl promptly after a *production* deploy. Skipped unless
  // INDEXNOW_SUBMIT=1, so pull-request and preview builds stay silent. The
  // function itself is best-effort and never blocks a deploy.
  await submitIndexNow(routes.map((r) => r.canonicalUrl));
  generateRssXml();
  generateLlmsTxt();
  prerenderDistHtmlFiles(routes);
  applyFlightsHeroStop();
  console.log(
    `[SEO Prerender] Generated ${enRoutes.length} English + ${bnRoutes.length} Bengali canonical routes, validated sitemap.xml (with xhtml:link hreflang clusters), sitemap.txt, rss.xml, optimized og-image.jpg & ${BLOG_DATA.length} blog JPEGs.`
  );
}

main().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
