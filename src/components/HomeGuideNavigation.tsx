import React from "react";
import { ArrowRight, BookOpen, Calculator, MapPin, ShieldCheck } from "lucide-react";
import type { Language } from "../translations";
import { navigationHref } from "../utils/navigation";
import { resolvePartnerUrl } from "./AffiliatePartners";

const nativeLinks = [
  { path: "/uk", icon: BookOpen, en: "UK travel guides", bn: "যুক্তরাজ্য থেকে ভ্রমণের গাইড" },
  { path: "/bangladesh", icon: MapPin, en: "Bangladesh guides", bn: "বাংলাদেশ থেকে ভ্রমণের গাইড" },
  { path: "/tools", icon: Calculator, en: "Planning tools", bn: "ভ্রমণ পরিকল্পনার টুল" },
] as const;

const VISA_ASSISTANCE_PLACEMENT = "home-guide-visa-assistance";

export function HomeGuideNavigation({ lang }: { lang: Language }) {
  const visaUrl = resolvePartnerUrl("evisas");
  return (
    <nav
      id="hero-stats-bar"
      aria-label={lang === "bn" ? "ভ্রমণ গাইড ও পরিকল্পনার টুল" : "Travel guides and planning tools"}
      className="bg-brand-navy border-y border-brand-gold/20 px-4 py-4 sm:px-6 lg:px-8"
    >
      <ul className="mx-auto grid max-w-[1200px] grid-cols-2 gap-2.5 md:grid-cols-2 lg:grid-cols-4 md:gap-4">
        {nativeLinks.map(({ path, icon: Icon, ...labels }) => {
          const englishOnly = lang === "bn" && path === "/uk";
          return (
            <li key={path}>
              <a
                href={navigationHref(path, lang)}
                hrefLang={englishOnly ? "en" : undefined}
                className="flex h-full min-h-14 items-center gap-3 rounded-panel border border-white/20 bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-white hover:border-brand-gold/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold sm:text-base"
              >
                <Icon size={19} className="shrink-0 text-brand-gold-bright" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  {labels[lang]}
                  {englishOnly && <> <span className="block text-xs font-normal text-white/80">ইংরেজিতে</span></>}
                </span>
                <ArrowRight size={16} className="shrink-0 text-white/75" aria-hidden="true" />
              </a>
            </li>
          );
        })}
        {visaUrl && (
          <li>
            <a
              href={visaUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              data-affiliate-placement={VISA_ASSISTANCE_PLACEMENT}
              className="flex h-full min-h-14 items-center gap-3 rounded-panel border border-white/20 bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-white hover:border-brand-gold/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold sm:text-base"
            >
              <ShieldCheck size={19} className="shrink-0 text-brand-gold-bright" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                {lang === "bn" ? "ভিসা সহায়তা" : "Visa assistance"}
                <span className="block text-xs font-normal text-white/80">
                  {lang === "bn" ? "eVisas-এ খুলবে" : "Opens at eVisas"}
                </span>
              </span>
              <ArrowRight size={16} className="shrink-0 text-white/75" aria-hidden="true" />
            </a>
          </li>
        )}
      </ul>
      {visaUrl && (
        <p className="mx-auto mt-2 max-w-[1200px] text-xs leading-relaxed text-white/70">
          {lang === "bn"
            ? "ভিসা সহায়তা eVisas-এর মাধ্যমে দেওয়া হয়; URAL কমিশন পেতে পারে।"
            : "Visa assistance is provided by eVisas. URAL may earn a commission."}
        </p>
      )}
    </nav>
  );
}
