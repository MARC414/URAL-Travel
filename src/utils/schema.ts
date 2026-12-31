import { getAuthorProfile } from "../data/authorProfiles";
import { SITE_ORIGIN } from "./localeRoutes";

/**
 * The site origin used for every absolute URL the build emits (canonicals,
 * sitemap `<loc>`, hreflang clusters, JSON-LD `@id`s, og:image).
 *
 * This is a deliberate re-export, not a second definition: SITE_ORIGIN in
 * src/utils/localeRoutes.ts is the one place the production host is written, and
 * a second literal here is exactly how the client and the prerender drifted into
 * two different canonical answers. scripts/verify-build.ts fails the build if the
 * retired host reappears in dist/, so drift is caught rather than shipped.
 */
export const BASE_URL = SITE_ORIGIN;
export const SITE_ORG_ID = `${BASE_URL}/#organization`;
export const SITE_LOGO_ID = `${BASE_URL}/#logo`;
export const SITE_WEBSITE_ID = `${BASE_URL}/#website`;

/**
 * The Wikidata item that identifies URAL as an entity.
 *
 * This is not decoration: `sameAs` is the machine-readable half of the claim the
 * footer badge makes to humans. Search engines and answer engines use it to
 * resolve "URAL Travel Intelligence" to one thing rather than to whichever page
 * happens to rank. Keep this in step with the footer link in src/App.tsx.
 *
 * Note: Wikidata is a structured-data database, not Wikipedia. Neither is a
 * source of dofollow links — every external link on every Wikimedia project
 * carries rel="nofollow" and Wikipedia's own guideline states plainly that
 * adding your site there does not help SEO. Its value here is identity.
 */
export const URAL_WIKIDATA_ENTITY_URL = "https://www.wikidata.org/wiki/Q141682382";
export const URAL_SUPPORT_EMAIL = "support@uraltravel.co.uk";

export const URAL_SOCIAL_LINKS = {
  facebook: "https://web.facebook.com/uraltravelbd/",
  instagram: "https://www.instagram.com/uraltravelbd/",
  linkedin: "https://www.linkedin.com/company/ural-travel-bangladesh",
  tiktok: "https://www.tiktok.com/@uraltravelbd",
  whatsapp: "https://wa.me/8801784385335",
} as const;

export interface BreadcrumbItemInput {
  name: string;
  url: string;
}

/**
 * Converts human-readable dates (e.g. "June 12, 2026" or "2026-09-27")
 * into ISO-8601 timestamps with Bangladesh Standard Time (+06:00).
 */
export function toIsoDate(
  dateStr?: string,
  fallback = "2026-09-15T09:00:00+06:00"
): string {
  if (!dateStr) return fallback;
  const trimmed = dateStr.trim();
  if (/^\d{4}-\d{2}-\d{2}T/.test(trimmed)) {
    return trimmed;
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return `${trimmed}T09:00:00+06:00`;
  }
  const parsed = new Date(`${trimmed} 09:00:00 GMT+0600`);
  if (!Number.isNaN(parsed.getTime())) {
    const yyyy = parsed.getUTCFullYear();
    const mm = String(parsed.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(parsed.getUTCDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}T09:00:00+06:00`;
  }
  return fallback;
}

/**
 * The modified date a page is allowed to publish.
 *
 * `updatedAt` in this repository is the date the sources were last checked
 * (docs/growth/10 §5 S4). A scheduled article can be checked before the day it
 * goes live, so `updatedAt` may legitimately be *earlier* than `publishDate`.
 * Emitting that value as `dateModified` / `article:modified_time` / sitemap
 * `lastmod` produces a modified date before the published date — Google
 * discounts it and it contradicts the page's own `<time>` dates. A check that
 * happened before publication is not a post-publication modification, so the
 * modified date falls back to the publication date.
 */
export function modifiedOnOrAfterPublished(published?: string, modified?: string): string {
  const isoPublished = toIsoDate(published);
  if (!modified) return isoPublished;
  const isoModified = toIsoDate(modified);
  return isoModified.slice(0, 10) < isoPublished.slice(0, 10) ? isoPublished : isoModified;
}

/**
 * Parses the single-editor byline string "Farhan Momen (Founder & Travel
 * Editor)" into a Schema.org Person entity linked to the URAL Organization.
 */
export function parseAuthor(
  authorRaw?: string,
  inLanguage = "en-BD",
  audience: "uk" | "bd" = "bd",
) {
  const raw = (authorRaw || "Farhan Momen (Founder & Travel Editor)").trim();
  const match = raw.match(/^([^(]+?)(?:\s*\(([^)]+)\))?$/);
  const name = (match?.[1] || raw).trim();
  const jobTitle = (match?.[2] || "Founder & Travel Editor").trim();
  const profile = getAuthorProfile(name);
  const isBengali = inLanguage.toLowerCase().startsWith("bn");

  return {
    "@type": "Person" as const,
    "@id": `${BASE_URL}/#/author/${encodeURIComponent(name)}`,
    name,
    jobTitle,
    ...(profile
      ? {
          ...(profile.alternateNames.length > 0
            ? { alternateName: profile.alternateNames }
            : {}),
          description: isBengali
            ? profile.bioBn
            : audience === "uk"
              ? profile.bioEnUk
              : profile.bioEn,
          ...(profile.portfolioUrl ? { url: profile.portfolioUrl } : {}),
          ...(profile.sameAs.length > 0 ? { sameAs: profile.sameAs } : {}),
          subjectOf: profile.creativeWorks.map((work) => ({
            "@type": "CreativeWork" as const,
            name: isBengali
              ? work.titleBn
              : work.titleEn,
            url: work.url,
          })),
        }
      : {}),
    worksFor: { "@id": SITE_ORG_ID },
  };
}

/**
 * Site-wide Organization + WebSite entities. URAL is a travel-information and
 * affiliate referral platform, not the merchant or seller of partner products.
 */
export function getSiteGraphNodes() {
  return [
    {
      "@type": "Organization",
      "@id": SITE_ORG_ID,
      name: "URAL",
      legalName: "URAL Travel Intelligence",
      url: `${BASE_URL}/`,
      description:
        "Travel intelligence, visa checklists, and BDT-priced flight, hotel, Umrah and Hajj planning for Bangladeshi outbound travelers.",
      logo: {
        "@type": "ImageObject",
        "@id": SITE_LOGO_ID,
        url: `${BASE_URL}/assets/brand/favicon/favicon-512.png`,
        contentUrl: `${BASE_URL}/assets/brand/favicon/favicon-512.png`,
        width: 512,
        height: 512,
        caption: "URAL Ascent mark",
      },
      image: { "@id": SITE_LOGO_ID },
      telephone: "+8801784385335",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressRegion: "Dhaka Division",
        addressCountry: "BD",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+8801784385335",
          contactType: "customer support",
          areaServed: "BD",
          availableLanguage: ["English", "Bengali"],
        },
      ],
      areaServed: [
        { "@type": "Country", name: "Bangladesh" },
        { "@type": "Country", name: "Saudi Arabia" },
        { "@type": "Country", name: "Thailand" },
        { "@type": "Country", name: "Malaysia" },
        { "@type": "Country", name: "Nepal" },
        { "@type": "Country", name: "Singapore" },
        { "@type": "Country", name: "Maldives" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      knowsLanguage: ["en", "bn"],
      sameAs: [
        URAL_SOCIAL_LINKS.facebook,
        URAL_SOCIAL_LINKS.instagram,
        URAL_SOCIAL_LINKS.linkedin,
        URAL_SOCIAL_LINKS.tiktok,
        URAL_SOCIAL_LINKS.whatsapp,
        URAL_WIKIDATA_ENTITY_URL,
      ],
    },
    {
      "@type": "WebSite",
      "@id": SITE_WEBSITE_ID,
      url: `${BASE_URL}/`,
      name: "URAL",
      description: "Travel Intelligence for Bangladeshi Outbound Travelers",
      publisher: { "@id": SITE_ORG_ID },
      inLanguage: "en-BD",
    },
  ];
}

/**
 * Builds a Schema.org BreadcrumbList node.
 * Per Google Search Central guidelines, the final breadcrumb omits the `item` URL.
 */
export function breadcrumbSchema(
  pageUrl: string,
  crumbs: BreadcrumbItemInput[]
) {
  return {
    "@type": "BreadcrumbList" as const,
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: crumbs.map((crumb, idx) => {
      const isLast = idx === crumbs.length - 1;
      return isLast
        ? {
            "@type": "ListItem" as const,
            position: idx + 1,
            name: crumb.name,
          }
        : {
            "@type": "ListItem" as const,
            position: idx + 1,
            name: crumb.name,
            item: crumb.url,
          };
    }),
  };
}

/**
 * Builds a Schema.org WebPage node bound to #website and #organization.
 */
export function webPageSchema(options: {
  url: string;
  name: string;
  description: string;
  imageUrl?: string;
  datePublished?: string;
  dateModified?: string;
  inLanguage?: string;
  hasBreadcrumb?: boolean;
}) {
  const {
    url,
    name,
    description,
    imageUrl = `${BASE_URL}/og-image.jpg`,
    datePublished,
    dateModified,
    inLanguage = "en-BD",
    hasBreadcrumb = true,
  } = options;

  const node: Record<string, unknown> = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": SITE_WEBSITE_ID },
    about: { "@id": SITE_ORG_ID },
    // The image is declared once with a stable @id, then referenced by both
    // primaryImageOfPage and image. Inlining it twice would make parsers treat
    // it as two unrelated ImageObjects for the same page.
    primaryImageOfPage: {
      "@type": "ImageObject",
      "@id": `${url}#primaryimage`,
      url: imageUrl,
      contentUrl: imageUrl,
      width: 1200,
      height: 630,
    },
    image: { "@id": `${url}#primaryimage` },
    inLanguage,
  };

  if (datePublished) node.datePublished = toIsoDate(datePublished);
  if (dateModified) node.dateModified = toIsoDate(dateModified);
  if (hasBreadcrumb) node.breadcrumb = { "@id": `${url}#breadcrumb` };

  return node;
}

/**
 * Builds a Schema.org Article node for blog guides using real post dates,
 * named Person authors, and dedicated static image URLs.
 */
export function articleSchema(options: {
  url: string;
  headline: string;
  description: string;
  slug: string;
  datePublished?: string;
  dateModified?: string;
  authorRaw?: string;
  articleSection?: string;
  imageUrl?: string;
  imageCaption?: string;
  inLanguage?: string;
  audience?: "uk" | "bd";
}) {
  const {
    url,
    headline,
    description,
    slug,
    datePublished,
    dateModified,
    authorRaw,
    articleSection = "Bangladesh Outbound Travel Guides",
    imageUrl = `${BASE_URL}/img/blog/${slug}.jpg`,
    imageCaption,
    inLanguage = "en-BD",
    audience = "bd",
  } = options;

  const isoPub = toIsoDate(datePublished);
  const isoMod = modifiedOnOrAfterPublished(datePublished, dateModified);

  return {
    "@type": "Article",
    "@id": `${url}#article`,
    isPartOf: { "@id": `${url}#webpage` },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    headline,
    description,
    image: {
      "@type": "ImageObject",
      url: imageUrl,
      width: 1200,
      height: 630,
      caption: imageCaption || headline,
    },
    datePublished: isoPub,
    dateModified: isoMod,
    author: parseAuthor(authorRaw, inLanguage, audience),
    publisher: { "@id": SITE_ORG_ID },
    articleSection,
    inLanguage,
  };
}

/**
 * Builds the AboutPage + Person node for the editorial-standards page.
 *
 * The Organization is emitted once, in the site graph, so it is referenced by
 * `@id` here rather than re-declared — re-declaring it on every AboutPage would
 * make parsers treat the two Organization nodes as unrelated. `@id`-linking is
 * the Schema.org way to say "the same thing".
 */
export function aboutPageSchema(options: {
  url: string;
  name: string;
  description: string;
  inLanguage?: string;
}) {
  const { url, name, description, inLanguage = "en-BD" } = options;
  return {
    "@type": "AboutPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": SITE_WEBSITE_ID },
    about: { "@id": SITE_ORG_ID },
    inLanguage,
  };
}

/**
 * Builds a Schema.org CollectionPage + ItemList node for hub index pages.
 */
export function collectionPageSchema(options: {
  url: string;
  name: string;
  description: string;
  items: Array<{ name: string; url: string; description?: string }>;
  inLanguage?: string;
  includeNumberOfItems?: boolean;
}) {
  const {
    url,
    name,
    description,
    items,
    inLanguage = "en-BD",
    includeNumberOfItems = true,
  } = options;
  const collectionPath = new URL(url, BASE_URL).pathname.replace(/\/+$/, "");
  // Blog totals are intentionally undisclosed. Keep this invariant here as
  // well as at call sites so new posts update the ItemList without exposing a
  // count or requiring anyone to maintain a separate number.
  const isBlogHub = collectionPath.endsWith("/blog");
  return {
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": SITE_WEBSITE_ID },
    about: { "@id": SITE_ORG_ID },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    inLanguage,
    mainEntity: {
      "@type": "ItemList",
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      ...(includeNumberOfItems && !isBlogHub ? { numberOfItems: items.length } : {}),
      itemListElement: items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        url: item.url,
        ...(item.description ? { description: item.description } : {}),
      })),
    },
  };
}

/**
 * Builds a Schema.org TouristTrip node. An Offer is emitted only when an explicitly supported price is supplied.
 */
export function touristTripSchema(options: {
  url: string;
  name: string;
  description: string;
  country: string;
  places: string[];
  inLanguage?: string;
}) {
  const {
    url,
    name,
    description,
    country,
    places,
    inLanguage = "en-BD",
  } = options;

  const tripNode: Record<string, unknown> = {
    "@type": "TouristTrip",
    "@id": `${url}#trip`,
    name,
    description,
    inLanguage,
    provider: { "@id": SITE_ORG_ID },
    touristType: [
      "Bangladeshi outbound travelers",
      "Halal family travelers",
      "First-time international travelers",
    ],
    itinerary: {
      "@type": "ItemList",
      numberOfItems: places.length,
      itemListElement: places.map((place, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "TouristDestination",
          name: `${place}, ${country}`,
        },
      })),
    },
  };

  return tripNode;
}

/**
 * Builds a Schema.org Service node for /contact, /tools, and /visa support desks.
 */
export function serviceSchema(options: {
  url: string;
  idSuffix?: string;
  name: string;
  description: string;
  serviceType: string;
}) {
  const {
    url,
    idSuffix = "service",
    name,
    description,
    serviceType,
  } = options;

  return {
    "@type": "Service",
    "@id": `${url}#${idSuffix}`,
    name,
    description,
    serviceType,
    provider: { "@id": SITE_ORG_ID },
    areaServed: { "@type": "Country", name: "Bangladesh" },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: url,
      servicePhone: "+8801784385335",
      availableLanguage: ["English", "Bengali"],
    },
  };
}

/**
 * Builds a Schema.org FAQPage node linked to the page's #webpage entity.
 * Must only be used on pages where the Q&A list is visibly rendered.
 */
export function faqPageNodeSchema(options: {
  url: string;
  faqs: Array<{ question: string; answer: string }>;
  inLanguage?: string;
}) {
  const { url, faqs, inLanguage = "en-BD" } = options;
  const valid = (faqs || [])
    .filter((f) => f && f.question && f.answer)
    .map((f) => ({
      "@type": "Question" as const,
      name: f.question.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim(),
      acceptedAnswer: {
        "@type": "Answer" as const,
        text: f.answer.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim(),
      },
    }))
    .filter((q) => q.name.length > 0 && q.acceptedAnswer.text.length > 0);

  return {
    "@type": "FAQPage" as const,
    "@id": `${url}#faq`,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    inLanguage,
    mainEntity: valid,
  };
}

/**
 * Builds a Schema.org HowTo node from step-by-step instructions visibly
 * rendered on the same page. Do not infer costs, durations, or outcomes here.
 */
export function howToSchema(options: {
  url: string;
  idSuffix: string;
  name: string;
  steps: Array<{ name: string; text: string }>;
  inLanguage?: string;
}) {
  const { url, idSuffix, name, steps, inLanguage = "en-BD" } = options;
  const validSteps = (steps || [])
    .filter((step) => step && step.name && step.text)
    .map((step, index) => ({
      "@type": "HowToStep" as const,
      position: index + 1,
      name: step.name.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim(),
      text: step.text.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim(),
    }));

  return {
    "@type": "HowTo" as const,
    "@id": `${url}#${idSuffix}`,
    name: name.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim(),
    mainEntityOfPage: { "@id": `${url}#webpage` },
    inLanguage,
    step: validSteps,
  };
}

/**
 * Wraps page-level schema nodes into a single @graph JSON-LD document.
 */
export function buildSchemaGraph(
  nodes: Array<Record<string, unknown> | null | undefined>,
  includeSiteEntities = false
) {
  const cleanNodes = nodes.filter(Boolean) as Record<string, unknown>[];
  return {
    "@context": "https://schema.org",
    "@graph": includeSiteEntities
      ? [...getSiteGraphNodes(), ...cleanNodes]
      : cleanNodes,
  };
}
