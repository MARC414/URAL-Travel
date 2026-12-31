import React, { useMemo } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { CORE_PRIORITY_SEO_COPY } from "../utils/coreSeoCopy";
import { BLOG_DATA } from "../constants";
import { ResponsiveImage } from "./ResponsiveImage";
import { getBlogCoverImage } from "../utils/blogCoverImages";
import { generateBlogCoverAltText } from "../utils/blogAltText";
import { getBlogAeoSnippet50Words } from "../utils/blogSnippets";
import UkHubHero from "./UkHubHero";
import UkEvisaBanner from "./UkEvisaBanner";
import UkEvisaPanel from "./UkEvisaPanel";
import UkPartnerStrip from "./UkPartnerStrip";
import UkEsimEntryPoint from "./UkEsimEntryPoint";

/**
 * True for a UK-reader guide. Matching on whole slug tokens is what keeps
 * `nusuk-…` (the Saudi Nusuk service) out of a UK hub: `includes("uk-")` matched
 * "nusuk-hotel-…" and listed Bangladeshi pilgrimage guides here. The Bangladesh
 * outbound "Europe, UK & USA" guide is excluded on purpose — it serves a reader
 * leaving Bangladesh, not a UK reader. The China/Japan guide for UK Muslim
 * travellers is also excluded: it is a destination guide whose own hub covers it,
 * not a UK-market planning page.
 *
 * Explicit allow-list for guides that don't contain "uk" or "united-kingdom" in
 * their slug but are UK-audience guides (e.g., halal-london-city-guide).
 */
const UK_HUB_ALLOWLIST = new Set([
  "halal-london-city-guide",
  // UK-market family experience guide: the slug does not contain "uk", but its
  // audience is UK travellers and it belongs with the UK Umrah cluster.
  "umrah-with-young-children-family-trip-notes",
  // UK eSIM signal test: slug has no "uk" token, but /uk/umrah already lists it
  // among the 12 UK Umrah guides, so /uk must not link 11 of the 12.
  "airalo-vs-stc-makkah-esim-test",
]);

export function isUkHubPost(slug: string): boolean {
  if (!slug || slug.includes("bangladesh-guide") || slug.includes("uk-muslim-travellers")) return false;
  if (UK_HUB_ALLOWLIST.has(slug)) return true;
  return slug.split("-").includes("uk") || slug.includes("united-kingdom");
}

/**
 * Countries where UK passport holders need visa help and URAL has eVisas
 * campaign or destination coverage. Ordered by UK visit volume (highest first),
 * with the advance-visa-needed destinations first.
 */
const UK_EVISA_COUNTRIES = [
  {
    campaign: "pakistan" as const,
    name: "Pakistan",
    image: "/assets/images/uk_evisa_pakistan_hero.webp",
    imageAlt: "Faisal Mosque in Islamabad at sunrise",
  },
  {
    campaign: "uae" as const,
    name: "UAE (Dubai)",
    image: "/assets/images/uk_evisa_uae_hero.webp",
    imageAlt: "Burj Khalifa and Dubai Fountain illuminated at blue hour",
  },
  {
    campaign: "thailand" as const,
    name: "Thailand",
    image: "/assets/images/uk_evisa_thailand_hero.webp",
    imageAlt: "Wat Arun beside the Chao Phraya River at sunset in Bangkok",
  },
  {
    campaign: "turkey" as const,
    name: "Turkey",
    image: "/assets/images/uk_evisa_turkey_hero.webp",
    imageAlt: "Hagia Sophia and the Blue Mosque across the historic Istanbul peninsula at dawn",
  },
  {
    campaign: "india" as const,
    name: "India",
    image: "/assets/images/uk_evisa_india_hero.webp",
    imageAlt: "The Taj Mahal reflected in the Yamuna River at sunrise",
  },
];

export default function UkHubView() {
  // The 7 UK-centric posts as identified by the strategy docs
  const ukPosts = useMemo(() => BLOG_DATA.filter(post => isUkHubPost(post.slug)), []);

  const seo = CORE_PRIORITY_SEO_COPY["/uk"];
  const desc = seo?.description || "Travel intelligence for the UK market: DIY Umrah preparation, ATOL checks, and UK261 flight disruption guides.";

  return (
    <div className="bg-gray-50 min-h-screen text-gray-900 font-sans">
      {/* Full-bleed hero — UK-first trust + action */}
      <UkHubHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Sub-hub entry — gives the UK Umrah cluster a contextual path from /uk */}
        <section aria-labelledby="uk-umrah-hub-title" className="mb-12">
          <div className="rounded-panel border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="section-eyebrow">Pilgrimage planning</p>
              <h2 id="uk-umrah-hub-title" className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-brand-navy">
                UK Umrah &amp; Hajj hub
              </h2>
              <p className="mt-3 text-slate-600 leading-relaxed">
                GBP cost bands, ATOL operator checks, Nusuk permits, UK departure airports and all 12 UK Umrah guides in one place.
              </p>
            </div>
            <a
              href="/uk/umrah"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-card bg-brand-navy px-6 py-3 text-sm font-bold text-white hover:bg-brand-emerald transition-colors"
            >
              Open the UK Umrah hub
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
        {/* GUIDES SECTION — blog-index card pattern with thumbnails */}
        <section id="uk-guides-section" aria-labelledby="uk-hub-title" className="mb-16">
          <div className="mb-8">
            <h2 id="uk-hub-title" className="font-serif text-3xl sm:text-4xl font-bold text-brand-navy">
              Guides for UK Travellers
            </h2>
            <p className="text-slate-600 mt-3 max-w-2xl leading-relaxed">
              {desc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {ukPosts.map((post) => {
              const coverImg = getBlogCoverImage(post.slug);
              const aeoSnippet50Words = getBlogAeoSnippet50Words(post.slug, false, post.summary);

              return (
                <article
                  key={post.id}
                  className="group bg-white border border-slate-200/90 hover:border-[#F6B73C] rounded-panel overflow-hidden shadow-xs hover:shadow-md transition-[color,background-color,border-color,box-shadow,transform,opacity] flex flex-col justify-between"
                >
                  <a
                    href={`/blog/${post.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 flex-col justify-between rounded-panel focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald focus-visible:ring-offset-2"
                  >
                    <div className="flex flex-col">
                      <div className="relative aspect-[16/10] w-full bg-slate-900 overflow-hidden">
                        <ResponsiveImage
                          src={coverImg}
                          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                          alt={generateBlogCoverAltText({
                            title: post.title,
                            category: post.category,
                            slug: post.slug,
                            lang: "en",
                          })}
                          loading="lazy"
                          fetchPriority="low"
                          decoding="async"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/95 font-medium">
                          <span className="bg-brand-navy/85 backdrop-blur-xs px-2.5 py-0.5 rounded-control border border-white/15">
                            {post.category}
                          </span>
                          <span className="font-mono">{post.readTime}</span>
                        </div>
                      </div>

                      <div className="p-6 space-y-3">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                          <span>{post.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            By {post.author.split(" (")[0]}
                          </span>
                        </div>

                        <h2 className="ural-card-title font-serif text-[20px] sm:text-[22px] font-bold text-brand-navy group-hover:text-brand-emerald leading-[1.3] text-balance">
                          {post.title}
                        </h2>

                        <p className="text-[14px] text-slate-700 leading-[1.65]">
                          {aeoSnippet50Words}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2">
                      <span className="w-full bg-brand-navy group-hover:bg-[#F6B73C] text-white group-hover:text-brand-navy font-bold text-xs py-3 px-4 rounded-panel transition-colors flex items-center justify-between">
                        <span>Read Full Blog</span>
                        <ArrowRight size={14} className="text-[#F6B73C] group-hover:text-brand-navy transition-transform group-hover:translate-x-0.5" />
                      </span>
                      <span className="mt-2 flex items-center gap-1 text-xs font-medium text-slate-500">
                        <ExternalLink size={11} aria-hidden="true" />
                        Opens in a new tab
                      </span>
                    </div>
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        {/* EVISA SECTION — one common banner + country panels */}
        <UkEvisaBanner />

        <section aria-labelledby="uk-evisa-panels" className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {UK_EVISA_COUNTRIES.map(({ campaign, name, image, imageAlt }) => (
              <UkEvisaPanel
                key={campaign}
                campaign={campaign}
                name={name}
                imagePath={image}
                imageAlt={imageAlt}
              />
            ))}
          </div>
        </section>

        {/* eSIM ENTRY POINT — one decision, one handoff (see the component header) */}
        <UkEsimEntryPoint />

        {/* TRAVELPAYOUTS PARTNERS STRIP — visual handoff cards */}
        <UkPartnerStrip />
      </div>
    </div>
  );
}