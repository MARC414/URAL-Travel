import { ExternalLink } from "lucide-react";
import { buildWhiteLabelUrl } from "../utils/flightWhiteLabel";
import { AFFILIATE_LINKS } from "../components/AffiliatePartners";
import { getEvisaContext } from "../data/evisaProgram";

interface UkEvisaPanelProps {
  campaign: "pakistan" | "uae" | "thailand" | "turkey" | "india";
  name: string;
  imagePath: string;
  imageAlt: string;
  officialUrl?: string;
  officialLabel?: string;
}

export default function UkEvisaPanel({
  campaign,
  name,
  imagePath,
  imageAlt,
  officialUrl,
  officialLabel,
}: UkEvisaPanelProps) {
  const ctx = getEvisaContext(campaign, "en");
  const flightHref = buildWhiteLabelUrl({
    currency: "GBP",
    locale: "en",
    subId: `uk_evisa_${campaign}_flights`,
  });
  const hotelHref = AFFILIATE_LINKS.klookHotels;

  const defaultOfficial = {
    pakistan: { url: "https://visa.nadra.gov.pk/", label: "Pakistan NADRA Official Portal" },
    uae: { url: "https://u.ae/en/information-and-services/visa-and-emirates-id", label: "UAE Official Visa Portal" },
    thailand: { url: "https://www.thaievisa.go.th/", label: "Thailand Official e-Visa Portal" },
    turkey: { url: "https://www.evisa.gov.tr/en/", label: "Turkey Official e-Visa Portal" },
    india: { url: "https://indianvisaonline.gov.in/", label: "India Official e-Visa Portal" },
  };

  const official = {
    url: officialUrl || defaultOfficial[campaign].url,
    label: officialLabel || defaultOfficial[campaign].label,
  };

  return (
    <section
      aria-labelledby={`uk-evisa-${campaign}`}
      className="evisa-panel rounded-panel border border-slate-200 bg-white overflow-hidden"
    >
      {/* Mini hero image */}
      <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
        <img
          src={imagePath}
          alt={imageAlt}
          className="w-full h-full object-cover object-center"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <h3 id={`uk-evisa-${campaign}`} className="font-serif text-xl font-bold leading-snug text-brand-navy">
          Visa help: {name}
        </h3>

        <p className="text-sm leading-relaxed text-slate-700">
          UK travellers going to {name}: check the official government route first, then compare with eVisas' paid application assistance.
        </p>

        {/* Official link - PRIMARY (trust first) */}
        {official.url && (
          <a
            href={official.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-navy underline underline-offset-4 hover:text-brand-gold transition-colors"
          >
            {official.label} <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
          </a>
        )}

        {/* eVisas CTA - SECONDARY (gold fill button) */}
        {ctx.href && (
          <a
            href={ctx.href}
            target="_blank"
            rel="noopener noreferrer sponsored"
            data-affiliate-placement={`uk_evisa_${campaign}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-card px-4 py-3 text-sm font-bold bg-brand-gold text-brand-navy hover:bg-brand-gold-dark active:bg-brand-gold-dark w-full sm:w-auto transition-colors"
          >
            {ctx.label} <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
          </a>
        )}

        {/* Travelpayouts flight + hotel - TERTIARY (gold underline links) */}
        <div className="space-y-2 pt-2 border-t border-slate-200">
          <a
            href={flightHref}
            target="_blank"
            rel="noopener noreferrer sponsored"
            data-affiliate-placement={`uk_flights_${campaign}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-gold underline underline-offset-4 hover:text-brand-gold-dark transition-colors"
          >
            Search flights from the UK to {name} (Travelpayouts)
            <ExternalLink size={12} className="shrink-0" aria-hidden="true" />
          </a>
          <a
            href={hotelHref}
            target="_blank"
            rel="noopener noreferrer sponsored"
            data-affiliate-placement={`uk_hotels_${campaign}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-gold underline underline-offset-4 hover:text-brand-gold-dark transition-colors"
          >
            Search hotels in {name} (Klook)
            <ExternalLink size={12} className="shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Disclosure */}
        <p className="text-xs leading-relaxed text-slate-500 pt-2 border-t border-slate-100">
          eVisas is a private, paid application service — not a government portal. URAL may earn a commission. Check the official route and full fees before applying.
        </p>
      </div>
    </section>
  );
}