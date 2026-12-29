import React, { useState } from "react";
import { Wifi, ExternalLink, Info, MapPin } from "lucide-react";
import {
  AFFILIATE_LINKS,
  ESIM_PARTNER_DISCLOSURE,
  INTLROAM_OFFER,
  intlroamPlacementUrl,
  resolvePartnerUrl,
} from "./AffiliatePartners";
import { trackToolResult } from "../utils/toolAnalytics";

/**
 * eSIM / roaming comparator for UK travellers. For a chosen destination band it
 * lays out the four ways to get on-line while abroad — eSIM (Airalo, Yesim), a
 * local SIM, and your home carrier's roaming — with what each gives and where
 * to get live pricing. It shows NO prices of its own: fees change daily and a
 * stale figure would mislead, so each option links out to the live source
 * (partner store or your own carrier). The only thing tracked is the coarse
 * destination region the reader picked, never a typed city.
 */

type Region = "asia" | "middle-east" | "europe" | "americas" | "africa" | "oceania";

const REGIONS: { id: Region; label: string; en: string }[] = [
  { id: "asia", label: "Asia", en: "Asia" },
  { id: "middle-east", label: "Middle East", en: "Middle East" },
  { id: "europe", label: "Europe", en: "Europe" },
  { id: "americas", label: "Americas", en: "Americas" },
  { id: "africa", label: "Africa", en: "Africa" },
  { id: "oceania", label: "Oceania", en: "Oceania" },
];

export function UkEsimComparator() {
  const [region, setRegion] = useState<Region | "">("");

  const airaloHref = resolvePartnerUrl(AFFILIATE_LINKS.airalo);
  const yesimHref = resolvePartnerUrl(AFFILIATE_LINKS.yesim);
  const intlroamHref = intlroamPlacementUrl("uk_comparator");

  const reportResult = () => {
    // Coarse only: the region band the reader is travelling to, not a city.
    trackToolResult("esim-comparator", { tier: region ? "high" : "low" });
  };

  /**
   * The intlroam card reports the region band as well, so a later decision to
   * make one partner primary can be taken on evidence (which band converts)
   * rather than on opinion.
   */
  const reportIntlroamResult = () => {
    reportResult();
    trackToolResult("esim-comparator-intlroam", { tier: region ? "high" : "low" });
  };

  return (
    <section className="space-y-6 animate-fade-in">
      <div className="rounded-panel border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-5">
        <div className="flex items-start gap-2.5">
          <Wifi className="mt-0.5 shrink-0 text-brand-navy" size={22} />
          <div>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-navy leading-snug">
              How will you stay on-line abroad?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mt-1 max-w-2xl">
              Four ways to get data on a trip from the UK — from an instant eSIM to your own carrier's
              roaming. Compare what each gives and where to buy it. We don't print our own prices: fees
              change daily, so every option links to the live source.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <MapPin size={13} aria-hidden="true" /> Where are you heading?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {REGIONS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={region === id}
                onClick={() => setRegion(id)}
                className={`min-h-11 py-2.5 rounded-panel border text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy ${
                  region === id ? "bg-brand-navy text-white border-brand-navy" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Option cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {/* eSIM — Airalo */}
          <div className="ural-card bg-white border border-slate-200 hover:border-brand-gold transition-colors p-4 flex flex-col gap-3">
            <div>
              <span className="text-xs font-mono font-bold text-brand-gold-dark block">Fastest to set up</span>
              <h4 className="text-sm font-bold text-brand-navy mt-0.5">eSIM — Airalo</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed flex-1">
              Buy before you fly, activate on a compatible phone, data-only. No local SIM to find. Great for
              short city trips and multi-country stays.
            </p>
            <ul className="space-y-1 text-xs text-slate-600">
              <li>· Works the moment you land</li>
              <li>· No SIM swap, keep your number</li>
              <li>· Data only (no local calls/SMS)</li>
            </ul>
            <a
              href={airaloHref}
              target="_blank"
              rel="noopener noreferrer sponsored"
              data-affiliate-placement="esim_comparator_airalo"
              onClick={reportResult}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-panel bg-brand-navy hover:bg-slate-900 text-white font-bold text-xs px-3 py-2.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2"
            >
              <span>See live plans on Airalo</span>
              <ExternalLink size={11} aria-hidden="true" />
            </a>
            <p className="text-xs text-slate-400">URAL may earn a commission. URAL doesn't sell the eSIM.</p>
          </div>

          {/* eSIM — Yesim */}
          <div className="ural-card bg-white border border-slate-200 hover:border-brand-gold transition-colors p-4 flex flex-col gap-3">
            <div>
              <span className="text-xs font-mono font-bold text-brand-gold-dark block">Multi-country</span>
              <h4 className="text-sm font-bold text-brand-navy mt-0.5">eSIM — Yesim</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed flex-1">
              A single data plan that keeps working across many countries. Handy when your route
              spans several destinations on one trip.
            </p>
            <ul className="space-y-1 text-xs text-slate-600">
              <li>· Roams between countries, one plan</li>
              <li>· Activates before departure</li>
              <li>· Data only</li>
            </ul>
            <a
              href={yesimHref}
              target="_blank"
              rel="noopener noreferrer sponsored"
              data-affiliate-placement="esim_comparator_yesim"
              onClick={reportResult}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-panel bg-brand-navy hover:bg-slate-900 text-white font-bold text-xs px-3 py-2.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2"
            >
              <span>See live plans on Yesim</span>
              <ExternalLink size={11} aria-hidden="true" />
            </a>
            <p className="text-xs text-slate-400">URAL may earn a commission. URAL doesn't sell the eSIM.</p>
          </div>

          {/* eSIM — intlroam (direct affiliate, reader code) */}
          <div className="ural-card bg-white border border-brand-gold hover:border-brand-gold transition-colors p-4 flex flex-col gap-3">
            <div>
              <span className="text-xs font-mono font-bold text-brand-gold-dark block">
                Code: {INTLROAM_OFFER.readerDiscount} off
              </span>
              <h4 className="text-sm font-bold text-brand-navy mt-0.5">eSIM — intlroam</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed flex-1">
              The same kind of data-only eSIM, with a code that takes {INTLROAM_OFFER.readerDiscount} off at
              their checkout. Used on Saudi, UAE and south-east Asia trips — open the plan's country list
              and confirm the countries you actually transit before you buy.
            </p>
            {/* The code is the one thing on this card the reader can act on
                without us, so it gets the highlighter treatment and nothing
                else does. Dashed edge, gold-light fill, gold-ink label: the
                Gold Ink Rule forbids gold text here, so the label is gold-ink. */}
            <div className="rounded-panel border border-dashed border-brand-gold-dark/60 bg-brand-gold-light px-3 py-2">
              <span className="block text-xs font-semibold text-brand-gold-ink">Your code</span>
              <code className="text-base font-mono font-bold text-brand-navy select-all">
                {INTLROAM_OFFER.referralCode}
              </code>
              <span className="block text-xs text-brand-gold-ink/90 mt-0.5">
                Apply it at their checkout — it works without the link too.
              </span>
            </div>
            <ul className="space-y-1 text-xs text-slate-600">
              <li>· {INTLROAM_OFFER.readerDiscountWording.en}</li>
              <li>
                · Data only, so{" "}
                <mark className="ural-highlight-soft">your UK number stays in the phone</mark> for
                bank codes
              </li>
              <li>· Buy and activate before you fly</li>
            </ul>
            <a
              href={intlroamHref}
              target="_blank"
              rel="noopener noreferrer sponsored"
              data-affiliate-placement="esim_comparator_intlroam"
              onClick={reportIntlroamResult}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-panel bg-brand-navy hover:bg-slate-900 text-white font-bold text-xs px-3 py-2.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2"
            >
              <span>See plans on intlroam</span>
              <ExternalLink size={11} aria-hidden="true" />
            </a>
            <p className="text-xs text-slate-400">URAL may earn a commission. URAL doesn't sell the eSIM.</p>
          </div>

          {/* Local SIM */}
          <div className="ural-card bg-white border border-slate-200 hover:border-slate-400 transition-colors p-4 flex flex-col gap-3">
            <div>
              <span className="text-xs font-mono font-bold text-slate-500 block">Cheapest data</span>
              <h4 className="text-sm font-bold text-brand-navy mt-0.5">Local SIM</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed flex-1">
              Buy at the airport or a shop on arrival. Usually the cheapest big data, and comes with a
              local number. Your phone must be unlocked.
            </p>
            <ul className="space-y-1 text-xs text-slate-600">
              <li>· Most data per pound</li>
              <li>· Adds a local number</li>
              <li>· Needs an unlocked phone, set up on arrival</li>
            </ul>
            <a
              href="https://www.ofcom.org.uk/phones-and-mobile-networks/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-panel border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs px-3 py-2.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy"
            >
              <span>Which operators cover your destination?</span>
              <ExternalLink size={11} aria-hidden="true" />
            </a>
            <p className="text-xs text-slate-400">Ask your UK carrier to confirm the phone is unlocked.</p>
          </div>

          {/* Roaming */}
          <div className="ural-card bg-white border border-slate-200 hover:border-slate-400 transition-colors p-4 flex flex-col gap-3">
            <div>
              <span className="text-xs font-mono font-bold text-slate-500 block">No swaps</span>
              <h4 className="text-sm font-bold text-brand-navy mt-0.5">Your carrier's roaming</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed flex-1">
              Just turn the phone on. Zero setup, but per-MB rates are often the highest and data is
              capped unless you buy a roaming add-on in advance.
            </p>
            <ul className="space-y-1 text-xs text-slate-600">
              <li>· Zero setup, your own number</li>
              <li>· Capped unless pre-ordered</li>
              <li>· Usually the priciest option</li>
            </ul>
            <p className="text-xs font-semibold text-brand-navy">
              Check the roaming pack / rates on your UK carrier's app before you fly.
            </p>
            <span className="inline-flex min-h-11 items-center justify-center rounded-panel bg-slate-100 text-slate-400 font-bold text-xs px-3 py-2.5 cursor-default">
              No third-party link — use your own carrier
            </span>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-panel bg-amber-50 border border-amber-200 p-3">
          <Info size={16} className="mt-0.5 shrink-0 text-amber-600" />
          <div className="space-y-1.5">
            <p className="text-xs leading-relaxed text-amber-800">
              {ESIM_PARTNER_DISCLOSURE.en}
            </p>
            <p className="text-xs leading-relaxed text-amber-800">
              URAL shows the option, not a price: every fee above changes daily, so follow the links to the live
              source. None of these eSIMs is sold by URAL.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
