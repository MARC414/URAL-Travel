import React, { useState } from "react";
import { ShieldCheck, ExternalLink, Info } from "lucide-react";
import { AFFILIATE_LINKS, resolvePartnerUrl } from "./AffiliatePartners";
import { trackToolResult } from "../utils/toolAnalytics";

/**
 * UK/EU passenger-rights compensator (Regulation EC 261/2004, as retained in UK
 * law). Deliberately a *starting point*, not a payout estimate: the standard
 * compensation tiers are the regulation's fixed reference amounts, but actual
 * eligibility depends on the operating carrier, itinerary, cause of the
 * disruption and how far in advance notice was given. This mirrors the AirHelp
 * widget's trust framing. No reader data is tracked — only a coarse tier band.
 */

type FlightScope = "uk-eu-departure" | "uk-eu-arrival" | "unsure";
type Disruption = "delay" | "cancelled" | "denied-boarding";
type DelayBand = "under-3" | "3-4" | "over-4";
type DistanceBand = "short" | "medium" | "long" | "unknown";

/** Standard reference amounts (EUR, per passenger) under Reg 261/2004 Art 7. */
const TIER_BY_DISTANCE: Record<Exclude<DistanceBand, "unknown">, { euros: number; band: "low" | "mid" | "high" }> = {
  short: { euros: 250, band: "low" },
  medium: { euros: 400, band: "mid" },
  long: { euros: 600, band: "high" },
};

const airHelpHref = resolvePartnerUrl(AFFILIATE_LINKS.airhelp);

export function UkFlightCompensator() {

  const [scope, setScope] = useState<FlightScope>("uk-eu-departure");
  const [disruption, setDisruption] = useState<Disruption>("delay");
  const [delayBand, setDelayBand] = useState<DelayBand>("over-4");
  const [distance, setDistance] = useState<DistanceBand>("unknown");

  // Fixed compensation applies only to a long delay at the final destination
  // (≥3h), a cancellation, or denied boarding — and by route distance.
  const finalDelayAtDestination = disruption === "delay" && delayBand !== "under-3";
  const cancellationOrDenied = disruption === "cancelled" || disruption === "denied-boarding";
  const mayBeEligible = finalDelayAtDestination || cancellationOrDenied;
  const tier = distance === "unknown" ? null : mayBeEligible ? TIER_BY_DISTANCE[distance] : null;

  const reportResult = () => {
    trackToolResult("uk261-compensator", { tier: tier?.band });
  };

  return (
    <section className="space-y-6 animate-fade-in">
      <div className="rounded-panel border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-5">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="mt-0.5 shrink-0 text-brand-navy" size={22} />
          <div>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-navy leading-snug">
              UK / EU Flight Delay &amp; Cancellation — standard passenger-rights check
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mt-1 max-w-2xl">
              A first check of the standard reference tiers under EU/UK passenger-rights rules. It is a
              starting point, not a guaranteed payout — the outcome depends on your operating carrier,
              itinerary and the cause of the disruption.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Inputs */}
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700">Your flight</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(
                  [
                    ["uk-eu-departure", "UK or EU departure"],
                    ["uk-eu-arrival", "Arrival at a UK/EU airport"],
                    ["unsure", "Not sure"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={scope === id}
                    onClick={() => setScope(id)}
                    className={`min-h-11 py-2.5 px-3 rounded-panel border text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy ${
                      scope === id ? "bg-brand-navy text-white border-brand-navy" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700">What happened?</label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    ["delay", "Delay"],
                    ["cancelled", "Cancelled"],
                    ["denied-boarding", "Denied boarding"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={disruption === id}
                    onClick={() => setDisruption(id)}
                    className={`min-h-11 py-2.5 rounded-panel border text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy ${
                      disruption === id ? "bg-brand-navy text-white border-brand-navy" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {disruption === "delay" && (
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700">Delay at your final destination</label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      ["under-3", "Under 3h"],
                      ["3-4", "3–4h"],
                      ["over-4", "Over 4h"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={delayBand === id}
                      onClick={() => setDelayBand(id)}
                      className={`min-h-11 py-2.5 rounded-panel border text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy ${
                        delayBand === id ? "bg-brand-navy text-white border-brand-navy" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700">Approximate distance of the route</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(
                  [
                    ["short", "Up to 1,500 km"],
                    ["medium", "1,500–3,500 km"],
                    ["long", "Over 3,500 km"],
                    ["unknown", "Don't know"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={distance === id}
                    onClick={() => setDistance(id)}
                    className={`min-h-11 py-2.5 rounded-panel border text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy ${
                      distance === id ? "bg-brand-navy text-white border-brand-navy" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Result */}
          <div
            className={`rounded-panel p-6 space-y-4 border ${
              mayBeEligible ? "bg-brand-navy text-white border-slate-800" : "bg-slate-50 border-slate-200"
            }`}
            role="status"
            aria-live="polite"
          >
            <div className="space-y-1">
              <span className={`text-xs font-semibold ${mayBeEligible ? "text-slate-300" : "text-slate-500"}`}>
                What the standard rules say
              </span>
              <h4 className={`text-lg font-bold ${mayBeEligible ? "text-white" : "text-slate-900"}`}>
                {mayBeEligible ? "Your case may fall under the fixed tiers" : "No fixed compensation for this selection"}
              </h4>
            </div>

            <p className={`text-xs leading-relaxed ${mayBeEligible ? "text-slate-300" : "text-slate-600"}`}>
              {mayBeEligible
                ? "A long delay at the final destination, a cancellation or denied boarding can carry a fixed compensation amount by route distance, plus care duties. Check the exceptions below before claiming."
                : "A delay under 3 hours at the final destination does not by itself trigger the fixed compensation tier. Care and assistance duties still apply during the wait."}
            </p>

            <dl className="space-y-2.5">
              <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                <dt className={`text-xs ${mayBeEligible ? "text-slate-300" : "text-slate-600"}`}>Care &amp; assistance</dt>
                <dd className={`text-xs font-semibold ${mayBeEligible ? "text-white" : "text-slate-900"}`}>Meals, comms, hotel if you wait</dd>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                <dt className={`text-xs ${mayBeEligible ? "text-slate-300" : "text-slate-600"}`}>Fixed compensation</dt>
                <dd className={`text-sm font-bold ${mayBeEligible ? "text-brand-gold" : "text-slate-900"}`}>
                  {tier ? `≈ €${tier.euros} per passenger` : "Not shown for this selection"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                <dt className={`text-xs ${mayBeEligible ? "text-slate-300" : "text-slate-600"}`}>Re-route or full refund</dt>
                <dd className={`text-xs font-semibold ${mayBeEligible ? "text-white" : "text-slate-900"}`}>Yes, on cancellation</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={reportResult}
              className="w-full min-h-11 rounded-panel bg-brand-gold hover:bg-brand-gold-dark text-brand-navy font-bold text-xs py-3 px-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
            >
              Check whether I can claim this
            </button>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-panel bg-amber-50 border border-amber-200 p-3">
          <Info size={16} className="mt-0.5 shrink-0 text-amber-600" />
          <p className="text-xs leading-relaxed text-amber-800">
            Fixed tiers (≈ €250 / €400 / €600 by distance) are the regulation's reference amounts and do <strong>not</strong> apply when the
            disruption was caused by extraordinary circumstances, or where you were informed far enough ahead. Eligibility depends on the
            operating carrier and your full itinerary. This is not legal advice.
          </p>
        </div>
      </div>

      {/* Hand-offs: official first, then the optional claims service, then rebooking */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <a
          href="https://www.gov.uk/guidance/air-passenger-rights-regulation-ec-2612004"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col gap-1 rounded-panel border border-slate-200 bg-white p-4 hover:border-brand-navy transition-colors"
        >
          <span className="text-xs font-bold text-brand-navy flex items-center gap-1">
            Official UK guidance <ExternalLink size={12} aria-hidden="true" />
          </span>
          <span className="text-xs text-slate-500 leading-relaxed">GOV.UK — air passenger rights under Regulation 261/2004.</span>
        </a>
        <a
          href={airHelpHref}
          target="_blank"
          rel="noopener noreferrer sponsored"
          data-affiliate-placement="uk261_compensator_airhelp"
          className="flex flex-col gap-1 rounded-panel border border-brand-gold/50 bg-white p-4 hover:border-brand-gold transition-colors"
        >
          <span className="text-xs font-bold text-brand-navy flex items-center gap-1">
            Optional: check with a claims service <ExternalLink size={12} aria-hidden="true" />
          </span>
          <span className="text-xs text-slate-500 leading-relaxed">
            AirHelp can review your case. URAL may earn a commission; it is a private service, not a government portal.
          </span>
        </a>
        <a
          href="https://www.caa.co.uk/our-work/our-consumer-work/passenger-rights/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col gap-1 rounded-panel border border-slate-200 bg-white p-4 hover:border-brand-navy transition-colors"
        >
          <span className="text-xs font-bold text-brand-navy flex items-center gap-1">
            CAA passenger rights <ExternalLink size={12} aria-hidden="true" />
          </span>
          <span className="text-xs text-slate-500 leading-relaxed">UK Civil Aviation Authority guidance and complaints path.</span>
        </a>
      </div>
    </section>
  );
}
