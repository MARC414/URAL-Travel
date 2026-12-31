import React from "react";
import {
  ArrowRight,
  ExternalLink,
  Check,
  Calculator,
  ShieldCheck,
  Landmark,
} from "lucide-react";
import { TravelpayoutsEmbed } from "./TravelpayoutsEmbed";
import { TravelpayoutsCustomWidget } from "./TravelpayoutsCustomWidget";
import { AFFILIATE_LINKS, PartnerLinkButton } from "./AffiliatePartners";
import { AirHelpWidget } from "./AirHelpWidget";
import { TravelIntelligence } from "./AeoInspector";
import { ResponsiveImage } from "./ResponsiveImage";
import { UK_UMRAH_FAQS } from "../hooks/useSeoMeta";
import type { FAQItem } from "../utils/faqSchema";

interface UkUmrahLandingPageProps {
  onNavigate: (path: string) => void;
  coverImage: string;
}

/**
 * Umrah & Hajj planning page for the United Kingdom market, at /uk/umrah.
 *
 * English-only by design: the /uk market hub has no /bn twin, so this page
 * ships no Bengali copy. It mirrors the section structure of the Bangladesh
 * Umrah page (hero → costs → DIY vs. agency → flights → hotels → visa/Nusuk →
 * essentials → AirHelp → editorial → official sources → FAQ) but replaces the
 * BDT worksheet with a dated GBP reference table and adds a UK-specific ATOL /
 * payment-protection trust section that the Bangladesh page does not carry.
 *
 * Every figure is sourced from URAL's published UK guides so the numbers stay
 * dated and cited rather than invented:
 *  - flights: content/blog/uk-to-saudi-flights-umrah-direct-or-connecting.md (14 Nov 2026, KAYAK)
 *  - visa:    content/blog/uk-passport-umrah-visa-eta-evisa-waiver-step-by-step.md (FCDO, 14 Nov 2026)
 *  - ATOL:    content/blog/uk-umrah-packages-atol-operator-checks.md (checked 18 Dec 2026)
 *  - fraud:   content/blog/uk-hajj-umrah-fraud-guide.md (26 Nov 2026)
 */
export const UkUmrahLandingPage: React.FC<UkUmrahLandingPageProps> = ({
  onNavigate,
  coverImage,
}) => {
  const blogHref = (slug: string) => "/blog/" + slug;

  return (
    <div className="space-y-16 animate-fade-in">
      {/* =====================================================================
          1. FULL-WIDTH EDGE-TO-EDGE HERO — UK DEPARTURE + ATOL TRUST SIGNAL
      ===================================================================== */}
      <section
        aria-label="Umrah and Hajj from the UK Hero Banner"
        className="w-screen relative left-1/2 -translate-x-1/2 -mt-10 sm:-mt-12 bg-[#071120] text-white border-b border-slate-800 overflow-hidden shadow-2xl"
      >
        <ResponsiveImage
          src={coverImage}
          sizes="100vw"
          alt="The Kaaba at Masjid al-Haram in Makkah, illuminated at night — destination for pilgrims travelling from the United Kingdom."
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60 scale-[1.01] pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071120] via-[#071120]/95 to-[#071120]/45 sm:via-[#071120]/88 sm:to-[#071120]/20" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071120] to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: H1, value prop, CTAs, benchmark strip */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                <a
                  href="/uk"
                  className="inline-flex items-center gap-1 font-semibold text-slate-200 underline-offset-4 hover:text-white hover:underline"
                >
                  <span aria-hidden="true">←</span> United Kingdom travel hub
                </a>
                <span className="font-mono text-xs text-emerald-300">
                  UK fares &amp; visa routes reviewed: 14 November 2026
                </span>
              </div>

              <h1
                className="ural-page-title font-serif text-3xl sm:text-4xl lg:text-[44px] font-black text-white tracking-tight leading-[1.15]"
                style={{ textWrap: "balance" }}
              >
                Umrah &amp; Hajj from the UK:{" "}
                <span className="text-[#F6B73C]">GBP Costs, Flights &amp; ATOL Checks</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                Plan a Makkah &amp; Madinah trip departing from London, Manchester or
                Birmingham: Saudi e-visa routes for British passports, dated non-stop
                fares in GBP, the Makkah–Madinah hotel zones, and how to verify an
                ATOL-licensed operator before you pay. Figures below are dated
                references, not live quotes — re-check season-sensitive details before
                booking.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#uk-umrah-costs"
                  className="bg-[#F6B73C] hover:bg-[#ffc654] text-brand-navy font-bold text-xs sm:text-sm px-6 py-3.5 rounded-panel transition-[color,background-color,border-color,box-shadow,transform,opacity] shadow-lg shadow-[#F6B73C]/20 inline-flex items-center gap-2 cursor-pointer"
                >
                  <Calculator size={15} />
                  <span>See the UK Cost Reference</span>
                  <ArrowRight size={14} />
                </a>

                <a
                  href="#uk-umrah-step-flights"
                  className="bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-panel transition-colors inline-flex items-center gap-2"
                >
                  <span>Search London → Jeddah Flights</span>
                </a>

                <a
                  href="#uk-umrah-atol-trust"
                  className="bg-brand-emerald hover:bg-brand-emerald/90 text-white font-bold text-xs sm:text-sm px-5 py-3.5 rounded-panel transition-colors inline-flex items-center gap-2"
                >
                  <ShieldCheck size={15} />
                  <span>ATOL &amp; Payment Protection</span>
                </a>
              </div>

              {/* Key Telemetry & Benchmark Strip (dated) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-white/15 text-left">
                <div>
                  <div className="text-lg sm:text-xl font-bold text-[#F6B73C] font-mono tabular-nums">
                    £642–£949
                  </div>
                  <div className="text-xs text-slate-300">
                    LHR→JED non-stop return (14 Nov 2026)
                  </div>
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-bold text-[#F6B73C] font-mono tabular-nums">
                    3 Visa Routes
                  </div>
                  <div className="text-xs text-slate-300">
                    ETA · eVisa · eVisa Waiver (FCDO)
                  </div>
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-bold text-[#F6B73C] font-mono tabular-nums">
                    1448H
                  </div>
                  <div className="text-xs text-slate-300">
                    Umrah Season (31 May 2026 – 7 Apr 2027)
                  </div>
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-bold text-[#F6B73C] font-mono tabular-nums">
                    MenACWY
                  </div>
                  <div className="text-xs text-slate-300">
                    Vaccine ≥10 days before arrival
                  </div>
                </div>
              </div>
            </div>

            {/* Right: planning-path card (DIY vs. ATOL-checked operator) */}
            <div className="lg:col-span-5 bg-brand-navy/95 backdrop-blur-md border border-white/15 rounded-panel p-6 sm:p-7 space-y-5 shadow-2xl">
              <div className="space-y-1">
                <span className="text-xs font-mono text-[#F6B73C] font-semibold block">
                  Choose Your Umrah Booking Path
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Either book your own flights and hotels and take the ATOL-protected
                  pieces separately, or buy a flight-inclusive package from an operator
                  you have verified on the CAA&apos;s ATOL checker. Both work — the
                  difference is how much you check yourself.
                </p>
              </div>

              <div className="space-y-3 text-xs">
                <div className="bg-[#071120] border border-slate-800 rounded-panel p-4 space-y-2">
                  <h2 className="ural-section-title font-serif text-sm font-bold text-white">
                    Self-booked (DIY) route
                  </h2>
                  <ul className="space-y-1.5 text-slate-300 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-[#F6B73C] shrink-0 mt-0.5" />
                      <span>Pay flights and hotels on cards covered by Section 75 / APP protection.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-[#F6B73C] shrink-0 mt-0.5" />
                      <span>Open-jaw routing: JED out for Makkah, MED back to skip the return drive.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-[#F6B73C] shrink-0 mt-0.5" />
                      <span>Verify the Saudi e-visa and Nusuk slot yourself before paying.</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-[#071120] border border-slate-800 rounded-panel p-4 space-y-2">
                  <h2 className="ural-section-title font-serif text-sm font-bold text-white">
                    Flight-inclusive operator package
                  </h2>
                  <ul className="space-y-1.5 text-slate-300 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-emerald-300 shrink-0 mt-0.5" />
                      <span>Confirm the ATOL number resolves on the CAA checker.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-emerald-300 shrink-0 mt-0.5" />
                      <span>Ensure the ATOL certificate arrives with your payment.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-emerald-300 shrink-0 mt-0.5" />
                      <span>Check the operator is not on the CAA &ldquo;websites to avoid&rdquo; list.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Jump Anchor Navigation Bar */}
          <div className="pt-4 border-t border-white/10 flex items-center gap-2 overflow-x-auto pb-1">
            <span className="text-xs font-mono text-[#F6B73C] shrink-0 mr-1">
              Jump to Section:
            </span>
            {[
              { href: "#uk-umrah-costs", label: "1. UK Cost Reference" },
              { href: "#uk-umrah-diy-vs-agency", label: "2. DIY vs. Operator" },
              { href: "#uk-umrah-step-flights", label: "3. London → Jeddah Flights" },
              { href: "#uk-umrah-step-hotels", label: "4. Makkah & Madinah Hotels" },
              { href: "#uk-umrah-visa-nusuk-guide", label: "5. UK Visa & Nusuk" },
              { href: "#uk-umrah-atol-trust", label: "6. ATOL & Payment Safety" },
              { href: "#uk-umrah-step-essentials", label: "7. Transfers, Ziyarah & eSIM" },
            ].map((nav, idx) => (
              <a
                key={idx}
                href={nav.href}
                className="text-xs font-medium text-slate-200 hover:text-brand-navy bg-white/8 hover:bg-[#F6B73C] border border-white/12 px-3.5 py-1.5 rounded-card transition-colors whitespace-nowrap"
              >
                {nav.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. H2: UK COST REFERENCE — DATED GBP TABLE (replaces the BDT worksheet)
      ===================================================================== */}
      <section
        id="uk-umrah-costs"
        className="scroll-mt-24 bg-white border border-slate-200 rounded-panel p-6 sm:p-8 lg:p-10 space-y-6 shadow-xs"
      >
        <div className="space-y-1.5 border-b border-slate-100 pb-5">
          <span className="text-xs font-mono font-semibold text-brand-navy">
            UK Cost Reference · fares &amp; visa routes checked 14 November 2026
          </span>
          <h2 className="ural-section-title font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            How much does Umrah from the UK cost in 2026?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-3xl">
            URAL cannot publish a single UK package price: operators do not list them
            publicly, and a total depends on dates, room occupancy, flight routing and
            hotel choice. The table below gives dated reference fares for the two
            non-stop Jeddah routes and the closest Madinah fares, so you have a
            floor to build your own budget from. Live prices move with the season —
            treat these as checked reference points, not quotes.
          </p>
        </div>

        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full min-w-[560px] text-left text-xs sm:text-sm border-collapse">
            <caption className="text-left text-xs font-mono text-slate-500 mb-3">
              Return fares, economy, one adult, before baggage (KAYAK UK, checked 14 Nov 2026)
            </caption>
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th scope="col" className="py-2 pr-4 font-mono text-xs">Route</th>
                <th scope="col" className="py-2 pr-4 font-mono text-xs">Non-stop</th>
                <th scope="col" className="py-2 pr-4 font-mono text-xs">Typical non-stop return</th>
                <th scope="col" className="py-2 font-mono text-xs">All returns range</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-900">LHR → Jeddah (JED)</td>
                <td className="py-3 pr-4 text-slate-600">Saudia &amp; BA · ~6h 05m</td>
                <td className="py-3 pr-4 text-slate-600">£642–£949</td>
                <td className="py-3 text-slate-600">£462–£624</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-900">MAN → Jeddah (JED)</td>
                <td className="py-3 pr-4 text-slate-600">Saudia · ~6h 27m</td>
                <td className="py-3 pr-4 text-slate-600">£631–£936</td>
                <td className="py-3 text-slate-600">£553–£824</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-900">BHX → Jeddah (JED)</td>
                <td className="py-3 pr-4 text-slate-600">No non-stop · via IES/CAI/DOH</td>
                <td className="py-3 pr-4 text-slate-600">—</td>
                <td className="py-3 text-slate-600">£460–£667</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-900">LHR → Madinah (MED)</td>
                <td className="py-3 pr-4 text-slate-600">No UK non-stop · 1–2 stops</td>
                <td className="py-3 pr-4 text-slate-600">—</td>
                <td className="py-3 text-slate-600">£494–£687</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed max-w-3xl">
          There is no UK non-stop to Madinah, so open-jaw plans (fly JED out for
          Makkah, transfer to Madinah, fly MED back) add the Madinah return fare
          shown above. Add Makkah/Madinah hotels, the Haramain rail link and the Saudi
          e-visa on top of the flight floor to build your total. Compare live options
          in the flights section below.
        </p>
      </section>

      {/* =====================================================================
          3. H2: DIY vs. ATOL-CHECKED OPERATOR — COMPARISON CHECKLIST
      ===================================================================== */}
      <section
        id="uk-umrah-diy-vs-agency"
        className="scroll-mt-24 bg-white border border-slate-200 rounded-panel p-6 sm:p-8 lg:p-10 space-y-6 shadow-xs"
      >
        <div className="space-y-1 border-b border-slate-100 pb-5">
          <span className="text-xs font-mono font-semibold text-brand-navy">
            Booking path comparison &amp; apples-to-apples quote checklist (checked 14 Nov 2026)
          </span>
          <h2 className="ural-section-title font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            DIY Umrah vs. a UK operator package: what to compare before you book
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-3xl">
            Neither route is automatically cheaper or safer. A self-booked trip puts
            the checking on you; an operator package trades flexibility for a single
            ATOL-protected purchase. Compare them on the same three bases:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              badge: "01 · Flight inclusion & protection",
              tier: "Self-booked flights vs. an ATOL package",
              diyLabel: "Self-booked:",
              diyPoint: "You pay airlines and hotels on your own card. Each qualifying card purchase over £100 is covered by Section 75; APP fraud is covered up to £85,000 per claim by the Payment Systems Regulator.",
              agencyLabel: "Operator package:",
              agencyPoint: "A flight-inclusive deal is covered by ATOL, the CAA's insolvency protection (in force since 1973, 1,674 businesses licensed as of April 2026). ATOL protects against operator collapse, not service failures.",
            },
            {
              badge: "02 · Dates, routing & room sharing",
              tier: "Open-jaw routing & room occupancy control",
              diyLabel: "Self-planned control:",
              diyPoint: "Pick your own multi-city routing (JED out, MED back), the exact flight times, baggage tier, and private double or family room occupancy.",
              agencyLabel: "What to check in group quotes:",
              agencyPoint: "Ask in writing for the permitted room occupancy, whether you share with other travellers, and every airport and intercity transfer included.",
            },
            {
              badge: "03 · Visa, hotel pin & written quote",
              tier: "Verification before you pay",
              diyLabel: "Verify before paying:",
              diyPoint: "Confirm the Saudi e-visa route and Nusuk slot yourself; check the exact hotel pin, street incline and shuttle schedule before committing.",
              agencyLabel: "Same-basis comparison:",
              agencyPoint: "For an operator, run the three ATOL checks (number resolves, certificate arrives with payment, not on the CAA 'websites to avoid' list) and ask for an itemised, same-date written quote before paying.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className={`rounded-panel p-6 border flex flex-col justify-between space-y-4 ${
                i === 0
                  ? "bg-brand-navy text-white border-[#F6B73C]"
                  : "bg-slate-50 text-slate-900 border-slate-200"
              }`}
            >
              <div className="space-y-3">
                <span
                  className={`text-xs font-mono font-bold ${
                    i === 0 ? "text-[#F6B73C]" : "text-brand-navy"
                  }`}
                >
                  {card.badge}
                </span>
                <h3
                  className={`ural-card-title font-serif text-lg font-bold ${
                    i === 0 ? "text-white" : "text-slate-900"
                  }`}
                >
                  {card.tier}
                </h3>
              </div>
              <div
                className={`pt-4 border-t space-y-3 text-xs leading-relaxed ${
                  i === 0 ? "border-slate-800" : "border-slate-200"
                }`}
              >
                <div>
                  <span
                    className={`font-bold block mb-0.5 ${
                      i === 0 ? "text-[#F6B73C]" : "text-slate-900"
                    }`}
                  >
                    {card.diyLabel}
                  </span>
                  <span className={i === 0 ? "text-slate-200" : "text-slate-600"}>
                    {card.diyPoint}
                  </span>
                </div>
                <div>
                  <span
                    className={`font-bold block mb-0.5 ${
                      i === 0 ? "text-emerald-300" : "text-slate-800"
                    }`}
                  >
                    {card.agencyLabel}
                  </span>
                  <span className={i === 0 ? "text-slate-300" : "text-slate-600"}>
                    {card.agencyPoint}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-500 leading-relaxed max-w-3xl">
          If an operator quotes you, compare every line — not just the headline —
          against a self-booked budget on the same dates, duration, occupancy, flight
          and inclusions. URAL does not publish an operator-savings figure without a
          matched, itemised quote.
        </p>
      </section>

      {/* =====================================================================
          4. H2: STEP 01 — LONDON / MANCHESTER / BIRMINGHAM TO JED & MED FLIGHTS
      ===================================================================== */}
      <section
        id="uk-umrah-step-flights"
        className="scroll-mt-24 bg-white border border-slate-200 rounded-panel p-6 sm:p-8 lg:p-10 space-y-6 shadow-xs"
      >
        <div className="space-y-1.5 border-b border-slate-100 pb-5">
          <span className="text-xs font-mono font-semibold text-brand-navy">
            Step 01 · London (LHR), Manchester (MAN) &amp; Birmingham (BHX) to Jeddah (JED) &amp; Madinah (MED)
          </span>
          <h2 className="ural-section-title font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            UK to Jeddah &amp; Madinah flight options: non-stop, stop &amp; open-jaw
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-3xl">
            Airfare is the largest variable of a UK Umrah trip and moves with the
            season and fare family. Two UK airports fly non-stop to Jeddah; there is
            no UK non-stop to Madinah, which is why open-jaw routing is the standard
            UK playbook. Compare live fares below:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-slate-50 border border-slate-200 rounded-panel p-5 space-y-2">
            <span className="text-xs font-mono font-semibold text-brand-navy">
              Non-Stop LHR–JED / MAN–JED · Verify Carriers
            </span>
            <h3 className="ural-card-title font-serif text-base font-bold text-slate-900">
              1. Direct flights (Saudia &amp; British Airways)
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              London Heathrow flies non-stop to Jeddah on Saudia and British Airways
              (~6h 05m); Manchester flies non-stop on Saudia only (~6h 27m). Fares
              checked on 14 Nov 2026 sat at £642–£949 (LHR) and £631–£936 (MAN)
              typical non-stop returns. Confirm live schedules, checked-baggage
              allowances and the carrier's Zamzam carriage rule before booking.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-panel p-5 space-y-2">
            <span className="text-xs font-mono font-semibold text-emerald-700">
              1–2 Stop via the Gulf / Europe · Compare Fare + Baggage
            </span>
            <h3 className="ural-card-title font-serif text-base font-bold text-slate-900">
              2. Connecting flights (Istanbul, Cairo, Doha &amp; more)
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Birmingham has no non-stop to Jeddah, so BHX routes connect via
              Istanbul, Cairo or Doha (~10h 36m via Cairo); returns ran £460–£667
              (checked 14 Nov 2026). There is no UK non-stop to Madinah — MED
              returns from London start at £387 with one stop and range £494–£687
              across all returns. On low-cost partners, check whether baggage,
              meals and Zamzam carriage are extra.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-panel p-5 space-y-2">
            <span className="text-xs font-mono font-semibold text-brand-navy">
              Multi-City Routing · JED Out, MED Return
            </span>
            <h3 className="ural-card-title font-serif text-base font-bold text-slate-900">
              3. Open-jaw strategy: land JED, depart MED
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Book multi-city: UK → Jeddah (JED) for Makkah first, take the Haramain
              rail or a road transfer to Madinah, then fly home directly from Madinah
              Airport (MED). This skips the long return drive back to Jeddah and is
              the most common UK Umrah routing. Confirm the MED return fare for your
              dates in the cost table above.
            </p>
          </div>
        </div>

        <TravelpayoutsEmbed defaultOrigin="LHR" defaultDestination="JED" />
      </section>

      {/* =====================================================================
          5. H2: STEP 02 — MAKKAH & MADINAH HOTEL ZONES
      ===================================================================== */}
      <section
        id="uk-umrah-step-hotels"
        className="scroll-mt-24 bg-white border border-slate-200 rounded-panel p-6 sm:p-8 lg:p-10 space-y-6 shadow-xs"
      >
        <div className="space-y-1.5 border-b border-slate-100 pb-5">
          <span className="text-xs font-mono font-semibold text-brand-navy">
            Step 02 · Makkah &amp; Madinah Accommodation Search Zones
          </span>
          <h2 className="ural-section-title font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            Where to stay in Makkah &amp; Madinah: neighbourhood starting points
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-3xl">
            A neighbourhood name does not establish a hotel&apos;s exact walking
            distance, street incline, road-closure diversions or shuttle frequency.
            Use these three areas as starting points, then check the specific
            property&apos;s address, total for your dates and route to your gate:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              zone: "1. Abraj Al Bait (Clock Tower) & Jabal Omar",
              dist: "Courtyard perimeter · verify exact tower pin",
              desc: "High-rise complexes bordering the southern and western Haram plazas with indoor mall and food-court access. Because tower blocks vary in distance and elevator changes, check the exact tower pin and lobby-to-courtyard route.",
              check: "Compare the exact tower, room/view and total for your dates",
            },
            {
              zone: "2. Ajyad, Ibrahim Al Khalil Road & outer shuttle zones",
              dist: "Central corridors & shuttle zones · check street slope",
              desc: "Ibrahim Al Khalil Road and Ajyad offer South Asian dining and pharmacies, though side streets off Ajyad can be uphill. For outer zones (Kudai / Aziziyah), verify the hotel's current shuttle timetable and drop-off terminal with the property.",
              check: "Ask the hotel about shuttle times, pickup point and transport cost",
            },
            {
              zone: "3. Madinah central area (Markazia, inside 1st Ring Road)",
              dist: "Masjid an-Nabawi perimeter · check current gate access",
              desc: "Staying inside Madinah's 1st Ring Road places you around the Prophet's Mosque perimeter. Women's prayer-section gates and Al-Rawdah entry arrangements can change, so confirm the property's exact side (North/West/South) and follow the live Nusuk instructions.",
              check: "Confirm the hotel's side, room, date-specific total and access route",
            },
          ].map((z, i) => (
            <div
              key={i}
              className="bg-slate-50 border border-slate-200 rounded-panel p-5 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="text-xs font-mono text-brand-navy font-semibold">{z.dist}</div>
                <h3 className="ural-card-title font-serif text-base font-bold text-slate-900">{z.zone}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{z.desc}</p>
              </div>
              <div className="pt-3 border-t border-slate-200/80 text-xs font-mono font-bold text-slate-900">
                {z.check}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-panel p-4 sm:p-6 space-y-3">
          <h3 className="ural-card-title font-serif text-base font-bold text-brand-navy">
            Search hotel listings for Makkah or Madinah:
          </h3>
          <TravelpayoutsCustomWidget
            initialTab="hotels"
            initialHotelCity="Makkah"
            initialTo="Jeddah (JED)"
          />
        </div>
      </section>

      {/* =====================================================================
          6. H2: STEP 03 — UK VISA ROUTES, NUSUK & HEALTH
      ===================================================================== */}
      <section
        id="uk-umrah-visa-nusuk-guide"
        className="scroll-mt-24 bg-white border border-slate-200 rounded-panel p-6 sm:p-8 lg:p-10 space-y-6 shadow-xs"
      >
        <div className="space-y-1.5 border-b border-slate-100 pb-5">
          <span className="text-xs font-mono font-semibold text-brand-navy">
            Step 03 · Saudi e-visa routes for British passports, health &amp; Nusuk (checked 14 Nov 2026)
          </span>
          <h2 className="ural-section-title font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            UK passport Saudi visa routes, MenACWY &amp; the Nusuk permit checklist
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              step: "01 · Three e-visa routes",
              title: "ETA, eVisa & eVisa-waiver for British citizens",
              body: "1) ETA (ksavisa.sa): valid 730 days, multi-entry, up to 180 days total, no insurance. 2) eVisa (visa.visitsaudi.com): valid 365 days, multi-entry, up to 90 days total, insurance to SAR 100,000, sometimes issued on arrival. 3) eVisa waiver (visa.mofa.gov.sa): single entry, up to 180 days, no insurance, apply 48h–90 days before flying. Passport ≥6 months; approval is not guaranteed.",
            },
            {
              step: "02 · Health — MenACWY vaccine",
              title: "Mandatory meningococcal vaccination certificate",
              body: "Saudi MOH regulations require a quadrivalent MenACWY (ACWY-135) vaccination certificate issued at least 10 days before arrival. Arrange it through your GP or a travel clinic well before the flight. It is separate from routine UK travel-health advice and is checked on entry.",
            },
            {
              step: "03 · Nusuk & 1448H window",
              title: "Book the Umrah slot & Rawdah permit",
              body: "Reserve the Umrah slot and the free Al-Rawdah Al-Sharifiyah appointment permit in the official Nusuk app/portal (haj.gov.sa); slots are dynamic with no fixed weekly release day. For 1448H the final visa-issuance date is 9 Mar 2027, final entry 23 Mar 2027, final departure 7 Apr 2027.",
            },
            {
              step: "04 · Fard Hajj is separate",
              title: "Hajj needs its own non-extendable visa",
              body: "An Umrah, stopover or visit visa never permits Fard Hajj. Hajj requires a separate, non-extendable visa booked through Nusuk only. Under the 1447H notice, attempting Hajj without a permit or entering Makkah during restriction dates carries a fine up to SAR 20,000, with a 10-year re-entry ban for deported overstayers.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-50 border border-slate-200 rounded-panel p-5 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-brand-navy block">{item.step}</span>
                <h3 className="ural-card-title font-serif text-base font-bold text-slate-900 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          7. H2: UK TRUST — ATOL, SECTION 75 & APP PROTECTION (UK differentiator)
      ===================================================================== */}
      <section
        id="uk-umrah-atol-trust"
        className="scroll-mt-24 bg-white border border-slate-200 rounded-panel p-6 sm:p-8 lg:p-10 space-y-6 shadow-xs"
      >
        <div className="space-y-1.5 border-b border-slate-100 pb-5">
          <span className="text-xs font-mono font-semibold text-brand-navy">
            Trust &amp; protection · ATOL, Section 75 &amp; APP (checked 12–26 Nov 2026)
          </span>
          <h2 className="ural-section-title font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            Protecting your money: ATOL, card liability &amp; APP reimbursement
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-3xl">
            A UK Umrah deal is a large payment, often in advance, sometimes to an
            operator you have never met. These three UK protections are what you
            actually rely on — and they sit on top of each other, so know which one
            covers what before you pay.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="bg-slate-50 border border-slate-200 rounded-panel p-5 space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-brand-navy flex items-center gap-1.5">
                <Landmark size={14} /> ATOL operator check
              </span>
              <h3 className="ural-card-title font-serif text-base font-bold text-slate-900">
                Confirm the operator before you pay a package
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                ATOL (Air Travel Organisers&apos; Licensing) is the CAA&apos;s
                insolvency protection for flight-inclusive packages, in force since
                1973 with 1,674 businesses licensed as of April 2026. Run three checks:
                the ATOL number resolves on the CAA checker, the ATOL certificate arrives
                with your payment, and the operator is not on the CAA &ldquo;websites to
                avoid&rdquo; list. ATOL covers collapse, not service failures.
              </p>
            </div>
            <a
              href="https://www.caa.co.uk/our-services/atol-protection/check-an-atol/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-brand-navy inline-flex items-center gap-1 hover:gap-1.5 transition-[color,background-color,border-color,box-shadow,transform,opacity]"
            >
              Check an ATOL certificate on the CAA site <ExternalLink size={12} />
            </a>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-panel p-5 space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-brand-navy">
                Section 75 · card liability
              </span>
              <h3 className="ural-card-title font-serif text-base font-bold text-slate-900">
                Qualifying purchases are jointly covered
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Under Section 75 of the Consumer Credit Act, the card issuer is
                jointly liable for a qualifying purchase over £100 and up to
                £30,000 — the threshold is the full purchase price, not just the
                deposit. Paying a flight-inclusive Umrah on a card therefore gives a
                second layer of recourse if the operator fails or the service is not
                as described.
              </p>
            </div>
            <a
              href="https://www.moneyhelper.org.uk/en/everyday-money/credit/how-youre-protected-when-you-pay-by-card"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-brand-navy inline-flex items-center gap-1 hover:gap-1.5 transition-[color,background-color,border-color,box-shadow,transform,opacity]"
            >
              How you&apos;re protected paying by card (MoneyHelper) <ExternalLink size={12} />
            </a>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-panel p-5 space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-brand-navy">
                APP reimbursement · fraud
              </span>
              <h3 className="ural-card-title font-serif text-base font-bold text-slate-900">
                Never transfer by an operator&apos;s APP instruction
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                The Payment Systems Regulator&apos;s APP-reimbursement protection can
                recover up to £85,000 per claim, applies to eligible payments from
                7 Oct 2024, requires the transaction to be at most £100 over the
                reimbursable limit, and must be reported within 13 months. &ldquo;APP&rdquo;
                here means Authorised Push Payment — if an operator asks you to transfer
                by APP, get that advice wrong and you can lose the whole amount.
              </p>
            </div>
            <a
              href="https://www.psr.org.uk/information-for-consumers/app-fraud-reimbursement-protections/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-brand-navy inline-flex items-center gap-1 hover:gap-1.5 transition-[color,background-color,border-color,box-shadow,transform,opacity]"
            >
              APP fraud reimbursement (PSR) <ExternalLink size={12} />
            </a>
          </div>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed max-w-3xl">
          If a deal goes wrong, report it to <a href="https://www.reportfraud.police.uk/" target="_blank" rel="noopener noreferrer" className="text-brand-navy underline decoration-slate-300 underline-offset-2 hover:decoration-brand-navy">Report Fraud</a> and keep records of the operator&apos;s ATOL number, certificate, and every payment. The UK fraud guide below covers the enforcement cases and red flags in detail.
        </p>
      </section>

      {/* =====================================================================
          8. H2: STEP 04 — JEDDAH TRANSFER, ZIYARAH TOURS & SAUDI eSIM
      ===================================================================== */}
      <section
        id="uk-umrah-step-essentials"
        className="scroll-mt-24 bg-white border border-slate-200 rounded-panel p-6 sm:p-8 lg:p-10 space-y-6 shadow-xs"
      >
        <div className="space-y-1.5 border-b border-slate-100 pb-5">
          <span className="text-xs font-mono font-semibold text-brand-navy">
            Step 04 · Jeddah Airport pickup, Makkah/Madinah Ziyarah &amp; Saudi eSIM
          </span>
          <h2 className="ural-section-title font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            Jeddah airport transfers, guided Ziyarah &amp; a Saudi data eSIM
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-slate-50 border border-slate-200 rounded-panel p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-xs font-mono font-semibold text-brand-navy">
                01. Jeddah (JED) → Makkah hotel
              </span>
              <h3 className="ural-card-title font-serif text-base font-bold text-slate-900">
                Private arrival meet-and-greet to Makkah
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Avoid haggling in Ihram outside Jeddah Terminal 1. Compare pre-booked
                private car or family-minivan transfers straight to your Makkah hotel
                door (~60–90 mins by road).
              </p>
            </div>
            <div className="space-y-2 pt-2">
              <PartnerLinkButton
                href={AFFILIATE_LINKS.welcomePickups}
                label="Check Welcome Pickups transfer"
                variant="dark"
              />
              <PartnerLinkButton
                href={AFFILIATE_LINKS.kiwitaxi}
                label="Compare on Kiwitaxi"
              />
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-panel p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-xs font-mono font-semibold text-brand-navy">
                02. Ziyarah &amp; bullet train (Klook)
              </span>
              <h3 className="ural-card-title font-serif text-base font-bold text-slate-900">
                Makkah &amp; Madinah guided Ziyarah + Taif day tours
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Compare private air-conditioned Ziyarah tours covering Jabal al-Nour,
                Mount Uhud, Masjid Quba and Badr/Taif day excursions, plus Haramain
                rail day trips, on Klook.
              </p>
            </div>
            <div className="pt-2">
              <PartnerLinkButton
                href={AFFILIATE_LINKS.klook}
                label="Book Saudi Ziyarah tours on Klook"
                variant="dark"
              />
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-panel p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-xs font-mono font-semibold text-brand-navy">
                03. Instant Saudi data (Airalo eSIM)
              </span>
              <h3 className="ural-card-title font-serif text-base font-bold text-slate-900">
                Saudi Arabia local eSIM for Nusuk &amp; WhatsApp
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Check device compatibility, coverage and validity before departure so
                you have mobile data ready for Nusuk permits, navigation and WhatsApp
                the moment you land.
              </p>
            </div>
            <div className="pt-2">
              <PartnerLinkButton
                href={AFFILIATE_LINKS.airalo}
                label="Get a Saudi Arabia eSIM on Airalo"
                variant="dark"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. CONTEXTUAL AIRHELP FLIGHT PROTECTION (UK ROUTE LABEL)
      ===================================================================== */}
      <AirHelpWidget
        lang="en"
        routeLabel="London / Manchester → Jeddah / Madinah & Gulf Transit Protection"
        compact
      />

      {/* =====================================================================
          10. UK EDITORIAL PLAYBOOKS (12 UK-audience guides)
      ===================================================================== */}
      <section className="space-y-4">
        <h2 className="ural-section-title font-serif text-xl sm:text-2xl font-bold text-slate-900">
          Featured Travel Guides &middot; Verified Playbooks for UK Travelers (2026)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              slug: "umrah-hajj-guide-united-kingdom-2026",
              label: "Umrah & Hajj from the United Kingdom 2026",
              note: "The full UK-audience planning guide: British-passport visas, Nusuk and ATOL.",
            },
            {
              slug: "hajj-2027-uk-dates-nusuk-registration-cost",
              label: "Hajj 2027 from the UK: dates, Nusuk registration and cost",
              note: "Expected dates, the Nusuk-only channel, what a place includes and what is still unpriced.",
            },
            {
              slug: "ramadan-umrah-2027-uk-dates-fares-last-ten-nights",
              label: "Ramadan Umrah 2027 from the UK: dates, fares and the last ten nights",
              note: "When Ramadan falls, how the last ten nights price out, and the permit-first booking order.",
            },
            {
              slug: "uk-umrah-packages-atol-operator-checks",
              label: "UK Umrah packages: how to check an ATOL operator",
              note: "ATOL number, certificate, 'websites to avoid' list and the checks to run before paying.",
            },
            {
              slug: "uk-to-saudi-flights-umrah-direct-or-connecting",
              label: "UK to Saudi flights: direct vs connecting for Umrah",
              note: "Non-stop LHR/MAN fares, Birmingham stops, and the JED-out MED-back open-jaw.",
            },
            {
              slug: "uk-passport-umrah-visa-eta-evisa-waiver-step-by-step",
              label: "UK passport Umrah visa: ETA, eVisa & waiver step-by-step",
              note: "The three FCDO-listed routes, validity, insurance and the MenACWY requirement.",
            },
            {
              slug: "uk-umrah-nusuk-permit-booking-2026-27",
              label: "Umrah permit & Nusuk booking for 2026–27",
              note: "Mandatory Nusuk registration, the 30-day visa clock, Masar bookings and the free permit.",
            },
            {
              slug: "uk-umrah-esim-keep-uk-number-saudi-data",
              label: "eSIM for Umrah: keep your UK number",
              note: "Saudi data on a second line, the settings that keep your UK number reachable, and the carrier check to do first.",
            },
            {
              slug: "airalo-vs-stc-makkah-esim-test",
              label: "Airalo vs STC in Makkah: one family's signal test",
              note: "What worked inside the Haram, what worked on the Makkah–Madinah road, and why one test is not a verdict.",
            },
            {
              slug: "umrah-with-young-children-family-trip-notes",
              label: "Umrah with young children: one family's honest trip notes",
              note: "Food, strollers, eSIM vs local SIM in the Haram, scam scripts and the kindness that balanced them.",
            },
            {
              slug: "uk-hajj-umrah-fraud-guide",
              label: "UK Hajj & Umrah fraud guide",
              note: "Court enforcement cases, APP red flags, and where to report a scam.",
            },
            {
              slug: "madinah-first-uk-umrah-routings-open-jaw-stopover",
              label: "Madinah-first & open-jaw routings from the UK",
              note: "When to start in Madinah instead, and how open-jaw and stopovers price out.",
            },
          ].map((card) => (
            <a
              key={card.slug}
              href={blogHref(card.slug)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(blogHref(card.slug));
              }}
              className="block bg-white border border-slate-200 hover:border-[#F6B73C] rounded-panel p-6 space-y-2 cursor-pointer transition-colors"
            >
              <span className="text-xs font-mono text-brand-navy font-semibold">UK guide</span>
              <h3 className="ural-card-title font-serif text-lg font-bold text-slate-900">
                {card.label}
              </h3>
              <p className="text-xs text-slate-600">{card.note}</p>
            </a>
          ))}
        </div>
      </section>

      {/* =====================================================================
          11. VERIFIED OFFICIAL & UK PROTECTION SOURCES
      ===================================================================== */}
      <section
        id="uk-umrah-official-sources"
        className="bg-slate-50 border border-slate-200 rounded-panel p-6 sm:p-8 space-y-4"
      >
        <div className="space-y-1">
          <span className="text-xs font-mono font-semibold text-brand-navy">
            Verified official &amp; UK protection sources (checked 12–14 November 2026)
          </span>
          <h2 className="ural-section-title font-serif text-lg sm:text-xl font-bold text-slate-900">
            Primary government, CAA &amp; rail portals used on this page
          </h2>
          <p className="text-xs text-slate-600">
            Visa rules, ATOL licensing, payment-protection thresholds and rail tariffs
            can change. Confirm live conditions on the official portals before booking:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          {[
            { label: "1. FCDO — Saudi Arabia travel advice", url: "https://www.gov.uk/foreign-travel-advice/saudi-arabia" },
            { label: "2. CAA — check an ATOL certificate", url: "https://www.caa.co.uk/our-services/atol-protection/check-an-atol/" },
            { label: "3. MoneyHelper — card protection (Section 75)", url: "https://www.moneyhelper.org.uk/en/everyday-money/credit/how-youre-protected-when-you-pay-by-card" },
            { label: "4. Payment Systems Regulator — APP reimbursement", url: "https://www.psr.org.uk/information-for-consumers/app-fraud-reimbursement-protections/" },
            { label: "5. Report Fraud — report a travel scam", url: "https://www.reportfraud.police.uk/" },
            { label: "6. Saudi Ministry of Hajj & Umrah — official FAQ & Nusuk rules", url: "https://haj.gov.sa/en/FAQ" },
            { label: "7. Nusuk Umrah — overseas pilgrim registration portal", url: "https://umrah.nusuk.sa/registration/signup" },
            { label: "8. Saudi MOH — Umrah health & MenACWY vaccine regulations", url: "https://www.moh.gov.sa/en/HealthAwareness/Pilgrims-Health/Documents/Health-Regulations-Umrah-EN.pdf" },
            { label: "9. Haramain High-Speed Railway — official fares", url: "https://sar.hhr.sa/travel/fares" },
          ].map((src, idx) => (
            <a
              key={idx}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-slate-200 hover:border-brand-navy rounded-panel p-3 flex items-center justify-between gap-2 text-slate-700 hover:text-brand-navy transition-colors"
            >
              <span className="font-medium leading-snug">{src.label}</span>
              <ExternalLink size={13} className="shrink-0 text-slate-400" />
            </a>
          ))}
        </div>
      </section>

      {/* =====================================================================
          12. VERIFIED FAQ SCHEMA SECTION (UK-ONLY SET, NOT THE BD ONE)
      ===================================================================== */}
      <TravelIntelligence
        pageTitle="Umrah & Hajj from the United Kingdom — verified FAQs"
        audience="uk"
        quickAnswer="UK passport holders use a Saudi electronic visa, not a sticker visa. Three routes are listed in the FCDO entry-requirements page (checked 14 Nov 2026): an ETA valid 730 days (multi-entry, up to 180 days, no insurance), an eVisa valid 365 days (multi-entry, up to 90 days, insurance to SAR 100,000, sometimes on arrival), and a single-entry eVisa waiver up to 180 days. All routes need a passport valid 6+ months and a MenACWY certificate issued 10+ days before arrival. Non-stop UK-Jeddah returns (Saudia, BA from LHR; Saudia from MAN) checked at £642–£949 and £631–£936 on 14 Nov 2026; there is no UK non-stop to Madinah. A flight-inclusive operator package should carry a verifiable ATOL certificate; card purchases over £100 also sit under Section 75 and APP reimbursement."
        keyFacts={[
          { label: "LHR→JED non-stop return", value: "£642–£949 (typical) · 14 Nov 2026" },
          { label: "UK e-visa routes", value: "ETA 730d · eVisa 365d · waiver 180d (multi/single)" },
          { label: "ATOL", value: "CAA insolvency cover · 1,674 licensed (Apr 2026)" },
          { label: "Section 75", value: "Card cover £100–£30,000 · APP up to £85,000/claim" },
        ]}
        faqs={UK_UMRAH_FAQS as FAQItem[]}
      />
    </div>
  );
};
