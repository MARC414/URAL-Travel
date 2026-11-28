import React from "react";
import { EditorialCard, type EditorialCardProps } from "./EditorialCard";

type Lang = "en" | "bn";

type CardRecord = Pick<
  EditorialCardProps,
  "eyebrow" | "title" | "description" | "ctaLabel" | "href"
> & { image?: { src: string; alt: string } };

const enCards: CardRecord[] = [
  {
    eyebrow: "Visa & entry rules",
    title: "Check the visa before you book",
    description:
      "Country-by-country checklists with the official source and the date each rule was last checked. Bangladesh-specific guidance stays clearly labelled.",
    ctaLabel: "Open visa guides",
    href: "/visa",
    image: {
      src: "/assets/images/about_mid_desk_20261117-1200.webp",
      alt: "A ticked travel checklist, pen, notebook and cup of tea on a desk.",
    },
  },
  {
    eyebrow: "Application help",
    title: "Get help with the application",
    description:
      "eVisas is a private, paid service that reviews and submits visa applications. See what it does, what it costs on top of the government fee, and where URAL's role ends.",
    ctaLabel: "How visa assistance works",
    href: "/visa-assistance",
    image: {
      src: "/assets/images/visas_hero_20261117-1200.webp",
      alt: "Hands opening an envelope of visa application documents on a desk.",
    },
  },
  {
    eyebrow: "Trip budget",
    title: "Know the cost before you commit",
    description:
      "Dated cost guides and a worksheet that keep flights, hotels, food and transport as separate lines.",
    ctaLabel: "See trip costs",
    href: "/costs",
  },
  {
    eyebrow: "Flights",
    title: "Compare flights from your city",
    description:
      "Search any route from your city, then check the airline's own fare, baggage and change rules before paying.",
    ctaLabel: "Search flights",
    href: "/flights",
  },
];

const bnCards: CardRecord[] = [
  {
    eyebrow: "ভিসা ও প্রবেশ নিয়ম",
    title: "টিকিট কেনার আগে ভিসা যাচাই করুন",
    description:
      "দেশভিত্তিক চেকলিস্ট—প্রতিটি নিয়মের সরকারি সূত্র ও সর্বশেষ যাচাইয়ের তারিখসহ। বাংলাদেশ-সংক্রান্ত নির্দেশনা আলাদাভাবে চিহ্নিত।",
    ctaLabel: "ভিসা গাইড দেখুন",
    href: "/bn/visa",
    image: {
      src: "/assets/images/about_mid_desk_20261117-1200.webp",
      alt: "টেবিলে টিক দেওয়া ভ্রমণ চেকলিস্ট, কলম, নোটবুক ও এক কাপ চা।",
    },
  },
  {
    eyebrow: "আবেদন সহায়তা",
    title: "আবেদনের কাগজপত্রে সহায়তা নিন",
    description:
      "eVisas একটি বেসরকারি, পেইড সেবা—আবেদন যাচাই করে জমা দেয়। এটি কী করে, সরকারি ফির বাইরে কী খরচ হয় এবং URAL-এর দায়িত্ব কোথায় শেষ, তা দেখে নিন।",
    ctaLabel: "ভিসা সহায়তা বুঝে নিন",
    href: "/bn/visa-assistance",
    image: {
      src: "/assets/images/visas_hero_20261117-1200.webp",
      alt: "টেবিলে ভিসা আবেদনের নথির খাম খুলছেন দুই হাত।",
    },
  },
  {
    eyebrow: "ভ্রমণ বাজেট",
    title: "খরচ জেনে তারপর বুক করুন",
    description:
      "ফ্লাইট, হোটেল, খাবার ও যাতায়াত আলাদা লাইনে রেখে হিসাব করার তারিখযুক্ত খরচের গাইড ও ওয়ার্কশিট।",
    ctaLabel: "খরচের গাইড দেখুন",
    href: "/bn/costs",
  },
  {
    eyebrow: "ফ্লাইট",
    title: "আপনার শহর থেকে ফ্লাইট তুলনা করুন",
    description:
      "আপনার শহর থেকে যেকোনো রুট খুঁজুন, তারপর পেমেন্টের আগে এয়ারলাইনের নিজস্ব ভাড়া, ব্যাগেজ ও পরিবর্তনের নিয়ম দেখুন।",
    ctaLabel: "ফ্লাইট খুঁজুন",
    href: "/bn/flights",
  },
];

const copy = {
  en: {
    eyebrow: "Start here",
    title: "Before you book: visa, costs and flights",
    intro: "Not sure where to start? These four checks decide the rest of the trip.",
    cards: enCards,
  },
  bn: {
    eyebrow: "এখান থেকে শুরু করুন",
    title: "বুকিংয়ের আগে: ভিসা, খরচ ও ফ্লাইট",
    intro: "কোথা থেকে শুরু করবেন বুঝতে পারছেন না? এই চারটি ধাপই ঠিক করে দেয় বাকি সফর।",
    cards: bnCards,
  },
} as const;

/** Four horizontal photographic cards replacing the old button-only panel. */
export function HomeEditorialCardsSection({
  lang = "en",
  onNavigate,
}: {
  lang?: Lang;
  onNavigate?: (href: string) => void;
}) {
  const t = copy[lang];
  return (
    <section
      aria-labelledby="home-start-here"
      data-home-editorial-cards=""
      className="ural-section mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="space-y-3">
        <p className="text-xs font-semibold text-amber-800">{t.eyebrow}</p>
        <h2 id="home-start-here" className="ural-section-title font-serif text-2xl font-black text-brand-navy sm:text-3xl">
          {t.title}
        </h2>
        <p className="max-w-prose text-sm leading-relaxed text-slate-600">{t.intro}</p>
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {t.cards.map((card) => (
          <EditorialCard
            key={card.href}
            lang={lang}
            variant="horizontal"
            eyebrow={card.eyebrow}
            title={card.title}
            description={card.description}
            ctaLabel={card.ctaLabel}
            href={card.href}
            image={card.image}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </section>
  );
}
