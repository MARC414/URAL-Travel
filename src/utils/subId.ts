/**
 * The `sub_id` tag a partner reports against.
 *
 * Lives in its own module because two very different callers need it: the
 * route-level affiliate helpers, and `AffiliatePartners.tsx`, which is in the
 * entry chunk. Importing the whole `affiliateLinks` module (the partner host
 * list) into the entry graph to borrow four lines of URL code pushed eager JS
 * over its 190 KB gzip budget, and `verify:build` caught it.
 *
 * A `sub_id` is a placement label — which surface produced the click — never a
 * reader identifier.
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
