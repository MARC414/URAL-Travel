/**
 * Entry-cost examples in GBP for the UK Egypt guide.
 *
 * Every figure is a fee GOV.UK publishes for British passport holders, quoted in
 * the currency the FCDO page states (US dollars), with a clearly-labelled
 * illustrative pound conversion. No pound price is invented and no exchange
 * rate is presented as live: the rate is an assumption stated in the section.
 */
export function EgyptBudget() {
  return (
    <section aria-labelledby="egypt-budget-title" className="rounded-panel border border-slate-200 bg-slate-50 p-4">
      <h2 id="egypt-budget-title" className="ural-section-title font-serif text-lg font-bold text-slate-900">Egypt entry costs in GBP</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">Illustrations only, using an assumed £1 = US$1.30 to make the arithmetic easy; this is not a live exchange rate. Divide the dollar figure by your actual dollars-per-pound rate and add card, exchange and booking fees. Entry fees checked 1 January 2027 on GOV.UK; prices and rules change.</p>
      <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[440px] text-left text-sm">
        <caption className="sr-only">Example Egyptian entry costs and illustrative pound equivalents</caption>
        <thead><tr><th scope="col" className="p-2">Item and condition</th><th scope="col" className="p-2">Source figure</th><th scope="col" className="p-2">Illustrative GBP</th></tr></thead>
        <tbody>
          <tr><th scope="row" className="p-2 font-medium">Visa on arrival at approved airports, 30 days (cash only)</th><td className="p-2">US$30</td><td className="p-2">About £23</td></tr>
          <tr><th scope="row" className="p-2 font-medium">Digital visa on arrival at Cairo (card only, from 1 Aug 2026)</th><td className="p-2">US$36, including a US$6 service fee</td><td className="p-2">About £28</td></tr>
          <tr><th scope="row" className="p-2 font-medium">Taba border crossing — stay in Taba only, up to 15 days</th><td className="p-2">US$20 border tax</td><td className="p-2">About £15</td></tr>
          <tr><th scope="row" className="p-2 font-medium">Taba border crossing — travel beyond Taba within Sinai</th><td className="p-2">US$120 border tax</td><td className="p-2">About £92</td></tr>
          <tr><th scope="row" className="p-2 font-medium">Entering from Jordan at Taba Heights — staying over 15 days or travelling beyond Sinai</th><td className="p-2">US$35 visa</td><td className="p-2">About £27</td></tr>
        </tbody>
      </table></div>
      <p className="mt-3 text-sm leading-6 text-slate-600">All figures come from <a className="underline" href="https://www.gov.uk/foreign-travel-advice/egypt/entry-requirements" target="_blank" rel="noopener noreferrer">GOV.UK’s Egypt entry requirements</a> (checked 1 January 2027). GOV.UK also warns that airport agents often charge more than the required US$30 — you do not need to buy a visa from an agent. The Sharm El-Sheikh resort stamp for stays under 15 days is free.</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">For a trip budget, price flights for your dates, nine hotel nights for this ten-day outline, meals, local and intercity transport, attraction tickets, insurance, taxes and a contingency separately. The visa fee is not a trip total. Check live totals and the actual exchange rate before booking.</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">Read the <a className="underline" href="https://www.gov.uk/foreign-travel-advice/egypt" target="_blank" rel="noopener noreferrer">FCDO travel advice for Egypt</a> before booking: it advises against all travel to some areas and all but essential travel to others (checked 1 January 2027).</p>
    </section>
  );
}
