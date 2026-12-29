import React from "react";
import { ArrowRight } from "lucide-react";
import { INTLROAM_OFFER } from "./AffiliatePartners";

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
 * path, never `?tab=esim`: a legacy query link in shipped HTML fails `verify:build`.
 *
 * Deliberately same-origin: no `target`, and no sponsored rel attribute, because
 * the money does not leave the site at this click. `test-uk-hub` asserts that this
 * file contains no partner URL, so it cannot quietly become a second eSIM offer.
 *
 * THE HIGHLIGHTING, AND WHY IT IS THIS QUIET
 * ------------------------------------------
 * One `.ural-highlight` mark on the one sentence that carries the argument — the
 * SIM staying in the phone — and one soft mark on the code. That is the whole
 * device budget: DESIGN.md calls gold a highlighter, "small, warm, decisive", and
 * a navy panel that glows in three places has stopped signposting anything.
 *
 * Secondary text on the navy fill is `white/75`–`white/80`, never a neutral grey:
 * the "never gray on colour" rule, because grey on navy reads as disabled.
 */
export default function UkEsimEntryPoint() {
  return (
    <section
      aria-labelledby="uk-esim-heading"
      className="mb-16 overflow-hidden rounded-panel border border-brand-gold/40 bg-brand-navy text-white"
    >
      {/* The gold rule is the marker's edge: it says "highlight" before the text does. */}
      <div className="h-1 w-full bg-gradient-to-r from-brand-gold via-brand-gold to-transparent" />

      <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.6fr_1fr] lg:items-center lg:gap-10">
        <div>
          <p className="mb-2 text-xs font-semibold text-brand-gold-bright">
            Data, decided before you fly
          </p>
          <h2
            id="uk-esim-heading"
            className="font-serif text-2xl font-bold leading-snug text-white sm:text-3xl"
          >
            Saudi data that leaves your UK number alone
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80">
            A travel eSIM adds a second line for data while{" "}
            <mark className="ural-highlight">your UK SIM stays in the phone</mark>, so bank
            codes, Nusuk logins and calls home still arrive on the number people already have.
            You avoid a daily roaming pass — but only if your carrier is actually charging for
            Saudi data, which is the first thing to check.
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/75">
            <li className="flex gap-2">
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-gold" />
              <span>Install it at home on Wi-Fi, not in the arrivals hall.</span>
            </li>
            <li className="flex gap-2">
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-gold" />
              <span>
                Read your carrier&rsquo;s Saudi roaming price first. If data is already included,
                this is not a saving.
              </span>
            </li>
            <li className="flex gap-2">
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-gold" />
              <span>
                Compare the plans side by side: a travel eSIM, a local SIM at the airport, or the
                roaming you may already own.
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-panel border border-white/15 bg-white/5 p-5">
          <p className="text-sm font-semibold text-white">Roaming or eSIM?</p>
          <p className="mt-1.5 text-xs leading-relaxed text-white/75">
            One comparison table covering UK carrier passes, two travel eSIM providers and an
            airport SIM — the code is shown beside the plan it applies to.
          </p>

          {/* The code travels with the panel: a reader who leaves without clicking
              still learns the saving, and the partner honours it at checkout. */}
          <div className="mt-3 flex items-baseline gap-2 border-t border-white/10 pt-3">
            <span className="text-xs font-semibold text-brand-gold-bright">Code</span>
            <code className="rounded-control bg-brand-gold px-2 py-0.5 text-sm font-mono font-bold text-brand-navy select-all">
              {INTLROAM_OFFER.referralCode}
            </code>
            <span className="text-xs text-white/75">{INTLROAM_OFFER.readerDiscount} off</span>
          </div>

          <a
            href="/tools/esim-comparison"
            className="mt-4 flex w-full items-center justify-between rounded-panel bg-brand-gold px-4 py-3 text-sm font-bold text-brand-navy transition-colors hover:bg-brand-gold-bright"
          >
            <span>Compare eSIM &amp; roaming</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <p className="mt-2 text-xs leading-relaxed text-white/75">
            URAL may earn a commission if you buy through a partner link. The price you pay is the
            partner&rsquo;s price, and the code reduces it.
          </p>
        </div>
      </div>
    </section>
  );
}
