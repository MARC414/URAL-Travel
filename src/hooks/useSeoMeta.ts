import { useEffect, useRef } from "react";
import { trackPageView } from "../utils/analytics";
import { hasBengaliCounterpart, SITE_ORIGIN } from "../utils/localeRoutes";
import { SLUG_TO_TOOL_TAB, toolPathForTab } from "../utils/toolRoutes";
import { getPageAlternates, getPageLocaleProfile } from "../utils/pageLocale";
import { toEnglishBasePath } from "../utils/localeRoutes";
import {
  generateFaqSchema,
  getFaqSchemaForPage,
  SERVICE_TOOLS_FAQS,
  SERVICE_CONTACT_FAQS,
  SERVICE_TRAVEL_SERVICES_FAQS,
  LANDING_DESTINATION_FAQS,
  LANDING_FLIGHT_FAQS,
  LANDING_HOTEL_FAQS,
  LANDING_VISA_FAQS,
  LANDING_COST_FAQS,
  PRE_DEPARTURE_SITEMAP_FAQS,
  type FAQItem,
  type SchemaQuestion,
  type FaqPageSchema,
} from "../utils/faqSchema";
import {
  breadcrumbSchema,
  webPageSchema,
  articleSchema,
  touristTripSchema,
  serviceSchema,
  collectionPageSchema,
  buildSchemaGraph,
  toIsoDate,
  parseAuthor,
} from "../utils/schema";

export interface SeoMetaProps {
  title: string;
  description: string;
  schema?: object | object[];
  breadcrumbs?: { name: string; url: string }[];
  faqs?: { question: string; answer: string }[];
  imageUrl?: string;
  inLanguage?: string;
  noindex?: boolean;
  defer?: boolean;
}

/**
 * FAQ content related to Hajj and Umrah preparation from Bangladesh. Emit it as
 * FAQPage markup only where the matching Q&A is visibly rendered; structured data
 * does not guarantee a Google rich result or ranking improvement.
 */
export const HAJJ_UMRAH_FAQS: FAQItem[] = [
  {
    question: "How can Bangladeshi citizens apply for an Umrah visa and use the Nusuk app in 2026?",
    answer:
      "Three routes exist and none of them publishes a BDT price. For the Ministry's Umrah visa the official FAQ states a government fee 'estimated at 300 Saudi Riyals' (checked 15 October 2026) and says an external agent cannot issue the visa without a service package covering accommodation and transport, so the all-in amount is what the approved platform or your agent shows at issuance. The same FAQ requires entry within three months of issuance and gives the permitted stay as 30 days in one answer and 90 days in another, so the dates printed on your own visa are the ones to plan from. Visit Saudi describes an airline-linked stopover of up to 96 hours, but current airline-specific eligibility and booking flows were not verified. Published foreign-visa categories are separate and do not guarantee visa approval or entry; see the Saudi visa guide for the sources. Umrah stays permit-gated: book the Umrah slot and the Madinah Rawdah permit on Nusuk (nusuk.sa), and treat Saudi Visa Bio enrollment as an instruction attached to your specific visa application (the Ministry lists Bangladesh for electronically issued Umrah visas).",
  },
  {
    question: "What is the official process for Hajj registration from Bangladesh?",
    answer:
      "Obligatory Hajj cannot be performed on an Umrah, Tourist, or Transit visa. Bangladeshi citizens must complete official Pre-Registration (Prak-Nibondhon) and Final Registration (Nibondhon) through the Bangladesh Ministry of Religious Affairs portal (hajj.gov.bd) using a valid National ID (NID), e-Passport, and biometric enrollment on the Saudi Visa Bio app under either the Government Hajj Package or a Ministry-licensed Hajj agency.",
  },
  {
    question: "How much does a 10-day DIY Umrah trip from Dhaka cost in Bangladeshi Taka (BDT)?",
    answer:
      "An independent 10-day Umrah trip from Dhaka (5 nights in Makkah and 4 nights in Madinah, family of 4 sharing) has a retained planning estimate of BDT 1,16,000 to BDT 1,32,000 per person for budget 3-star or shuttle-connected hotels, covering roundtrip flights, the Umrah e-Visa and ground transport. The range was checked on 14 October 2026 and was not re-priced in this update — it is not a live quote, and no agency-savings figure can be inferred without a matched, itemized quote on the same dates and inclusions.",
  },
  {
    question: "Can Bangladeshi passport holders perform Umrah on a 96-hour Saudi Stopover Transit Visa?",
    answer:
      "Visit Saudi describes airline-linked stopovers of up to 96 hours, including Umrah, and says travelers booking Saudia or flynas can apply. Its Saudia offer lists a free visa fee with separate application and insurance charges. Detailed airline eligibility, booking flows and total costs for a particular itinerary were not verified. Visa approval, entry and Nusuk appointments are not guaranteed.",
  },
  {
    question: "What is the best flight route from Dhaka (DAC) to Makkah and Madinah for Umrah?",
    answer:
      "The smartest flight strategy from Bangladesh is an Open-Jaw (Multi-City) ticket: fly inbound from Dhaka (DAC) to Jeddah (JED) to enter Ihram and perform Umrah first, take the Haramain High-Speed Train to Madinah, and fly outbound directly from Madinah (MED) back to Dhaka (DAC). This avoids the long return road transfer back to Jeddah Airport.",
  },
  {
    question: "Which Makkah and Madinah hotel zones are best for elderly Bangladeshi parents and wheelchair users?",
    answer:
      "For elderly parents or wheelchair users, the most popular Makkah search areas are Abraj Al Bait (Clock Tower) and Jabal Omar for the closest hotels to the Haram, and the Ajyad Street and Ibrahim Al Khalil streets for generally flatter approaches with familiar food options. In Madinah, the central Markazia North/West area sits near the Prophet's Mosque and the Ladies' Prayer Gates area. Distances, slopes and shuttle arrangements vary by property — confirm the exact address, walking route and access with your hotel before booking.",
  },
  {
    question: "How do Bangladeshi pilgrims book the Haramain High-Speed Bullet Train between Makkah, Jeddah, and Madinah?",
    answer:
      "Pilgrims can pre-book tickets online via the official Haramain High-Speed Railway portal (sar.hhr.sa) or mobile app using an endorsed Bangladeshi Dual-Currency Visa/Mastercard. On 14 October 2026 the operator listed a SAR 162 base Economy fare for Makkah–Madinah (basic fare, before VAT and fees; live checkout prices vary by date and occupancy). Check the current timetable and checkout price on the official portal before planning connections.",
  },
  {
    question: "What biometric, vaccination, and Dhaka airport documents are required before flying for Umrah or Hajj?",
    answer:
      "Before departing Hazrat Shahjalal International Airport (DAC), pilgrims should complete any biometrics their visa application requires — the current Saudi Ministry FAQ lists Bangladesh for biometric enrollment on electronically issued Umrah visas via the official Saudi Visa Bio app; it is not a universal requirement for every tourist or stopover traveler. Also carry an e-Passport valid for at least 6 months, a printed Umrah/Hajj e-Visa, confirmed roundtrip or multi-city air tickets, Makkah/Madinah hotel vouchers, a Meningococcal Meningitis (ACWY-135) vaccination certificate issued at least 10 days before travel, and endorsed foreign currency (USD/SAR cash or an active Dual-Currency Card).",
  },
];

/**
 * FAQ content for Umrah & Hajj from the United Kingdom. English-only (the /uk
 * hub has no /bn twin). Every figure below is drawn from URAL's published UK
 * guides so the numbers stay dated and sourced: flights from
 * uk-to-saudi-flights-umrah-direct-or-connecting (checked 14 Nov 2026, KAYAK),
 * visa routes from uk-passport-umrah-visa-eta-evisa-waiver-step-by-step
 * (FCDO entry requirements, checked 14 Nov 2026), and ATOL/payment protection
 * from uk-umrah-packages-atol-operator-checks (checked 18 Dec 2026) and
 * uk-hajj-umrah-fraud-guide (26 Nov 2026). Emit as FAQPage markup only where
 * the matching Q&A is visibly rendered.
 */
export const UK_UMRAH_FAQS: FAQItem[] = [
  {
    question: "What visa do UK passport holders need for Umrah in 2026?",
    answer:
      "British citizens use a Saudi electronic visa rather than a physical sticker visa. There are three routes, all checked against the FCDO entry-requirements page on 14 November 2026: (1) an ETA from ksavisa.sa, valid 730 days and multi-entry with up to 180 days total and no insurance; (2) the e-visa from visa.visitsaudi.com, valid 365 days and multi-entry with up to 90 days total, which carries travel insurance to SAR 100,000 and can sometimes be issued on arrival; and (3) the single-entry e-visa waiver from visa.mofa.gov.sa, up to 180 days, with no insurance, applied for 48 hours to 90 days before flying. Shared conditions for all routes: a passport valid for at least 6 months after arrival and a MenACWY vaccination certificate issued at least 10 days before entry. Approval and entry are not guaranteed, and Fard Hajj needs a separate, non-extendable visa booked through Nusuk only.",
  },
  {
    question: "How much do UK-to-Saudi flights cost for Umrah?",
    answer:
      "Fares checked on 14 November 2026 from KAYAK UK route pages (economy, one adult, before baggage): from London Heathrow (LHR) to Jeddah (JED) non-stop, operated by Saudia and British Airways (about 6h 05m), the typical non-stop return was £642–£949 with all-returns as low as £462–£624. From Manchester (MAN) to Jeddah, non-stop on Saudia only (about 6h 27m), the typical non-stop return was £631–£936 with all-returns £553–£824. Birmingham (BHX) has no non-stop to Jeddah — connections via Istanbul, Cairo or Doha (about 10h 36m via Cairo) ran £460–£667. There is no UK non-stop to Madinah (MED); the cheapest return from London to MED was £387 with one stop, and all-returns ran £494–£687. These are dated reference fares, not live quotes — compare before you book.",
  },
  {
    question: "Which UK airports fly non-stop to Makkah and Madinah?",
    answer:
      "For Jeddah (JED, the closest airport to Makkah), two UK airports offer non-stop service: London Heathrow (LHR) and Manchester (MAN), both on Saudia, with British Airways also operating the Heathrow route. Birmingham does not have a non-stop to Jeddah. For Madinah (MED) there is no UK non-stop at all, so itineraries that end the trip in Madinah use a one- or two-stop flight — which is the point of an open-jaw (JED out, MED return) route that avoids the long return road transfer to Jeddah. Confirm live schedules with the carrier before booking, because routes and non-stop status can change seasonally.",
  },
  {
    question: "Do I need an ATOL certificate when I book a UK Umrah package?",
    answer:
      "ATOL (Air Travel Organisers' Licensing) is insolvency protection run by the CAA for packages that include a flight — it is not travel insurance. Since 1973, and with 1,674 businesses licensed as of April 2026, it is a genuine safety marker for a flight-inclusive Umrah deal. Before paying, run three checks: confirm the operator's ATOL number resolves on the CAA checker at caa.co.uk (atol.org), confirm the ATOL certificate arrives with your payment, and confirm the operator is not on the CAA's 'websites to avoid' list. ATOL protects against operator insolvency; it does not cover the operator's service failures or cancellations caused by external events, so read the fine print on what is and is not covered.",
  },
  {
    question: "How is my payment protected if a UK travel operator fails?",
    answer:
      "If you pay by debit or credit card, two UK protections sit on top of ATOL. First, Section 75 of the Consumer Credit Act makes the card issuer jointly liable for a qualifying purchase over £100 and up to £30,000 — the threshold is the full purchase price, not just the deposit. Second, the Payment Systems Regulator's APP-reimbursement protection (for Authorised Push Payment fraud) can recover up to £85,000 per claim, applies to eligible payments from 7 October 2024, requires the transaction to be at most £100 over the reimbursable limit, and must be reported within 13 months. If an operator asks you to transfer money by APP, get that advice wrong and you can lose the whole amount — verify before you send it.",
  },
  {
    question: "What vaccination is required for Umrah from the UK?",
    answer:
      "Saudi Arabia requires a quadrivalent meningococcal (MenACWY / ACWY-135) vaccination certificate for Umrah travellers, issued at least 10 days before arrival, per the Saudi Ministry of Health regulations. Arrange it through your GP or a travel clinic well before your flight; the certificate is checked on entry. It is separate from the usual UK travel-health advice. If you travel in Hajj season, the Saudi authority also restricts non-Hajj visitors from flying into Jeddah, Madinah or Tabuk and may require a Hajj visa to board — so check your dates against the Hajj calendar, and note the FCDO currently advises against all but essential travel to Saudi Arabia (checked 14 November 2026).",
  },
  {
    question: "How do I book my Umrah slot and the Madinah Rawdah permit?",
    answer:
      "Book the Umrah slot and, for Madinah, the free Al-Rawdah Al-Sharifiyah appointment permit through the official Nusuk app and portal at haj.gov.sa. Slots are dynamic with no fixed weekly release day, so check availability in advance for your target dates. For the 1448H season the final visa-issuance date is 9 March 2027, the final entry date is 23 March 2027 and the final departure date is 7 April 2027. An Umrah, stopover or visit visa does not permit Fard Hajj; Hajj needs its own non-extendable visa arranged through Nusuk, and attempting Hajj without a permit carries fines of up to SAR 20,000 and, for deported overstayers, a 10-year re-entry ban.",
  },
  {
    question: "What travel advisories affect Umrah from the UK right now?",
    answer:
      "The FCDO advisory, checked on 14 November 2026, is against all travel within 10 km of the Saudi–Yemen border and against all but essential travel to the rest of Saudi Arabia; travelling against this advice may void your travel insurance. King Khalid International Airport (Riyadh) was struck by a missile on 10 October 2026 and airports are described as continuing to be targeted, so plan Jeddah or Madinah departures and avoid unnecessary transfers through Riyadh. If you lose your passport abroad, the UK Emergency Travel Document costs £125. Re-check the live FCDO advice and your insurer's war-exclusion wording before departure.",
  },
];

/**
 * Generates a ready-to-inject Schema.org FAQPage JSON-LD object specifically for
 * Hajj and Umrah preparation pages and guides from Bangladesh.
 */
export function getHajjUmrahFaqSchema(
  url = `${SITE_ORIGIN}/umrah`,
  name = "Umrah & Hajj Preparation Guide from Bangladesh (2026) — Official FAQs"
): FaqPageSchema {
  return generateFAQSchema(HAJJ_UMRAH_FAQS, {
    url,
    name,
    description:
      "Verified answers on Saudi Umrah e-Visa rules, Nusuk Rawdah permits, official Bangladesh Hajj registration (hajj.gov.bd), DIY BDT cost breakdowns, Haramain High-Speed Train booking, and Makkah/Madinah hotel zones.",
  });
}

export interface PreDepartureFaqSchemaOptions {
  url?: string;
  name?: string;
  description?: string;
  uncheckedChecklistItems?: Array<{ title: string; detail: string }>;
  countryFilter?: string;
  additionalFaqs?: Array<{ question: string; answer: string }>;
}

/**
 * Dynamically generates a Schema.org FAQPage JSON-LD object for the
 * Sitemap & Dhaka Airport (DAC) Pre-Departure Readiness Hub (/sitemap, /pre-departure).
 * Combines core pre-flight readiness FAQs with dynamic checklist/country context when provided.
 */
export function getPreDepartureFaqSchema(
  options?: PreDepartureFaqSchemaOptions
): FaqPageSchema {
  const url = options?.url || `${SITE_ORIGIN}/pre-departure`;
  const name =
    options?.name ||
    "Dhaka Airport (DAC) Pre-Departure Readiness, Baggage & Embassy Emergency Hub FAQs";
  const description =
    options?.description ||
    "Verified pre-flight readiness answers for Bangladeshi travelers departing Hazrat Shahjalal International Airport (DAC): immigration documents, NOC/GO rules, $18,000 card endorsement (FE Circular 33), 7 kg cabin & 20,000 mAh power bank limits, 5L Zamzam allowance, 72-hour digital arrival cards, and overseas Bangladesh Embassy emergency helplines.";

  const dynamicItems: FAQItem[] = [...PRE_DEPARTURE_SITEMAP_FAQS];

  if (
    options?.uncheckedChecklistItems &&
    options.uncheckedChecklistItems.length > 0
  ) {
    options.uncheckedChecklistItems.slice(0, 3).forEach((item) => {
      const q = `Why is "${item.title}" required before flying out of Dhaka Airport (DAC)?`;
      const alreadyExists = dynamicItems.some(
        (existing) => existing.question.toLowerCase() === q.toLowerCase()
      );
      if (!alreadyExists && item.detail) {
        dynamicItems.push({
          question: q,
          answer: item.detail,
        });
      }
    });
  }

  if (options?.additionalFaqs && options.additionalFaqs.length > 0) {
    options.additionalFaqs.forEach((faq) => {
      if (
        faq.question &&
        faq.answer &&
        !dynamicItems.some(
          (existing) =>
            existing.question.toLowerCase() === faq.question.toLowerCase()
        )
      ) {
        dynamicItems.push(faq);
      }
    });
  }

  return generateFAQSchema(dynamicItems, {
    url,
    name: options?.countryFilter
      ? `${name} (${options.countryFilter})`
      : name,
    description,
  });
}

/**
 * Cleans plain text for Schema.org JSON-LD (strips HTML tags and normalizes whitespace).
 */
function cleanFaqText(text: string): string {
  if (!text) return "";
  return text
    .replace(/<[^>]*>?/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Takes an array of { question, answer } objects and returns a Schema.org
 * JSON-LD FAQPage object for matching, visibly rendered page content.
 */
export function generateFAQSchema(
  faqs: Array<{ question: string; answer: string }> | undefined | null,
  options?: { url?: string; name?: string; description?: string }
): FaqPageSchema {
  const validItems: SchemaQuestion[] = Array.isArray(faqs)
    ? faqs
        .filter(
          (item) =>
            item &&
            typeof item.question === "string" &&
            typeof item.answer === "string"
        )
        .map((item) => ({
          "@type": "Question" as const,
          name: cleanFaqText(item.question),
          acceptedAnswer: {
            "@type": "Answer" as const,
            text: cleanFaqText(item.answer),
          },
        }))
        .filter((q) => q.name.length > 0 && q.acceptedAnswer.text.length > 0)
    : [];

  const faqSchema: FaqPageSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: validItems,
  };

  if (options?.url) faqSchema.url = options.url;
  if (options?.name) faqSchema.name = options.name;
  if (options?.description) faqSchema.description = options.description;

  return faqSchema;
}

/**
 * Safely serializes JSON-LD payloads without throwing on circular references.
 */
function safeStringify(val: unknown): string {
  if (val === undefined || val === null) return "";
  try {
    const seen = new WeakSet();
    return JSON.stringify(val, (_key, value) => {
      try {
        if (typeof value === "object" && value !== null) {
          if (seen.has(value)) {
            return "[Circular]";
          }
          seen.add(value);
        }
        return value;
      } catch {
        return undefined;
      }
    });
  } catch {
    try {
      return String(val);
    } catch {
      return "";
    }
  }
}

/**
 * Writes a page-specific <title>, <meta name="description">, and
 * JSON-LD <script type="application/ld+json"> tags into document.head.
 * Also manages canonical <link rel="canonical">, <meta property="og:url">,
 * <meta property="og:title">, and <meta property="og:description"> tags to
 * prevent duplicate content issues.
 */
export function useSeoMeta({
  title,
  description,
  schema,
  breadcrumbs,
  faqs,
  imageUrl,
  inLanguage = "en-BD",
  noindex = false,
  defer = false,
}: SeoMetaProps) {
  const schemaStr = safeStringify(schema);
  const breadcrumbsStr = safeStringify(breadcrumbs);
  const faqsStr = safeStringify(faqs);
  const lastTrackedCanonicalRef = useRef<string | null>(null);

  // Derive clean path-based canonical URL to strictly match prerendered static
  // files & sitemap.xml. Bengali routes canonicalise to themselves (/bn/...),
  // never to their English twin — a self-referential canonical is what makes the
  // /bn cluster indexable instead of collapsing it into the English page.
  let canonicalUrl = `${SITE_ORIGIN}/`;
  let cleanPathTarget: string | null = null;
  let englishAlternateUrl = `${SITE_ORIGIN}/`;
  let bengaliAlternateUrl: string | null = null;
  let isBengaliRoute = false;
  if (typeof window !== "undefined") {
    const pathname = window.location.pathname;
    const searchParams = new URLSearchParams(window.location.search);
    const baseUrl = SITE_ORIGIN;
    const allSegments = pathname.split("/").filter(Boolean);
    const localePrefix = allSegments[0] === "bn" ? "/bn" : "";
    isBengaliRoute = localePrefix === "/bn";
    const segments = localePrefix ? allSegments.slice(1) : allSegments;
    const rootSection = segments[0] || "";
    const subSegment = segments[1] || "";

    // English base path for this URL (locale stripped, legacy query upgraded).
    let routePath = "/";
    if (rootSection === "flights") {
      const routeId = searchParams.get("route") || subSegment;
      routePath = routeId ? `/flights/${routeId}` : "/flights";
      if (searchParams.has("route") && routeId) {
        cleanPathTarget = `/flights/${routeId}`;
      }
    } else if (rootSection === "hotels") {
      const cityId = searchParams.get("city") || subSegment;
      routePath = cityId ? `/hotels/${cityId}` : "/hotels";
      if (searchParams.has("city") && cityId) {
        cleanPathTarget = `/hotels/${cityId}`;
      }
    } else if (rootSection === "visa") {
      const countryId = searchParams.get("country") || subSegment;
      routePath = countryId ? `/visa/${countryId}` : "/visa";
      if (searchParams.has("country") && countryId) {
        cleanPathTarget = `/visa/${countryId}`;
      }
    } else if (rootSection === "destinations") {
      const countryId = searchParams.get("country") || subSegment;
      routePath = countryId ? `/destinations/${countryId}` : "/destinations";
      if (searchParams.has("country") && countryId) {
        cleanPathTarget = `/destinations/${countryId}`;
      }
    } else if (rootSection === "costs") {
      const countryId = searchParams.get("country") || subSegment;
      routePath = countryId ? `/costs/${countryId}` : "/costs";
      if (searchParams.has("country") && countryId) {
        cleanPathTarget = `/costs/${countryId}`;
      }
    } else if (rootSection === "blog") {
      const slugId = searchParams.get("slug") || subSegment;
      routePath = slugId ? `/blog/${slugId}` : "/blog";
      if (searchParams.has("slug") && slugId) {
        cleanPathTarget = `/blog/${slugId}`;
      }
    } else if (rootSection === "pre-departure") {
      routePath = "/pre-departure";
    } else if (rootSection === "resources") {
      routePath = "/resources";
    } else if (rootSection === "glossary") {
      routePath = "/glossary";
    } else if (rootSection === "sitemap") {
      routePath = "/sitemap";
    } else if (rootSection === "tools") {
      // Canonical tool paths: /tools/<slug> is self-canonical; the legacy
      // ?tab= query upgrades to the clean path in place (mirrors ?route= etc).
      if (subSegment && Object.prototype.hasOwnProperty.call(SLUG_TO_TOOL_TAB, subSegment)) {
        routePath = `/tools/${subSegment}`;
      } else {
        const toolPath = toolPathForTab(searchParams.get("tab"));
        if (toolPath) {
          routePath = toolPath;
          cleanPathTarget = toolPath;
        } else {
          routePath = "/tools";
        }
      }
    } else if (rootSection === "experiences") {
      // /experiences, /experiences/europe and /experiences/asia are each
      // self-canonical; legacy ?region=west|asia upgrades in place while
      // keeping ?city= filtering intact for the interactive UI.
      if (subSegment === "europe" || subSegment === "asia") {
        routePath = `/experiences/${subSegment}`;
      } else {
        const rawRegion = searchParams.get("region");
        const mappedRegion =
          rawRegion === "west" || rawRegion === "europe"
            ? "europe"
            : rawRegion === "asia"
              ? "asia"
              : null;
        if (mappedRegion) {
          routePath = `/experiences/${mappedRegion}`;
          const rest = new URLSearchParams(searchParams);
          rest.delete("region");
          const query = rest.toString();
          cleanPathTarget = query
            ? `/experiences/${mappedRegion}?${query}`
            : `/experiences/${mappedRegion}`;
        } else {
          routePath = "/experiences";
        }
      }
    } else if (rootSection === "attractions") {
      routePath = subSegment ? `/attractions/${subSegment}` : "/attractions";
    } else if (rootSection === "hajj" || rootSection === "umrah") {
      routePath = "/umrah";
    } else if (rootSection) {
      routePath = `/${rootSection}`;
    }

    canonicalUrl = `${baseUrl}${localePrefix}${routePath}`;
    // The legacy ?query → clean-path upgrade must stay inside the locale.
    if (cleanPathTarget) cleanPathTarget = `${localePrefix}${cleanPathTarget}`;
    englishAlternateUrl = `${baseUrl}${routePath}`;
    if (hasBengaliCounterpart(routePath)) {
      bengaliAlternateUrl = `${baseUrl}/bn${routePath === "/" ? "" : routePath}`;
    }
  }

  useEffect(() => {
    // 0. Upgrade legacy query-string URLs (?slug=, ?route=, etc.) to clean path URLs in place
    if (typeof window !== "undefined" && cleanPathTarget) {
      window.history.replaceState({}, "", cleanPathTarget);
    }

    // Keep prerendered head metadata and JSON-LD untouched while a blog
    // article's lazy SEO/structured-data module finishes resolving.
    if (defer) {
      return;
    }

    // 1. Update Title & Meta Description
    document.title = title;

    // 1a. Notify GTM (dataLayer virtual_page_view) & GA4 on client-side SPA route changes (skipping initial load already tracked by index.html)
    if (typeof window !== "undefined") {
      if (lastTrackedCanonicalRef.current === null) {
        lastTrackedCanonicalRef.current = canonicalUrl;
      } else if (lastTrackedCanonicalRef.current !== canonicalUrl) {
        lastTrackedCanonicalRef.current = canonicalUrl;
        const pagePath = window.location.pathname + window.location.search;
        trackPageView(pagePath, title, canonicalUrl);
      }
    }
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", description);

    // 1b. Set indexing and preview directives for this route.
    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement("meta");
      metaRobots.setAttribute("name", "robots");
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute(
      "content",
      noindex
        ? "noindex, follow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );

    // 2. Set/Update Canonical Link Tag
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonicalUrl);

    // 2b. Keep the reciprocal hreflang cluster and og:locale in sync on SPA
    // navigation. The served HTML already carries the correct cluster (written
    // per route by scripts/prerender.ts); this keeps the client-rendered head
    // consistent after in-app route changes. bn-bd is only emitted when a
    // Bengali counterpart exists — a return tag pointing at a 404 is invalid.
    const setAlternateLink = (hreflang: string, href: string | null) => {
      const selector = `link[rel="alternate"][hreflang="${hreflang}"]`;
      let link = document.head.querySelector<HTMLLinkElement>(selector);
      if (!href) {
        if (link) link.remove();
        return;
      }
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "alternate");
        link.setAttribute("hreflang", hreflang);
        document.head.appendChild(link);
      }
      link.setAttribute("href", href);
    };
    // F07: reconcile the whole managed alternate set instead of patching one
    // tag at a time. Navigating between hubs must not leave an en-bd/bn-bd
    // pair from the previous page on a route that never had that twin.
    const englishPath = toEnglishBasePath(englishAlternateUrl);
    const localeProfile = getPageLocaleProfile(englishPath, isBengaliRoute ? "bn" : "en");
    const alternates = getPageAlternates(englishPath, Boolean(bengaliAlternateUrl));
    const MANAGED_HREFLANGS = ["en", "en-bd", "en-gb", "bn", "bn-bd", "x-default"];
    for (const tag of MANAGED_HREFLANGS) {
      if (!alternates.some((a) => a.hreflang === tag)) setAlternateLink(tag, null);
    }
    for (const alternate of alternates) setAlternateLink(alternate.hreflang, alternate.href);
    document.documentElement.lang = localeProfile.languageTag;

    let ogLocale = document.querySelector('meta[property="og:locale"]');
    if (!ogLocale) {
      ogLocale = document.createElement("meta");
      ogLocale.setAttribute("property", "og:locale");
      document.head.appendChild(ogLocale);
    }
    ogLocale.setAttribute("content", localeProfile.ogLocale);
    let ogAlternate = document.querySelector('meta[property="og:locale:alternate"]');
    if (alternates.some((a) => a.hreflang.startsWith("bn"))) {
      if (!ogAlternate) {
        ogAlternate = document.createElement("meta");
        ogAlternate.setAttribute("property", "og:locale:alternate");
        document.head.appendChild(ogAlternate);
      }
      // The alternate locale names the other member of the pair, so it must
      // match that page's own og:locale.
      ogAlternate.setAttribute("content", isBengaliRoute
        ? getPageLocaleProfile(englishPath, "en").ogLocale
        : "bn_BD");
    } else if (ogAlternate) {
      ogAlternate.remove();
    }

    // 3. Set/Update og:url & twitter:url Meta Tags
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement("meta");
      ogUrl.setAttribute("property", "og:url");
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute("content", canonicalUrl);

    let twitterUrl = document.querySelector('meta[name="twitter:url"]');
    if (!twitterUrl) {
      twitterUrl = document.createElement("meta");
      twitterUrl.setAttribute("name", "twitter:url");
      document.head.appendChild(twitterUrl);
    }
    twitterUrl.setAttribute("content", canonicalUrl);

    // 4. Set/Update og:title & twitter:title Meta Tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement("meta");
      ogTitle.setAttribute("property", "og:title");
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute("content", title);

    let twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (!twitterTitle) {
      twitterTitle = document.createElement("meta");
      twitterTitle.setAttribute("name", "twitter:title");
      document.head.appendChild(twitterTitle);
    }
    twitterTitle.setAttribute("content", title);

    // 5. Set/Update og:description, twitter:description & og:image Meta Tags
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement("meta");
      ogDesc.setAttribute("property", "og:description");
      document.head.appendChild(ogDesc);
    }
    ogDesc.setAttribute("content", description);

    let twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (!twitterDesc) {
      twitterDesc = document.createElement("meta");
      twitterDesc.setAttribute("name", "twitter:description");
      document.head.appendChild(twitterDesc);
    }
    twitterDesc.setAttribute("content", description);

    const resolvedImage = imageUrl || `${SITE_ORIGIN}/og-image.jpg`;
    let ogImg = document.querySelector('meta[property="og:image"]');
    if (!ogImg) {
      ogImg = document.createElement("meta");
      ogImg.setAttribute("property", "og:image");
      document.head.appendChild(ogImg);
    }
    ogImg.setAttribute("content", resolvedImage);

    let twitterImg = document.querySelector('meta[name="twitter:image"]');
    if (!twitterImg) {
      twitterImg = document.createElement("meta");
      twitterImg.setAttribute("name", "twitter:image");
      document.head.appendChild(twitterImg);
    }
    twitterImg.setAttribute("content", resolvedImage);

    // 6a. Set/Update twitter:site & twitter:creator per-route
    let twitterSite = document.querySelector('meta[name="twitter:site"]');
    if (!twitterSite) {
      twitterSite = document.createElement("meta");
      twitterSite.setAttribute("name", "twitter:site");
      document.head.appendChild(twitterSite);
    }
    twitterSite.setAttribute("content", "@uraltravelbd");

    let twitterCreator = document.querySelector('meta[name="twitter:creator"]');
    if (!twitterCreator) {
      twitterCreator = document.createElement("meta");
      twitterCreator.setAttribute("name", "twitter:creator");
      document.head.appendChild(twitterCreator);
    }
    twitterCreator.setAttribute("content", "@uraltravelbd");

    // 6. Consolidated @graph JSON-LD Schema Script Update
    document
      .querySelectorAll('script[data-seo-schema="true"]')
      .forEach((el) => el.remove());

    const graphNodes: Record<string, unknown>[] = [];

    // Always include a WebPage node unless schema already provides a CollectionPage/WebPage
    const rawSchemas: Record<string, unknown>[] = [];
    if (schema) {
      if (Array.isArray(schema)) {
        schema.forEach((s) => {
          if (s && typeof s === "object") {
            const obj = s as Record<string, unknown>;
            if (Array.isArray(obj["@graph"])) {
              rawSchemas.push(...(obj["@graph"] as Record<string, unknown>[]));
            } else {
              const { "@context": _ctx, ...rest } = obj;
              rawSchemas.push(rest);
            }
          }
        });
      } else if (typeof schema === "object") {
        const obj = schema as Record<string, unknown>;
        if (Array.isArray(obj["@graph"])) {
          rawSchemas.push(...(obj["@graph"] as Record<string, unknown>[]));
        } else {
          const { "@context": _ctx, ...rest } = obj;
          rawSchemas.push(rest);
        }
      }
    }

    const hasWebPageNode = rawSchemas.some(
      (n) => n["@type"] === "WebPage" || n["@type"] === "CollectionPage"
    );

    if (!hasWebPageNode) {
      graphNodes.push(
        webPageSchema({
          url: canonicalUrl,
          name: title,
          description,
          imageUrl: resolvedImage,
          inLanguage,
          hasBreadcrumb: Boolean(breadcrumbs && breadcrumbs.length > 0),
        })
      );
    }

    graphNodes.push(...rawSchemas);

    if (faqs && faqs.length > 0) {
      const faqSchemaObj = generateFAQSchema(faqs, {
        url: canonicalUrl,
        name: title,
      });
      if (faqSchemaObj.mainEntity.length > 0) {
        const { "@context": _ctx, ...faqNode } = faqSchemaObj as unknown as Record<string, unknown>;
        faqNode["@id"] = `${canonicalUrl}#faq`;
        faqNode["mainEntityOfPage"] = { "@id": `${canonicalUrl}#webpage` };
        faqNode["inLanguage"] = inLanguage;
        graphNodes.push(faqNode);
      }
    }

    if (breadcrumbs && breadcrumbs.length > 0) {
      graphNodes.push(breadcrumbSchema(canonicalUrl, breadcrumbs));
    }

    if (graphNodes.length > 0) {
      try {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.setAttribute("data-seo-schema", "true");
        script.textContent = safeStringify(buildSchemaGraph(graphNodes, false));
        document.head.appendChild(script);
      } catch (e) {
        console.error("Failed to inject schema:", e);
      }
    }
  }, [
    title,
    description,
    schemaStr,
    breadcrumbsStr,
    faqsStr,
    canonicalUrl,
    cleanPathTarget,
    englishAlternateUrl,
    bengaliAlternateUrl,
    imageUrl,
    inLanguage,
    noindex,
    defer,
  ]);
}

export {
  generateFaqSchema,
  getFaqSchemaForPage,
  SERVICE_TOOLS_FAQS,
  SERVICE_CONTACT_FAQS,
  SERVICE_TRAVEL_SERVICES_FAQS,
  LANDING_DESTINATION_FAQS,
  LANDING_FLIGHT_FAQS,
  LANDING_HOTEL_FAQS,
  LANDING_VISA_FAQS,
  LANDING_COST_FAQS,
  PRE_DEPARTURE_SITEMAP_FAQS,
  breadcrumbSchema,
  webPageSchema,
  articleSchema,
  touristTripSchema,
  serviceSchema,
  collectionPageSchema,
  buildSchemaGraph,
  toIsoDate,
  parseAuthor,
  type FAQItem,
  type SchemaQuestion,
  type FaqPageSchema,
};

/**
 * Alias for backwards compatibility with existing callers.
 */
export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return generateFAQSchema(faqs);
}
