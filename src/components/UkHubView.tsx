import React, { useMemo } from "react";
import { ExternalLink } from "lucide-react";
import { CORE_PRIORITY_SEO_COPY } from "../utils/coreSeoCopy";
import { BLOG_DATA } from "../constants";
import {
  evisasCampaignUrl,
  getEvisaContext,
  getEvisaOfficialAction,
  type EvisaCampaignKey,
  type EvisaLang,
} from "../data/evisaProgram";
import { AFFILIATE_LINKS } from "../components/AffiliatePartners";
import { buildWhiteLabelUrl } from "../utils/flightWhiteLabel";

/**
 * True for a UK-reader guide. Matching on whole slug tokens is what keeps
 * `nusuk-…` (the Saudi Nusuk service) out of a UK hub: `includes("uk-")` matched
 * "nusuk-hotel-…" and listed Bangladeshi pilgrimage guides here. The Bangladesh
 * outbound "Europe, UK & USA" guide is excluded on purpose — it serves a reader
 * leaving Bangladesh, not a UK reader. The China/Japan guide for UK Muslim
 * travellers is also excluded: it is a destination guide whose own hub covers it,
 * not a UK-market planning page.
 */
export function isUkHubPost(slug: string): boolean {
  if (!slug || slug.includes("bangladesh-guide") || slug.includes("uk-muslim-travellers")) return false;
  return slug.split("-").includes("uk") || slug.includes("united-kingdom");
}

/**
 * Priority countries for UK travellers: where UK passport holders need visa
 * help and URAL already has destination or campaign coverage. Ordered with
 * advance-visa-needed destinations first, then visa-on-arrival / exemption
 * destinations where eVisas can still assist with paperwork.
 */
const UK_EVISA_COUNTRIES: { campaign: EvisaCampaignKey; name: string }[] = [
  { campaign: "pakistan", name: "Pakistan" },
  { campaign: "uae", name: "UAE (Dubai)" },
  { campaign: "thailand", name: "Thailand" },
];

function UKEvisaPanel({ campaign, name, lang }: { campaign: EvisaCampaignKey; name: string; lang: EvisaLang }) {
  const ctx = getEvisaContext(campaign, lang);
  const official = ctx.official;
  const flightHref = buildWhiteLabelUrl({
    currency: "GBP",
    locale: lang === "bn" ? "bn" : "en",
    subId: `post_uk_pillar_${campaign}`,
  });
  const hotelHref = AFFILIATE_LINKS.klookHotels;

  return (
    <section
      aria-labelledby={`uk-evisa-${campaign}`}
      className="evisa-panel rounded-xl border border-border-subtle bg-white p-5 sm:p-6 mb-6"
    >
      <h2 id={`uk-evisa-${campaign}`} className="font-serif text-xl font-bold leading-snug text-brand-navy sm:text-2xl mb-2">
        Visa help: {name}
      </h2>
      <p className="max-w-prose text-sm leading-relaxed text-slate-700 sm:text-base mb-4">
        UK travellers going to {name}: check the official government route first, then compare with eVisas' paid application assistance.
      </p>
      {official.href && (
        <a
          href={official.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-navy underline underline-offset-4 hover:text-brand-gold-ink"
        >
          {official.label} <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
        </a>
      )}
      {ctx.href && (
        <a
          href={ctx.href}
          target="_blank"
          rel="noopener noreferrer sponsored"
          data-affiliate-placement={`uk_evisa_${campaign}`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-bold bg-brand-gold text-brand-navy hover:bg-brand-gold-dark active:bg-brand-gold-dark mt-3"
        >
          {ctx.label} <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
        </a>
      )}
      <a
        href={flightHref}
        target="_blank"
        rel="noopener noreferrer sponsored"
        data-affiliate-placement={`uk_flights_${campaign}`}
        className="inline-block mt-3 text-sm font-semibold text-brand-gold underline underline-offset-4 hover:text-brand-gold-dark"
      >
        Search flights from the UK to {name} (Travelpayouts) <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
      </a>
      <a
        href={hotelHref}
        target="_blank"
        rel="noopener noreferrer sponsored"
        data-affiliate-placement={`uk_hotels_${campaign}`}
        className="inline-block mt-2 text-sm font-semibold text-brand-gold underline underline-offset-4 hover:text-brand-gold-dark"
      >
        Search hotels in {name} (Klook) <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
      </a>
      <p className="mt-4 border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-600">
        eVisas is a private, paid application service — not a government portal. URAL may earn a commission. Check the official route and full fees before applying.
      </p>
    </section>
  );
}

export default function UkHubView() {
  // Use pure window logic for SSR safety outside the router tree
  const isBn = typeof window !== "undefined" && window.location.pathname.startsWith("/bn");

  // The 7 UK-centric posts as identified by the strategy docs
  const ukPosts = useMemo(() => BLOG_DATA.filter(post => isUkHubPost(post.slug)), []);

  const seo = CORE_PRIORITY_SEO_COPY["/uk"];
  const desc = seo?.description || "Travel intelligence for the UK market: DIY Umrah preparation, ATOL checks, and UK261 flight disruption guides.";

  const generalFlightHref = buildWhiteLabelUrl({
    currency: "GBP",
    locale: isBn ? "bn" : "en",
    subId: "post_uk_pillar_general",
  });

  return (
    <div className="bg-gray-50 min-h-screen text-gray-900 font-sans">
      {/* The app shell already renders <main id="main-content">; a second main
          landmark here would split the page for screen readers and crawlers. */}
      <section aria-labelledby="uk-hub-title" className="max-w-6xl mx-auto px-4 py-8 mt-16">
        <header className="mb-12">
          <h1 id="uk-hub-title" className="text-4xl font-bold mb-4">{isBn ? "ইউকে ট্রাভেল হাব" : "United Kingdom Travel Hub"}</h1>
          <p className="text-xl text-gray-600">{desc}</p>
        </header>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">{isBn ? "ইউকে ট্রাভেলার গাইড" : "Guides for UK Travelers"}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ukPosts.map(post => (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="block p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="font-semibold text-lg mb-2">{post.title}</div>
                <div className="text-sm text-gray-600 line-clamp-3">{post.summary}</div>
              </a>
            ))}
          </div>
        </section>

        {/* UK + eVisa cluster: official source first, eVisas as labeled alternative,
            Travelpayouts flight/hotel handoff once the visa is sorted. */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">{isBn ? "ইউকে ভিসা সহায়তা" : "Visa Help for UK Travellers"}</h2>
          <p className="max-w-prose text-sm leading-relaxed text-slate-700 sm:text-base mb-6">
            UK passport holders: check the official government route first, then compare with eVisas' paid application assistance.
            Once your visa is sorted, use the Travelpayouts links below to search flights and hotels from the UK.
          </p>
          {UK_EVISA_COUNTRIES.map(({ campaign, name }) => (
            <UKEvisaPanel key={campaign} campaign={campaign} name={name} lang={isBn ? "bn" : "en"} />
          ))}
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">{isBn ? "ইউকে থেকে ফ্লাইট অনুসন্ধান" : "Search Flights from the UK"}</h2>
          <p className="text-sm text-gray-600 mb-4">
            Open the hosted Travelpayouts flight search priced in GBP. Enter your route, dates and passengers on the provider page.
          </p>
          <a
            href={generalFlightHref}
            target="_blank"
            rel="noopener noreferrer sponsored"
            data-affiliate-placement="uk_flights_general"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-bold bg-brand-navy text-white hover:bg-slate-700"
          >
            Search flights from the UK (Travelpayouts) <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
          </a>
        </section>
      </section>
    </div>
  );
}
