/**
 * One photograph per door page (strategy §4.5 "a photograph behind every door page").
 *
 * Shared by the React hero components and scripts/prerender.ts so the saved
 * HTML, the LCP preload and the hydrated page use the same file, alt text and
 * sizes. Every image is registered in src/utils/imageAssets.ts with all
 * 640/960/1200 AVIF + WebP derivatives.
 */
export interface DoorPageHero {
  src: string;
  altEn: string;
  altBn: string;
  /** Matches the rendered hero column/background width for the LCP preload. */
  sizes: string;
}

export const DOOR_PAGE_HEROES: Readonly<Record<"destinations" | "experiences" | "tools" | "costs", DoorPageHero>> = {
  destinations: {
    src: "/assets/images/ayutthaya_wat_phra_si_sanphet_chedis_1791427300000-1200.webp",
    altEn: "The chedis and ruins of Wat Phra Si Sanphet in Ayutthaya, Thailand",
    altBn: "থাইল্যান্ডের আয়ুত্থয়ার ওয়াট ফ্রা সি সানফেটের চেদি ও ধ্বংসাবশেষ",
    sizes: "(min-width: 1024px) 45vw, 100vw",
  },
  experiences: {
    src: "/assets/images/bangkok_wat_arun_chao_phraya_1790486821534-1200.webp",
    altEn: "Wat Arun beside the Chao Phraya River at sunset in Bangkok",
    altBn: "ব্যাংককের চাও ফ্রায়া নদীর ধারে সূর্যাস্তের সময় ওয়াট অরুণ",
    sizes: "100vw",
  },
  tools: {
    src: "/assets/images/home_trip_budget-1200.webp",
    altEn: "A calculator, notebook and coins on a wooden desk.",
    altBn: "কাঠের টেবিলে ক্যালকুলেটর, নোটবুক ও কয়েন।",
    sizes: "(min-width: 1024px) 45vw, 100vw",
  },
  costs: {
    src: "/assets/images/home_trip_budget-1200.webp",
    altEn: "A calculator, notebook and coins on a wooden desk.",
    altBn: "কাঠের টেবিলে ক্যালকুলেটর, নোটবুক ও কয়েন।",
    sizes: "(min-width: 1024px) 45vw, 100vw",
  },
};
