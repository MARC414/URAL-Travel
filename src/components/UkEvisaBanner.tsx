import { Shield, FileText, Clock } from "lucide-react";

export default function UkEvisaBanner() {
  return (
    <section
      aria-labelledby="uk-evisa-banner-title"
      className="relative overflow-hidden rounded-panel border border-slate-200 bg-cover bg-center p-6 md:p-8 lg:p-12 min-h-[280px] lg:min-h-[320px] mb-12"
      style={{
        backgroundImage: 'url("/assets/images/uk_evisa_banner.webp")',
      }}
    >
      {/* Dark scrim for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/70 to-slate-950/85" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-4">
            <h2
              id="uk-evisa-banner-title"
              className="font-serif text-2xl sm:text-3xl font-bold leading-snug text-white text-balance"
            >
              Visa Help for UK Travellers
            </h2>
            <p className="text-slate-200/90 max-w-xl leading-relaxed">
              Check the official government route first, then compare with eVisas' paid application assistance. Once your visa is sorted, use the Travelpayouts links below to search flights and hotels.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300 pt-2">
              <span className="inline-flex items-center gap-1.5">
                <Shield size={16} className="text-brand-gold/80" aria-hidden="true" />
                Official sources first
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileText size={16} className="text-brand-gold/80" aria-hidden="true" />
                Paid assistance compared
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={16} className="text-brand-gold/80" aria-hidden="true" />
                Flight & hotel handoff
              </span>
            </div>
          </div>

          <div className="lg:col-span-1 text-center lg:text-right space-y-3">
            <p className="text-xs font-semibold tracking-wider text-brand-gold/90 uppercase">
              Trusted by UK travellers
            </p>
            <p className="text-sm text-slate-200/80">
              All official links verified · eVisas is a private paid service · Travelpayouts prices in GBP
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}