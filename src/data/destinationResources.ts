export type DestinationPartner = "klook" | "tiqets" | "kkday" | "kiwitaxi";

/** Existing editorial guides that add useful, destination-specific context. */
export const DESTINATION_RELATED_BLOG_SLUGS: Record<string, string[]> = {
  "nepal-guide": [
    "nepal-pokhara-itinerary-bangladesh",
    "nepal-vs-thailand-first-trip",
  ],
  "thailand-guide": [
    "halal-food-guide-bangkok-bangladesh",
    "thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide",
    "hotel-savings-guide-bangkok-kl-dubai",
  ],
  "malaysia-guide": [
    "malaysia-islamic-heritage-putrajaya-halal-family-tour-guide",
    "malaysia-evisa-mdac-arrival-card-guide-bangladesh-klia-immigration",
    "hotel-savings-guide-bangkok-kl-dubai",
  ],
  "singapore-guide": [
    "singapore-4-day-budget-itinerary-mrt-simplygo-mustafa-halal-guide",
    "singapore-visa-guide-bangladesh-agents",
  ],
  "maldives-guide": [
    "maldives-budget-trip-bangladesh-maafushi",
    "sri-lanka-maldives-combo-tour-from-bangladesh-eta-bdt-cost",
  ],
  "dubai-guide": [
    "abu-dhabi-sheikh-zayed-mosque-day-trip-from-dubai-guide",
    "hotel-savings-guide-bangkok-kl-dubai",
    "umrah-dubai-10-day-combo-trip-dhaka-multi-city-guide",
  ],
  "london-guide": ["europe-uk-usa-sightseeing-skip-the-line-passes-bangladesh-guide"],
  "italy-guide": ["europe-uk-usa-sightseeing-skip-the-line-passes-bangladesh-guide"],
  "paris-guide": ["europe-uk-usa-sightseeing-skip-the-line-passes-bangladesh-guide"],
  "new-york-guide": ["europe-uk-usa-sightseeing-skip-the-line-passes-bangladesh-guide"],
  // Japan and China are English-only guides; `verify:build` knows to check
  // these for English links only. Both articles are English-only too.
  "japan-guide": [
    "mount-fuji-lake-kawaguchiko-day-tour-from-tokyo",
    "uk-muslim-travellers-halal-china-japan-guide",
  ],
  "china-guide": ["uk-muslim-travellers-halal-china-japan-guide"],
  // Egypt is an English-only UK guide too. The eVisas review compares the
  // official Egyptian portal with a paid intermediary and reaches a verdict on
  // it, so it is the one published article that genuinely answers the next
  // question an Egypt reader has about visas.
  "egypt-guide": ["evisas-service-review-worth-paying-2026"],
};

/** Partner categories are shown only when they fit a guide's actual itinerary. */
export const DESTINATION_AFFILIATE_PARTNERS: Record<string, DestinationPartner[]> = {
  "nepal-guide": ["klook"],
  "thailand-guide": ["klook", "kkday"],
  "malaysia-guide": ["klook", "kkday"],
  "singapore-guide": ["klook", "kkday"],
  "maldives-guide": ["klook"],
  "dubai-guide": ["klook", "kiwitaxi"],
  "london-guide": ["tiqets", "kiwitaxi"],
  "italy-guide": ["tiqets", "kiwitaxi"],
  "paris-guide": ["tiqets", "kiwitaxi"],
  "new-york-guide": ["tiqets", "kiwitaxi"],
  // Japan and China are English-only guides and were the last two with no
  // booking partner at all. Klook is the fit for both: it lists attraction and
  // day-tour inventory in Tokyo, Osaka, Kyoto, Shanghai and Beijing, which is
  // what these itineraries actually need. Tiqets stays off them because its
  // inventory is European and North American museums and attractions.
  "japan-guide": ["klook"],
  "china-guide": ["klook"],
  // Egypt: Klook lists tours and attraction tickets in Cairo, Giza and Luxor
  // (Giza and the Grand Egyptian Museum tours, Nile cruises, day trips), which
  // is what this itinerary needs. Tiqets stays off it for the same reason as
  // Japan and China: its inventory is European and North American.
  "egypt-guide": ["klook"],
};

export const DESTINATION_PARTNER_COPY: Record<
  DestinationPartner,
  { en: string; bn: string; ctaEn: string; ctaBn: string }
> = {
  klook: {
    en: "Tours and attraction listings",
    bn: "ট্যুর ও আকর্ষণের তালিকা",
    ctaEn: "Check Klook listings",
    ctaBn: "Klook-এর তালিকা দেখুন",
  },
  tiqets: {
    en: "Museum and attraction tickets",
    bn: "জাদুঘর ও আকর্ষণের টিকিট",
    ctaEn: "Check Tiqets listings",
    ctaBn: "Tiqets-এর তালিকা দেখুন",
  },
  kkday: {
    en: "Tours, rail and attraction listings",
    bn: "ট্যুর, রেল ও আকর্ষণের তালিকা",
    ctaEn: "Check KKday listings",
    ctaBn: "KKday-এর তালিকা দেখুন",
  },
  kiwitaxi: {
    en: "Airport transfer options",
    bn: "বিমানবন্দর ট্রান্সফারের বিকল্প",
    ctaEn: "Check Kiwitaxi routes",
    ctaBn: "Kiwitaxi-এর রুট দেখুন",
  },
};
