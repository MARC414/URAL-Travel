export interface QuickAnswer {
  text: string;
}

export interface KeyFact {
  label: string;
  value: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface SchemaMarkup {
  type: string;
  description: string;
  code: string;
}

export interface FlightRoute {
  id: string;
  from: string;
  to: string;
  country: string;
  airlines: string[];
  bestTimeToBook: string;
  duration: string;
  flightDuration?: string;
  visaRequirement: string;
  quickAnswer: string;
  keyFacts: KeyFact[];
  faqs: FAQ[];
  schemaMarkup: SchemaMarkup;
}

export interface Neighborhood {
  name: string;
  description: string;
  vibe: string;
}

export interface HotelGuide {
  id: string;
  city: string;
  country: string;
  description: string;
  neighborhoods: Neighborhood[];
  quickAnswer: string;
  keyFacts: KeyFact[];
  faqs: FAQ[];
}

export interface DocumentChecklist {
  category: string;
  items: string[];
}

export interface VisaGuide {
  id: string;
  country: string;
  requirementType: "Visa On Arrival" | "e-Visa" | "Sticker Visa / Sticker Required" | "Visa Free" | string;
  costBdt: string;
  processingTime: string;
  documentChecklist: DocumentChecklist[];
  stepByStep: string[];
  quickAnswer: string;
  keyFacts: KeyFact[];
  faqs: FAQ[];
  schemaMarkup: SchemaMarkup;
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
}

export interface DestinationGuide {
  id: string;
  country: string;
  title: string;
  description: string;
  bestTimeToVisit: string;
  itinerary: ItineraryDay[];
  localTransport: string[];
  budgetBdt: string;
  quickAnswer: string;
  keyFacts: KeyFact[];
  faqs: FAQ[];
  schemaMarkup: SchemaMarkup;
}

export interface CostCategory {
  name: string;
  basis: string;
  check: string;
}

export interface TripCostData {
  id: string;
  country: string;
  countryBn: string;
  durationDays: number;
  currencyCode: string;
  currencyIso: string;
  categories: CostCategory[];
  seasonalVariation: string;
  moneyHacks: string[];
  quickAnswer: string;
  keyFacts: KeyFact[];
  faqs: FAQ[];
  schemaMarkup: SchemaMarkup;
  updatedAt: string;
  references: { name: string; nameBn: string; url: string }[];
}

export type EvisaCampaignKey = "uae" | "morocco" | "thailand" | "pakistan" | "uk" | "turkey" | "india";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  /** ISO calendar date when the editorial content was materially reviewed/updated. */
  updatedAt?: string;
  author: string;
  readTime: string;
  /** Article-specific references; category-level portal links are used when absent. */
  references?: { name: string; nameBn?: string; url: string }[];
  /**
   * Long-form body. Optional on purpose: the 43 English bodies live in
   * `src/data/blogContent.ts` and are imported lazily on blog routes, so
   * BLOG_DATA no longer carries them (see the comment in that file).
   * Consumers must fall back to `getBlogBody(slug)`.
   */
  content?: string;
  /**
   * Optional in-article figure, rendered where the body contains a standalone
   * `[[figure]]` paragraph. Use for editorial photography that must appear
   * INSIDE the article flow (post covers are wired via BLOG_IMAGE_MAP /
   * getBlogCoverImage instead). Localized alt + caption are required so the
   * figure stays accessible on both /blog and /bn/blog routes.
   */
  inlineFigure?: {
    /** Generated asset URL in canonical -1200.webp form (see utils/imageAssets). */
    imageSrc: string;
    altEn: string;
    altBn: string;
    captionEn: string;
    captionBn: string;
  };
  /**
   * Journey Help stage (docs/growth/10-CONTENT-UPGRADE-STANDARD.md §4.4).
   * Optional: absent means the panel does not render. Chosen by where the
   * reader is in the journey, never by what the article is about.
   */
  audience?: "uk" | "bd";
  journeyStage?: "prepare" | "travel" | "perform" | "return";
  internalLinks: { text: string; path: string }[];
  affiliateCTA?: {
    provider: "aviasales" | "klook" | "klookHotels" | "kkday" | "kkdayHotels" | "kiwitaxi" | "welcomePickups" | "airalo" | "qeeq" | "tiqets" | "airhelp" | "radicalStorage" | "yesim" | "kiwi" | "getTransfer" | "goCity" | "intlroam" | "evisas";
    headline: string;
    body: string;
    /** Optional eVisas destination campaign, copied from the partner dashboard. */
    campaign?: EvisaCampaignKey;
  };
  /**
   * In-article callout boxes injected at specific paragraph positions.
   * blockIdx = the index in the \n\n-split body array where the callout renders.
   * Use getBlogBody(slug).split("\n\n") to find the right index for a placement.
   */
  callouts?: CalloutBox[];
}

/** In-article highlighted callout box. */
export interface CalloutBox {
  blockIdx: number;
  type: "pro-tip" | "key-fact" | "warning" | "insider";
  /** Primary text shown inside the callout. */
  text: string;
  /**
   * Optional secondary line (e.g., source attribution) rendered in muted style.
   * Falls back to a default label derived from `type` when omitted.
   */
  note?: string;
}
