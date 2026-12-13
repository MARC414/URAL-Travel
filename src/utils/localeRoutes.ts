/**
 * Locale routing policy shared by the client (src/App.tsx, src/hooks/useSeoMeta.ts)
 * and the build (scripts/prerender.ts).
 *
 * The per-route Bengali *data* lives in src/data/bengaliContent.ts, which is a
 * ~390 KB lazy chunk that English visitors must never download. This module is
 * tiny and dependency-free so routing decisions can be made without pulling that
 * chunk into the entry bundle.
 */

import { isEnglishOnlyBlogSlug } from "../data/englishOnlyBlogs";

/** Leading locale segment used by the Bengali surface ("/bn/umrah" mirrors "/umrah"). */
export const BN_PREFIX = "/bn";

/**
 * Canonical origin for absolute URLs (canonicals, hreflang, og:url, JSON-LD
 * `@id`s, share links) — THE one place the production host is written.
 *
 * Everything else derives from it: `BASE_URL` in src/utils/schema.ts re-exports
 * it, the prerender builds every canonical/sitemap URL from it, and
 * scripts/verify-build.ts fails the build if the retired host appears anywhere
 * in dist/. If this value and the literals in index.html disagree, Google gets
 * two different answers to "which URL is canonical" — so the guard, not memory,
 * is what keeps them in step.
 *
 * History: until 2026-10 this pointed at the Cloudflare Pages default hostname
 * (ural-travel.pages.dev). `https://uraltravel.co.uk` (apex, no `www`) is now
 * the only canonical host; `www.` 301s to it and the retired pages.dev host must
 * 301 to it too. Never introduce a second host here.
 */
export const SITE_ORIGIN = "https://uraltravel.co.uk";

/**
 * Route groups whose Bengali counterpart does not exist yet.
 *
 * This is a gate, not a list to maintain long-term. While a group is named here
 * it gets no Bengali URL, no bn-bd hreflang tag and no sitemap xhtml:link
 * cluster, because a hreflang pointing at a 404 is worse than no hreflang at
 * all. The prerender and the client both read it, so the menu can never offer a
 * link the build refused to publish.
 *
 * It names /uk: the UK market hub is English-only by design, so it has no
 * /bn/uk page. Without this entry the client offered a Bengali switcher link and
 * a bn-bd hreflang that both pointed at a 404. The /destinations group that used
 * to be listed here now has Bengali copy. A route only
 * gets a Bengali page when BOTH this gate is open AND the route has copy in
 * bengaliContent.ts (BENGALI_ROUTE_SEO or BENGALI_SEO_COPY), so lifting the
 * gate cannot publish an English-bodied bn-BD page.
 */
export const DEFERRED_BN_GROUPS: readonly string[] = ["/uk"];

/** Normalises a path (or full URL) to its English base ("/bn/blog/x?y=1" → "/blog/x"). */
export function toEnglishBasePath(path: string): string {
  const withoutOrigin = String(path || "/").replace(/^https?:\/\/[^/]+/i, "") || "/";
  const pathOnly = withoutOrigin.split(/[?#]/, 1)[0] || "/";
  const withoutLocale = pathOnly.replace(/^\/bn(?=\/|$)/, "") || "/";
  const normalized = `/${withoutLocale.split("/").filter(Boolean).join("/")}`;
  return normalized === "/" ? "/" : normalized.replace(/\/+$/, "");
}

/** True when a Bengali counterpart page can be generated for this English path. */
export function hasBengaliCounterpart(path: string): boolean {
  const base = toEnglishBasePath(path);
  if (DEFERRED_BN_GROUPS.some((group) => base === group || base.startsWith(`${group}/`))) {
    return false;
  }
  if (base.startsWith("/blog/")) {
    return !isEnglishOnlyBlogSlug(base.slice("/blog/".length));
  }
  return true;
}

/**
 * Page path for a locale, honouring the Bengali gate: on a Bengali page a path
 * with no Bengali counterpart (the /uk hub, an English-only article) keeps its
 * English URL, because pointing it at /bn/ would create a 404 link. Used by
 * directories that list pages across the site, such as /resources.
 */
export function toLocalePath(path: string, locale: "en" | "bn" = "en"): string {
  const withoutOrigin = String(path || "/").replace(/^https?:\/\/[^/]+/i, "") || "/";
  const match = withoutOrigin.match(/^([^?#]*)([\s\S]*)$/);
  const base = toEnglishBasePath(match?.[1] || "/");
  const rest = match?.[2] || "";
  if (locale !== "bn" || !hasBengaliCounterpart(base)) return `${base}${rest}`;
  return base === "/" ? `${BN_PREFIX}${rest}` : `${BN_PREFIX}${base}${rest}`;
}

/** Builds the Bengali URL for an English path ("/umrah" → "/bn/umrah"). */
export function toBengaliPath(path: string): string {
  const withoutOrigin = String(path || "/").replace(/^https?:\/\/[^/]+/i, "") || "/";
  const match = withoutOrigin.match(/^([^?#]*)([\s\S]*)$/);
  const base = toEnglishBasePath(match?.[1] || "/");
  const rest = match?.[2] || "";
  return base === "/" ? `${BN_PREFIX}${rest}` : `${BN_PREFIX}${base}${rest}`;
}

/**
 * Absolute URL for a page path in a given locale:
 *   siteUrl("/flights", "bn") -> "https://uraltravel.co.uk/bn/flights"
 *   siteUrl("/", "bn")        -> "https://uraltravel.co.uk/bn/"  (matches the
 *                                home canonical the prerenderer writes)
 *
 * Only ever pass PAGE paths. Assets (/img, /assets, /og-image.jpg) are shared by
 * both locales and have no /bn variant — use them as-is.
 */
export function siteUrl(path: string, locale: "en" | "bn" = "en"): string {
  const base = toEnglishBasePath(path);
  if (locale !== "bn" || !hasBengaliCounterpart(base)) {
    return `${SITE_ORIGIN}${base}`;
  }
  return base === "/"
    ? `${SITE_ORIGIN}${BN_PREFIX}/`
    : `${SITE_ORIGIN}${toBengaliPath(base)}`;
}

/** Asset paths and root graph entity IDs are locale-agnostic; never /bn-prefix them. */
function isLocaleAgnosticUrl(pathname: string, hash = ""): boolean {
  if (/^\/(assets|img)\//.test(pathname)) return true;
  if (pathname === "/og-image.jpg") return true;
  if (/^#(organization|logo|website|\/author\/)/.test(hash)) return true;
  return /\.(jpe?g|png|webp|svg|ico|xml|txt|json|js|css|webmanifest)$/i.test(pathname);
}

/**
 * Rewrites an absolute site URL into the target locale, used to keep
 * client-rendered JSON-LD and breadcrumbs consistent with the prerendered HTML:
 *   https://uraltravel.co.uk/flights  ->  .../bn/flights   (locale "bn")
 *   https://uraltravel.co.uk/         ->  .../bn/          (locale "bn")
 *
 * Leaves assets and external URLs alone, and — importantly — only prefixes
 * groups that actually have a Bengali page (hasBengaliCounterpart), so a
 * deferred group like /destinations never produces a URL that 404s.
 */
export function localizePublicSiteUrl(url: string, locale: "en" | "bn"): string {
  if (locale !== "bn") return url;
  // The schema-copy pass visits every string, including Article/FAQPage types,
  // dates, language codes and Bengali prose. URL(value, origin) accepts those
  // as relative paths, so require an explicit URL or root-relative path first.
  if (!/^(?:https?:\/\/|\/)/i.test(url)) return url;
  try {
    const parsed = new URL(url, SITE_ORIGIN);
    if (parsed.origin !== SITE_ORIGIN) return url;
    if (isLocaleAgnosticUrl(parsed.pathname, parsed.hash)) return url;
    const base = toEnglishBasePath(parsed.pathname);
    if (!hasBengaliCounterpart(base)) return url;
    const localizedPath = base === "/" ? `${BN_PREFIX}/` : toBengaliPath(base);
    return `${SITE_ORIGIN}${localizedPath}${parsed.search}${parsed.hash}`;
  } catch {
    return url;
  }
}

/**
 * Bengali breadcrumb labels for the hub crumbs.
 *
 * Shared by scripts/prerender.ts (build) and src/App.tsx (client) so the
 * BreadcrumbList a crawler reads from the HTML and the one React re-renders
 * after hydration use identical wording.
 */
export const BN_BREADCRUMB_LABELS: Record<string, string> = {
  Home: "হোম",
  "Flight Guides": "ফ্লাইট গাইড",
  "Hotel Guides": "হোটেল গাইড",
  "Hotel Neighborhoods": "হোটেল এলাকা",
  "Visa Guides": "ভিসা গাইড",
  Destinations: "ডেস্টিনেশন",
  "Trip Costs": "ভ্রমণ খরচ",
  "Travel Guides": "ট্রাভেল গাইড",
  // Legacy alias for any older breadcrumb source still using this label.
  "Travel Blog": "ট্রাভেল গাইড",
  "Umrah & Hajj Hub": "উমরাহ ও হজ",
  "Money & Banking Hub": "টাকা ও ব্যাংকিং",
  "Travel Tools": "ভ্রমণ টুলস",
  "Pre-Departure & Complete Sitemap": "প্রস্থান-পূর্ব প্রস্তুতি ও সাইটম্যাপ",
  "Pre-Departure Hub": "প্রি-ডিপার্চার হাব",
  "Site Directory": "সাইট ডিরেক্টরি",
  "Contact Us": "যোগাযোগ",
  "Attractions & Passes": "অভিজ্ঞতা ও টিকিট",
  "Privacy & Cookie Policy": "গোপনীয়তা ও কুকি নীতিমালা",
  "Official Sources": "সরকারি সূত্র",
  Glossary: "শব্দকোষ",
  Partners: "পার্টনাররা",
  About: "আমাদের সম্পর্কে",
  "Visa assistance": "ভিসা সহায়তা",
};
