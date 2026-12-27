import React from "react";
import { useCardReveal } from "./useCardReveal";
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
      "Find official sources for your destination and guidance for Bangladeshi passport holders.",
    ctaLabel: "Open visa guides",
    href: "/visa",
    image: {
      src: "/assets/images/home_visa_checklist-1200.webp",
      alt: "A ticked travel checklist, pen, notebook and cup of tea on a desk.",
    },
  },
  {
    eyebrow: "Application help",
    title: "Get help with the application",
    description:
      "eVisas is a private, paid service. Its help is optional and its fee is separate from any government fee.",
    ctaLabel: "How visa assistance works",
    href: "/visa-assistance",
    image: {
      src: "/assets/images/home_application_help-1200.webp",
      alt: "Hands opening an envelope of visa application documents on a desk.",
    },
  },
  {
    eyebrow: "Trip budget",
    title: "Build your trip budget",
    description:
      "Use your own quotes to plan for flights, hotels, food and transport.",
    ctaLabel: "See trip costs",
    href: "/costs",
    image: { src: "/assets/images/home_trip_budget-1200.webp", alt: "A calculator, notebook and coins on a wooden desk." },
  },
  {
    eyebrow: "Flights",
    title: "Compare flights from your city",
    description:
      "Before you pay, check the airline’s baggage allowance and ticket change rules.",
    ctaLabel: "Search flights",
    href: "/flights",
    image: { src: "/assets/images/home_flights_gate-1200.webp", alt: "A passenger aircraft at a gate seen through an airport window." },
  },
];

const bnCards: CardRecord[] = [
  {
    eyebrow: "ভিসা ও প্রবেশ নিয়ম",
    title: "টিকিট কেনার আগে ভিসা যাচাই করুন",
    description:
      "গন্তব্যে প্রবেশের নিয়ম সরকারি সূত্রে মিলিয়ে নিন। বাংলাদেশি পাসপোর্টের নির্দেশনাও দেখুন।",
    ctaLabel: "ভিসা গাইড দেখুন",
    href: "/bn/visa",
    image: {
      src: "/assets/images/home_visa_checklist-1200.webp",
      alt: "টেবিলে টিক দেওয়া ভ্রমণ চেকলিস্ট, কলম, নোটবুক ও এক কাপ চা।",
    },
  },
  {
    eyebrow: "আবেদন সহায়তা",
    title: "আবেদনের কাগজপত্রে সহায়তা নিন",
    description:
      "চাইলে বেসরকারি সেবা eVisas-এর সাহায্য নিতে পারেন। তাদের সেবার ফি সরকারি ফি থেকে আলাদা।",
    ctaLabel: "ভিসা সহায়তা বুঝে নিন",
    href: "/bn/visa-assistance",
    image: {
      src: "/assets/images/home_application_help-1200.webp",
      alt: "টেবিলে ভিসা আবেদনের নথির খাম খুলছেন দুই হাত।",
    },
  },
  {
    eyebrow: "ভ্রমণ বাজেট",
    title: "ভ্রমণের বাজেট সাজান",
    description:
      "আপনার পাওয়া দাম দিয়ে ফ্লাইট, হোটেল, খাবার ও যাতায়াতের খরচ আলাদা করে হিসাব করুন।",
    ctaLabel: "খরচের গাইড দেখুন",
    href: "/bn/costs",
    image: { src: "/assets/images/home_trip_budget-1200.webp", alt: "কাঠের টেবিলে ক্যালকুলেটর, নোটবুক ও কয়েন।" },
  },
  {
    eyebrow: "ফ্লাইট",
    title: "আপনার শহর থেকে ফ্লাইট তুলনা করুন",
    description:
      "বুক করার আগে এয়ারলাইনের ব্যাগেজের সীমা আর টিকিট বদলানোর শর্ত জেনে নিন।",
    ctaLabel: "ফ্লাইট খুঁজুন",
    href: "/bn/flights",
    image: { src: "/assets/images/home_flights_gate-1200.webp", alt: "বিমানবন্দরের জানালা দিয়ে দেখা গেটে দাঁড়ানো যাত্রীবাহী বিমান।" },
  },
];

const copy = {
  en: {
    eyebrow: "Start here",
    title: "Before you book: visa, costs and flights",
    intro: "Choose the guide or tool you need.",
    cards: enCards,
  },
  bn: {
    eyebrow: "এখান থেকে শুরু করুন",
    title: "বুকিংয়ের আগে: ভিসা, খরচ ও ফ্লাইট",
    intro: "আপনার দরকারি গাইড বা টুলটি বেছে নিন।",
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
  const revealRef = useCardReveal();
  return (
    <section
      ref={revealRef}
      aria-labelledby="home-start-here"
      data-home-editorial-cards=""
      className="ural-section w-full ural-section-py-sm"
    >
      <div className="space-y-3">
        <p className="border-l-[3px] border-brand-gold pl-3 text-xs font-semibold text-amber-800">{t.eyebrow}</p>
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
