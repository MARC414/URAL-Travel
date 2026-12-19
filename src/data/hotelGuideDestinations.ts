import { DESTINATION_HERO_IMAGES } from "./destinationHeroImages";

/** Existing hotel-area guides inherit the matching generated destination scene. */
export const HOTEL_GUIDE_DESTINATIONS: Readonly<Record<string, string>> = {
  "kathmandu-hotels": "nepal-guide",
  "bangkok-hotels": "thailand-guide",
  "kuala-lumpur-hotels": "malaysia-guide",
  "dubai-hotels": "dubai-guide",
  "singapore-hotels": "singapore-guide",
  "maldives-hotels": "maldives-guide",
  "tokyo-hotels": "japan-guide",
  "osaka-hotels": "japan-guide",
  "kyoto-hotels": "japan-guide",
  "shanghai-hotels": "china-guide",
  "beijing-hotels": "china-guide",
  "shenzhen-hotels": "china-guide",
  "zhuhai-hotels": "china-guide",
};

export const DESTINATION_HOTEL_GUIDES: Readonly<Record<string, string>> =
  Object.fromEntries(
    Object.entries(HOTEL_GUIDE_DESTINATIONS).map(([hotelId, destinationId]) => [destinationId, hotelId]),
  );

export function getHotelGuideDestinationImage(guideId: string) {
  // The generic Nepal destination artwork depicts Pokhara, not Kathmandu.
  // Use Kathmandu-inspired illustrative artwork for the Kathmandu guide.
  if (guideId === "kathmandu-hotels") return {
    src: "/assets/images/nepal_destination_1781544132297-1200.webp",
    altEn: "Illustration inspired by Kathmandu's Boudhanath Stupa",
    altBn: "কাঠমান্ডুর বৌদ্ধনাথ স্তূপ থেকে অনুপ্রাণিত চিত্র",
  };
  // The Fuji scene is not a city view: use an honestly labelled generic room for these cards.
  if (["tokyo-hotels", "osaka-hotels", "kyoto-hotels"].includes(guideId)) return {
    src: "/assets/images/hotel_guide_guest_room_20261101-1200.webp",
    altEn: "Illustrative hotel guest room",
    altBn: "হোটেল কক্ষের উদাহরণমূলক চিত্র",
  };
  // The China hero is a generic guest-room illustration, not a city view: keep the honest label.
  if (["shanghai-hotels", "beijing-hotels", "shenzhen-hotels", "zhuhai-hotels"].includes(guideId)) return {
    src: "/assets/images/hotel_guide_guest_room_20261101-1200.webp",
    altEn: "Illustrative hotel guest room",
    altBn: "হোটেল কক্ষের উদাহরণমূলক চিত্র",
  };
  const destinationId = HOTEL_GUIDE_DESTINATIONS[guideId];
  return destinationId ? DESTINATION_HERO_IMAGES[destinationId] : undefined;
}
