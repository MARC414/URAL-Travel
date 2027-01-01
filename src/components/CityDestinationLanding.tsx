import React from "react";
import { ArrowRight, Compass, ExternalLink, Info, MapPin, Ticket } from "lucide-react";
import type { BlogPost, DestinationGuide } from "../types";
import type { Language } from "../translations";
import { AFFILIATE_LINKS, PartnerLinkButton } from "./AffiliatePartners";
import { JapanBudget } from "./JapanBudget";
import { EgyptBudget } from "./EgyptBudget";
import { ResponsiveImage } from "./ResponsiveImage";
import { DESTINATION_HERO_IMAGES } from "../data/destinationHeroImages";
import { EvisaDestinationPlacement } from "./EvisaPanels";
import {
  DESTINATION_FLIGHT_SEARCHES,
  DESTINATION_OFFICIAL_SOURCES,
} from "../data/destinationOfficialSources";
import {
  DESTINATION_AFFILIATE_PARTNERS,
  DESTINATION_PARTNER_COPY,
  DESTINATION_RELATED_BLOG_SLUGS,
} from "../data/destinationResources";

interface CityDestinationLandingProps {
  guide: DestinationGuide;
  blogs: BlogPost[];
  lang: Language;
  onNavigate: (path: string) => void;
  areTpScriptsReady: boolean;
  setAreTpScriptsReady: (ready: boolean) => void;
  TravelpayoutsWidgetSkeleton: React.ComponentType<{
    variant?: "flights" | "hotels";
    isBn?: boolean;
    onInteract?: () => void;
  }>;
}

const DestinationFlightSearch = React.lazy(() =>
  import("./TravelpayoutsCustomWidget").then((module) => ({ default: module.TravelpayoutsCustomWidget }))
);

const EXPERIENCE_PATHS: Record<string, string> = {
  "london-guide": "/experiences/europe?city=london",
  "italy-guide": "/experiences/europe?city=rome-italy",
  "paris-guide": "/experiences/europe?city=paris",
  "new-york-guide": "/experiences/europe?city=new-york",
};

const ACTIVITY_DESTINATION_NAMES: Record<string, { en: string; bn: string }> = {
  "london-guide": { en: "London", bn: "লন্ডন" },
  "italy-guide": { en: "Italy", bn: "ইতালি" },
  "paris-guide": { en: "Paris", bn: "প্যারিস" },
  "new-york-guide": { en: "New York City", bn: "নিউ ইয়র্ক সিটি" },
};

const DESTINATION_LINKS = [
  { path: "/destinations/nepal-guide", en: "Nepal", bn: "নেপাল" },
  { path: "/destinations/thailand-guide", en: "Thailand", bn: "থাইল্যান্ড" },
  { path: "/destinations/malaysia-guide", en: "Malaysia", bn: "মালয়েশিয়া" },
  { path: "/destinations/singapore-guide", en: "Singapore", bn: "সিঙ্গাপুর" },
  { path: "/destinations/maldives-guide", en: "Maldives", bn: "মালদ্বীপ" },
  { path: "/destinations/dubai-guide", en: "Dubai", bn: "দুবাই" },
  { path: "/destinations/london-guide", en: "London", bn: "লন্ডন" },
  { path: "/destinations/italy-guide", en: "Italy", bn: "ইতালি" },
  { path: "/destinations/paris-guide", en: "Paris", bn: "প্যারিস" },
  { path: "/destinations/new-york-guide", en: "New York City", bn: "নিউ ইয়র্ক সিটি" },
  { path: "/destinations/kashmir-guide", en: "Azad Kashmir", bn: "আজাদ কাশ্মীর" },
];

const BENGALI_DIGITS = "০১২৩৪৫৬৭৮৯";
const localizeNumber = (value: number) => String(value).replace(/[0-9]/g, (digit) => BENGALI_DIGITS[Number(digit)]);

export default function CityDestinationLanding({
  guide,
  blogs,
  lang,
  onNavigate,
  areTpScriptsReady,
  setAreTpScriptsReady,
  TravelpayoutsWidgetSkeleton,
}: CityDestinationLandingProps) {
  const isBn = lang === "bn";
  const experiencePath = EXPERIENCE_PATHS[guide.id];
  const relatedArticles = (DESTINATION_RELATED_BLOG_SLUGS[guide.id] ?? [])
    .map((slug) => blogs.find((post) => post.slug === slug))
    .filter((post): post is BlogPost => Boolean(post));
  const partnerKeys = DESTINATION_AFFILIATE_PARTNERS[guide.id] ?? [];
  const otherDestinationLinks = DESTINATION_LINKS.filter((item) => item.path !== `/destinations/${guide.id}`);
  const activityDestination = ACTIVITY_DESTINATION_NAMES[guide.id] ?? { en: guide.country, bn: guide.country };
  const heroImage = DESTINATION_HERO_IMAGES[guide.id];
  const flightSearch = DESTINATION_FLIGHT_SEARCHES[guide.id];
  const isUkGuide = guide.id === "japan-guide" || guide.id === "china-guide" || guide.id === "egypt-guide";
  const flightOrigin = isUkGuide ? "London Heathrow (LHR)" : "Dhaka (DAC)";
  const officialSources = DESTINATION_OFFICIAL_SOURCES[guide.id] ?? [];
  const localizedHref = (path: string) => isBn
    ? `/bn${path === "/" ? "/" : path}`
    : path;

  const navigate = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  if (!heroImage) {
    throw new Error(`Missing generated destination hero image: ${guide.id}`);
  }
  if (!flightSearch || officialSources.length < 2) {
    throw new Error(`Missing flight-search or official-source mapping: ${guide.id}`);
  }

  return (
    <main className="space-y-8 pb-8">
      {/* Escape the centered route wrapper and offset its top padding for a true full-bleed hero. */}
      <header className="relative left-1/2 -mt-10 isolate flex min-h-[420px] w-screen -translate-x-1/2 items-center overflow-hidden bg-brand-navy text-white sm:-mt-12 sm:min-h-[470px]">
        <ResponsiveImage
          src={heroImage.src}
          sizes="100vw"
          alt={isBn ? heroImage.altBn : heroImage.altEn}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/75 to-brand-navy/25" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          {guide.id === "japan-guide" && <p className="mb-2 text-xs text-white">AI-generated illustration inspired by Mount Fuji and Lake Kawaguchiko</p>}
          {guide.id === "egypt-guide" && <p className="mb-2 text-xs text-white">AI-generated illustration of the Giza pyramids at golden hour</p>}
          <nav aria-label={isBn ? "ব্রেডক্রাম্ব" : "Breadcrumb"} className="mb-7 text-sm text-white/80">
            <a href={localizedHref("/destinations")} onClick={(e) => navigate(e, "/destinations")} className="hover:text-[#F6B73C] hover:underline">
              {isBn ? "গন্তব্যসমূহ" : "Destinations"}
            </a>
            <span className="mx-2" aria-hidden="true">/</span>
            <span aria-current="page" className="text-white">{guide.country}</span>
          </nav>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F6B73C]/40 bg-[#F6B73C]/10 px-3 py-1 text-xs font-semibold text-[#F6B73C]">
            <Compass size={14} aria-hidden="true" />
            {isBn ? "গন্তব্য গাইড" : "Destination guide"}
          </div>
          <h1 className="ural-page-title max-w-4xl font-serif text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">{guide.title}</h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-100 sm:text-base">{guide.quickAnswer}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {experiencePath && (
              <a href={localizedHref(experiencePath)} onClick={(e) => navigate(e, experiencePath)} className="inline-flex items-center gap-2 rounded-panel bg-[#F6B73C] px-4 py-3 text-sm font-bold text-brand-navy hover:bg-amber-300">
                <Ticket size={16} aria-hidden="true" />
                {isBn ? `${activityDestination.bn} আকর্ষণ ও কার্যক্রম দেখুন` : `Explore ${activityDestination.en} activities`}
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            )}
            <a href={localizedHref("/flights")} onClick={(e) => navigate(e, "/flights")} className="inline-flex items-center gap-2 rounded-panel border border-white/30 bg-white/5 px-4 py-3 text-sm font-semibold text-white hover:bg-white/15">
              {isBn ? "ফ্লাইট পরিকল্পনা" : "Plan flights"}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(250px,1fr)] lg:px-8">
        <article className="space-y-6 rounded-panel border border-slate-200 bg-white p-5 sm:p-7">
          <div>
            <h2 className="ural-section-title font-serif text-xl font-bold text-slate-900">
              {isBn ? `${guide.country} কীভাবে পরিকল্পনা করবেন` : `Planning a trip to ${guide.country}`}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{guide.description}</p>
          </div>
          <div className="rounded-panel border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-slate-700">
            <div className="flex items-start gap-2">
              <Info size={17} className="mt-0.5 shrink-0 text-amber-700" aria-hidden="true" />
              <p>{isBn
                ? "আকর্ষণের সময়সূচি, প্রবেশের শর্ত, ভাড়া ও পরিবহন-তথ্য বদলাতে পারে। বুকিংয়ের আগে সংশ্লিষ্ট সরকারি সংস্থা বা অপারেটরের বর্তমান তথ্য যাচাই করুন। এখানে নির্দিষ্ট টিকিট-দাম বা মোট ভ্রমণ-খরচের নিশ্চয়তা দেওয়া হচ্ছে না।"
                : "Attraction schedules, entry conditions, fares and transport details can change. Check the relevant official authority or operator for current information before booking. This guide does not guarantee ticket prices or a total trip cost."}</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <section className="rounded-panel border border-slate-200 p-4">
              <h2 className="ural-section-title font-serif text-lg font-bold text-slate-900">{isBn ? "ভ্রমণের তারিখ বাছাই" : "Choosing travel dates"}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{guide.bestTimeToVisit}</p>
            </section>
            <section className="rounded-panel border border-slate-200 p-4">
              <h2 className="ural-section-title font-serif text-lg font-bold text-slate-900">{isBn ? "এক নজরে পরিকল্পনা" : "Planning at a glance"}</h2>
              <ul className="mt-2 space-y-2 text-sm leading-6 text-slate-600">
                {guide.keyFacts.map((fact, index) => <li key={index}><strong className="text-slate-800">{fact.label}:</strong> {fact.value}</li>)}
              </ul>
            </section>
          </div>
          <div>
            <h2 className="ural-section-title font-serif text-xl font-bold text-slate-900">{isBn ? "একটি নমনীয় ভ্রমণ-রূপরেখা" : "A flexible itinerary outline"}</h2>
            <ol className="mt-4 space-y-4">
              {guide.itinerary.map((day) => (
                <li key={day.day} className="rounded-panel border border-slate-200 p-4">
                  <h3 className="font-semibold text-brand-navy">{isBn ? `দিন ${localizeNumber(day.day)}: ${day.title}` : `Day ${day.day}: ${day.title}`}</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-600">
                    {day.activities.map((activity, index) => <li key={index}>{activity}</li>)}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="ural-section-title font-serif text-xl font-bold text-slate-900">{isBn ? "স্থানীয় পরিবহন পরিকল্পনা" : "Local transport planning"}</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
              {guide.localTransport.map((item, index) => <li key={index} className="flex gap-2"><MapPin size={15} className="mt-1 shrink-0 text-brand-navy" aria-hidden="true" /><span>{item}</span></li>)}
            </ul>
          </div>
          {guide.id === "japan-guide" ? <JapanBudget /> : guide.id === "egypt-guide" ? <EgyptBudget /> : <div className="rounded-panel border border-slate-200 bg-slate-50 p-4">
            <h2 className="ural-section-title font-serif text-lg font-bold text-slate-900">{isBn ? "বাজেট পরিকল্পনার নোট" : "Budget planning note"}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{guide.budgetBdt}</p>
          </div>}
          {guide.id === "japan-guide" && <section aria-labelledby="japan-hotel-guides"><h2 id="japan-hotel-guides" className="ural-section-title font-serif text-xl font-bold">Where to stay</h2><ul className="mt-2 space-y-2 text-sm">{[["tokyo", "Tokyo"], ["osaka", "Osaka"], ["kyoto", "Kyoto"]].map(([slug, city]) => <li key={slug}><a className="underline" href={`/hotels/${slug}-hotels`} onClick={(event) => navigate(event, `/hotels/${slug}-hotels`)}>{city} hotel area guide</a></li>)}</ul><p className="mt-3 text-sm"><a className="underline" href="/blog/mount-fuji-lake-kawaguchiko-day-tour-from-tokyo" onClick={(event) => navigate(event, "/blog/mount-fuji-lake-kawaguchiko-day-tour-from-tokyo")}>Mount Fuji and Lake Kawaguchiko day tour guide</a></p></section>}
          {guide.id === "china-guide" && <section aria-labelledby="china-hotel-guides"><h2 id="china-hotel-guides" className="ural-section-title font-serif text-xl font-bold">Where to stay</h2><ul className="mt-2 space-y-2 text-sm">{[["shanghai", "Shanghai"], ["beijing", "Beijing"]].map(([slug, city]) => <li key={slug}><a className="underline" href={`/hotels/${slug}-hotels`} onClick={(event) => navigate(event, `/hotels/${slug}-hotels`)}>{city} hotel area guide</a></li>)}</ul></section>}
        </article>

        <aside className="space-y-5">
          <EvisaDestinationPlacement guideId={guide.id} lang={lang} />
          <section className="rounded-panel border border-slate-200 bg-slate-50 p-5">
            <h2 className="ural-section-title font-serif text-lg font-bold text-slate-900">{isBn ? "আরও গন্তব্য গাইড" : "More destination guides"}</h2>
            <ul className="mt-3 space-y-2">
              {otherDestinationLinks.map((item) => (
                <li key={item.path}>
                  <a href={localizedHref(item.path)} onClick={(e) => navigate(e, item.path)} className="inline-flex items-center gap-2 text-sm font-medium text-brand-navy hover:underline">
                    <ArrowRight size={14} aria-hidden="true" />{isBn ? item.bn : item.en}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-panel border border-slate-200 bg-white p-5">
            <h2 className="ural-section-title font-serif text-lg font-bold text-slate-900">{isBn ? "সাধারণ প্রশ্ন" : "Common questions"}</h2>
            <div className="mt-3 space-y-4">
              {guide.faqs.map((faq, index) => (
                <div key={index}>
                  <h3 className="text-sm font-semibold text-slate-800">{faq.question}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
          {relatedArticles.length > 0 && (
            <section className="rounded-panel border border-slate-200 bg-white p-5">
              <h2 className="ural-section-title font-serif text-lg font-bold text-slate-900">{isBn ? "সম্পর্কিত ভ্রমণ-লেখা" : "Related travel articles"}</h2>
              <ul className="mt-3 space-y-3">
                {relatedArticles.map((post) => {
                  const path = `/blog/${post.slug}`;
                  return (
                    <li key={post.slug}>
                      <a href={localizedHref(path)} onClick={(e) => navigate(e, path)} className="text-sm font-medium leading-6 text-brand-navy hover:underline">{post.title}</a>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
          {partnerKeys.length > 0 && (
            <section className="rounded-panel border border-slate-200 bg-white p-5">
              <h2 className="ural-section-title font-serif text-lg font-bold text-slate-900">{isBn ? "প্রাসঙ্গিক বুকিং পার্টনার" : "Relevant booking partners"}</h2>
              <p className="mt-2 text-xs leading-5 text-slate-600">{isBn
                ? "এগুলো সহযোগী লিংক। লিংকের মাধ্যমে বুকিং হলে URAL কমিশন পেতে পারে—আপনার অতিরিক্ত খরচ ছাড়াই। গন্তব্যে তালিকা, প্রাপ্যতা, মূল্য ও শর্ত পার্টনারের সাইটে যাচাই করুন।"
                : "These are affiliate links. URAL may earn a commission if you book through them, at no extra cost to you. Check destination listings, availability, prices and terms on the partner site."}</p>
              <ul className="mt-4 space-y-4">
                {partnerKeys.map((partner) => {
                  const copy = DESTINATION_PARTNER_COPY[partner];
                  return (
                    <li key={partner} className="rounded-panel border border-slate-100 p-3">
                      <p className="text-sm font-medium text-slate-800">{isBn ? copy.bn : copy.en}</p>
                      <div className="mt-2">
                        <PartnerLinkButton href={AFFILIATE_LINKS[partner]} label={isBn ? copy.ctaBn : copy.ctaEn} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </aside>
      </section>

      <section
        aria-labelledby="destination-official-sources-title"
        className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="rounded-panel border border-slate-200 bg-white p-5 sm:p-6">
          <h2 id="destination-official-sources-title" className="ural-section-title font-serif text-xl font-bold text-slate-900">
            {isBn ? "যাত্রার আগে সরকারি তথ্য যাচাই করুন" : "Check official information before you travel"}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
            {isBn
              ? "প্রবেশের শর্ত, ভিসা, আকর্ষণের সময়সূচি ও পরিবহন-তথ্য বদলাতে পারে। যাত্রার আগে সংশ্লিষ্ট সরকারি সংস্থা বা অপারেটরের বর্তমান তথ্য দেখুন; কোনো লিংকই ভিসা অনুমোদন বা প্রবেশ নিশ্চিত করে না।"
              : "Entry rules, visa guidance, attraction schedules and transport information can change. Check the relevant authority or operator before travel; these links do not guarantee visa approval or admission."}
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {officialSources.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center justify-between gap-3 rounded-panel border border-slate-200 px-3 py-2.5 text-sm font-semibold text-brand-navy hover:border-brand-navy/30 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B73C]"
                >
                  <span>{isBn ? source.labelBn : source.labelEn}</span>
                  <ExternalLink size={14} className="shrink-0 text-slate-500" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="destination-flight-search"
        aria-labelledby="destination-flight-search-title"
        className="mx-auto w-full max-w-6xl space-y-3 px-4 sm:px-6 lg:px-8"
      >
        <div>
          <p className="text-xs font-bold text-brand-emerald">
            {isBn ? "ঢাকা থেকে ফ্লাইট পরিকল্পনা" : isUkGuide ? "Flight planning from the UK" : "Flight planning from Dhaka"}
          </p>
          <h2 id="destination-flight-search-title" className="ural-section-title mt-1 font-serif text-xl font-bold text-slate-900 sm:text-2xl">
            {isBn ? `${guide.country}-এর ফ্লাইট অপশন খুঁজুন` : `Search flight options for ${guide.country}`}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
            {isBn
              ? `সার্চটি ঢাকা (DAC) থেকে ${flightSearch.initialTo} দিয়ে শুরু হবে। আপনার প্রকৃত শহর, তারিখ, যাত্রী ও মুদ্রা মিলিয়ে নিন। ${flightSearch.noteBn ?? ""}`
              : `The search starts from ${flightOrigin} to ${flightSearch.initialTo}. Confirm your actual arrival airport, dates, passengers and currency before continuing. ${flightSearch.noteEn ?? ""}`}
          </p>
        </div>
        <div className="rounded-panel border border-slate-200 bg-white p-3 shadow-sm sm:p-5">
          {areTpScriptsReady ? (
            <React.Suspense
              fallback={
                <TravelpayoutsWidgetSkeleton
                  variant="flights"
                  isBn={isBn}
                  onInteract={() => setAreTpScriptsReady(true)}
                />
              }
            >
              <DestinationFlightSearch
                initialTab="flights"
                initialFrom={flightOrigin}
                initialTo={flightSearch.initialTo}
                flightSearchOnly
                showInlineResults={false}
                showFlightProviderHandoffs
                lang={lang}
              />
            </React.Suspense>
          ) : (
            <TravelpayoutsWidgetSkeleton
              variant="flights"
              isBn={isBn}
              onInteract={() => setAreTpScriptsReady(true)}
            />
          )}
          <p className="mt-3 text-xs leading-5 text-slate-600">
            {isBn
              ? "এটি Travelpayouts-এর URAL White-Label ও Aviasales-এ সার্চ হ্যান্ডঅফ—এখানে লাইভ ভাড়া বা প্রাপ্যতার কোট দেখানো হয় না। নির্বাচিত পার্টনারের ফলাফল, মূল্য ও শর্ত যাচাই করুন। যোগ্য বুকিংয়ে URAL কমিশন পেতে পারে; আপনার অতিরিক্ত খরচ হয় না।"
              : "Search handoff through URAL’s Travelpayouts White-Label and Aviasales—not a live fare or availability quote on this page. Check the selected partner’s results, prices and terms. URAL may earn a commission on qualifying bookings, at no extra cost to you."}
          </p>
        </div>
      </section>
    </main>
  );
}
