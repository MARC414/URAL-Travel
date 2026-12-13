/**
 * Content recency — single source of truth for the sitemap `<lastmod>` of every
 * page whose content is data-driven (hubs, and the flights / hotels / visa /
 * destinations / costs / umrah / tools / contact / sitemap routes).
 *
 * Blog posts do NOT use this value: they carry their own publish date in
 * `BLOG_DATA[].date`, which is an exact ISO timestamp.
 *
 * ---------------------------------------------------------------------------
 * WHY THIS CONSTANT EXISTS — do not "improve" it back into a git lookup
 * ---------------------------------------------------------------------------
 * `scripts/prerender.ts` previously derived this from
 * `git log -1 --format=%cs -- src/constants.ts`, falling back to *today's build
 * date* when git history was unavailable. Cloudflare Pages builds from a shallow
 * checkout, where that file has no reachable history, so the fallback fired on
 * every deploy. Three consequences, all observed:
 *
 *   1. Every hub `<lastmod>` became the deploy date — 77 of 159 URLs reset their
 *      freshness signal on a docs-only commit. Moving `lastmod` on unchanged
 *      content is exactly what teaches Google to ignore the field ([01] §4).
 *   2. A local build (full history) produced different dates than CI (no
 *      history), so the tracked `public/sitemap.xml` flip-flopped on every build.
 *   3. The failure was silent — no warning, no failing build.
 *
 * A committed date is identical in every environment (local, CI, any machine)
 * and moves only when a human decides the content genuinely changed. If git
 * history is ever needed again, it must be *additive* (an accurate git date may
 * only ever make the value more precise, never fresher than reality).
 *
 * ---------------------------------------------------------------------------
 * MAINTENANCE — the one thing you must remember
 * ---------------------------------------------------------------------------
 * Bump `CONTENT_UPDATED` when the change is structural or spans pages the
 * sitemap dates from this constant — navigation, shared copy, hub pages,
 * locale-wide wording. Format: `YYYY-MM-DD`.
 *
 * When you change *one article*, set that article's `updatedAt` instead. This
 * constant moves the inherited `lastmod` of ~164 URLs at once, so using it for a
 * single edit tells crawlers that 164 untouched pages changed today. article
 * `updatedAt` is per-URL and precise; prefer it whenever it can carry the truth.
 *
 * The safe failure mode here is *staleness*, not freshness: a `lastmod` that is
 * too old only under-signals to crawlers, while one that is too new is a lie
 * that erodes the signal. `scripts/prerender.ts` prints a warning at build time
 * once this value is more than `CONTENT_UPDATED_MAX_AGE_DAYS` old, so it cannot
 * rot silently.
 *
 * Last intentional refresh: 2026-11-18 — regional Experiences pages
 * (/experiences/europe and /experiences/asia, EN + BN), canonical destination
 * and article link upgrades, and first-party flight-CTA disclosure updates.
 */
export const CONTENT_UPDATED = "2026-12-04";

/**
 * Date the English-only /uk market hub last changed materially.
 *
 * The hub keeps its own date instead of borrowing `CONTENT_UPDATED`: bumping the
 * site-wide value to record one hub's change would move `<lastmod>` for every
 * other data-driven page, which is the freshness-signal damage this file exists
 * to prevent. Bump this only when the hub's own listing or copy changes.
 */
export const UK_HUB_UPDATED = "2026-11-26";

/**
 * Warn (do not fail) once CONTENT_UPDATED is older than this. Chosen so a content
 * refresh is prompted well before a quarterly review cycle elapses.
 */
export const CONTENT_UPDATED_MAX_AGE_DAYS = 180;
