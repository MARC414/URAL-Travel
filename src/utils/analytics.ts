/**
 * URAL Travel Intelligence — Analytics & Event Tracking Engine
 * Dispatches structured events to window.dataLayer for Google Tag Manager (GTM-TMPVL82B)
 * and Google Analytics 4 (GA4), strictly gated on central `analytics` consent.
 */

import { hasConsent } from "./consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Push a clean event to GTM dataLayer only when central analytics consent is active. */
export function pushDataLayerEvent(event: string, data: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || !hasConsent("analytics")) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    ...data,
    timestamp: new Date().toISOString(),
  });
}

/** Track virtual pageview for SPA route transitions (only when analytics consent is active). */
export function trackPageView(pagePath: string, pageTitle: string, canonicalUrl: string) {
  if (typeof window === "undefined" || !hasConsent("analytics")) return;
  pushDataLayerEvent("virtual_page_view", {
    page_path: pagePath,
    page_title: pageTitle,
    page_location: canonicalUrl,
  });

  // Keep compatibility if gtag is shimmed in GTM or loaded elsewhere
  if (typeof window.gtag === "function") {
    try {
      window.gtag("event", "page_view", {
        page_path: pagePath,
        page_title: pageTitle,
        page_location: canonicalUrl,
      });
    } catch {
      // Gracefully ignore if gtag is not in direct mode
    }
  }
}

/**
 * Is this a Travelpayouts CREATOR-REFERRAL link rather than a booking tool?
 *
 * WHY THIS EXISTS
 * ---------------
 * `https://www.travelpayouts.com/?marker=675992` is the referral program link: it
 * invites another publisher to sign up to the network. It is NOT a flight, hotel
 * or activity booking link, so counting it as an `affiliate_partner_click` mixes
 * "a reader booked a trip" with "another blogger joined the platform" in the same
 * GA4 metric (and in the `partner_name` dimension).
 *
 * The discriminator is the HOST, not the marker: booking tools live on
 * `*.tpo.li`, `tp.media`, `tpemd.com` and the brands' own domains, while every
 * referral surface is on `travelpayouts.com` itself (docs, brands directory,
 * program landing pages) plus `?marker=` for attribution.
 *
 * WHY `travelpayouts` IS NOT IN `PARTNER_DOMAINS`
 * ----------------------------------------------
 * It used to be, on the reasoning that anything on the platform is commercial.
 * That made every *editorial citation* of the platform commercial too: `/partners`
 * cites the company's own about page and its published terms as the evidence
 * behind the dated facts it prints, and those clicks were reported as
 * `affiliate_partner_click` — "a reader read our sources" counted as "a reader
 * booked a trip" (00-URAL-CURRENT-AUDIT.md §B.2, which records this exact
 * misclassification). The platform's own pages are now editorial unless they
 * carry `marker=` (referral, handled above) or `rel="sponsored"`.
 */
export function isTravelpayoutsReferralUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url, "https://uraltravel.co.uk");
    const host = parsed.hostname.toLowerCase();
    const isPlatformHost = host === "travelpayouts.com" || host.endsWith(".travelpayouts.com");
    return isPlatformHost && parsed.searchParams.has("marker");
  } catch {
    return false;
  }
}

/** `sub_id` on an outbound URL, so referral signups can be traced to a placement. */
export function readReferralSubId(url: string): string {
  try {
    return new URL(url, "https://uraltravel.co.uk").searchParams.get("sub_id") || "";
  } catch {
    return "";
  }
}

const PARTNER_DOMAINS: Array<[string, string]> = [
  ["aviasales", "Aviasales"],
  ["tpembd.com", "Aviasales"],
  ["klook", "Klook"],
  ["airhelp", "AirHelp"],
  ["kiwitaxi", "Kiwitaxi"],
  ["airalo", "Airalo"],
  ["kkday", "KKday"],
  ["tiqets", "Tiqets"],
  ["radical", "Radical Storage"],
  ["qeeq", "QEEQ Car Rental"],
  ["yesim", "Yesim eSIM"],
  ["kiwi.com", "Kiwi.com"],
  ["gettransfer", "GetTransfer"],
  ["gocity", "Go City"],
  ["welcomepickups", "Welcome Pickups"],
  ["tpo.li", "Travelpayouts Partner"],
  ["tp.media", "Travelpayouts Partner"],
];

/** Known partner identification from URL */
export function identifyPartnerFromUrl(url: string): string {
  const lower = url.toLowerCase();
  try {
    const host = new URL(url).hostname.toLowerCase();
    if (host === "evisas.com" || host === "www.evisas.com") return "eVisas";
  } catch {
    // Relative editorial links are handled by the existing same-origin filter.
  }
  if (isTravelpayoutsReferralUrl(url)) return "Travelpayouts (creator referral)";
  for (const [token, name] of PARTNER_DOMAINS) {
    if (lower.includes(token)) return name;
  }
  return "Affiliate Partner";
}

/** Track explicit affiliate click */
export function trackAffiliateClick({
  partner,
  label,
  url,
  destination,
  placement,
}: {
  partner?: string;
  label: string;
  url: string;
  destination?: string;
  /** First-party placement scope; not a Travelpayouts SubID. */
  placement?: string;
}) {
  const partnerName = partner || identifyPartnerFromUrl(url);
  pushDataLayerEvent("affiliate_partner_click", {
    partner_name: partnerName,
    link_label: label,
    outbound_url: url,
    destination: destination || "unknown",
    page_path: typeof window !== "undefined" ? window.location.pathname : undefined,
    ...(placement ? { affiliate_placement: placement } : {}),
  });
}

/**
 * Why a reader opened WhatsApp, as a stable machine value.
 *
 * `whatsapp_click` alone says "a WhatsApp button was clicked" — which is useless
 * for a business that answers three different kinds of message: a visa question,
 * a fare quote, a hotel or pass booking. The purpose answers "which of those",
 * without recording who the reader is or what they typed.
 *
 * Resolution order, most explicit first:
 *   1. `data-whatsapp-purpose` on the anchor — the author states it;
 *   2. `data-affiliate-placement`, which some CTAs already carry;
 *   3. the route, for entry points that are unambiguous by page;
 *   4. `site_wide_launcher` for the floating button on any other page.
 *
 * A `wa.me/?text=` link with no phone number is the article share button, not an
 * enquiry, and is reported as `share_article` so a share never inflates the
 * enquiry signal the answer desk is judged on.
 *
 * This is a fixed vocabulary, not free text: GTM maps it as an event parameter
 * and GA4 registers it as a custom dimension. Adding a value is fine; renaming
 * one silently splits the report, so rename it here and in
 * docs/01-technical-seo-aeo/MEASUREMENT-RUNBOOK.md §1 in the same commit.
 */
const WHATSAPP_PURPOSE_BY_ROUTE: Array<[RegExp, string]> = [
  [/^\/(?:bn\/)?contact\/?$/, "contact_page"],
  [/^\/(?:bn\/)?umrah\/?$/, "umrah_page"],
  [/^\/(?:bn\/)?about\/?$/, "about_page"],
  [/^\/(?:bn\/)?partners\/?$/, "partners_page"],
  [/^\/(?:bn\/)?privacy\/?$/, "privacy_page"],
  [/^\/(?:bn\/)?(?:experiences|attractions)/, "passes_page"],
  [/^\/(?:bn\/)?visa/, "visa_page"],
  [/^\/(?:bn\/)?blog\//, "blog_post"],
  [/^\/(?:bn\/)?costs/, "costs_page"],
  [/^\/(?:bn\/)?flights/, "flights_page"],
];

type WhatsAppAnchorLike = {
  href?: string | null;
  dataset?: { whatsappPurpose?: string; affiliatePlacement?: string } | null;
  getAttribute?: (name: string) => string | null;
};

/** @see WHATSAPP_PURPOSE_BY_ROUTE for the vocabulary and the resolution order. */
export function resolveWhatsAppPurpose(anchor: WhatsAppAnchorLike, pathname: string): string {
  const explicit = (anchor.dataset?.whatsappPurpose || "").trim();
  if (explicit) return explicit;
  const placement = (anchor.dataset?.affiliatePlacement || "").trim();
  if (placement) return placement;

  const href = anchor.href ?? anchor.getAttribute?.("href") ?? "";
  const number = /wa\.me\/(\d*)/.exec(href)?.[1] ?? "";
  if (href.includes("wa.me/") && number === "") return "share_article";

  for (const [pattern, purpose] of WHATSAPP_PURPOSE_BY_ROUTE) {
    if (pattern.test(pathname)) return purpose;
  }
  return "site_wide_launcher";
}

/** Track WhatsApp inquiry */
export function trackWhatsAppInquiry(details: {
  origin?: string;
  destination?: string;
  date?: string;
  passengers?: string;
  cabinClass?: string;
  inquiryType?: string;
  /** Where the enquiry started. Defaults to the tool quote handoff, the only caller today. */
  purpose?: string;
}) {
  pushDataLayerEvent("whatsapp_inquiry", {
    inquiry_type: details.inquiryType || "flight_fare_quote",
    whatsapp_purpose: details.purpose || "tool_quote_handoff",
    route: details.origin && details.destination ? `${details.origin}-${details.destination}` : undefined,
    origin: details.origin,
    destination: details.destination,
    departure_date: details.date || "flexible",
    passengers: details.passengers,
    cabin_class: details.cabinClass,
  });
}

/**
 * Global delegated click listener for all outbound sponsored/affiliate and WhatsApp links.
 * Automatically catches any clicks without needing manual markup changes across 70+ components.
 */
export function initGlobalClickTracking(): () => void {
  if (typeof window === "undefined") return () => {};

  const handleClick = (e: MouseEvent) => {
    const target = (e.target as HTMLElement)?.closest("a") as HTMLAnchorElement | null;
    if (!target) return;

    const href = target.getAttribute("href") || "";
    const rel = target.getAttribute("rel") || "";
    const text = ((target.textContent || "").trim() || target.getAttribute("aria-label") || "").slice(0, 100);
    // Stable first-party link placement. This scopes our click event only; it is
    // not appended to the partner URL and does not establish partner-side attribution.
    const affiliatePlacement = target.dataset?.affiliatePlacement || "";

    // 1. WhatsApp link detection
    if (href.includes("wa.me/") || href.includes("api.whatsapp.com") || href.includes("whatsapp://")) {
      pushDataLayerEvent("whatsapp_click", {
        link_label: text || "WhatsApp Button",
        outbound_url: href,
        page_path: window.location.pathname,
        whatsapp_purpose: resolveWhatsAppPurpose(target, window.location.pathname),
      });
      return;
    }

    // Ignore in-page anchor jumps and same-origin routes (except the flight white-label portal).
    if (!href || href.startsWith("#")) return;
    let host = "";
    let pathname = "";
    try {
      const parsed = new URL(href, "https://uraltravel.co.uk");
      host = parsed.hostname.toLowerCase();
      pathname = parsed.pathname;
    } catch {
      return;
    }
    if (host === "uraltravel.co.uk" && pathname !== "/travelpayouts-wl.html") return;

    // 2. Affiliate / Sponsored link detection
    // Fallback for markup that predates the shared predicate in
    // src/utils/affiliateLinks.ts: a partner brand only counts when the URL
    // carries our attribution, so an editorial source like
    // `https://evisas.com/affiliate` is not reported as a sponsored referral.
    const carriesAttribution =
      ["ref", "marker", "sub_id", "campaign_id", "trk", "aff"].some((param) =>
        new URL(href, "https://uraltravel.co.uk").searchParams.has(param)
      );
    const isAffiliateDomain =
      pathname === "/travelpayouts-wl.html" ||
      (carriesAttribution && PARTNER_DOMAINS.some(([token]) => host.includes(token)));

    // 3. Travelpayouts CREATOR REFERRAL - checked BEFORE the affiliate branch,
    //    because these links are also `rel="sponsored"` and also contain the
    //    substring "travelpayouts". Counting them as affiliate clicks would
    //    report "another publisher signed up" as "a reader booked a flight".
    //    `referral_sub_id` identifies the placement (creator_hub, post_social_income...).
    if (isTravelpayoutsReferralUrl(href)) {
      pushDataLayerEvent("travelpayouts_referral_click", {
        partner_name: "Travelpayouts (creator referral)",
        link_label: text || "Travelpayouts referral",
        outbound_url: href,
        referral_sub_id: readReferralSubId(href) || "untagged",
        page_path: window.location.pathname,
      });
      return;
    }

    const isSponsored = rel.includes("sponsored");

    if (isAffiliateDomain || isSponsored) {
      const partner = identifyPartnerFromUrl(href);
      // ONE label key for every outbound click event: `link_label`.
      // `link_text` / `partner_label` used to be pushed for this same event from
      // two other places, so a single click produced two events with different
      // key names and at most one populated value. See verify-build's
      // "one label key" guard.
      pushDataLayerEvent("affiliate_partner_click", {
        partner_name: partner,
        link_label: text || partner,
        outbound_url: href,
        page_path: window.location.pathname,
        ...(affiliatePlacement ? { affiliate_placement: affiliatePlacement } : {}),
      });
    }
  };

  document.addEventListener("click", handleClick, { capture: true });
  return () => {
    document.removeEventListener("click", handleClick, { capture: true });
  };
}
