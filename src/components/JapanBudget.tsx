/** Source-linked examples, not a quotation or an exchange-rate feed. */
export function JapanBudget() {
  return (
    <section aria-labelledby="japan-budget-title" className="rounded-panel border border-slate-200 bg-slate-50 p-4">
      <h2 id="japan-budget-title" className="ural-section-title font-serif text-lg font-bold text-slate-900">Japan budget examples in GBP</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">Illustrations only, using an assumed £1 = ¥200 to make the arithmetic easy; this is not a live exchange rate. Divide the yen price by your actual yen-per-pound rate and add card, exchange and booking fees. Examples checked 7 December 2026; prices and availability change.</p>
      <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[440px] text-left text-sm">
        <caption className="sr-only">Example Japanese costs and illustrative pound equivalents</caption>
        <thead><tr><th scope="col" className="p-2">Item and unit</th><th scope="col" className="p-2">Source example</th><th scope="col" className="p-2">Illustrative GBP</th></tr></thead>
        <tbody>
          <tr><th scope="row" className="p-2 font-medium">Budget hotel, single room / night</th><td className="p-2">From about ¥6,000</td><td className="p-2">From about £30</td></tr>
          <tr><th scope="row" className="p-2 font-medium">Mid-range hotel, double room / night</th><td className="p-2">From about ¥10,000</td><td className="p-2">From about £50 per room</td></tr>
          <tr><th scope="row" className="p-2 font-medium">Bowl of ramen</th><td className="p-2">From about ¥650</td><td className="p-2">From about £3.25</td></tr>
          <tr><th scope="row" className="p-2 font-medium">7-day ordinary JR Pass, adult, online</th><td className="p-2">¥50,000</td><td className="p-2">About £250</td></tr>
          <tr><th scope="row" className="p-2 font-medium">Same pass via overseas agency</th><td className="p-2">¥53,000</td><td className="p-2">About £265</td></tr>
        </tbody>
      </table></div>
      <p className="mt-3 text-sm leading-6 text-slate-600">Hotel and meal figures are older starting-price examples (JNTO guide dated October 2023) from <a className="underline" href="https://www.japan.travel/en/guide/japan-on-a-budget/" target="_blank" rel="noopener noreferrer">JNTO’s budget guide</a>, not current quotes or averages; real costs may be much higher, especially in peak season. Pass prices come from the <a className="underline" href="https://japanrailpass.net/en/purchase/price/" target="_blank" rel="noopener noreferrer">official JR Pass price list</a>; eligibility and special-ticket charges apply. Compare point-to-point fares before buying a pass.</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">For a trip budget, price flights for your dates, nine hotel nights for this ten-day outline, meals, local and intercity transport, activities, insurance, taxes and a contingency separately. A return flight and rail costs are not included in the room or meal examples above. Check live totals and the actual exchange rate before booking.</p>
    </section>
  );
}
