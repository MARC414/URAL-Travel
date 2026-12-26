import { ExternalLink } from "lucide-react";
import { buildWhiteLabelUrl } from "../utils/flightWhiteLabel";

export default function UkHubHero() {
  const flightHref = buildWhiteLabelUrl({
    currency: "GBP",
    locale: "en",
    subId: "uk_hub_hero",
  });

  return (
    <header
      className="hero-bg relative overflow-hidden min-h-[500px] lg:min-h-[560px] flex items-center p-6 md:p-12 lg:p-16 select-none border-b border-slate-800/80 bg-cover bg-center"
      style={{
        backgroundImage: 'url("/assets/images/uk_hub_hero_20261214-1200.webp")',
      }}
      aria-labelledby="uk-hub-hero-title"
    >
      {/* Dark scrim for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/40 to-transparent" />

      {/* Bottom fade for content flow */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />

      <div className="hero-enter relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col items-center sm:items-start justify-center space-y-6">
        <h1
          id="uk-hub-hero-title"
          className="font-serif text-hero font-bold leading-[1.1] text-white text-balance"
        >
          United Kingdom Travel Hub
        </h1>

        <p className="text-lg sm:text-xl text-slate-200/90 max-w-2xl leading-relaxed text-balance">
          Independent flight fare comparison, verified hotel zones, step-by-step visa checklists and practical trip budgets for UK travellers — all in one place.
        </p>

        <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 pt-2">
          <a
            href={flightHref}
            target="_blank"
            rel="noopener noreferrer sponsored"
            data-affiliate-placement="uk_hub_hero_flights"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-card px-6 py-3 text-sm font-bold bg-brand-gold text-brand-navy hover:bg-brand-gold-dark active:bg-brand-gold-dark w-full sm:w-auto"
          >
            Search flights from the UK (Travelpayouts)
            <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => document.getElementById("uk-guides-section")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-card border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 backdrop-blur-sm w-full sm:w-auto"
          >
            Explore UK guides
          </button>
        </div>
      </div>
    </header>
  );
}