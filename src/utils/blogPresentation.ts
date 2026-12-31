import type { BlogPost } from "../types";
import { getRelatedBlogPosts } from "./blogLinks";
import { SITE_ORIGIN, hasBengaliCounterpart, toBengaliPath } from "./localeRoutes";
import { toolPathForTab } from "./toolRoutes";

export type ArticleLocale = "en" | "bn";
export type ArticleAudience = "uk" | "bd";

export const ARTICLE_RELATED_LIMIT = 3;

export const ARTICLE_PLANNING_HUBS = [
  { path: "/flights", en: "Compare international flights from Dhaka", bn: "ঢাকা থেকে আন্তর্জাতিক ফ্লাইট তুলনা করুন" },
  { path: "/hotels", en: "Compare hotel areas and stays by destination", bn: "গন্তব্য অনুযায়ী হোটেল এলাকা ও থাকার বিকল্প দেখুন" },
  { path: "/visa", en: "Check visa requirements for Bangladeshi travelers", bn: "বাংলাদেশি পাসপোর্টে ভিসার শর্ত দেখুন" },
  { path: "/destinations", en: "Explore destination itineraries from Bangladesh", bn: "বাংলাদেশ থেকে ভ্রমণের দিনভিত্তিক পরিকল্পনা দেখুন" },
  { path: "/costs", en: "Plan an international trip budget in BDT", bn: "আন্তর্জাতিক ভ্রমণের BDT বাজেট সাজান" },
] as const;

/**
 * UK-reader planning hubs. The shared hub list above is written for a
 * Bangladesh departure (Dhaka, BDT, Bangladeshi passports); printing it inside
 * a UK-market article sends the reader into another market's funnel. Same page
 * for both renderers, so the saved HTML and hydrated React agree.
 */
export const ARTICLE_PLANNING_HUBS_UK = [
  { path: "/uk", en: "Open the UK travel planning hub" },
  { path: "/resources#uk-hajj-umrah", en: "Check official UK Hajj and Umrah sources" },
  { path: "/hotels", en: "Compare hotel areas and stays by destination" },
  { path: "/glossary", en: "Look up Hajj, Umrah and visa terms in plain English" },
  { path: "/blog", en: "Browse all URAL travel guides" },
] as const;

export function getArticlePlanningHubs(
  locale: ArticleLocale,
  audience: ArticleAudience = "bd",
): { path: string; text: string }[] {
  const hubs = locale === "en" && audience === "uk" ? ARTICLE_PLANNING_HUBS_UK : ARTICLE_PLANNING_HUBS;
  return hubs.map((hub) => ({
    path: hub.path,
    text: "bn" in hub && locale === "bn" ? hub.bn : hub.en,
  }));
}

/** Keep a planning link's selected tool, filters and fragment in both renderers. */
export function articleLinkPath(rawPath: string): string | null {
  if (!rawPath.startsWith("/") || rawPath.startsWith("//")) return null;
  let url: URL;
  try {
    url = new URL(rawPath, SITE_ORIGIN);
  } catch {
    return null;
  }
  if (url.origin !== SITE_ORIGIN) return null;
  url.pathname = url.pathname.replace(/^\/bn(?=\/|$)/, "") || "/";
  if (url.pathname === "/tools") {
    const toolPath = toolPathForTab(url.searchParams.get("tab"));
    if (toolPath) {
      url.pathname = toolPath;
      url.searchParams.delete("tab");
    }
  }
  if (url.pathname === "/experiences") {
    const region = url.searchParams.get("region");
    if (region === "west" || region === "europe") {
      url.pathname = "/experiences/europe";
      url.searchParams.delete("region");
    } else if (region === "asia") {
      url.pathname = "/experiences/asia";
      url.searchParams.delete("region");
    }
  }
  if (url.pathname === "/indexing") url.pathname = "/sitemap";
  return `${url.pathname}${url.search}${url.hash}`;
}

export function articleLinkHref(path: string, locale: ArticleLocale): string {
  return locale === "bn" && hasBengaliCounterpart(path) ? toBengaliPath(path) : path;
}

export function getArticlePlanningLinks(post: BlogPost) {
  const seen = new Set<string>();
  return post.internalLinks.flatMap((link) => {
    const path = articleLinkPath(link.path);
    if (!path || !link.text.trim() || seen.has(path) || path.split(/[?#]/, 1)[0] === `/blog/${post.slug}`) return [];
    seen.add(path);
    return [{ path, text: link.text }];
  });
}

/** Rank once from the canonical article graph, then supply the locale's copy. */
export function getArticleRelatedPosts(
  slug: string,
  canonicalPosts: readonly BlogPost[],
  localizedPosts: readonly BlogPost[],
): BlogPost[] {
  const source = canonicalPosts.find((post) => post.slug === slug);
  if (!source) return [];
  const localizedBySlug = new Map(localizedPosts.map((post) => [post.slug, post]));
  // Rank the whole canonical graph first, then keep the first three posts that
  // exist in this locale. Taking the canonical top three first would let an
  // English-only article empty (or shorten) a Bengali related list, because the
  // locale adapter can only drop posts, never replace them.
  return getRelatedBlogPosts(source, canonicalPosts, canonicalPosts.length)
    .flatMap((post) => {
      const localized = localizedBySlug.get(post.slug);
      return localized ? [localized] : [];
    })
    .slice(0, ARTICLE_RELATED_LIMIT);
}
