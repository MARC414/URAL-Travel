import React from "react";
import { ArrowRight } from "lucide-react";

/**
 * The one eSIM entry point on the UK hub.
 *
 * WHY THIS IS NOT A PARTNER BUTTON
 * --------------------------------
 * /uk is a planning page, not a product page. A reader arriving here has not yet
 * decided whether they need an eSIM at all — a UK carrier plan may already include
 * Saudi data. So this block does the job the comparator cannot do from a link:
 * it names the decision ("does my carrier already cover this?") and the constraint
 * nobody else spells out ("the SIM stays in the phone, so the UK number does not
 * die").
 *
 * It hands off to OUR OWN comparator at /tools/esim-comparison, where the reader
 * picks between carriers, providers and a local SIM in one place. The canonical
 * path, never `?tab=esim`: a legacy query link in shipped HTML fails `verify:build`. That keeps the hard
 * rule — one eSIM action per block — and keeps the affiliate handoff in the one
 * surface that compares instead of asserting.
 *
 * Deliberately same-origin: no `target`, and no sponsored rel attribute, because
 * the money does not leave the site at this click. `test-affiliate-offer-windows`
 * asserts that this file contains no partner URL, so it cannot quietly become a
 * second eSIM offer on /uk.
 */
export default function UkEsimEntryPoint() {
  return (
    <section
      aria-labelledby="uk-esim-heading"
      className="mb-16 overflow-hidden rounded-panel border border-brand-navy/15 bg-brand-navy text-white"
    >
      <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.6fr_1fr] lg:items-center lg:gap-10">
        <div>
          <p className="mb-2 text-xs font-semibold text-[#F6B73C]">Data, decided before you fly</p>
          <h2
            id="uk-esim-heading"
            className="font-serif text-2xl font-bold leading-snug text-white sm:text-3xl"
          >
            Saudi data that leaves your UK number alone
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200">
            A travel eSIM adds a second line for data while your UK SIM stays in the phone, so
            bank codes, Nusuk logins and calls home still arrive on the number people already
            have. You avoid a daily roaming pass — but only if your carrier is actually charging
            for Saudi data, which is the first thing to check.
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
            <li>Install it at home on Wi-Fi, not in the arrivals hall.</li>
            <li>
              Read your carrier's Saudi roaming price first. If data is already included, this is
              not a saving.
            </li>
            <li>
              Compare the plans side by side: a travel eSIM, a local SIM at the airport, or the
              roaming you may already own.
            </li>
          </ul>
        </div>

        <div className="rounded-panel border border-white/15 bg-white/5 p-5">
          <p className="text-sm font-semibold text-white">Roaming or eSIM?</p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
            One comparison table covering UK carrier passes, two travel eSIM providers and an
            airport SIM — with the 5% code shown where it applies.
          </p>
          <a
            href="/tools/esim-comparison"
            className="mt-4 flex w-full items-center justify-between rounded-panel bg-[#F6B73C] px-4 py-3 text-sm font-bold text-brand-navy transition-colors hover:bg-white"
          >
            <span>Compare eSIM &amp; roaming</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            URAL may earn a commission if you buy through a partner link. The price you pay is the
            partner's price, and the code reduces it.
          </p>
        </div>
      </div>
    </section>
  );
}
