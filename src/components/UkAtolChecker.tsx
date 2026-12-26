import React, { useState } from "react";
import { ShieldCheck, ExternalLink, Info, Search } from "lucide-react";
import { trackToolResult } from "../utils/toolAnalytics";

/**
 * ATOL protection checker. A UK "package holiday" (flights + accommodation booked
 * together through one operator) must be backed by ATOL (the government-sanctioned
 * Civil Aviation Authority insurance) so a traveller is refunded / repatriated if
 * the operator collapses. We do NOT keep a copy of the operator registry — that
 * changes daily and a stale copy would be dangerous. Instead the tool takes the
 * operator name and hands the reader straight to the official CAA ATOL holder
 * search, plus a plain-language checklist of what to match. It only sends a
 * coarse "did you find the operator" band, never the typed name.
 */

const CAA_ATOL_SEARCH = "https://www.caa.co.uk/atol-protection/check-an-atol/search-atol-holders/";

export function UkAtolChecker() {
  const [operator, setOperator] = useState("");
  const [confirmed, setConfirmed] = useState<"unknown" | "yes" | "no">("unknown");

  const hasName = operator.trim().length > 0;

  const reportResult = () => {
    // Coarse only: whether the reader located the operator. Never the typed name.
    trackToolResult("atol-checker", { tier: confirmed === "yes" ? "high" : confirmed === "no" ? "low" : "mid" });
  };

  return (
    <section className="space-y-6 animate-fade-in">
      <div className="rounded-panel border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-5">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="mt-0.5 shrink-0 text-brand-navy" size={22} />
          <div>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-navy leading-snug">
              Is this UK package actually ATOL protected?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mt-1 max-w-2xl">
              Book flights and a stay together through one UK operator and it should carry ATOL — the
              government-sanctioned protection that refunds you (and brings you home) if the operator
              fails. Check the operator's legal name against the official CAA register before you pay.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input + hand-off */}
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="atol-operator-input" className="block text-xs font-semibold text-slate-700">
                Who did you book with?
              </label>
              <input
                id="atol-operator-input"
                type="text"
                value={operator}
                onChange={(e) => {
                  setOperator(e.target.value);
                  setConfirmed("unknown");
                }}
                placeholder="Operator / travel company name on your booking"
                autoComplete="off"
                className="w-full min-h-11 rounded-panel border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-navy"
              />
              <p className="text-xs text-slate-500 leading-relaxed">
                Use the <strong>legal company name</strong>, not the trading name — "TUI Travel PLC" rather than just "TUI",
                for example. It is printed on your ATOL certificate and the operator's terms.
              </p>
            </div>

            <a
              href={CAA_ATOL_SEARCH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-panel bg-brand-navy hover:bg-slate-900 text-white font-bold text-xs px-5 py-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2"
            >
              <Search size={14} />
              <span>{hasName ? `Check "${operator.trim()}" on the official CAA register` : "Open the official CAA ATOL holder search"}</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>

            <div className="flex items-start gap-2 rounded-panel bg-blue-50 border border-blue-200 p-3">
              <Info size={16} className="mt-0.5 shrink-0 text-blue-600" />
              <p className="text-xs leading-relaxed text-blue-800">
                URAL keeps no copy of the operator list — it changes constantly. The CAA register above is the
                only authoritative source. A booking is ATOL-protected only if the operator is on it and the
                booking explicitly states ATOL protection.
              </p>
            </div>
          </div>

          {/* What to match */}
          <div className="rounded-panel bg-slate-50 border border-slate-200 p-6 space-y-4">
            <h4 className="text-sm font-bold text-slate-900">What to match before you pay</h4>
            <ol className="space-y-3 text-xs text-slate-700 leading-relaxed list-decimal list-inside marker:font-semibold marker:text-brand-navy">
              <li><strong>ATOL certificate number.</strong> The operator's booking confirmation and invoice must show one. No number, no protection.</li>
              <li><strong>Legal operator name.</strong> The name on the certificate must be the one you found on the CAA register — legal name, not trading brand.</li>
              <li><strong>The trip is a "package."</strong> Flights and accommodation (or a tour) booked together for one price count. A flight bought separately from a hotel usually does not.</li>
              <li><strong>The operator is UK ATOL-licensed.</strong> Foreign operators are not covered by ATOL; they may carry a different scheme (often a bond or PPI-style cover).</li>
            </ol>
            <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3">
              <span className="text-xs font-semibold text-slate-500">Did you find the operator?</span>
              <div className="flex gap-2">
                {(
                  [
                    ["yes", "Yes, matched"],
                    ["no", "No / unsure"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={confirmed === id}
                    onClick={() => {
                      setConfirmed(id);
                      reportResult();
                    }}
                    className={`min-h-11 px-3.5 rounded-panel border text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy ${
                      confirmed === id ? "bg-brand-navy text-white border-brand-navy" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Official + fallback hand-offs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a
          href={CAA_ATOL_SEARCH}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col gap-1 rounded-panel border border-slate-200 bg-white p-4 hover:border-brand-navy transition-colors"
        >
          <span className="text-xs font-bold text-brand-navy flex items-center gap-1">
            Official CAA ATOL search <ExternalLink size={12} aria-hidden="true" />
          </span>
          <span className="text-xs text-slate-500 leading-relaxed">Search ATOL licence holders by name or certificate number.</span>
        </a>
        <a
          href="https://www.gov.uk/guidance/travel-abroad-insurance-and-the-atol-scheme"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col gap-1 rounded-panel border border-slate-200 bg-white p-4 hover:border-brand-navy transition-colors"
        >
          <span className="text-xs font-bold text-brand-navy flex items-center gap-1">
            What ATOL does and doesn't cover <ExternalLink size={12} aria-hidden="true" />
          </span>
          <span className="text-xs text-slate-500 leading-relaxed">GOV.UK — the scheme's scope, limits and your rights when an operator fails.</span>
        </a>
      </div>
    </section>
  );
}
