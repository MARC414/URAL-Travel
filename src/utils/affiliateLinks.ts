/**
 * Which outbound links are monetised, and what `rel` they must carry.
 *
 * Google requires affiliate links to be machine-identifiable (`rel="sponsored"`,
 * or `nofollow` as a fallback). Until now the two article renderers decided this
 * by looking for the literal string `marker=675992` — the marker on exactly one
 * partner link out of eighteen. Every other affiliate link in article copy
 * (`klook.tpo.li`, `tiqets.tpo.li`, `airalo.tpo.li`, `evisas.com/?ref=…`, …)
 * shipped with `rel="noopener noreferrer"` and no sponsorship disclosure the
 * crawler can read.
 *
 * This module answers the question once, from a host list, so the prerenderer
 * and the React route cannot disagree. `scripts/test-affiliate-rel.ts` checks
 * every URL in `AFFILIATE_LINKS` against it, so adding a partner without adding
 * its host fails CI instead of silently shipping an undisclosed link.
 */

/**
 * Registrable domains owned by partners we earn from.
 *
 * Kept as domains (not brand fragments) so `notklook.com` can never match.
 * `tpo.li` and `tp.media` cover the Travelpayouts short links; the brand domains
 * cover the same partners when a link goes direct (an article may cite
 * `klook.com` for a product page even though the CTA uses the tracked hop).
 */
/**
 * Query parameters that identify a click as ours. A link to a partner's own site
 * is only a *monetised* link when it carries one of these; a citation such as
 * `https://evisas.com/affiliate` is editorial sourcing and must not be reported
 * as a sponsored referral (verify:build asserts exactly that).
 */
const ATTRIBUTION_PARAMS = ["ref", "marker", "sub_id", "campaign_id", "trk", "aff"];

/** Domains that only exist as tracking hops: every URL on them is monetised. */
const TRACKING_DOMAINS: readonly string[] = ["tpo.li", "tp.media", "tpembd.com"];

export const AFFILIATE_DOMAINS: readonly string[] = [
  ...TRACKING_DOMAINS,
  "evisas.com",
  "klook.com",
  "kkday.com",
  "tiqets.com",
  "airalo.com",
  "kiwitaxi.com",
  "welcomepickups.com",
  "qeeq.com",
  "radicalstorage.com",
  "yesim.app",
  "airhelp.com",
  "gocity.com",
  "gettransfer.com",
  "aviasales.com",
  "kiwi.com",
];

function hostMatches(host: string, domain: string): boolean {
  return host === domain || host.endsWith(`.${domain}`);
}

/** True when an outbound URL points at a partner we are paid for. */
export function isAffiliateUrl(url: string): boolean {
  if (!url) return false;
  let parsed: URL;
  try {
    parsed = new URL(url, "https://uraltravel.co.uk");
  } catch {
    return false;
  }
  const host = parsed.hostname.toLowerCase();
  // Our own origin is never a partner, even though it serves the white-label
  // hop at /travelpayouts-wl.html.
  if (host === "uraltravel.co.uk" || host === "www.uraltravel.co.uk") return false;
  if (TRACKING_DOMAINS.some((domain) => hostMatches(host, domain))) return true;
  const attributed = ATTRIBUTION_PARAMS.some((param) => parsed.searchParams.has(param));
  return attributed && AFFILIATE_DOMAINS.some((domain) => hostMatches(host, domain));
}

/**
 * `rel` for an outbound anchor. Affiliate links get `sponsored` (the disclosure a
 * crawler reads); everything else stays a plain external link.
 */
export function outboundLinkRel(url: string): string {
  return isAffiliateUrl(url) ? "sponsored noopener noreferrer" : "noopener noreferrer";
}

/**
 * Attach the per-placement `sub_id` a partner reports against, without
 * destroying an existing query string (`tp.media` links already carry `marker`
 * and `u`, and eVisas carries `ref`).
 */
export function withSubId(url: string, subId: string): string {
  if (!url || !subId) return url;
  try {
    const parsed = new URL(url);
    if (parsed.searchParams.has("sub_id")) return url;
    parsed.searchParams.set("sub_id", subId.slice(0, 100));
    return parsed.toString();
  } catch {
    return url;
  }
}
