import { ExternalLink } from "lucide-react";
import { buildWhiteLabelUrl } from "../utils/flightWhiteLabel";
import { AFFILIATE_LINKS } from "../components/AffiliatePartners";

export default function UkPartnerStrip() {
  const flightHref = buildWhiteLabelUrl({
    currency: "GBP",
    locale: "en",
    subId: "uk_partner_strip_flights",
  });

  const partners = [
    {
      title: "Flights from the UK",
      desc: "Compare direct and connecting fares in GBP with verified UK airlines and OTAs.",
      image: "/assets/images/uk_tp_flights_hero.webp",
      imageAlt: "An airport departures display in a modern terminal, intentionally out of focus",
      href: flightHref,
      cta: "Search UK Flights",
      placement: "uk_strip_flights",
    },
    {
      title: "Hotels & Stays",
      desc: "Browse curations across Pakistan, UAE, Thailand, Turkey and worldwide zones.",
      image: "/assets/images/uk_tp_hotels_hero.webp",
      imageAlt: "A refined boutique hotel lobby with warm lighting, lounge seating and a floral arrangement",
      href: AFFILIATE_LINKS.klookHotels,
      cta: "Search Hotels",
      placement: "uk_strip_hotels",
    },
    {
      title: "Tours & Attractions",
      desc: "Instant QR entry, skip-the-line attraction tickets, and guided city excursions.",
      image: "/assets/images/uk_tp_experiences_hero.webp",
      imageAlt: "A diverse group on a guided walking tour beside Westminster and Big Ben",
      href: AFFILIATE_LINKS.klook,
      cta: "Browse Experiences",
      placement: "uk_strip_experiences",
    },
  ];

  return (
    <section aria-labelledby="uk-partners-title" className="my-16">
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <h2 id="uk-partners-title" className="font-serif text-2xl sm:text-3xl font-bold text-brand-navy">
          Verified UK Booking Partners
        </h2>
        <p className="text-slate-600 text-sm">
          Secure handoffs to our trusted global booking partners. URAL earns a referral commission at zero additional cost to you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {partners.map((p) => (
          <div
            key={p.title}
            className="group bg-white rounded-panel border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-[color,background-color,border-color,box-shadow,transform,opacity] flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-square w-full bg-slate-900 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.imageAlt}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
              </div>

              <div className="p-6 space-y-3">
                <h3 className="font-serif text-lg font-bold text-brand-navy group-hover:text-brand-gold transition-colors">
                  {p.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0">
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer sponsored"
                data-affiliate-placement={p.placement}
                className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-navy font-bold text-xs py-3 px-4 rounded-panel transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{p.cta}</span>
                <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}