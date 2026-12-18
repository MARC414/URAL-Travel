import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";
import { AFFILIATE_LINKS } from "../src/components/AffiliatePartners";
import type { EvisaCampaignKey } from "../src/types";

export const EVISAS_CAMPAIGN_KEYS = ["uae", "morocco", "thailand"] as const satisfies readonly EvisaCampaignKey[];

export const PUBLISH_TIME_ZONE = "Asia/Dhaka";
export const DEFAULT_PUBLISH_HOUR = 9;

export type ScheduledPostStatus = "draft" | "scheduled";

export interface ScheduledBlogReference {
  name: string;
  /** Required for bilingual posts; an English-only post carries no Bengali reference title. */
  nameBn?: string;
  url: string;
}

export interface ScheduledBlogLink {
  text: string;
  path: string;
}

/**
 * The article-level affiliate next step, authored in the same file as the
 * article it belongs to.
 *
 * Scheduled posts live in `content/blog/<slug>.md` and are compiled into
 * `BLOG_DATA`, so a CTA declared only in `src/constants.ts` could never reach
 * them. `provider` must be a real key in `AFFILIATE_LINKS`; the renderer
 * resolves the URL through `resolvePartnerUrl`, so a paused programme falls back
 * instead of shipping a dead link.
 */
export interface ScheduledBlogAffiliateCta {
  provider: string;
  headline: string;
  body: string;
  campaign?: EvisaCampaignKey;
}

/**
 * Audience the Essential Travel Insights panel speaks to.
 *
 * `uk` is the UK cluster (British passports, GBP, LHR/MAN/BHM departures);
 * `bd` is the Bangladesh cluster (BDT, Dhaka departures, hajj.gov.bd). It only
 * selects the label wording — the panel copy itself always comes from the
 * article's own `aeo*` fields, never from a shared block.
 */
export const AEO_AUDIENCES = ["uk", "bd"] as const;
export type ScheduledBlogAeoAudience = (typeof AEO_AUDIENCES)[number];

/**
 * One dated key fact in the Essential Travel Insights panel. Every field is
 * required in both locales so a Bengali page can never inherit English text,
 * and `value` / `valueBn` must carry a four-digit year so an undated figure
 * cannot reach the panel (the same rule the fare and visa-fee guards apply).
 */
export interface ScheduledBlogAeoFact {
  label: string;
  /** Required for bilingual posts; omitted on an English-only post. */
  labelBn?: string;
  value: string;
  /** Required for bilingual posts; omitted on an English-only post. */
  valueBn?: string;
}

export interface ScheduledBlogAeoPanel {
  audience: ScheduledBlogAeoAudience;
  audienceLabelEn?: string;
  audienceLabelBn?: string;
  summaryEn: string;
  summaryBn: string;
  facts: ScheduledBlogAeoFact[];
}

export interface ScheduledBlogPost {
  slug: string;
  status: ScheduledPostStatus;
  publishDate?: string;
  /**
   * True for a single-language English article written for a non-Bengali
   * audience (for example a UK-only guide). Its slug must also be listed in
   * `src/data/englishOnlyBlogs.ts`; it has no Bengali body or Bengali fields.
   */
  englishOnly: boolean;
  title: string;
  titleBn: string;
  summary: string;
  summaryBn: string;
  category: string;
  categoryBn: string;
  author: string;
  authorBn: string;
  readTime: string;
  readTimeBn: string;
  updatedAt?: string;
  coverImage?: string;
  coverAltEn?: string;
  coverAltBn?: string;
  /**
   * Optional in-article figure, rendered wherever the body carries a standalone
   * `[[figure]]` paragraph. Covers are wired separately through `coverImage`.
   */
  inlineFigure?: {
    imageSrc: string;
    altEn: string;
    altBn: string;
    captionEn: string;
    captionBn: string;
  };
  seoTitle?: string;
  seoDescription?: string;
  seoTitleBn?: string;
  seoDescriptionBn?: string;
  snippet?: string;
  snippetBn?: string;
  faqHeadingEn?: string;
  faqHeadingBn?: string;
  references: ScheduledBlogReference[];
  internalLinksEn: ScheduledBlogLink[];
  internalLinksBn: ScheduledBlogLink[];
  /**
   * Which stage of the Hajj/Umrah journey this article answers for, so the
   * Journey Help panel offers the reader their *next* problem rather than this
   * one. Required for Hajj & Umrah posts by `scripts/test-journey-help.ts`;
   * optional in the type because other categories have no journey to place the
   * reader in. Unknown values fail the build.
   */
  journeyStage?: ScheduledBlogJourneyStage;
  affiliateCta?: ScheduledBlogAffiliateCta;
  affiliateCtaBn?: ScheduledBlogAffiliateCta;
  /**
   * Page-specific Essential Travel Insights panel. Optional: a post without it
   * renders no panel at all, which is deliberate — the panel used to print one
   * shared Bangladesh block on every Hajj/Umrah article, including the UK ones.
   */
  audience?: ScheduledBlogAeoAudience;
  audienceLabelEn?: string;
  audienceLabelBn?: string;
  aeoSummary?: string;
  aeoSummaryBn?: string;
  aeoFacts?: ScheduledBlogAeoFact[];
  englishBody: string;
  bengaliBody: string;
  sourceFile: string;
}

/**
 * The four stages used by the Journey Help panel (`src/utils/journeyHelp.ts`).
 * Declared here as a value, not just a type, so frontmatter can be validated
 * against it and a typo becomes a build error instead of a silently missing
 * panel.
 */
export const JOURNEY_STAGES = ["prepare", "travel", "perform", "return"] as const;
export type ScheduledBlogJourneyStage = (typeof JOURNEY_STAGES)[number];

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const BLOG_DRAFTS_DIR = path.join(ROOT_DIR, "content", "blog");
const BLOG_INDEX_FILE = path.join(ROOT_DIR, "src", "data", "blogIndex.ts");
const IMAGE_DIMENSIONS_FILE = path.join(ROOT_DIR, "src", "utils", "imageAssets.ts");
/** Real partner keys, so frontmatter cannot point a CTA at a partner we do not hold. */
const partnerKeys = Object.keys(AFFILIATE_LINKS);

function fail(file: string, message: string): never {
  throw new Error(`[Scheduled blogs] ${path.relative(ROOT_DIR, file)}: ${message}`);
}

function requiredString(data: Record<string, unknown>, key: string, file: string): string {
  const value = data[key];
  if (typeof value !== "string" || !value.trim()) {
    return fail(file, `frontmatter field "${key}" must be a non-empty string`);
  }
  return value.trim();
}

function optionalString(data: Record<string, unknown>, key: string, file: string): string | undefined {
  const value = data[key];
  if (value === undefined || value === null || value === "") return undefined;
  if (typeof value !== "string" || !value.trim()) {
    return fail(file, `frontmatter field "${key}" must be a non-empty string when provided`);
  }
  return value.trim();
}

/** Like `optionalString`, but the value must be one of a fixed list. */
function optionalEnum<T extends string>(
  data: Record<string, unknown>,
  key: string,
  file: string,
  allowed: readonly T[],
): T | undefined {
  const value = optionalString(data, key, file);
  if (value === undefined) return undefined;
  if (!(allowed as readonly string[]).includes(value)) {
    return fail(
      file,
      `frontmatter field "${key}" must be one of ${allowed.join(", ")} (got "${value}")`,
    );
  }
  return value as T;
}

function dateString(value: unknown, field: string, file: string): string | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  const normalized = value instanceof Date ? value.toISOString().slice(0, 10) : value;
  if (typeof normalized !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(normalized)) {
    return fail(file, `frontmatter field "${field}" must be a quoted YYYY-MM-DD date`);
  }
  const [year, month, day] = normalized.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    return fail(file, `frontmatter field "${field}" is not a real calendar date`);
  }
  return normalized;
}

function parseLinks(value: unknown, field: string, file: string): ScheduledBlogLink[] {
  if (value === undefined) return [];
  if (!Array.isArray(value)) return fail(file, `frontmatter field "${field}" must be a list`);
  return value.map((item, index) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      return fail(file, `frontmatter field "${field}[${index}]" must contain text and path`);
    }
    const link = item as Record<string, unknown>;
    if (typeof link.text !== "string" || !link.text.trim()) {
      return fail(file, `frontmatter field "${field}[${index}].text" must be non-empty`);
    }
    if (typeof link.path !== "string" || !/^\/(?!\/)[^\s]*$/.test(link.path)) {
      return fail(file, `frontmatter field "${field}[${index}].path" must be a local site path`);
    }
    return { text: link.text.trim(), path: link.path.trim() };
  });
}

/**
 * Parses the optional `<prefix>Provider` / `<prefix>Headline` / `<prefix>Body`
 * triple. English is the required half; Bengali is all-or-nothing so a Bengali
 * page can never inherit an English sentence into its own locale.
 */
function parseAffiliateCta(
  data: Record<string, unknown>,
  file: string,
  options: { prefix: string; partnerKeys: string[]; required: boolean }
): ScheduledBlogAffiliateCta | undefined {
  const { prefix, partnerKeys, required } = options;
  const provider = optionalString(data, `${prefix}Provider`, file);
  const headline = optionalString(data, `${prefix}Headline`, file);
  const body = optionalString(data, `${prefix}Body`, file);
  const campaign = optionalEnum(data, `${prefix}Campaign`, file, EVISAS_CAMPAIGN_KEYS);
  const supplied = [provider, headline, body].filter(Boolean).length;

  if (supplied === 0) {
    if (campaign) {
      return fail(
        file,
        `frontmatter field "${prefix}Campaign" requires ${prefix}Provider: "evisas", ${prefix}Headline and ${prefix}Body`
      );
    }
    if (required) {
      return fail(
        file,
        `frontmatter must set ${prefix}Provider, ${prefix}Headline and ${prefix}Body together`
      );
    }
    return undefined;
  }
  if (supplied < 3) {
    return fail(
      file,
      `frontmatter must set ${prefix}Provider, ${prefix}Headline and ${prefix}Body together`
    );
  }
  if (!partnerKeys.includes(provider as string)) {
    return fail(
      file,
      `frontmatter field "${prefix}Provider" must be a known partner (${partnerKeys.join(", ")})`
    );
  }
  if (campaign && provider !== "evisas") {
    return fail(
      file,
      `frontmatter field "${prefix}Campaign" is supported only when ${prefix}Provider is "evisas" (got "${provider}")`
    );
  }
  return {
    provider: provider as string,
    headline: headline as string,
    body: body as string,
    ...(campaign ? { campaign } : {}),
  };
}

/** Validates the EN/BN affiliate CTA pair so an eVisas destination campaign cannot drift across locales. */
export function resolveScheduledAffiliateCtaPair(
  data: Record<string, unknown>,
  file: string,
  partnerKeys: string[] = Object.keys(AFFILIATE_LINKS)
): {
  affiliateCta?: ScheduledBlogAffiliateCta;
  affiliateCtaBn?: ScheduledBlogAffiliateCta;
} {
  const affiliateCta = parseAffiliateCta(data, file, {
    prefix: "affiliateCta",
    partnerKeys,
    required: false,
  });
  let affiliateCtaBn = parseAffiliateCta(data, file, {
    prefix: "affiliateCtaBn",
    partnerKeys,
    required: false,
  });

  if (affiliateCta && affiliateCtaBn && affiliateCta.provider !== affiliateCtaBn.provider) {
    return fail(
      file,
      `affiliateCtaBnProvider ("${affiliateCtaBn.provider}") must match affiliateCtaProvider ("${affiliateCta.provider}")`
    );
  }
  if (affiliateCtaBn?.campaign && affiliateCta?.campaign !== affiliateCtaBn.campaign) {
    return fail(
      file,
      `affiliateCtaBnCampaign ("${affiliateCtaBn.campaign}") must match affiliateCtaCampaign ("${affiliateCta?.campaign ?? "unset"}")`
    );
  }
  if (affiliateCta?.campaign && affiliateCtaBn) {
    if (affiliateCtaBn.provider !== "evisas") {
      return fail(
        file,
        `affiliateCtaBnProvider ("${affiliateCtaBn.provider}") must match affiliateCtaProvider ("evisas") when affiliateCtaCampaign is set`
      );
    }
    affiliateCtaBn = { ...affiliateCtaBn, campaign: affiliateCta.campaign };
  }

  return { affiliateCta, affiliateCtaBn };
}

/**
 * Parses the optional page-specific AEO panel.
 *
 * All-or-nothing: supplying any one of `audience` / `aeoSummary` / `aeoFacts`
 * requires the full bilingual set, because a half-authored panel would either
 * fall back to another page's copy (the bug this replaced) or ship English into
 * a Bengali article. Exactly three facts keeps the grid honest.
 */
function parseAeoPanel(
  data: Record<string, unknown>,
  file: string,
  englishOnly: boolean
): {
  audience?: ScheduledBlogAeoAudience;
  audienceLabelEn?: string;
  audienceLabelBn?: string;
  aeoSummary?: string;
  aeoSummaryBn?: string;
  aeoFacts?: ScheduledBlogAeoFact[];
} {
  const audience = optionalEnum(data, "audience", file, AEO_AUDIENCES);
  const aeoSummary = optionalString(data, "aeoSummary", file);
  const aeoSummaryBn = optionalString(data, "aeoSummaryBn", file);
  const audienceLabelEn = optionalString(data, "audienceLabelEn", file);
  const audienceLabelBn = optionalString(data, "audienceLabelBn", file);
  const rawFacts = data.aeoFacts;
  const declared = Boolean(audience || aeoSummary || aeoSummaryBn || audienceLabelEn || audienceLabelBn || rawFacts !== undefined);
  if (!declared) return {};

  if (!audience) return fail(file, 'an AEO panel needs "audience": "uk" or "bd"');
  if (englishOnly) {
    if (aeoSummaryBn || audienceLabelBn) {
      return fail(file, "an English-only post must not define Bengali AEO copy");
    }
    if (!aeoSummary) return fail(file, "an AEO panel needs aeoSummary");
  } else {
    if (!aeoSummary || !aeoSummaryBn) {
      return fail(file, "an AEO panel needs both aeoSummary and aeoSummaryBn");
    }
    if ((audienceLabelEn && !audienceLabelBn) || (audienceLabelBn && !audienceLabelEn)) {
      return fail(file, "audienceLabelEn and audienceLabelBn must be supplied together");
    }
  }
  if (!Array.isArray(rawFacts)) return fail(file, 'frontmatter field "aeoFacts" must be a list');
  if (rawFacts.length !== 3) {
    return fail(file, `an AEO panel needs exactly 3 aeoFacts (got ${rawFacts.length})`);
  }
  const facts = rawFacts.map((item, index): ScheduledBlogAeoFact => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      return fail(file, `frontmatter field "aeoFacts[${index}]" must be a mapping`);
    }
    const fact = item as Record<string, unknown>;
    if (englishOnly) {
      if (fact.labelBn !== undefined || fact.valueBn !== undefined) {
        return fail(file, `aeoFacts[${index}] on an English-only post must not define labelBn or valueBn`);
      }
      const out: ScheduledBlogAeoFact = {
        label: requiredString(fact, "label", file),
        value: requiredString(fact, "value", file),
      };
      if (!/\b(?:19|20)\d{2}\b/.test(out.value)) {
        return fail(file, `aeoFacts[${index}].value must carry the year it was checked (e.g. "checked 14 Nov 2026")`);
      }
      return out;
    }
    const out: ScheduledBlogAeoFact = {
      label: requiredString(fact, "label", file),
      labelBn: requiredString(fact, "labelBn", file),
      value: requiredString(fact, "value", file),
      valueBn: requiredString(fact, "valueBn", file),
    };
    if (!/\b(?:19|20)\d{2}\b/.test(out.value)) {
      return fail(file, `aeoFacts[${index}].value must carry the year it was checked (e.g. "checked 14 Nov 2026")`);
    }
    // Bengali copy writes the year in Bengali digits (২০২৬), so accept a run of
    // four Bengali numerals as the localised equivalent of the ASCII year.
    if (!/\b(?:19|20)\d{2}\b/.test(out.valueBn as string) && !/[\u09E6-\u09EF]{4}/.test(out.valueBn as string)) {
      return fail(file, `aeoFacts[${index}].valueBn must carry the year it was checked (e.g. "১৪ নভেম্বর ২০২৬")`);
    }
    return out;
  });

  return {
    audience,
    audienceLabelEn,
    ...(englishOnly ? {} : { audienceLabelBn }),
    aeoSummary,
    ...(englishOnly ? {} : { aeoSummaryBn }),
    aeoFacts: facts,
  };
}

function parseReferences(value: unknown, file: string, englishOnly: boolean): ScheduledBlogReference[] {
  if (value === undefined) return [];
  if (!Array.isArray(value)) return fail(file, 'frontmatter field "references" must be a list');
  return value.map((item, index) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      return fail(file, `frontmatter field "references[${index}]" must contain name${englishOnly ? "" : ", nameBn"} and url`);
    }
    const reference = item as Record<string, unknown>;
    const required = englishOnly ? (["name", "url"] as const) : (["name", "nameBn", "url"] as const);
    for (const field of required) {
      if (typeof reference[field] !== "string" || !reference[field].trim()) {
        return fail(file, `frontmatter field "references[${index}].${field}" must be non-empty`);
      }
    }
    if (englishOnly && reference.nameBn !== undefined) {
      return fail(file, `frontmatter field "references[${index}].nameBn" must be omitted on an English-only post`);
    }
    if (!/^https:\/\//i.test(reference.url as string)) {
      return fail(file, `frontmatter field "references[${index}].url" must use https`);
    }
    return {
      name: (reference.name as string).trim(),
      ...(reference.nameBn ? { nameBn: (reference.nameBn as string).trim() } : {}),
      url: (reference.url as string).trim(),
    };
  });
}

function getStaticBlogSlugs(): Set<string> {
  const source = fs.readFileSync(BLOG_INDEX_FILE, "utf8");
  const match = source.match(/export\s+const\s+BLOG_SLUGS\s*=\s*\[([\s\S]*?)\]\s*(?:as\s+const)?\s*;/);
  if (!match) throw new Error("[Scheduled blogs] Could not read the static BLOG_SLUGS list.");
  return new Set([...match[1].matchAll(/"([a-z0-9-]+)"/g)].map((entry) => entry[1]));
}

function parseInlineFigure(
  value: unknown,
  file: string,
  englishBody: string,
  bengaliBody: string,
  englishOnly: boolean,
): ScheduledBlogPost["inlineFigure"] {
  if (value === undefined || value === null) return undefined;
  if (typeof value !== "object" || Array.isArray(value)) {
    return fail(file, '"inlineFigure" must be a mapping with imageSrc, altEn, altBn, captionEn and captionBn');
  }
  const figure = value as Record<string, unknown>;
  const imageSrc = requiredString(figure, "imageSrc", file);
  if (!/^\/assets\/images\/[a-z0-9][a-z0-9_-]*-1200\.webp$/.test(imageSrc)) {
    return fail(file, '"inlineFigure.imageSrc" must be a canonical /assets/images/<name>-1200.webp path');
  }
  const basename = imageSrc.split("/").pop()?.replace(/-1200\.webp$/, "") ?? "";
  const imageDimensionsSource = fs.readFileSync(IMAGE_DIMENSIONS_FILE, "utf8");
  if (!imageDimensionsSource.includes(`"${basename}":`)) {
    return fail(file, `inlineFigure image "${basename}" needs an entry in src/utils/imageAssets.ts`);
  }
  for (const width of [640, 960, 1200]) {
    const variant = path.join(ROOT_DIR, "public", "assets", "images", `${basename}-${width}.webp`);
    if (!fs.existsSync(variant)) return fail(file, `inlineFigure is missing ${path.relative(ROOT_DIR, variant)}`);
  }
  if (englishOnly && (figure.altBn !== undefined || figure.captionBn !== undefined)) {
    return fail(file, '"inlineFigure" on an English-only post must not define altBn or captionBn');
  }
  const bodies: [string, string][] = englishOnly
    ? [[englishBody, "English"]]
    : [[englishBody, "English"], [bengaliBody, "Bengali"]];
  for (const [body, label] of bodies) {
    const markers = body.split("\n\n").filter((para) => para.trim() === "[[figure]]").length;
    if (markers !== 1) {
      return fail(file, `the ${label} body must carry exactly one standalone [[figure]] paragraph (found ${markers})`);
    }
  }
  return {
    imageSrc,
    altEn: requiredString(figure, "altEn", file),
    altBn: englishOnly ? "" : requiredString(figure, "altBn", file),
    captionEn: requiredString(figure, "captionEn", file),
    captionBn: englishOnly ? "" : requiredString(figure, "captionBn", file),
  };
}

function parsePost(file: string): ScheduledBlogPost {
  const source = fs.readFileSync(file, "utf8");
  const frontmatterMatch = source.match(/^(?:\uFEFF)?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/);
  if (!frontmatterMatch) return fail(file, "file must start with a YAML frontmatter block wrapped in --- lines");

  let parsedData: unknown;
  try {
    parsedData = parseYaml(frontmatterMatch[1]);
  } catch (error) {
    return fail(file, `could not parse YAML frontmatter (${String(error)})`);
  }
  if (!parsedData || typeof parsedData !== "object" || Array.isArray(parsedData)) {
    return fail(file, "YAML frontmatter must be a mapping of fields");
  }
  const data = parsedData as Record<string, unknown>;
  const bodyContent = source.slice(frontmatterMatch[0].length);
  const slug = requiredString(data, "slug", file);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return fail(file, '"slug" must be lowercase kebab-case');
  }
  if (path.basename(file, ".md") !== slug) {
    return fail(file, `filename must match the frontmatter slug (${slug}.md)`);
  }

  const status = requiredString(data, "status", file);
  if (status !== "draft" && status !== "scheduled") {
    return fail(file, '"status" must be either "draft" or "scheduled"');
  }
  const publishDate = dateString(data.publishDate, "publishDate", file);
  if (status === "scheduled" && !publishDate) {
    return fail(file, 'a "scheduled" post must have a quoted publishDate: YYYY-MM-DD');
  }

  const englishOnlyRaw = data.englishOnly;
  if (englishOnlyRaw !== undefined && typeof englishOnlyRaw !== "boolean") {
    return fail(file, '"englishOnly" must be true or false when provided');
  }
  const englishOnly = englishOnlyRaw === true;
  if (englishOnly) {
    const bengaliFields = [
      "titleBn", "summaryBn", "categoryBn", "authorBn", "readTimeBn", "coverAltBn",
      "seoTitleBn", "seoDescriptionBn", "snippetBn", "faqHeadingBn", "internalLinksBn",
      "affiliateCtaBnProvider", "affiliateCtaBnHeadline", "affiliateCtaBnBody", "affiliateCtaBnCampaign",
      "audienceLabelBn", "aeoSummaryBn",
    ].filter((key) => data[key] !== undefined);
    if (bengaliFields.length > 0) {
      return fail(file, `an English-only post must not define Bengali frontmatter field(s): ${bengaliFields.join(", ")}`);
    }
  }

  const separator = /\r?\n<!--\s*lang:bn\s*-->\r?\n/;
  let englishBody: string;
  let bengaliBody = "";
  if (englishOnly) {
    if (/<!--\s*lang:bn\s*-->/.test(bodyContent)) {
      return fail(file, "an English-only post must not contain a Bengali body section");
    }
    englishBody = bodyContent.trim();
  } else {
    const bodyParts = bodyContent.split(separator);
    if (bodyParts.length !== 2) {
      return fail(file, 'body must contain one Bengali section separator on its own line: <!-- lang:bn -->');
    }
    englishBody = bodyParts[0].trim();
    bengaliBody = bodyParts[1].trim();
    if (!englishBody || !bengaliBody) return fail(file, "English and Bengali article bodies must both be non-empty");
  }
  if (!englishBody) return fail(file, "English article body must be non-empty");

  const coverImage = optionalString(data, "coverImage", file);
  const coverAltEn = optionalString(data, "coverAltEn", file);
  const coverAltBn = optionalString(data, "coverAltBn", file);
  if (status === "scheduled" && !coverImage) {
    return fail(file, 'a "scheduled" post must define a validated coverImage');
  }
  if (coverImage && englishOnly && !coverAltEn) {
    return fail(file, "coverImage on an English-only post requires coverAltEn text");
  }
  if (coverImage && !englishOnly && (!coverAltEn || !coverAltBn)) {
    return fail(file, "coverImage requires localized coverAltEn and coverAltBn text");
  }
  if (coverImage) {
    if (!/^[a-z0-9]+(?:[_-][a-z0-9]+)*$/.test(coverImage)) {
      return fail(file, '"coverImage" must be an asset basename without an extension');
    }
    const imageDimensionsSource = fs.readFileSync(IMAGE_DIMENSIONS_FILE, "utf8");
    if (!imageDimensionsSource.includes(`\"${coverImage}\":`)) {
      return fail(file, `cover image "${coverImage}" needs an entry in src/utils/imageAssets.ts`);
    }
    for (const width of [640, 960, 1200]) {
      const variant = path.join(ROOT_DIR, "public", "assets", "images", `${coverImage}-${width}.webp`);
      if (!fs.existsSync(variant)) return fail(file, `cover image is missing ${path.relative(ROOT_DIR, variant)}`);
    }
    const socialImage = path.join(ROOT_DIR, "src", "assets", "optimized-social", `${coverImage}.jpg`);
    if (!fs.existsSync(socialImage)) {
      return fail(file, `cover image needs its social JPEG at ${path.relative(ROOT_DIR, socialImage)}`);
    }
  }

  const updatedAt = dateString(data.updatedAt, "updatedAt", file);
  const aeo = parseAeoPanel(data, file, englishOnly);
  return {
    slug,
    status,
    publishDate,
    englishOnly,
    title: requiredString(data, "title", file),
    titleBn: englishOnly ? "" : requiredString(data, "titleBn", file),
    summary: requiredString(data, "summary", file),
    summaryBn: englishOnly ? "" : requiredString(data, "summaryBn", file),
    category: requiredString(data, "category", file),
    categoryBn: englishOnly ? "" : requiredString(data, "categoryBn", file),
    author: requiredString(data, "author", file),
    authorBn: englishOnly ? "" : requiredString(data, "authorBn", file),
    readTime: requiredString(data, "readTime", file),
    readTimeBn: englishOnly ? "" : requiredString(data, "readTimeBn", file),
    updatedAt,
    coverImage,
    coverAltEn,
    coverAltBn: englishOnly ? undefined : coverAltBn,
    inlineFigure: parseInlineFigure(data.inlineFigure, file, englishBody, bengaliBody, englishOnly),
    seoTitle: optionalString(data, "seoTitle", file),
    seoDescription: optionalString(data, "seoDescription", file),
    ...(englishOnly ? {} : {
      seoTitleBn: optionalString(data, "seoTitleBn", file),
      seoDescriptionBn: optionalString(data, "seoDescriptionBn", file),
      snippetBn: optionalString(data, "snippetBn", file),
      faqHeadingBn: optionalString(data, "faqHeadingBn", file),
    }),
    snippet: optionalString(data, "snippet", file),
    faqHeadingEn: optionalString(data, "faqHeadingEn", file),
    references: parseReferences(data.references, file, englishOnly),
    internalLinksEn: parseLinks(data.internalLinksEn, "internalLinksEn", file),
    internalLinksBn: englishOnly ? [] : parseLinks(data.internalLinksBn, "internalLinksBn", file),
    journeyStage: optionalEnum(data, "journeyStage", file, JOURNEY_STAGES),
    ...resolveScheduledAffiliateCtaPair(data, file, partnerKeys),
    ...aeo,
    englishBody,
    bengaliBody,
    sourceFile: file,
  };
}

export function loadScheduledBlogPosts(): ScheduledBlogPost[] {
  if (!fs.existsSync(BLOG_DRAFTS_DIR)) return [];
  const files = fs
    .readdirSync(BLOG_DRAFTS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md") && entry.name.toLowerCase() !== "readme.md")
    .map((entry) => path.join(BLOG_DRAFTS_DIR, entry.name))
    .sort();
  const staticSlugs = getStaticBlogSlugs();
  const seen = new Set<string>();
  const posts = files.map(parsePost);
  for (const post of posts) {
    if (staticSlugs.has(post.slug)) return fail(post.sourceFile, `slug "${post.slug}" already exists in the published blog index`);
    if (seen.has(post.slug)) return fail(post.sourceFile, `duplicate scheduled blog slug "${post.slug}"`);
    seen.add(post.slug);
  }
  return posts;
}

export function dhakaCalendarDate(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: PUBLISH_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export function isPublicationTimeReached(post: ScheduledBlogPost, now: Date = new Date()): boolean {
  if (post.status !== "scheduled" || !post.publishDate) return false;
  const publishAt = Date.parse(
    `${post.publishDate}T${String(DEFAULT_PUBLISH_HOUR).padStart(2, "0")}:00:00+06:00`,
  );
  return now.getTime() >= publishAt;
}

export function isPostIncludedInBuild(
  post: ScheduledBlogPost,
  now: Date = new Date(),
  includeUnpublished = false,
): boolean {
  if (includeUnpublished) return true;
  return isPublicationTimeReached(post, now);
}

export function getPostsDueForPublishing(
  posts: ScheduledBlogPost[],
  now: Date = new Date(),
  includeOverdue = false,
): ScheduledBlogPost[] {
  const todayDhaka = dhakaCalendarDate(now);
  return posts.filter((post) => {
    if (!isPublicationTimeReached(post, now) || !post.publishDate) return false;
    return includeOverdue ? post.publishDate <= todayDhaka : post.publishDate === todayDhaka;
  });
}

export function formatEnglishPublishDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: PUBLISH_TIME_ZONE,
  }).format(new Date(`${isoDate}T12:00:00+06:00`));
}

export function formatBengaliPublishDate(isoDate: string): string {
  return new Intl.DateTimeFormat("bn-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: PUBLISH_TIME_ZONE,
  })
    .format(new Date(`${isoDate}T12:00:00+06:00`))
    .replace(/,/g, "");
}
