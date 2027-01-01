import { FlightRoute, HotelGuide, VisaGuide, DestinationGuide, TripCostData, BlogPost } from "./types";
import { flightEditorial } from "./data/flightEditorial";
import { SAUDI_VISA } from "./data/saudiVisaData";
import { SCHEDULED_BLOG_DATA } from "./data/scheduledBlogPosts.generated";

// Airport pairs and historical candidate carriers, not a current timetable.
const FLIGHT_ROUTE_BASES: Pick<FlightRoute, "id" | "from" | "to" | "country" | "airlines">[] = [
  { id: "dhaka-kathmandu", from: "Dhaka (DAC)", to: "Kathmandu (KTM)", country: "Nepal", airlines: ["Biman Bangladesh Airlines", "Himalaya Airlines"] },
  { id: "ktm-dhaka", from: "Kathmandu (KTM)", to: "Dhaka (DAC)", country: "Nepal", airlines: ["Biman Bangladesh Airlines", "Himalaya Airlines"] },
  { id: "dhaka-bangkok", from: "Dhaka (DAC)", to: "Bangkok (BKK / DMK)", country: "Thailand", airlines: ["Biman Bangladesh Airlines", "Thai Airways", "US-Bangla Airlines", "Thai Lion Air"] },
  { id: "dhaka-kuala-lumpur", from: "Dhaka (DAC)", to: "Kuala Lumpur (KUL)", country: "Malaysia", airlines: ["Malaysia Airlines", "Biman Bangladesh Airlines", "AirAsia", "US-Bangla Airlines", "Batik Air"] },
  { id: "dhaka-dubai", from: "Dhaka (DAC)", to: "Dubai (DXB)", country: "UAE", airlines: ["Emirates", "flydubai", "Biman Bangladesh Airlines", "US-Bangla Airlines"] },
  { id: "dhaka-singapore", from: "Dhaka (DAC)", to: "Singapore (SIN)", country: "Singapore", airlines: ["Biman Bangladesh Airlines", "Singapore Airlines", "US-Bangla Airlines"] },
  { id: "dhaka-maldives", from: "Dhaka (DAC)", to: "Malé (MLE)", country: "Maldives", airlines: ["US-Bangla Airlines", "SriLankan Airlines", "Maldivian", "Malaysia Airlines"] },
  { id: "dhaka-los-angeles", from: "Dhaka (DAC)", to: "Los Angeles (LAX)", country: "United States", airlines: ["Emirates", "Qatar Airways", "Etihad Airways", "Turkish Airlines", "Biman Bangladesh Airlines", "US-Bangla Airlines"] },
  { id: "dhaka-madinah", from: "Dhaka (DAC)", to: "Madinah (MED)", country: "Saudi Arabia", airlines: ["Saudia", "Biman Bangladesh Airlines", "Flynas", "Flyadeal"] },
  { id: "dhaka-islamabad", from: "Dhaka (DAC)", to: "Islamabad (ISB)", country: "Pakistan", airlines: ["Biman Bangladesh Airlines", "PIA", "Emirates", "Qatar Airways"] },
];

export const FLIGHTS_DATA: FlightRoute[] = FLIGHT_ROUTE_BASES.map((route) => {
  const editorial = flightEditorial(route, "en");
  if (!editorial) throw new Error(`Missing flight route editorial: ${route.id}`);
  return { ...route, ...editorial, schemaMarkup: { type: "", description: "", code: "" } };
});

export const HOTELS_DATA: HotelGuide[] = [
  {
    id: "kathmandu-hotels",
    city: "Kathmandu",
    country: "Nepal",
    description: "Compare Kathmandu neighborhoods by the places you plan to visit, preferred pace, transport and dining needs. Room availability and total cost vary by dates and booking terms, so check a live listing before deciding.",
    neighborhoods: [
      { name: "Thamel", description: "A central visitor district with restaurants, shops and trekking services nearby. It can suit an itinerary focused on visitor facilities; check the exact address and likely evening noise.", vibe: "Lively, visitor services, central" },
      { name: "Boudha", description: "An area around Boudhanath Stupa with a different pace from the central visitor district. Compare the route to your planned sights and the transport you will use.", vibe: "Quieter pace, cultural sites" },
      { name: "Lazimpat / Darbar Marg", description: "A more residential-feeling option north of the central visitor areas. Check travel time to your planned activities and whether nearby services fit your stay.", vibe: "Calmer base, dining options" },
    ],
    quickAnswer: "For Kathmandu, compare Thamel, Boudha and Lazimpat against your itinerary, preferred pace and transport needs. Hotel prices and availability change with dates, room type and occupancy; compare live totals and booking terms before choosing.",
    keyFacts: [
      { label: "Visitor-services area to compare", value: "Thamel" },
      { label: "Cultural-area option", value: "Boudha" },
      { label: "Before booking", value: "Check exact address, room terms and total" },
    ],
    faqs: [
      {
        question: "Which Kathmandu areas should I compare for a first visit?",
        answer: "Compare Thamel, Boudha and Lazimpat against your itinerary, pace and transport preferences. Check the property's exact address and recent listing details rather than treating one neighborhood as the best choice for every traveler.",
      },
      {
        question: "How should I compare Kathmandu hotel prices?",
        answer: "Use the same dates, nights, guest count and room type. Compare the final checkout total, included meals and taxes, payment schedule and cancellation terms; rates and availability can change between searches.",
      },
    ],
  },
  {
    id: "bangkok-hotels",
    city: "Bangkok",
    country: "Thailand",
    description: "Compare Bangkok areas by your trip focus, transport plan, preferred pace and the property's exact location. No neighborhood is the right fit for every itinerary, and live hotel totals vary by dates and room terms.",
    neighborhoods: [
      { name: "Pratunam", description: "A busy shopping-focused area. Check the distance from the property to the shops and transit you plan to use, and consider the surrounding activity level.", vibe: "Shopping, busy, central" },
      { name: "Sukhumvit (Asok / Nana)", description: "A large, active district with a mix of dining, nightlife and transit options. Check the exact station access and street noise for the property you are considering.", vibe: "Urban, dining, transit options" },
      { name: "Khao San Road", description: "A visitor area associated with nightlife and budget travel. Review recent noise and room-condition feedback before booking, especially for a family or early start.", vibe: "Social, nightlife, visitor-focused" },
    ],
    quickAnswer: "In Bangkok, compare Pratunam, Sukhumvit and Khao San Road based on shopping, transit, nightlife and noise preferences. Hotel availability and total cost depend on your dates, guests and room terms, so compare live listings on the same basis.",
    keyFacts: [
      { label: "Shopping-focused area to compare", value: "Pratunam" },
      { label: "Transit and dining options to compare", value: "Sukhumvit" },
      { label: "Before booking", value: "Check exact station access and noise" },
    ],
    faqs: [
      {
        question: "Which Bangkok neighborhood should I choose for my stay?",
        answer: "Compare the exact property location in Pratunam, Sukhumvit or Khao San Road against your activities, transit needs and preferred noise level. Check recent listing details and routes rather than relying on a neighborhood label alone.",
      },
      {
        question: "How do I compare Bangkok hotel listings?",
        answer: "Search the same dates, guest count, room type and cancellation conditions. Compare the checkout total after taxes and service charges, and confirm which meals and payment terms are included.",
      },
    ],
  },
  {
    id: "kuala-lumpur-hotels",
    city: "Kuala Lumpur",
    country: "Malaysia",
    description: "Compare Kuala Lumpur neighborhoods by sightseeing, shopping, transit and room needs. Check the individual property's address, current availability and complete booking terms before making a decision.",
    neighborhoods: [
      { name: "KLCC", description: "A central district around the Petronas Towers, with major city landmarks and shopping nearby. Compare the property's actual walking route and room configuration with your plans.", vibe: "Landmarks, shopping, central" },
      { name: "Bukit Bintang", description: "A busy shopping and dining district. Check the exact street, transit access and expected evening activity at the property.", vibe: "Shopping, dining, lively" },
      { name: "Chinatown / Petaling Street", description: "A historic visitor area with markets and cultural sites. Review room conditions, noise and transport routes for the exact stay you are considering.", vibe: "Historic, markets, visitor-focused" },
    ],
    quickAnswer: "For Kuala Lumpur, compare KLCC, Bukit Bintang and Chinatown by your itinerary, transit, dining and room needs. Rates vary with dates, occupancy and inclusions; compare current full totals and cancellation terms rather than relying on a static nightly figure.",
    keyFacts: [
      { label: "Landmarks and central access", value: "KLCC" },
      { label: "Shopping and dining", value: "Bukit Bintang" },
      { label: "Before booking", value: "Check room configuration and total" },
    ],
    faqs: [
      {
        question: "Which Kuala Lumpur area should I compare for a family stay?",
        answer: "Compare KLCC, Bukit Bintang and Chinatown against your planned activities, transport and room requirements. Confirm the exact bed setup, occupancy limits, included facilities and route to transit for each property.",
      },
      {
        question: "What should I compare when checking Kuala Lumpur hotel prices?",
        answer: "Use identical dates, guest counts and room types, then compare the full checkout amount, taxes, service charges, meals, payment timing and cancellation deadline. Verify any local tax or fee in the current booking breakdown.",
      },
    ],
  },
  {
    id: "dubai-hotels",
    city: "Dubai",
    country: "UAE",
    description: "Compare Dubai areas by the places you plan to visit, preferred setting and transport needs. Hotel totals and local charges depend on the property and dates; inspect the current price breakdown and booking conditions.",
    neighborhoods: [
      { name: "Deira / Al Rigga", description: "An older commercial district with traditional markets and city services. Check the property's route to the places on your itinerary and the transport available at your travel times.", vibe: "Markets, urban, practical base" },
      { name: "Downtown / Business Bay", description: "A central area near major landmarks and retail destinations. Compare location, expected travel routes and the total room terms with other areas.", vibe: "Landmarks, retail, central" },
      { name: "Dubai Marina / JBR", description: "A waterfront district with leisure and dining options. Confirm the exact distance to planned activities and whether the setting fits your trip.", vibe: "Waterfront, leisure, dining" },
    ],
    quickAnswer: "For Dubai, compare Deira, Downtown / Business Bay and Dubai Marina / JBR against your itinerary, setting and transport preferences. Check live availability and the complete price breakdown, including any local charges and cancellation terms, before booking.",
    keyFacts: [
      { label: "Traditional markets and city services", value: "Deira / Al Rigga" },
      { label: "Landmarks and retail", value: "Downtown / Business Bay" },
      { label: "Before booking", value: "Review local charges and payment terms" },
    ],
    faqs: [
      {
        question: "How do I choose between Deira, Downtown and Dubai Marina?",
        answer: "Compare each property's exact location with your itinerary, transit plan and preferred setting. Review recent listing information and route options; no single area is the best fit for every trip.",
      },
      {
        question: "Are local charges included in Dubai hotel prices?",
        answer: "The displayed breakdown depends on the property and booking channel. Check the current checkout total and itemized charges, and confirm whether anything is payable at the property before booking.",
      },
    ],
  },
  {
    id: "singapore-hotels",
    city: "Singapore",
    country: "Singapore",
    description: "Compare Singapore neighborhoods by transit access, planned activities, dining preferences and room needs. Rates and availability change by travel dates and property terms, so check a current listing before booking.",
    neighborhoods: [
      { name: "Little India / Serangoon Road", description: "A lively district with shops, dining and transit options. Check the exact station route, room size and surrounding activity for the property.", vibe: "Dining, shopping, transit options" },
      { name: "Bugis / Kampong Glam", description: "A central area with cultural sites, shops and dining. Compare the property's location and evening atmosphere with your itinerary.", vibe: "Cultural sites, dining, central" },
      { name: "Marina Bay / Civic District", description: "A waterfront and civic area near major city attractions. Check whether the location and room terms suit your trip priorities.", vibe: "Landmarks, waterfront, city access" },
    ],
    quickAnswer: "In Singapore, compare Little India / Serangoon Road, Bugis / Kampong Glam and Marina Bay / Civic District by transit, activities and room needs. Check current room availability, total price and cancellation conditions for your exact dates.",
    keyFacts: [
      { label: "Dining and shopping options", value: "Little India / Serangoon Road" },
      { label: "Cultural sites and central access", value: "Bugis / Kampong Glam" },
      { label: "Before booking", value: "Confirm room dimensions and transit route" },
    ],
    faqs: [
      {
        question: "Which Singapore neighborhoods should I compare?",
        answer: "Compare Little India / Serangoon Road, Bugis / Kampong Glam and Marina Bay / Civic District against your activities, transit and dining preferences. Confirm the exact hotel location and room details on the current listing.",
      },
      {
        question: "What should I check before booking a Singapore hotel?",
        answer: "Compare the same dates, guest count and room type, including the final checkout total, taxes and fees, payment timing, room dimensions and cancellation terms.",
      },
    ],
  },
  {
    id: "maldives-hotels",
    city: "Malé & Maafushi",
    country: "Maldives",
    description: "Compare accommodation on inhabited islands with private-island resorts by the type of stay, transfer arrangements, meal plan and activities you want. Confirm current availability and the full trip cost directly in the booking terms.",
    neighborhoods: [
      { name: "Maafushi Island", description: "An inhabited-island option with guesthouses and local services. Confirm transfer schedules, pickup details and any island-specific rules with the property before travel.", vibe: "Local-island stay, activities" },
      { name: "Hulhumalé", description: "An inhabited island near the international airport. Check the property's exact location, arrival transfer and suitability for your flight times.", vibe: "Airport-area base, local services" },
      { name: "Private resort islands", description: "Resort stays on separate islands may require a transfer arranged by the resort. Confirm transfer type, schedule, price and meal inclusions before paying.", vibe: "Resort stay, transfer planning" },
    ],
    quickAnswer: "For the Maldives, compare inhabited-island stays with private-island resorts by room terms, meals, activities and required transfers. Confirm transfer arrangements and all mandatory charges with the property; the room rate alone may not represent the full trip cost.",
    keyFacts: [
      { label: "Inhabited-island options", value: "Maafushi and Hulhumalé" },
      { label: "Resort-island planning", value: "Confirm required transfer with the property" },
      { label: "Before booking", value: "Compare room, meal and transfer inclusions" },
    ],
    faqs: [
      {
        question: "How should I compare local-island stays and private resorts in the Maldives?",
        answer: "Compare the room, meals, activities, transfer arrangements and cancellation terms together. Confirm how you will reach the property and whether transfers or other mandatory charges are included in the current checkout total.",
      },
      {
        question: "What should I confirm about a Maldives hotel transfer?",
        answer: "Ask the property for the current transfer type, schedule, pickup point, price and passenger requirements, and check how it aligns with your flight. Do not assume a transfer is included in the room rate.",
      },
    ],
  },
  {
    id: "tokyo-hotels",
    city: "Tokyo",
    country: "Japan",
    description: "Compare Tokyo neighborhoods by the places you plan to visit, preferred pace, transport and dining needs. Room availability and total cost vary by dates and booking terms, so check a live listing before deciding.",
    neighborhoods: [
      { name: "Shinjuku", description: "A massive transport and entertainment hub with the world's busiest station. Suits an itinerary that values rail access, observation decks and late-night options; check the exact property exit and walking route.", vibe: "Rail hub, nightlife, observation decks" },
      { name: "Shibuya / Harajuku", description: "A youth-culture and shopping corridor with major rail interchanges. Compare the property's station access, street noise and proximity to the sights on your list.", vibe: "Shopping, youth culture, transit crossroads" },
      { name: "Ginza / Tokyo Station", description: "An upscale retail and business district with direct Shinkansen access. Fits a plan that prioritises department stores, fine dining and bullet-train departures; verify the room configuration and total price.", vibe: "Upscale shopping, Shinkansen access, central" },
      { name: "Asakusa / Ueno", description: "A cultural area around Senso-ji and Ueno Park museums. Check the property's route to the subway lines you will use and the evening atmosphere around the temple precinct.", vibe: "Temples, museums, cultural pace" },
    ],
    quickAnswer: "For Tokyo, compare Shinjuku, Shibuya/Harajuku, Ginza/Tokyo Station and Asakusa/Ueno against your itinerary, rail needs and preferred pace. Hotel prices and availability change with dates, room type and occupancy; compare live totals and booking terms before choosing.",
    keyFacts: [
      { label: "Rail hub and nightlife", value: "Shinjuku" },
      { label: "Shopping and youth culture", value: "Shibuya / Harajuku" },
      { label: "Shinkansen access and upscale retail", value: "Ginza / Tokyo Station" },
      { label: "Temples and museums", value: "Asakusa / Ueno" },
      { label: "Before booking", value: "Check exact station exit, room terms and total" },
    ],
    faqs: [
      {
        question: "Which Tokyo neighborhood should I choose for a first visit?",
        answer: "Compare Shinjuku, Shibuya/Harajuku, Ginza/Tokyo Station and Asakusa/Ueno against your planned activities, rail lines and preferred evening atmosphere. Confirm the exact property location and recent listing details rather than relying on a neighborhood label alone.",
      },
      {
        question: "How do I compare Tokyo hotel prices?",
        answer: "Search the same dates, guest count, room type and cancellation conditions. Compare the checkout total after taxes and service charges, and confirm which meals and payment terms are included.",
      },
      {
        question: "Is it better to stay near a JR Yamanote Line station?",
        answer: "The Yamanote Line loops central Tokyo and connects most major districts. Staying near a Yamanote station simplifies cross-city travel, but also compare Tokyo Metro access for your specific itinerary; some areas are better served by subway.",
      },
    ],
  },
  {
    id: "osaka-hotels",
    city: "Osaka",
    country: "Japan",
    description: "Compare Osaka neighborhoods by the places you plan to visit, preferred pace, transport and dining needs. Room availability and total cost vary by dates and booking terms, so check a live listing before deciding.",
    neighborhoods: [
      { name: "Namba / Dotonbori", description: "A lively canal-side entertainment and food district with major subway interchanges. Suits a plan focused on street food, nightlife and easy Kansai Airport access; check the exact property address and likely evening noise.", vibe: "Food streets, nightlife, airport rail link" },
      { name: "Umeda / Osaka Station", description: "A major commercial and transport hub with department stores and rail connections to Shin-Osaka for the Shinkansen. Fits an itinerary that values shopping, day-trip departures and the Midosuji subway spine; verify the room configuration and total price.", vibe: "Shopping, rail connections, transit hub" },
      { name: "Tennoji / Abeno", description: "A southern gateway with Abeno Harukas tower, Tennoji Park and zoo. Compare the property's route to your planned sights and the transport you will use for day trips.", vibe: "Observation tower, park, southern access" },
    ],
    quickAnswer: "For Osaka, compare Namba/Dotonbori, Umeda/Osaka Station and Tennoji/Abeno against your itinerary, rail needs and food preferences. Hotel prices and availability change with dates, room type and occupancy; compare live totals and booking terms before choosing.",
    keyFacts: [
      { label: "Food streets and airport rail", value: "Namba / Dotonbori" },
      { label: "Shopping and rail hub", value: "Umeda / Osaka Station" },
      { label: "Southern gateway with tower and park", value: "Tennoji / Abeno" },
      { label: "Before booking", value: "Check exact station access, room terms and total" },
    ],
    faqs: [
      {
        question: "Which Osaka area is best for food and nightlife?",
        answer: "Namba and Dotonbori are the classic choices for street food, izakaya and evening atmosphere. Check the property's exact address for noise and walking distance to the canal area you want.",
      },
      {
        question: "Should I stay in Umeda or Namba for day trips?",
        answer: "Umeda (Osaka Station) has JR Kobe and Kyoto lines for day trips; change at Shin-Osaka for the Shinkansen. Namba has the Nankai Airport Express for Kansai Airport and the Kintetsu Line for Nara. Choose based on your primary day-trip direction.",
      },
    ],
  },
  {
    id: "kyoto-hotels",
    city: "Kyoto",
    country: "Japan",
    description: "Compare Kyoto neighborhoods by the temples, gardens and districts you plan to visit, preferred pace, transport and dining needs. Room availability and total cost vary by dates and booking terms, so check a live listing before deciding.",
    neighborhoods: [
      { name: "Gion / Higashiyama", description: "A historic preservation district with temples, teahouses and the Kamo River. Suits a plan focused on early-morning temple visits and evening walks; check the property's bus route to Kyoto Station and the exact street atmosphere.", vibe: "Temples, teahouses, historic pace" },
      { name: "Kawaramachi / Shijo", description: "A central shopping and dining corridor with Hankyu and Keihan railway termini. Fits an itinerary that values department stores, Nishiki Market and quick subway access; verify the room configuration and total price.", vibe: "Shopping, market, rail termini" },
      { name: "Kyoto Station / Central", description: "A modern transport hub with the Shinkansen, JR lines, subway and a major bus terminal. Suits a plan with frequent day trips or a late arrival; check the property's walking distance to the station concourse.", vibe: "Shinkansen hub, bus terminal, day-trip base" },
    ],
    quickAnswer: "For Kyoto, compare Gion/Higashiyama, Kawaramachi/Shijo and Kyoto Station/Central against your temple itinerary, rail needs and preferred evening pace. Hotel prices and availability change with dates, room type and occupancy; compare live totals and booking terms before choosing.",
    keyFacts: [
      { label: "Historic temples and teahouses", value: "Gion / Higashiyama" },
      { label: "Shopping, market and rail termini", value: "Kawaramachi / Shijo" },
      { label: "Shinkansen and day-trip hub", value: "Kyoto Station / Central" },
      { label: "Before booking", value: "Check bus route to station, room terms and total" },
    ],
    faqs: [
      {
        question: "Should I stay near Kyoto Station or in Gion for temple visits?",
        answer: "Gion and southern Higashiyama offer convenient access to Yasaka Shrine and Kiyomizu-dera; the Philosopher's Path is farther north. Kyoto Station is better if you have day trips (Nara, Osaka, Arashiyama) or a late Shinkansen arrival. Check current bus routes and allow extra time for traffic.",
      },
      {
        question: "How do I get around Kyoto from my hotel?",
        answer: "Kyoto has city buses, two subway lines and other railways; not all temples are close to the subway. Compare current pass prices against the routes you plan to use. Taxis are available but can be slow in peak tourist seasons; confirm the route with the driver.",
      },
    ],
  },
  {
    id: "shanghai-hotels",
    city: "Shanghai",
    country: "China",
    description: "Compare Shanghai neighborhoods by the places you plan to visit, preferred pace, transport and dining needs. Room availability and total cost vary by dates and booking terms, so check a live listing before deciding.",
    neighborhoods: [
      { name: "The Bund / Yu Garden", description: "The waterfront and the old city side, near the People's Square metro hub. Suits a plan built on the Bund promenade, Yu Garden and classic streets; check the property's metro access and the evening crowds.", vibe: "Waterfront, old town, metro hub" },
      { name: "Xintiandi / North Sichuan Road", description: "A compact walkable district of restored shikumen lanes, shops and dining next to the North Sichuan Road metro line. Fits a plan that values food and the arts scene on foot; verify the exact building and room terms.", vibe: "Shikumen lanes, dining, walkable" },
      { name: "Hongqiao / NECC", description: "The western rail and exhibition quarter around Hongqiao hub. Best for a schedule that needs fast access to the high-speed rail line or the exhibition centre; compare the property's transfer time to central districts.", vibe: "Rail hub, exhibitions, business" },
      { name: "Qiantan / Downtown", description: "A quieter riverside area north of the old Bund core, close to the metro and a calmer walk to the waterfront. Compare the property's route to your sights and the metro lines you will use.", vibe: "Riverside, metro access, calmer" },
      { name: "Chuansha / Pudong", description: "The newer eastern riverside quarter across the Huangpu from the old Bund. Fits a plan that wants the modern skyline closer and a quieter base; check the bridge or metro crossing to central Shanghai.", vibe: "Modern riverside, newer, quieter" },
    ],
    quickAnswer: "For Shanghai, compare The Bund/Yu Garden, Xintiandi/North Sichuan Road, Hongqiao/NECC, Qiantan/Downtown and Chuansha/Pudong against your itinerary, metro needs and preferred pace. Hotel prices and availability change with dates, room type and occupancy; compare live totals and booking terms before choosing.",
    keyFacts: [
      { label: "Old town and waterfront", value: "The Bund / Yu Garden" },
      { label: "Walkable dining and arts", value: "Xintiandi / North Sichuan Road" },
      { label: "Rail hub and exhibitions", value: "Hongqiao / NECC" },
      { label: "Riverside metro base", value: "Qiantan / Downtown" },
      { label: "Before booking", value: "Check metro access, room terms and total" },
    ],
    faqs: [
      {
        question: "Which Shanghai area should a first-time visitor stay in?",
        answer: "The Bund/Yu Garden and Xintiandi give the strongest mix of landmarks, dining and metro access for a first visit. Hongqiao suits a schedule built around the high-speed rail line or exhibitions. Confirm the exact property location and current listing details rather than relying on an area label alone.",
      },
      {
        question: "Is the Shanghai metro easy to use from a hotel?",
        answer: "Shanghai has an extensive metro network; most major districts are on a line or two. Compare the property's nearest station and the lines your plan needs, and check current fares and transfer times before booking.",
      },
    ],
  },
  {
    id: "beijing-hotels",
    city: "Beijing",
    country: "China",
    description: "Compare Beijing neighborhoods by the places you plan to visit, preferred pace, transport and dining needs. Room availability and total cost vary by dates and booking terms, so check a live listing before deciding.",
    neighborhoods: [
      { name: "Qianmen / Tiananmen", description: "The classic old-centre quarter around Qianmen Street and Tiananmen Square. Suits a plan built on the Forbidden City, the Square and the shopping streets; check the property's metro access and evening pedestrian zones.", vibe: "Old centre, Forbidden City, metro hub" },
      { name: "Wangfujing / City Center", description: "A busy shopping and food corridor near the city-centre metro. Fits a plan that wants shopping, street food and transit connections close together; verify the exact property and noise.", vibe: "Shopping, food, transit" },
      { name: "Dongzhimen / East 4th Ring", description: "A quieter north-east base near Dongzhimen and the airport-metro line. Best for a schedule that values space and easy airport access over a walk to the old centre; compare the transfer time to your sights.", vibe: "Quieter, airport metro, space" },
      { name: "Daxing / South", description: "A south-west base closer to Daxing airport and the newer southern districts. Fits a plan built around that airport or the south of the city; check the property's route to the metro and the old centre.", vibe: "South, airport access, newer" },
    ],
    quickAnswer: "For Beijing, compare Qianmen/Tiananmen, Wangfujing/City Center, Dongzhimen/East 4th Ring and Daxing/South against your itinerary, metro needs and preferred pace. Hotel prices and availability change with dates, room type and occupancy; compare live totals and booking terms before choosing.",
    keyFacts: [
      { label: "Old centre and Forbidden City", value: "Qianmen / Tiananmen" },
      { label: "Shopping, food and transit", value: "Wangfujing / City Center" },
      { label: "Quieter airport-metro base", value: "Dongzhimen / East 4th Ring" },
      { label: "Southern airport access", value: "Daxing / South" },
      { label: "Before booking", value: "Check metro access, room terms and total" },
    ],
    faqs: [
      {
        question: "Which Beijing area should a first-time visitor stay in?",
        answer: "Qianmen/Tiananmen and Wangfujing/City Center put the core sights and shopping on foot for a first visit. Dongzhimen suits a schedule that needs easy airport access and more space; Daxing fits a plan built around that southern airport. Confirm the exact property location and current listing details.",
      },
      {
        question: "How do I compare Beijing hotel areas with two airports?",
        answer: "Beijing has two main airports (Capital to the north-east and Daxing to the south-west). Match the property to the airport you are using and the metro or airport-rail line you will take, then compare the door-to-door time to your first sight or meeting.",
      },
    ],
  },
  {
    id: "shenzhen-hotels",
    city: "Shenzhen",
    country: "China",
    description: "Compare Shenzhen neighborhoods by the places you plan to visit, preferred pace, transport and dining needs. Room availability and total cost vary by dates and booking terms, so check a live listing before deciding.",
    neighborhoods: [
      { name: "Nanshan / Qianhai", description: "The western tech and financial district around the Qianhai free-trade zone and Shenzhen Bay. Suits a plan built on the metro, the coastal promenade and the Hong Kong ferry; check the property's transfer to the border crossing.", vibe: "Tech hub, bay views, metro, HK link" },
      { name: "Futian / CBD", description: "The central business district around the Convention Centre and the high-speed rail station. Best for a schedule needing the rail link to Hong Kong or the metro network; compare the property's distance to the sights you want.", vibe: "CBD, high-speed rail, metro, skyline" },
      { name: "Bao'an / Airport", description: "The north-west district around Shenzhen Bao'an International Airport. Fits a plan built around an early or late flight; verify the hotel's shuttle and metro access to the city.", vibe: "Airport, shuttle, metro, quiet" },
      { name: "OCT / East", description: "The eastern creative and theme-park district around OCT and the metro line. Suits a plan that wants family attractions and a calmer base; check the property's walkable radius and metro transfer.", vibe: "Theme parks, metro, family, calmer" },
    ],
    quickAnswer: "For Shenzhen, compare Nanshan/Qianhai, Futian/CBD, Bao'an/Airport and OCT against your itinerary, metro needs and preferred pace. Hotel prices and availability change with dates, room type and occupancy; compare live totals and booking terms before choosing.",
    keyFacts: [
      { label: "Tech hub, bay and HK link", value: "Nanshan / Qianhai" },
      { label: "CBD, high-speed rail and metro", value: "Futian / CBD" },
      { label: "Airport base with shuttle", value: "Bao'an / Airport" },
      { label: "Family attractions and metro", value: "OCT / East" },
      { label: "Before booking", value: "Check metro access, room terms and total" },
    ],
    faqs: [
      {
        question: "Which Shenzhen area should a first-time visitor stay in?",
        answer: "Futian/CBD gives the strongest mix of metro, the high-speed rail to Hong Kong and city-centre access. Nanshan/Qianhai suits a plan built on the bay promenade and the tech hub. Bao'an fits a schedule built around the airport. Confirm the exact property location and current listing details.",
      },
      {
        question: "How do I use the metro from my Shenzhen hotel to Hong Kong?",
        answer: "Futian station connects to the high-speed rail line to Hong Kong West Kowloon. Nanshan and OCT metro lines connect to the Luohu and Shenzhen Bay border crossings. Check the hotel's nearest station and the line you need before booking.",
      },
    ],
  },
  {
    id: "zhuhai-hotels",
    city: "Zhuhai",
    country: "China",
    description: "Compare Zhuhai neighborhoods by the places you plan to visit, preferred pace, transport and dining needs. Room availability and total cost vary by dates and booking terms, so check a live listing before deciding.",
    neighborhoods: [
      { name: "Hengqin / Macau border", description: "The new island district around the Hengqin campus, the Chimelong parks and the Macau Lotus Bridge border crossing. Suits a plan that combines Macau day trips, the Chimelong resort and the coastal promenade; check the property's shuttle and border-crossing time.", vibe: "Macau link, Chimelong, coastal, shuttle" },
      { name: "Xiangzhou / City centre", description: "The central district around the Zhuhai high-speed rail station, the ferry terminal and the shopping streets. Best for a plan that uses the rail link to Guangzhou or the ferry to Shenzhen; compare the property's walkable radius.", vibe: "Rail hub, ferry, shopping, walkable" },
      { name: "Jida / Coastal", description: "The eastern coastal strip along Lovers' Road and the beaches. Fits a plan that values the sea view and a slower pace over metro density; verify the property's transport to the rail station.", vibe: "Coastal, beaches, promenade, slower" },
    ],
    quickAnswer: "For Zhuhai, compare Hengqin/Macau border, Xiangzhou/City centre and Jida/Coastal against your itinerary, transport needs and preferred pace. Hotel prices and availability change with dates, room type and occupancy; compare live totals and booking terms before choosing.",
    keyFacts: [
      { label: "Macau border and Chimelong", value: "Hengqin / Macau border" },
      { label: "Rail hub, ferry and shopping", value: "Xiangzhou / City centre" },
      { label: "Coastal promenade and beaches", value: "Jida / Coastal" },
      { label: "Before booking", value: "Check transport access, room terms and total" },
    ],
    faqs: [
      {
        question: "Which Zhuhai area should a first-time visitor stay in?",
        answer: "Hengqin suits a plan that combines Macau day trips (Lotus Bridge walk) and the Chimelong resort. Xiangzhou/City centre gives the rail link to Guangzhou and the ferry to Shenzhen. Jida is the coastal promenade choice for a slower pace. Confirm the exact property and current listing details.",
      },
      {
        question: "How do I cross to Macau from my Zhuhai hotel?",
        answer: "Hengqin hotels are a short shuttle ride to the Lotus Bridge border checkpoint into Macau. Xiangzhou hotels reach Macau via the Gongbei checkpoint (taxi or bus) or the Hengqin metro. Jida hotels need a taxi or bus to either checkpoint. Check current queue times before crossing.",
      },
    ],
  }
];

export const VISA_DATA: VisaGuide[] = [
  {
    id: "nepal-visa",
    country: "Nepal",
    requirementType: "Visa On Arrival",
    costBdt: "Free for the first entry of each calendar year (SAARC gratis visa)",
    processingTime: "Instant, on arrival at Tribhuvan International Airport or major land borders",
    documentChecklist: [
      {
        category: "Required at the Airport / Border",
        items: [
          "Passport valid for at least 6 months from your travel date",
          "One recent passport-size photo (white background)",
          "Printed or digital copy of the online Nepal Tourist Visa arrival form (recommended, but can also be filled at the kiosk on arrival)",
          "Confirmed return flight ticket",
          "Hotel booking confirmation for your stay in Nepal"
        ]
      }
    ],
    stepByStep: [
      "Optionally fill out the online Nepal Tourist Visa arrival form a few days before your flight to save time - it's not mandatory, as kiosks at the airport let you complete it on arrival.",
      "On landing at Tribhuvan International Airport (KTM), use the self-service kiosks to scan your passport and print your arrival form receipt if you haven't already.",
      "Go to the visa counter and join the line for SAARC nationals. Hand over your passport, photo, and printed form.",
      "If this is your first entry to Nepal in the current calendar year (1 January - 31 December), the 30-day tourist visa is issued free of charge. If it's a repeat visit this year, pay the standard fee in cash (USD preferred): USD 30 for 15 days, USD 50 for 30 days, or USD 125 for 90 days.",
      "Proceed to immigration for passport stamping, then collect your luggage and exit to the arrivals hall."
    ],
    quickAnswer: "Bangladeshi citizens get a free 30-day Visa on Arrival at Tribhuvan International Airport for their first entry of each calendar year, under Nepal's SAARC gratis visa policy. A second visit in the same calendar year, or a longer stay, requires the standard fee: USD 30 for 15 days, USD 50 for 30 days, or USD 125 for 90 days, payable in cash on arrival. The 'visa year' resets every 1 January regardless of when your first trip happened.",
    keyFacts: [
      { label: "Visa Type", value: "Visa on Arrival (Tourist)" },
      { label: "Cost for 1st Entry/Year", value: "Free (SAARC Gratis)" },
      { label: "Repeat Visit Fee (Same Year)", value: "USD 30 (15d) / USD 50 (30d)" },
      { label: "Visa Year Cycle", value: "Resets every 1 January" }
    ],
    faqs: [
      {
        question: "Is the Nepal visa really free for Bangladeshi citizens?",
        answer: "Yes, but with one condition: it's free only for your first entry into Nepal within a calendar year (1 January - 31 December), under the SAARC gratis visa policy. The free visa is for up to 30 days. A second trip in the same year, or a longer stay, requires the standard visa fee."
      },
      {
        question: "What happens if it's my second trip to Nepal in the same year?",
        answer: "You'll pay the standard Visa on Arrival fee in cash at the payment counter: USD 30 for 15 days, USD 50 for 30 days, or USD 125 for 90 days. Nepali Rupees and Bangladeshi Taka are not accepted at the visa counter - bring US Dollars."
      },
      {
        question: "Can Bangladeshi travelers enter Nepal by land border instead of flying?",
        answer: "Yes. The same Visa on Arrival policy, including the free first-entry-of-the-year benefit for SAARC nationals, applies at major land border crossings such as Kakarbhitta and Birgunj, not only at Tribhuvan International Airport."
      },
      {
        question: "Do children traveling from Bangladesh need their own Nepal visa?",
        answer: "Yes, every traveler needs their own passport and visa entry, but children under 10 years old receive a free visa regardless of nationality or how many times they've visited that year."
      },
      {
        question: "Do I need to apply for a Nepal e-Visa before flying from Dhaka?",
        answer: "No. Nepal does not require Bangladeshi tourists to obtain an e-Visa or any approval before travel - the Visa on Arrival process at the airport or border is the standard route. Filling the online arrival form in advance is optional and only saves a few minutes on arrival."
      },
      {
        question: "How long can I stay in Nepal on the free visa?",
        answer: "The free first-entry-of-the-year visa is valid for up to 30 days. If you want to stay longer, you can extend your visa at the Department of Immigration offices in Kathmandu or Pokhara before it expires, for an additional fee."
      },
      {
        question: "Can a Bangladeshi citizen apply for a Nepal tourist visa extension while inside Nepal?",
        answer: "Yes, Bangladeshi citizens can easily extend their tourist visa while inside the country by visiting the Department of Immigration office in Kathmandu or Pokhara. The visa can be extended for a minimum of 15 days, with a standard fee of USD 45 for that period, plus an additional USD 3 per day for any extra days beyond that. You must submit your passport, a digital photograph, and complete the extension form online before visiting the immigration office. It is highly recommended to start this process at least a week before your initial 30-day visa expires."
      },
      {
        question: "What are the penalties if a Bangladeshi passport holder overstays their visa in Nepal?",
        answer: "Overstaying your visa in Nepal is a serious offense that can lead to heavy fines, travel delays, or detention. Under current immigration regulations, you will be charged a standard overstay fee of USD 5 per day plus a visa extension fee of USD 3 per day at the Department of Immigration during exit clearance. For longer overstays or failures to reconcile fees, you might be barred from departing until your case is resolved or faced with a multi-year ban from entering the country. Always ensure your visa is legally extended or leave Nepal before your permitted duration expires to avoid these strict penalties."
      }
    ],
    schemaMarkup: {
      type: "GovernmentService + FAQPage",
      description: "Nepal Visa on Arrival for Bangladeshi citizens (SAARC gratis policy)",
      code: `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "GovernmentService",
      "name": "Nepal Visa on Arrival for Bangladeshi Citizens",
      "serviceType": "Tourist Visa",
      "provider": {
        "@type": "GovernmentOrganization",
        "name": "Department of Immigration, Nepal"
      },
      "areaServed": "Bangladesh",
      "audience": {
        "@type": "Audience",
        "audienceType": "Bangladeshi passport holders"
      }
    },
    {
      "@type": "HowTo",
      "name": "How to get a Nepal visa as a Bangladeshi citizen",
      "description": "Bangladeshi citizens get a free 30-day Visa on Arrival at Tribhuvan International Airport for their first entry of each calendar year, under Nepal's SAARC gratis visa policy. A second visit in the same calendar year, or a longer stay, requires the standard fee: USD 30 for 15 days, USD 50 for 30 days, or USD 125 for 90 days, payable in cash on arrival. The 'visa year' resets every 1 January regardless of when your first trip happened.",
      "totalTime": "PT1H",
      "estimatedCost": {
        "@type": "MonetaryAmount",
        "currency": "BDT",
        "value": "0"
      },
      "step": [
        {
          "@type": "HowToStep",
          "text": "Optionally fill out the online Nepal Tourist Visa arrival form a few days before your flight to save time - it's not mandatory, as kiosks at the airport let you complete it on arrival."
        },
        {
          "@type": "HowToStep",
          "text": "On landing at Tribhuvan International Airport (KTM), use the self-service kiosks to scan your passport and print your arrival form receipt if you haven't already."
        },
        {
          "@type": "HowToStep",
          "text": "Go to the visa counter and join the line for SAARC nationals. Hand over your passport, photo, and printed form."
        },
        {
          "@type": "HowToStep",
          "text": "If this is your first entry to Nepal in the current calendar year (1 January - 31 December), the 30-day tourist visa is issued free of charge. If it's a repeat visit this year, pay the standard fee in cash (USD preferred): USD 30 for 15 days, USD 50 for 30 days, or USD 125 for 90 days."
        },
        {
          "@type": "HowToStep",
          "text": "Proceed to immigration for passport stamping, then collect your luggage and exit to the arrivals hall."
        }
      ]
    }
  ]
}`
    }
  },
  {
    id: "thailand-visa",
    country: "Thailand",
    requirementType: "e-Visa",
    costBdt: "Government Tourist e-Visa fee: confirm the current amount in the official portal/Embassy schedule. Bank or payment-provider charges are separate. Optional agency service fees are separate and vary by provider; request an itemized quote before paying.",
    processingTime: "Varies by application; check the live portal and Embassy notices. No decision time is guaranteed.",
    documentChecklist: [
      {
        category: "Core Documents (Uploaded Online via thaievisa.go.th)",
        items: [
          "Passport valid for at least 6 months with 2 blank pages (clear colour scan)",
          "Digital photo, 35mm x 45mm, white background, taken within the last 6 months",
          "Confirmed return flight ticket (Dhaka - Bangkok - Dhaka)",
          "Hotel booking confirmation for the full stay",
          "Financial evidence requested by the current Dhaka mission checklist in the e-Visa portal. The general Thai Tourist Visa page lists at least THB 20,000 (for example, recent bank statements or sponsorship); the Dhaka Embassy TR checklist updated November 30, 2022 lists BDT 60,000 per person or BDT 120,000 per family, six-month statements, and a solvency certificate. Confirm which current requirement applies before applying.",
          "Any bank solvency, sponsor, family-relationship, or additional evidence requested by the current portal checklist"
        ]
      },
      {
        category: "Occupational Proof (Dhaka Jurisdiction Requirements)",
        items: [
          "For Employees: No Objection Certificate (NOC) from employer and office ID/visiting card",
          "For Business Owners: Trade License (notarized, with English translation) and company pad letter",
          "For Students: Valid student ID and a bonafide certificate from the institution",
          "For Spouses travelling together: Marriage certificate (notarized if names differ across passports)"
        ]
      }
    ],
    stepByStep: [
      "Create an account on Thailand's official e-Visa portal (thaievisa.go.th) and select the Dhaka jurisdiction for your application.",
      "Choose 'Tourist Visa (TR)', then enter your travel dates, passport details, and accommodation information exactly as they appear on your booking confirmations.",
      "Upload clear digital scans of the passport bio-page, a recent photo, return flight ticket, accommodation evidence, the financial documents requested by the current Dhaka mission checklist, and the relevant occupational documents for your category.",
      "Follow the payment instructions and amount shown for your Dhaka application in the official e-Visa portal and the Embassy's current fee notice. Keep the government visa fee separate from any bank/payment processing charge; optional agency assistance is a third, provider-set cost. Confirm each amount and any agency quote before paying.",
"Track your application status by email or on the portal. Decision times vary by application and are not guaranteed; monitor messages and follow any additional-document request. Once approved, download the notice and follow live Dhaka mission instructions for presenting it at check-in and to Thai immigration."
    ],
    quickAnswer: "Bangladeshi passport holders should obtain an advance Tourist e-Visa through Thailand's official portal (thaievisa.go.th). The Dhaka Embassy's public TR checklist, last updated November 30, 2022, lists six-month bank statements and BDT 60,000 per person or BDT 120,000 per family; current portal prompts may differ, so confirm the applicable Dhaka requirement. The government visa fee, bank/payment charges, and optional agency fee are separate—check the live amount and an itemized provider quote before paying. Approval and processing time are not guaranteed.",
    keyFacts: [
      { label: "Visa Route", value: "Official e-Visa Portal (thaievisa.go.th)" },
      { label: "Visa on Arrival Eligible?", value: "No - advance visa required" },
      { label: "Visa Validity / Stay", value: "60 days (Tourist Visa - TR)" },
      { label: "Processing Time", value: "Varies by application; no decision time is guaranteed" }
    ],
    faqs: [
      {
        question: "Can Bangladeshi passport holders get a visa on arrival in Thailand?",
        answer: "No. Bangladeshi citizens must obtain an advance Tourist e-Visa through Thailand's official portal (thaievisa.go.th). Follow the current Dhaka mission checklist and any additional instructions shown in your application."
      },
      {
        question: "Is the Thailand e-Visa for Bangladeshi citizens new?",
        answer: "Yes. The Royal Thai Embassy in Dhaka introduced e-Visa access for Bangladeshi applicants starting January 2025, allowing most applicants to apply fully online via thaievisa.go.th instead of submitting a physical passport at a visa centre."
      },
      {
        question: "How much bank balance do I need for a Thailand visa from Bangladesh?",
        answer: "Requirements can differ between the general e-Visa page and the Dhaka mission checklist. The Embassy Dhaka TR checklist, last updated November 30, 2022, lists BDT 60,000 per person or BDT 120,000 per family with six-month bank statements and a solvency certificate; the general Thai Tourist Visa page lists THB 20,000 financial evidence. Confirm the current Dhaka-specific prompt in the live portal before applying; the dated checklist may have changed."
      },
      {
        question: "How long can I stay in Thailand on a Tourist Visa (TR)?",
        answer: "The standard Tourist Visa allows a stay of up to 60 days from your date of entry. It can usually be extended once for an additional 30 days at a local Thai immigration office, subject to current immigration rules."
      },
      {
        question: "Do I need to submit my passport in person for a Thailand visa from Bangladesh?",
        answer: "The current application is submitted through thaievisa.go.th. Follow the live portal if the Dhaka mission requests additional documents or any in-person action; older offline instructions may not apply."
      },
      {
        question: "Is one Thailand visa valid for Bangkok, Phuket, and Chiang Mai?",
        answer: "Yes. A single Thailand Tourist Visa (TR) or e-Visa is valid for entry and travel anywhere within Thailand, including Bangkok, Phuket, Chiang Mai, and Pattaya - no separate visas are needed for different cities."
      },
      {
        question: "What is the Thai visa fee for Bangladeshi applicants?",
        answer: "The government e-Visa fee is set by the Thai mission and is paid on the official portal; bank or payment-provider charges and any optional agency service fee are separate. Confirm the current amount in the official portal or Embassy schedule before paying — this page does not publish a fixed figure."
      },
    ],
    schemaMarkup: {
      type: "GovernmentService + FAQPage",
      description: "Thailand e-Visa process for Bangladeshi citizens (updated post-Jan 2025)",
      code: `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "GovernmentService",
      "name": "Thailand Tourist Visa (TR) e-Visa for Bangladeshi Citizens",
      "serviceType": "Tourist Visa",
      "provider": {
        "@type": "GovernmentOrganization",
        "name": "Royal Thai Embassy, Dhaka"
      },
      "areaServed": "Bangladesh",
      "audience": {
        "@type": "Audience",
        "audienceType": "Bangladeshi passport holders"
      }
    },
    {
      "@type": "HowTo",
      "name": "How to get a Thailand visa as a Bangladeshi citizen",
      "description": "Bangladeshi passport holders should apply in advance through Thailand's official e-Visa portal (thaievisa.go.th); approval and processing time are not guaranteed. The Tourist Visa (TR) permits a stay according to the approved e-Visa. Government visa fees, bank/payment processing charges, and optional agency service fees are separate; confirm current amounts in the live portal, Embassy schedule, and any provider quote.",
      "step": [
        {
          "@type": "HowToStep",
          "text": "Create an account on Thailand's official e-Visa portal (thaievisa.go.th) and select the Dhaka jurisdiction for your application."
        },
        {
          "@type": "HowToStep",
          "text": "Choose 'Tourist Visa (TR)', then enter your travel dates, passport details, and accommodation information exactly as they appear on your booking confirmations."
        },
        {
          "@type": "HowToStep",
          "text": "Upload clear digital scans of the passport bio-page, a recent photo, return flight ticket, accommodation evidence, the financial documents requested by the current Dhaka mission checklist, and the relevant occupational documents for your category."
        },
        {
          "@type": "HowToStep",
          "text": "Follow the payment instructions and amount shown for your Dhaka application in the official e-Visa portal and the Embassy's current fee notice. Keep the government visa fee separate from any bank/payment processing charge; optional agency assistance is a third, provider-set cost. Confirm each amount and any agency quote before paying."
        },
        {
          "@type": "HowToStep",
          "text": "Track your application status by email or on the portal. Decision times vary by application and are not guaranteed; monitor messages and follow any additional-document request. Once approved, download the notice and follow live Dhaka mission instructions for presenting it at check-in and to Thai immigration."
        }
      ]
    }
  ]
}`
    }
  },
  {
    id: "malaysia-visa",
    country: "Malaysia",
    requirementType: "e-Visa",
    costBdt: "Confirm the current government fee on malaysiavisa.imi.gov.my before paying. Bank/payment charges and any agency service fee are separate and provider-set.",
    processingTime: "2 - 4 Business Days",
    documentChecklist: [
      {
        category: "Digital Materials",
        items: [
          "High resolution scan of passport bio-data and signature pages",
          "Studio passport photograph (3.5cm x 5.0cm, white background, matte finish)",
          "Bank statements for the last 3 months (the official requirement); agents may ask for more, so confirm before applying",
          "Bank Solvency Certificate from bank manager",
          "Confirmed return airline ticket and hotel reservation vouchers in Malaysia"
        ]
      }
    ],
    stepByStep: [
      "Access the official Malaysia eVisa portal (malaysiavisa.imi.gov.my) or use an accredited agency.",
      "Upload clean scans of your photo, passport bio-page, return itinerary, and bank documents. Accuracy is highly critical.",
      "Pay the processing fee using credit card, international debit card, or mobile banking if using partner portals.",
      "Check your email inbox or portal status daily. If any 'Additional Documents Resubmission' is requested, resolve it immediately.",
      "Upon approval, download and print the A4 physical paper eVisa. Keep this paper securely folded inside your passport when departing Dhaka."
    ],
    quickAnswer: "Malaysia offers a fully online eVisa system for Bangladeshi citizens. You do not need to drop off physical passports at an embassy. Submit professional passport photos, high-resolution bio-data scans, and bank statements covering the last 3 months directly to the Immigration Department of Malaysia's online portal. The government fee, payment charges and any agency service fee are separate; confirm the current amount in the portal before paying. The department publishes 2-7 working days for processing, excluding weekends, public holidays and any query stage, and advises applying at least 14 days before departure; check malaysiavisa.imi.gov.my (checked 6 November 2026). No application is guaranteed to be approved.",
    keyFacts: [
      { label: "Application Portal", value: "Online eVisa Portal" },
      { label: "Bank Statements", value: "Last 3 months (official requirement)" },
      { label: "Processing Duration", value: "2-7 working days (official, checked 6 Nov 2026)" },
      { label: "Maximum Visa Stay", value: "30 days per entry" }
    ],
    faqs: [
      {
        question: "Does Malaysia require a printed eVisa at immigration?",
        answer: "Yes, you must print the eVAL (Electronic Visa Approval Letter) in color or clear black-and-white on standard white paper. Present this to Malaysian immigration officers at KLIA on arrival."
      },
      {
        question: "How do I apply for a Malaysia visa for Bangladeshi passport holders?",
        answer: "Bangladeshi travelers apply online for the eVisa before departure through the official Malaysia immigration portal or an approved agent, then carry the printed approval with the passport. Confirm the current entry route and document list on the official portal before applying."
      },
      {
        question: "What is the Malaysia visa fee for Bangladeshi tourist applicants?",
        answer: "The fee depends on the entry route and the single or multiple entry option, and the government fee is separate from any agent service charge. Check the current amount in the official portal’s fee schedule before paying, and ask for an itemized quote if you apply through an agent."
      },
    ],
    schemaMarkup: {
      type: "VisaGuide",
      description: "Malaysia digital tourist visa system",
      code: `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "GovernmentPermit",
      "name": "Malaysia Tourist eVisa"
    },
    {
      "@type": "HowTo",
      "name": "How to get a Malaysia visa as a Bangladeshi citizen",
      "description": "Malaysia offers a fully online eVisa system for Bangladeshi citizens. Submit professional passport photos, high-resolution bio-data scans, and bank statements covering the last 3 months to the Immigration Department of Malaysia's online portal. The department publishes 2-7 working days for processing, excluding weekends, public holidays and any query stage. Check malaysiavisa.imi.gov.my before applying (checked 6 November 2026).",
      "totalTime": "P4D",
      "step": [
        {
          "@type": "HowToStep",
          "text": "Access the official Malaysia eVisa portal (malaysiavisa.imi.gov.my) or use an accredited agency."
        },
        {
          "@type": "HowToStep",
          "text": "Upload clean scans of your photo, passport bio-page, return itinerary, and bank documents. Accuracy is highly critical."
        },
        {
          "@type": "HowToStep",
          "text": "Pay the processing fee using credit card, international debit card, or mobile banking if using partner portals."
        },
        {
          "@type": "HowToStep",
          "text": "Check your email inbox or portal status daily. If any 'Additional Documents Resubmission' is requested, resolve it immediately."
        },
        {
          "@type": "HowToStep",
          "text": "Upon approval, download and print the A4 physical paper eVisa. Keep this paper securely folded inside your passport when departing Dhaka."
        }
      ]
    }
  ]
}`
    }
  },
  {
    id: "dubai-visa",
    country: "UAE",
    requirementType: "e-Visa",
    costBdt: "No official UAE visa fee is published on u.ae, so this page quotes none. Confirm the current government charge with ICP or GDRFA Dubai, and treat any agency or airline service charge as a separate, provider-set amount.",
    processingTime: "3 - 5 Business Days",
    documentChecklist: [
      {
        category: "Electronic Scan Requirements",
        items: [
          "Coloured high-resolution scan of passport biographical details page (Min 6 months validity)",
          "Studio passport size photo (4.3cm x 5.5cm, white background, no glasses)",
          "Scan of National ID Card (NID) or Birth Certificate",
          "6-month Bank Statement with the balance evidence requested by the current Dubai sponsor/agency channel",
          "Confirmed return airline booking and active hotel voucher in Dubai"
        ]
      }
    ],
    stepByStep: [
      "Select a registered travel partner of DNRD/GDRFA, flydubai/Emirates or an accredited outbound agency inside Bangladesh.",
      "Submit high-resolution scans of your passport bio-page, photograph, hotel reservations, and return bookings.",
      "The agency uploads your application to the official UAE GDRFA or ICP digital portal for security checks.",
      "Wait for security clearances. UAE authorities verify applicant profiles. Processing duration is typically 72 to 120 working hours.",
      "Receive your approved high-security eVisa PDF. Print a color copy to present during exit check-in at Dhaka (DAC) and entry borders in Dubai (DXB)."
    ],
    quickAnswer: "Bangladeshi citizens apply for a tourist eVisa through a registered travel partner, airline (Emirates, flydubai, Air Arabia), or an approved Dhaka-based agent using the official UAE GDRFA/ICP portal channel. UAE embassies do not issue tourist visas. Visas are processed within published working days without needing passport submission at an embassy. No official AED fee is published on u.ae, so confirm the government charge with ICP or GDRFA Dubai before paying; no application is guaranteed approval. If you are planning to move rather than visit, u.ae also publishes self-sponsored long-term residence routes — the Green visa, the retirement visa and the Blue visa — which need no sponsor and are a different process from the visit visa on this page.",
    keyFacts: [
      { label: "Visa Mechanism", value: "Electronic Sponsor-based eVisa" },
      { label: "Standard Processing", value: "3 to 5 business days" },
      { label: "Where to apply", value: "ICP or GDRFA Dubai — UAE embassies do not issue tourist visas" },
      { label: "Longest option", value: "Five-year multiple entry, 90 days per visit, USD 4,000 balance required" },
      { label: "Fee check", value: "No official AED fee published; confirm at application" }
    ],
    faqs: [
      {
        question: "Do UAE embassies issue tourist visas for Bangladeshi passport holders?",
        answer: "No. u.ae states that UAE embassies do not issue tourist visas. A Bangladeshi tourist applies online through ICP or GDRFA Dubai, or through an airline, licensed agent or hotel that files the application for them."
      },
      {
        question: "How do I get a UAE visit visa for Bangladeshi passport holders?",
        answer: "Bangladeshi tourists need a sponsored e-Visa before travel: apply through an airline, hotel, or licensed travel agent in Bangladesh who files with the UAE immigration portal, or directly at ICP or GDRFA Dubai. Approval and processing time are not guaranteed; apply well before the trip date and carry the printed approval."
      },
      {
        question: "Which documents and sponsor details does a UAE visit visa application need?",
        answer: "Typical requirements are a passport valid for at least six months, a passport-style photograph, confirmed return flight and accommodation details, and the sponsor's file reference from the applying agent. Requirements differ by entry route and applicant profile; confirm the current list with your sponsor before submission."
      },
      {
        question: "What does a UAE tourist visa cost?",
        answer: "u.ae publishes no AED amount, so no fee is quoted here. Confirm the government charge with ICP or GDRFA Dubai before paying. Any airline, agent or hotel adds its own service charge, which is separate and provider-set. For a comparison point, eVisas listed the UAE from USD 322 for a Bangladeshi passport on 20 December 2026."
      },
      {
        question: "Is there a longer UAE visa than a standard tourist visa?",
        answer: "Yes. u.ae describes a multiple-entry visa valid for five years, with 90 days per visit and one extension of 90 days, open to all nationalities. It requires a bank balance of USD 4,000 or equivalent over six months, UAE-valid health insurance lasting 180 days, and an onward or return ticket. Confirm the current conditions before relying on them."
      },
      {
        question: "Is there an age restriction for single tourist visas to Dubai?",
        answer: "Yes. Single male travellers under the age of 25-30 may face tighter criteria and are often asked to apply with family or show proof of active employment or business ownership in Bangladesh. The threshold varies by sponsor, so confirm it with the agent filing your application."
      },
      {
        question: "Can a GCC resident apply for a separate UAE visa?",
        answer: "u.ae describes an eVisa for GCC residents with an entry permit valid 30 days from issue, a 30-day stay extendable once, GCC residency valid at least one year from arrival, a passport valid six months, and a profession on the approved list. Check the approved-list requirement before applying."
      },
      {
        question: "I want to move to the UAE, not just visit — which route should I look at?",
        answer: "u.ae publishes several self-sponsored long-term residence routes that need no employer sponsor. The Green visa is a renewable 5-year residence for skilled workers, freelancers and the self-employed, and investors and business partners. The retirement visa is a 5-year route for people aged 55 or over who have worked at least 15 years and meet an AED 1 million savings or AED 180,000 income threshold. The Blue visa is a 10-year route for environmental and sustainability contributors. The Golden visa covers investors, exceptional talent and outstanding students. None of these is applied for through the tourist visa process on this page; our guides for each are linked below."
      },
    ],
    schemaMarkup: {
      type: "VisaGuide",
      description: "Dubai tourist eVisa procedures",
      code: `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "GovernmentPermit",
      "name": "UAE Outbound Tourist eVisa"
    },
    {
      "@type": "HowTo",
      "name": "How to get a UAE visa as a Bangladeshi citizen",
      "description": "Bangladeshi citizens apply for a tourist eVisa through a registered travel partner, airline, or an approved Dhaka-based agent using the official UAE GDRFA/ICP portal channel. Confirm the current government fee, agency service charge and required bank evidence before paying; no application is guaranteed approval.",
      "totalTime": "P5D",
      "step": [
        {
          "@type": "HowToStep",
          "text": "Select a registered travel partner of DNRD/GDRFA, flydubai/Emirates or an accredited outbound agency inside Bangladesh."
        },
        {
          "@type": "HowToStep",
          "text": "Submit high-resolution scans of your passport bio-page, photograph, hotel reservations, and return bookings."
        },
        {
          "@type": "HowToStep",
          "text": "The agency uploads your application to the official UAE GDRFA or ICP digital portal for security checks."
        },
        {
          "@type": "HowToStep",
          "text": "Wait for security clearances. UAE authorities verify applicant profiles. Processing duration is typically 72 to 120 working hours."
        },
        {
          "@type": "HowToStep",
          "text": "Receive your approved high-security eVisa PDF. Print a color copy to present during exit check-in at Dhaka (DAC) and entry borders in Dubai (DXB)."
        }
      ]
    }
  ]
}`
    }
  },
  {
    id: "singapore-visa",
    country: "Singapore",
    requirementType: "e-Visa",
    costBdt: "S$30 non-refundable processing fee (the High Commission quotes the Taka equivalent), plus the Authorised Visa Agent's own service charge. Confirm both before paying.",
    processingTime: "ICA says 3 working days; the High Commission in Dhaka says at least 5 working days, excluding the day of submission. Some applications take longer.",
    documentChecklist: [
      {
        category: "Core Documents (ICA's Bangladesh page, last updated 26 Oct 2026)",
        items: [
          "Passport valid for at least 6 months from the date of entry into Singapore, plus a photocopy of the bio-data page",
          "Form 14A, completed and signed by the applicant",
          "One recent passport-sized colour photograph taken within the last three months (ICA photo guidelines apply)",
          "Form V39A, Letter of Introduction (LOI), from a local contact — a Singapore citizen or PR aged 21+ with a Singpass account; for a business visit, a Singapore-registered company, signed by a citizen or PR aged 21+",
          "Translations where a document is not in English — ICA accepts translations from the issuing embassy or a notary public",
          "Additional supporting documents may be requested case by case; the ICA and High Commission pages publish no minimum bank balance"
        ]
      },
      {
        category: "Papers applicants usually add (agent practice, not an ICA list)",
        items: [
          "Bank statement covering recent months, bank-stamped, plus a solvency certificate where the agent asks for one",
          "For employees: an NOC on company letterhead, recent payslips and office ID",
          "For business owners: renewed trade licence and company papers",
          "For medical visits: an appointment letter from the Singapore hospital, with an LOI from the medical provider",
          "For families: marriage certificate and birth certificates for accompanying children"
        ]
      }
    ],
    stepByStep: [
      "Check whether a local contact in Singapore can file for you through ICA's e-Service: a Singapore citizen or PR aged 21+ with a Singpass account. If not, use an Authorised Visa Agent on the Dhaka High Commission's published list.",
      "Prepare Form 14A, a photo taken within the last three months, a photocopy of the passport bio-data page, and the Form V39A Letter of Introduction. Non-English documents need an official translation.",
      "Submit online through the authorised visa agent or the local contact. ICA does not accept visa applications over immigration counters, and the Dhaka High Commission does not take walk-in applications.",
      "Wait for the decision: ICA says three working days, and the High Commission in Dhaka says at least five working days, both excluding the day of submission. ICA advises applying within 30 days of arrival.",
      "Print the approved e-Visa through the channel that filed the application, then submit the free SG Arrival Card within three days including the day of arrival, through ICA's e-Service or the MyICA app."
    ],
    quickAnswer: "Ordinary Bangladeshi passport holders need a Singapore entry visa before travel, and there is no visa on arrival. The application is filed online either by an Authorised Visa Agent on the Dhaka High Commission's published list or by a local contact in Singapore with a Singpass account; ICA does not accept applications over immigration counters. ICA publishes no minimum bank balance. The S$30 processing fee is non-refundable and the agent's own charge is separate. ICA says three working days and the Dhaka High Commission says at least five, excluding the day of submission. The SG Arrival Card is free, is not a visa, and is due within three days of arrival.",
    keyFacts: [
      { label: "Submission Channel", value: "Authorised Visa Agent (Dhaka) or a local contact in Singapore (ICA e-Service)" },
      { label: "Fee check", value: "S$30 processing fee (non-refundable) + the agent's own charge" },
      { label: "Processing Window", value: "ICA: 3 working days; Dhaka High Commission: at least 5" },
      { label: "Arrival Declaration", value: "Free SG Arrival Card within 3 days including the day of arrival" }
    ],
    faqs: [
      {
        question: "What if I do not know anyone in Singapore to give me a Letter of Introduction (LOI)?",
        answer: "The LOI is on ICA's document list, so expect to need it. Where you know nobody in Singapore, the Dhaka Authorised Visa Agent route is the practical answer; ICA also says a letter issued by your own embassy can be accepted where no local contact is available. Ask the agent to confirm in writing how the LOI is arranged before you pay."
      },
      {
        question: "Is the SG Arrival Card (SGAC) the same as a Singapore Visa?",
        answer: "No. The SG Arrival Card is a free arrival and health declaration for all travellers, submitted within three days including the day of arrival through ICA's e-Service or the MyICA app. It is not a visa and it does not replace the entry visa; ICA does not endorse any commercial site that charges you to submit it."
      },
      {
        question: "What Singapore visa documents do I need before applying?",
        answer: "ICA's Bangladesh page lists four: a completed and signed Form 14A, a recent passport-sized photograph taken within the last three months, a photocopy of the passport bio-data page valid for at least six months from entry, and Form V39A from a local contact. Additional supporting documents may be requested case by case."
      },
      {
        question: "How much bank balance do I need for a Singapore visa from Bangladesh?",
        answer: "There is no published minimum. ICA and the Dhaka High Commission do not state a figure; they say additional supporting documents may be requested case by case. Figures such as BDT 1,50,000 or 3-4 lakh are agent practice, not a published rule (checked 1 January 2027). A steady balance held over several months with salary credits is more convincing than a large deposit just before applying, and a balance alone does not guarantee approval."
      },
      {
        question: "How much does an authorised agent charge for a Singapore visa?",
        answer: "The S$30 processing fee is non-refundable and the High Commission quotes the Taka equivalent excluding the agent's fee. Each agent sets its own service charge. Ask for an itemised quote covering both amounts before you pay, and confirm what happens if the application is refused."
      }
    ],
    schemaMarkup: {
      type: "GovernmentService + FAQPage",
      description: "Singapore tourist e-Visa guide for Bangladeshi passport holders",
      code: `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "GovernmentService",
      "name": "Singapore Entry Visa for Bangladeshi Citizens",
      "serviceType": "Tourist Visa",
      "provider": {
        "@type": "GovernmentOrganization",
        "name": "Singapore High Commission, Dhaka"
      },
      "areaServed": "Bangladesh"
    },
    {
      "@type": "HowTo",
      "name": "How to apply for a Singapore visa from Bangladesh",
      "totalTime": "P5D",
      "step": [
        { "@type": "HowToStep", "text": "Decide who files: an Authorised Visa Agent on the Dhaka High Commission's list, or a local contact in Singapore with a Singpass account using ICA's e-Service." },
        { "@type": "HowToStep", "text": "Prepare Form 14A, a photo taken within the last three months, a photocopy of the passport bio-data page, and Form V39A (Letter of Introduction)." },
        { "@type": "HowToStep", "text": "Wait for the decision: ICA says three working days and the Dhaka High Commission says at least five, excluding the day of submission." },
        { "@type": "HowToStep", "text": "Print the approved e-Visa, then submit the free SG Arrival Card within three days including the day of arrival." }
      ]
    }
  ]
}`
    }
  },
  {
    id: "maldives-visa",
    country: "Maldives",
    requirementType: "Visa On Arrival",
    costBdt: "No advance tourist visa application; confirm current fee and permitted stay with Maldives Immigration",
    processingTime: "Tourist visa is assessed on arrival after immigration admissibility checks",
    documentChecklist: [
      {
        category: "Official tourist-entry checklist (verify before departure)",
        items: [
          "Passport or travel document with a Machine-Readable Zone (MRZ) and at least one month of validity under current Maldives Immigration guidance; check whether an airline, transit country, or onward destination requires more",
          "Confirmed return or onward journey ticket",
          "Prepaid, confirmed booking at a registered facility in the Maldives",
          "Sufficient funds to cover the stay, or sponsorship approved by Maldives Immigration",
          "Free IMUGA Traveller Declaration submitted within 96 hours before arrival; each traveler, including children, submits a separate declaration",
          "Meet the entry requirements of the next destination and carry a valid Yellow Fever certificate if the official rule applies to your itinerary"
        ]
      }
    ],
    stepByStep: [
      "Book a confirmed return or onward ticket and a prepaid stay at a registered Maldivian facility. Prepare evidence of sufficient funds for the trip or an approved sponsorship.",
      "Check that your passport or travel document has an MRZ and meets Maldives Immigration's current validity rule. Review any stricter requirements imposed by your airline, transit country, or onward destination.",
      "Within 96 hours before arrival in the Maldives, submit the free Traveller Declaration through the official IMUGA portal. Each traveler, including a child, needs an individual submission; save the confirmation for the journey.",
      "Keep your passport, return or onward ticket, registered accommodation booking, funds or sponsorship evidence, and IMUGA confirmation accessible for airline check-in and arrival checks. Confirm any separate departure-document requirements with your airline and relevant authorities.",
      "On arrival, present the requested documents to Maldives Immigration. A tourist visa is granted on arrival without pre-approval, but entry remains subject to the officer's admissibility decision and the current official requirements."
    ],
    quickAnswer: "Tourists do not need pre-approval for a Maldives tourist visa; the visa is granted on arrival after immigration checks. Current Maldives Immigration guidance calls for an MRZ passport or travel document with at least one month's validity, a confirmed return or onward ticket, prepaid accommodation at a registered facility, and sufficient funds or approved sponsorship. Submit the free IMUGA Traveller Declaration within 96 hours before arrival. Check current fee and permitted-stay details, plus any stricter airline, transit, or onward-destination rules, before departure.",
    keyFacts: [
      { label: "Tourist Visa", value: "Granted on arrival; no pre-approval" },
      { label: "Passport Rule", value: "MRZ document; at least 1 month validity" },
      { label: "Entry Planning", value: "Return/onward ticket + registered prepaid stay" },
      { label: "Traveller Declaration", value: "Free IMUGA submission within 96h before arrival" }
    ],
    faqs: [
      {
        question: "What documents does Maldives Immigration list for tourist entry?",
        answer: "Maldives Immigration lists an MRZ passport or travel document with at least one month's validity, a confirmed return journey ticket, a prepaid booking at a registered facility, sufficient funds or approved sponsorship, and the Traveller Declaration submitted within 96 hours before arrival. Check the official page for current requirements and any additional airline or onward-destination rules."
      },
      {
        question: "Is the Maldives IMUGA Traveller Declaration free?",
        answer: "Yes. Maldives Immigration says the Traveller Declaration is free and should be submitted directly through the official IMUGA portal within 96 hours before arrival. Each traveler, including children, needs a separate declaration."
      }
    ],
    schemaMarkup: {
      type: "GovernmentService + FAQPage",
      description: "Maldives tourist visa on arrival and IMUGA guide for Bangladeshi citizens",
      code: `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "GovernmentService",
      "name": "Maldives Tourist Visa on Arrival for Bangladeshi Citizens",
      "serviceType": "Visa on Arrival",
      "provider": {
        "@type": "GovernmentOrganization",
        "name": "Maldives Immigration"
      },
      "areaServed": "Bangladesh"
    },
    {
      "@type": "HowTo",
      "name": "How to prepare for Maldives tourist visa on arrival",
      "step": [
        { "@type": "HowToStep", "text": "Prepare a confirmed return or onward ticket, prepaid accommodation at a registered facility, and sufficient funds or sponsorship approved by Maldives Immigration." },
        { "@type": "HowToStep", "text": "Check the current passport validity rule and submit an individual, free IMUGA Traveller Declaration within 96 hours before arrival." },
        { "@type": "HowToStep", "text": "Carry the itinerary, booking, funds or sponsorship evidence, passport, and IMUGA confirmation for immigration assessment on arrival." }
      ]
    }
  ]
}`
    }
  },
  {
    id: "kenya-visa",
    country: "Kenya",
    requirementType: "e-Visa",
    costBdt:
      "Kenya's official eTA portal publishes no fee for a Bangladeshi applicant; the amount is shown when you apply at etakenya.go.ke — apply only there",
    processingTime:
      "No processing time is published on the official eTA portal; apply well before departure and monitor the application status",
    documentChecklist: [
      {
        category: "Official eTA checklist (verify on the portal before you apply)",
        items: [
          "Passport valid beyond your planned stay; the official portal does not print a minimum validity rule, so confirm it at application and meet any stricter airline or transit-country requirement",
          "A completed eTA application submitted through the official portal at etakenya.go.ke only",
          "A recent photograph that meets the portal's own upload specification at the time you apply",
          "Travel itinerary and confirmed accommodation details for the stay, as requested by the application form",
          "Evidence that you can fund the trip and will leave Kenya at the end of it",
          "Check the portal's eligibility section for your nationality before paying anything: the official pages reviewed do not print a nationality-specific exemption list"
        ]
      }
    ],
    stepByStep: [
      "Go to the official Kenya eTA portal at etakenya.go.ke and read the eligibility section. Do not start from a search result, an agent's page or a third-party 'Kenya visa' site — those charge a service fee on top of whatever the government charges.",
      "Complete the application form on the official portal and upload the photograph and travel documents it asks for. The form requests your itinerary and accommodation details.",
      "Pay only on the official portal. The fee is displayed at the payment step; this guide does not print an amount because Kenya's official pages do not publish one. Read your own total there.",
      "Wait for approval before you book anything non-refundable. The portal publishes no guaranteed processing time, so apply well ahead of your travel date and check the application status rather than assuming a decision has been made.",
      "Travel with the approved eTA, your passport, your return or onward ticket and your accommodation details. A valid eTA is an authorisation to travel, and the immigration officer at the port of entry still makes the final admission decision."
    ],
    quickAnswer:
      "A Bangladeshi passport holder needs an approved electronic travel authorisation (eTA) for Kenya, applied for online at the official portal etakenya.go.ke before departure. Kenya's official pages publish no fee for a Bangladeshi applicant and no guaranteed processing time, so this guide prints neither: the amount appears at the payment step of your own application. Apply only on the official portal, and treat any third-party price — including an agency's 'from' figure — as a service charge on top of the government fee, not the fee itself.",
    keyFacts: [
      { label: "Entry Route", value: "eTA approved before departure via etakenya.go.ke" },
      { label: "Fee", value: "Not published for Bangladesh; shown at the portal's payment step" },
      { label: "Processing Time", value: "No guaranteed time published; apply well ahead" },
      { label: "Where To Apply", value: "Official portal only; third-party sites add a service fee" }
    ],
    faqs: [
      {
        question: "How much is the Kenya eTA for a Bangladeshi passport holder?",
        answer:
          "Kenya's official eTA portal does not publish a fee for a Bangladeshi applicant on any of its pages checked on 25 December 2026, so this guide does not print one. The amount is shown at the payment step of your own application on etakenya.go.ke. If a website quotes you a flat figure, check whether it is the government fee or a service charge on top of it."
      },
      {
        question: "Do Bangladeshi citizens need a visa for Kenya?",
        answer:
          "You need an approved electronic travel authorisation (eTA) before you travel. Apply through the official portal at etakenya.go.ke, which is the only place the application is made. Kenya's official pages reviewed on 25 December 2026 do not print a nationality exemption list, so confirm your own eligibility in the portal's eligibility section rather than relying on a summary from another site."
      },
      {
        question: "How long does the Kenya eTA take to process?",
        answer:
          "Kenya's official portal publishes no guaranteed processing time, so no honest figure can be given. Apply well before your travel date, monitor the application status on the portal, and do not book non-refundable flights or accommodation until the eTA is approved."
      },
      {
        question: "Is it safe to apply for a Kenya eTA through an agent?",
        answer:
          "The application is made on the official portal at etakenya.go.ke. An agent can help you assemble documents, but any price they quote includes a service charge on top of the government fee, and some third-party sites are not affiliated with the Kenyan government at all. If you use help, apply the same test as anywhere else: ask for the government fee and the service fee as two separate numbers in writing."
      }
    ],
    schemaMarkup: {
      type: "GovernmentService + FAQPage",
      description: "Kenya eTA guide for Bangladeshi citizens, with no fee published by the official portal",
      code: `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "GovernmentService",
      "name": "Kenya eTA for Bangladeshi Citizens",
      "serviceType": "Electronic Travel Authorisation",
      "provider": {
        "@type": "GovernmentOrganization",
        "name": "Government of Kenya"
      },
      "areaServed": "Bangladesh"
    },
    {
      "@type": "HowTo",
      "name": "How to apply for a Kenya eTA from Bangladesh",
      "step": [
        { "@type": "HowToStep", "text": "Read the eligibility section on the official Kenya eTA portal at etakenya.go.ke." },
        { "@type": "HowToStep", "text": "Complete the application on the official portal and upload the photograph and travel documents it requests." },
        { "@type": "HowToStep", "text": "Pay on the official portal and read the fee shown at the payment step, because Kenya publishes no fee for a Bangladeshi applicant." },
        { "@type": "HowToStep", "text": "Wait for approval before booking anything non-refundable, and travel with the approved eTA, passport, return ticket and accommodation details." }
      ]
    }
  ]
}`
    }
  },
  {
    id: "sri-lanka-visa",
    country: "Sri Lanka",
    requirementType: "ETA (electronic travel authorisation)",
    costBdt:
      "Sri Lanka's ETA portal publishes no fee for a Bangladeshi applicant — Bangladesh is not on the list of 40 nationalities that receive a free ETA, so the amount is shown when you apply at eta.gov.lk. Apply only there",
    processingTime:
      "No guaranteed processing time is published; apply several days before departure and monitor the application status on the portal",
    documentChecklist: [
      {
        category: "Official ETA checklist (verify on the portal before you apply)",
        items: [
          "Passport valid beyond your planned stay, with at least two blank pages; the portal's own rules govern minimum validity, so confirm them at application and meet any stricter airline requirement",
          "A completed ETA application submitted through the official portal at eta.gov.lk only — there is no Sri Lankan visa on arrival at the airport",
          "A recent photograph and the travel and accommodation details the application form requests",
          "A confirmed return or onward ticket and evidence that you can fund the stay",
          "Check the portal's nationality list before paying: 40 named nationalities receive a free 30-day ETA, and Bangladesh is not among them, so expect a fee to be shown at the payment step",
          "Do not rely on any 'free ETA' or 'SAARC rate' figure from a third-party site: the free-ETA list is nationality-specific and a Bangladeshi passport is not on it"
        ]
      }
    ],
    stepByStep: [
      "Go to the official Sri Lanka ETA portal at eta.gov.lk and read its nationality notice. Do not start from a search result, an agent's page or a third-party 'Sri Lanka visa' site — those charge a service fee on top of whatever the government charges, and some claim the ETA is free when it is not free for a Bangladeshi passport.",
      "Complete the application on the official portal and upload the photograph and travel documents it asks for. The form requests your itinerary and accommodation details.",
      "Pay only on the official portal. The fee is displayed at the payment step; this guide does not print an amount because the ETA portal publishes no fee for a Bangladeshi applicant. Read your own total there, and treat any third-party figure as a service charge on top of the government fee.",
      "Wait for the ETA before you book anything non-refundable. The portal publishes no guaranteed processing time, so apply several days ahead of your travel date and check the application status rather than assuming a decision has been made.",
      "Travel with the approved ETA, your passport, your return or onward ticket and your accommodation details. An ETA is an authorisation to travel; the immigration officer at the port of entry still makes the final admission decision."
    ],
    quickAnswer:
      "A Bangladeshi passport holder needs an ETA (electronic travel authorisation) for Sri Lanka, applied for online at the official portal eta.gov.lk before departure — there is no visa on arrival. The ETA is free for 40 named nationalities, but Bangladesh is not on that list, and the portal publishes no fee for it, so this guide prints no amount: the figure appears at the payment step of your own application. Apply only on the official portal, and treat any third-party price — including an agency's 'from $129' — as a service charge on top of the government fee, not the fee itself.",
    keyFacts: [
      { label: "Entry Route", value: "ETA approved before departure via eta.gov.lk; no visa on arrival" },
      { label: "Fee", value: "Not published for Bangladesh; shown at the portal's payment step" },
      { label: "Permitted Stay", value: "30 days, extendable in-country if the portal's rules still apply" },
      { label: "Where To Apply", value: "Official portal only; third-party sites add a service fee" }
    ],
    faqs: [
      {
        question: "How much is the Sri Lanka ETA for a Bangladeshi passport holder?",
        answer:
          "The official ETA portal does not publish a fee for a Bangladeshi applicant: it states that 40 named nationalities receive a free ETA, and Bangladesh is not one of them, and the fee page prints no table. So this guide does not print one either. The amount is shown at the payment step of your own application on eta.gov.lk. GOV.UK's 'ETA is free' refers to British citizens, and an agency's quoted price is a service charge, not the government fee."
      },
      {
        question: "Do Bangladeshi citizens need a visa for Sri Lanka?",
        answer:
          "You need an ETA before you travel, and there is no visa on arrival — Sri Lanka ended it for most nationalities. Apply through the official portal at eta.gov.lk, the only place the application is made. Confirm your own nationality against the portal's list rather than relying on a summary from another site, because the free-ETA list is nationality-specific."
      },
      {
        question: "How long does the Sri Lanka ETA take to process?",
        answer:
          "The portal publishes no guaranteed processing time, so no honest figure can be given. Apply several days before your travel date, monitor the application status on the portal, and do not book non-refundable flights or accommodation until the ETA is approved."
      },
      {
        question: "Is it safe to apply for a Sri Lanka ETA through an agent?",
        answer:
          "The application is made on the official portal at eta.gov.lk. An agent can help you assemble documents, but any price they quote includes a service charge on top of the government fee, and some sites are not affiliated with the Sri Lankan government at all. If you use help, apply the same test as anywhere else: ask for the government fee and the service fee as two separate numbers in writing."
      }
    ],
    schemaMarkup: {
      type: "GovernmentService + FAQPage",
      description: "Sri Lanka ETA guide for Bangladeshi citizens, with no fee published by the official portal",
      code: `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "GovernmentService",
      "name": "Sri Lanka ETA for Bangladeshi Citizens",
      "serviceType": "Electronic Travel Authorization",
      "provider": {
        "@type": "GovernmentOrganization",
        "name": "Government of Sri Lanka"
      },
      "areaServed": "Bangladesh"
    },
    {
      "@type": "HowTo",
      "name": "How to apply for a Sri Lanka ETA from Bangladesh",
      "step": [
        { "@type": "HowToStep", "text": "Read the nationality notice on the official Sri Lanka ETA portal at eta.gov.lk." },
        { "@type": "HowToStep", "text": "Complete the application on the official portal and upload the photograph and travel documents it requests." },
        { "@type": "HowToStep", "text": "Pay on the official portal and read the fee shown at the payment step, because the portal publishes no fee for a Bangladeshi applicant." },
        { "@type": "HowToStep", "text": "Wait for the ETA before booking anything non-refundable, and travel with the approved ETA, passport, return ticket and accommodation details." }
      ]
    }
  ]
}`
    }
  },
  SAUDI_VISA,
];

export const DESTINATIONS_DATA: DestinationGuide[] = [

  {
    id: "nepal-guide",
    country: "Nepal",
    title: "Nepal Destination Guide from Bangladesh: Kathmandu & Pokhara",
    description: "A flexible Nepal planning guide for travelers considering Kathmandu, nearby heritage areas and Pokhara. Use the outline to shape a trip, then check current access, transport and entry details for your dates.",
    bestTimeToVisit: "Choose dates around your interests, preferred weather and daylight. Before booking, check current local conditions, attraction calendars and cross-city transport information for the dates you plan to travel.",
    itinerary: [
      { day: 1, title: "Arrive in Kathmandu", activities: ["Keep the first day flexible around arrival time, accommodation and rest.", "Choose a nearby walk or meal, and confirm the current route from the airport with your transport provider."] },
      { day: 2, title: "Kathmandu Valley cultural sites", activities: ["Choose from Boudhanath, Swayambhunath or Pashupatinath based on opening information, access and your interests.", "Check visitor rules and local conditions at religious sites, and leave time for travel between stops."] },
      { day: 3, title: "Patan or Bhaktapur", activities: ["Focus on Patan or Bhaktapur for the day; add a second heritage area only if current travel times and opening hours allow.", "Check local entry conditions and transport before setting a fixed schedule."] },
      { day: 4, title: "Travel to Pokhara", activities: ["Compare currently available road and air connections, including departure points, luggage terms and door-to-door time.", "Keep plans after arrival light and confirm local transport to your accommodation."] },
      { day: 5, title: "Pokhara at a flexible pace", activities: ["Choose a lakeside walk, viewpoint or other activity based on weather and current access information.", "If visiting a viewpoint or natural site, confirm local transport and conditions before departure."] },
      { day: 6, title: "Return or departure connection", activities: ["Check the current return connection and leave a buffer for weather, road conditions or schedule changes.", "If connecting onward from Kathmandu, consider an overnight buffer rather than relying on a same-day transfer without confirmation."] }
    ],
    localTransport: ["For Kathmandu–Pokhara travel, compare current road and air services by schedule, departure location, baggage conditions and total door-to-door time.", "Within cities, check current public transport, taxi and ride-hailing availability with the relevant operator; service coverage can change.", "Confirm intercity tickets, transfer details and cancellation terms directly with the provider before travel.", "Allow time for traffic, walking and service changes, and recheck important journeys on the day."],
    budgetBdt: "No whole-trip total is quoted. Airfare, accommodation, intercity travel, local transport, meals and attraction costs vary by date and travel style; compare current prices and terms before booking.",
    quickAnswer: "This six-day outline connects Kathmandu, a nearby heritage area and Pokhara at a flexible pace. Compare current transport options and allow time for changing road, weather and attraction conditions. Check Nepal's current entry requirements for your circumstances; this page is not a live price quote or visa decision.",
    keyFacts: [
      { label: "Route focus", value: "Kathmandu, one nearby heritage area and Pokhara" },
      { label: "Sample duration", value: "Six flexible days, including intercity transfers" },
      { label: "Costs", value: "No trip total is quoted; check current prices for your dates" },
      { label: "Entry requirements", value: "Check current official Nepal guidance for your circumstances" }
    ],
    faqs: [
      { question: "How many days should I plan for Nepal?", answer: "This outline uses six days across Kathmandu, a nearby heritage area and Pokhara. If your stay is shorter, focus on one region rather than trying to fit every stop into the itinerary." },
      { question: "How should I travel between Kathmandu and Pokhara?", answer: "Compare current road and air connections for your dates. Check the departure location, schedule, baggage terms, cancellation conditions and total door-to-door time." },
      { question: "When should I visit Nepal?", answer: "Choose dates based on your priorities and check current weather, daylight, local conditions and attraction opening information before booking. Conditions can vary by region and change over time." },
      { question: "Does this guide confirm visa eligibility for Bangladeshi travelers?", answer: "No. Entry requirements depend on the traveler and current policy. Check the official Nepal immigration or relevant government guidance before booking." }
    ],
    schemaMarkup: {
      type: "DestinationGuide",
      description: "Nepal destination planning guide",
      code: `{"@context":"https://schema.org","@type":"TouristDestination","name":"Nepal"}`
    }
  },
  {
    id: "thailand-guide",
    country: "Thailand",
    title: "Bangkok Destination Guide from Bangladesh: Four-Day Plan",
    description: "A practical starting point for a first Bangkok visit, with a flexible four-day outline for riverside landmarks, city neighborhoods and an optional market or day trip. Check current opening, transport and entry details for your dates.",
    bestTimeToVisit: "Choose dates around your interests, preferred weather and local events. Check current weather, attraction calendars and transport information for your dates before booking; conditions and operating schedules can vary.",
    itinerary: [
      { day: 1, title: "Arrive and settle in", activities: ["Keep the first day light and plan around your arrival time, accommodation and rest.", "Check the current airport-to-hotel options and choose a nearby meal or walk if time allows."] },
      { day: 2, title: "Riverside and temple area", activities: ["Choose riverside sights such as Wat Arun or Wat Pho after checking current opening, ticket and visitor information.", "Check local dress and visitor guidance at religious sites, and leave time for river crossings and other transfers."] },
      { day: 3, title: "Explore a city neighborhood", activities: ["Pick a market, museum or shopping area that matches your interests and check its operating days and hours.", "Use current transit maps to group nearby stops instead of trying to cross the city repeatedly."] },
      { day: 4, title: "Flexible market or day-trip option", activities: ["Choose one market visit or day trip based on current schedules, travel time and your pace.", "If considering destinations outside central Bangkok, confirm the operator, departure point, return arrangements and cancellation terms before booking."] }
    ],
    localTransport: ["Use current BTS Skytrain and MRT information to check routes, operating hours, fares and payment options for your journey.", "River boats and ferries can be useful on routes they serve; check the operator's current stops and schedule before setting plans.", "Check taxi and ride-hailing availability, pickup rules and fare terms directly with the provider; coverage and conditions can change.", "Allow extra time for road traffic, transfers and walking, especially when connecting to a fixed booking."],
    budgetBdt: "No whole-trip total is quoted. Lodging, meals, local transport, attraction tickets and any day trip vary by date and travel style; compare current prices and terms before booking. International airfare is separate. Visa-related charges are not itemized; verify the current government e-Visa fee, bank/payment charges, and optional agency service fees separately.",
    quickAnswer: "This flexible four-day outline focuses on Bangkok, with one optional market or day trip. Group nearby sights, check current opening and transport information, and leave room for traffic or schedule changes. Verify entry requirements for your circumstances through official sources; this page is not a visa decision or live price quote. Visa-related charges are not itemized; verify the current government e-Visa fee, bank/payment charges, and optional agency service fees separately.",
    keyFacts: [
      { label: "Sample duration", value: "Four flexible days" },
      { label: "Route focus", value: "Bangkok, with one optional market or day trip" },
      { label: "Costs", value: "No trip total is quoted; check current prices for your dates" },
      { label: "Planning checks", value: "Confirm opening days, transit schedules and entry guidance" }
    ],
    faqs: [
      { question: "Are four days enough for Bangkok?", answer: "Four days can provide a flexible first outline for central sights and neighborhoods, with room for one market or day trip. If you add a longer excursion, reduce the number of city stops rather than packing the schedule." },
      { question: "What is a practical way to get around Bangkok?", answer: "Compare current BTS, MRT, river-boat, taxi and ride-hailing options for each journey. Check operating hours, stops, fares and pickup details directly with the relevant operator, and allow extra time for road traffic." },
      { question: "Should I include a day trip from Bangkok?", answer: "It depends on your interests and available time. Choose one excursion, then check current travel time, departure arrangements, operating schedules and return options before booking." },
      { question: "When should I visit Bangkok?", answer: "Choose dates based on your priorities, then check current weather, local events and attraction schedules. Conditions and opening information can change, so verify them close to travel." },
      { question: "Does this guide confirm entry or visa eligibility for Bangladeshi travelers?", answer: "No. Entry requirements depend on the traveler, purpose and current policy. Check the official Thai government visa or immigration guidance and relevant embassy information before booking." }
    ],
    schemaMarkup: {
      type: "DestinationGuide",
      description: "Bangkok destination planning guide",
      code: `{"@context":"https://schema.org","@type":"TouristDestination","name":"Bangkok"}`
    }
  },
  {
    id: "malaysia-guide",
    country: "Malaysia",
    title: "Kuala Lumpur Decoded: Skyscrapers, Green Parks, and Street Feasts",
    description: "Kuala Lumpur represents the best of Southeast Asia - an incredibly smooth, highly developed city where lush jungle tree lines merge seamlessly with steel-and-glass skyscrapers.",
    bestTimeToVisit: "May to July (dry season on the west coast, boasting minimal rain and stunning golden sunsets)",
    itinerary: [
      { day: 1, title: "Arrival & Twin Towers Walk", activities: ["Arrive at KLIA, board the high speed KLIA Ekspres (reaches city in 28 mins!)", "Check into your KLCC skyscraper apartment with tower views", "Stroll through KLCC Park and witness the colorful evening Lake Symphony water fountain show"] },
      { day: 2, title: "Batu Caves & Cultural Sights", activities: ["Take a ride-share to Batu Caves, climbing the 272 vibrant color steps into the limestone cavern guarded by Murugan's tall gold statue", "Stroll through the heritage Sultan Abdul Samad Building and historic Merdeka Square", "Delve into Chinatown for hipster iced coffee inside converted historical warehouses"] },
      { day: 3, title: "Bukit Bintang Mall Crawl & Food Alleys", activities: ["Marvel at the design inside Pavilion Mall", "Walk along the air-conditioned sky bridge from Pavilion to KLCC", "Spend the evening devouring world-class satay, noodles, and durian at the Jalan Alor Night Market"] },
      { day: 4, title: "Genting Highlands Day Trip", activities: ["Take an express bus from KL Sentral to Genting Highlands cable car station", "Ride the Awana Skyway cable car up into the clouds and cooler mountain breezes", "Spend the afternoon touring the theme parks or shopping at premium outlets"] }
    ],
    localTransport: ["GOKL Free City Bus (completely free inner-city shuttle running on major tourism routes!)", "LRT & MRT Train network (extremely safe, fully automated, direct access to all sights)", "Grab ride-share (massively popular, affordable for 2-4 travelers sharing)"],
    budgetBdt: "No whole-trip total is quoted. Airfare, accommodation, local transport, meals and attraction costs vary by date and travel style; compare current prices and terms before booking.",
    quickAnswer: "Kuala Lumpur stands out for modern, stress-free South Asian family travel. Local transport costs are minimal thanks to free GOKL buses and affordable MRT trains. Compare current accommodation, food and attraction prices for your dates rather than relying on a fixed budget figure; the total changes with room type, meals and how much you travel outside the city.",
    keyFacts: [
      { label: "Optimal Duration", value: "4 to 5 Days" },
      { label: "Budget check", value: "Compare current prices for your dates" },
      { label: "Free Transport Hack", value: "GOKL City Bus (Pink lines are completely free!)" },
      { label: "Top Family Daytrip", value: "Genting Highlands (45 mins away)" },
      {
        label: "Visa for Bangladeshis",
        value: "eVisa required - applied for fully online, with no embassy appointment"
      }
    ],
    faqs: [
      {
        question: "Is English widely spoken in Kuala Lumpur?",
        answer: "Yes, English is extremely common in Malaysia. Signs, menus, and transit announcements are heavily bilingual, making independent navigation a absolute breeze."
      },
      {
        question: "Are food outlets in Kuala Lumpur halal-friendly for Bangladeshi Muslims?",
        answer: "Yes, Malaysia is a Muslim-majority country with strict JAKIM halal certification standards. Virtually all Malaysian, Mamak (Indian Muslim), and international fast-food restaurants across Kuala Lumpur are certified halal."
      },
      {
        question: "What is the best way to travel from KLIA airport to central Kuala Lumpur?",
        answer: "The fastest option is the high-speed KLIA Ekspres train, reaching KL Sentral station in 28 minutes for RM 55. For families or groups with heavy luggage, a pre-arranged airport transfer or Grab ride (RM 65-85) directly to your hotel is economical and convenient."
      },
      {
        question: "How many days are ideal for a vacation in Kuala Lumpur from Dhaka?",
        answer: "4 to 5 days is recommended for a balanced first trip. This gives you 2 days for city sights (KLCC Twin Towers, Bukit Bintang, Merdeka Square), 1 day for Batu Caves and Chinatown, and 1 full day for the mountain attractions and theme parks of Genting Highlands."
      },
      {
        question: "Do Bangladeshi citizens need a visa for Malaysia, and how is it applied for?",
        answer: "Yes, an eVisa is required. The application goes entirely online at malaysiavisa.imi.gov.my - there is no embassy appointment and no physical passport drop-off. You upload high-resolution bio-data page scans, professional passport photos, and bank statements for the last 3 months. The IMI fee page (checked 24 December 2026) shows a processing charge of RM105.00, a separate visa fee set by nationality, and a convenience charge of 0.8% for e-commerce and Mastercard payment or 1.7% for an e-wallet. The page does not state the Bangladeshi nationality rate, so check your own total on the portal at the payment step. The department publishes 2 to 7 working days for processing, excluding weekends, public holidays and any query stage, and advises applying at least 14 days before departure (checked 6 November 2026)."
      }
    ],
    schemaMarkup: {
      type: "DestinationGuide",
      description: "Malaysia itineraries",
      code: `{
  "@context": "https://schema.org",
  "@type": "TouristDestination",
  "name": "Kuala Lumpur"
}`
    }
  },
  {
    id: "dubai-guide",
    country: "UAE",
    title: "Dubai Destination Guide from Bangladesh: A Flexible Four-Day Plan",
    description: "A flexible starting point for Dubai, with ideas for Downtown, the Creek, a waterfront area and an optional desert excursion. Check current attraction access, transport, tour terms and entry requirements for your dates.",
    bestTimeToVisit: "Choose dates around your preferred weather, outdoor plans and local events. Check current weather conditions, attraction calendars and operator schedules before booking; outdoor conditions can affect plans.",
    itinerary: [
      { day: 1, title: "Arrive and settle into your chosen area", activities: ["Keep the first day light around arrival time and accommodation location.", "Check current airport-to-hotel transport options and choose a nearby meal or walk if time permits."] },
      { day: 2, title: "Downtown sights", activities: ["Choose the Downtown attractions that fit your interests, checking official access, ticket and opening information for your date.", "Leave time for walking, security procedures and transfers between venues."] },
      { day: 3, title: "Dubai Creek and historic neighborhoods", activities: ["Explore a section of the Creek or a historic neighborhood after checking current visitor access and operating hours.", "If using a boat crossing or local market, confirm service and payment details with the operator on the day."] },
      { day: 4, title: "Waterfront or optional desert excursion", activities: ["Choose a waterfront walk or one desert excursion based on weather, current availability and your pace.", "For a tour, verify the operator, pickup location, included items, safety requirements, cancellation terms and return time before booking."] }
    ],
    localTransport: ["Check current RTA information for Metro, Tram and bus routes, service notices, fare rules and Nol-card use.", "For taxi and ride-hailing journeys, confirm pickup, fare and payment terms with the provider; coverage and conditions can change.", "Compare airport transfer options by pickup point, luggage arrangements, cancellation terms and total journey time.", "Allow extra time for road traffic, walking and transfers, especially when connecting to a timed attraction or tour pickup."],
    budgetBdt: "No whole-trip total is quoted. Airfare, accommodation, local transport, attraction tickets, meals and any tour vary by date and travel style; compare current prices and terms before booking. Entry-related charges should be checked separately through official or authorized channels.",
    quickAnswer: "This flexible four-day outline combines a Downtown visit, a Creek-area walk and one optional waterfront or desert activity. Check current access, transport and tour terms, and leave room for traffic and schedule changes. Verify entry requirements for your circumstances through official sources; this page is not a visa decision or live price quote.",
    keyFacts: [
      { label: "Sample duration", value: "Four flexible days" },
      { label: "Route focus", value: "Downtown, the Creek area and one optional excursion" },
      { label: "Costs", value: "No trip total is quoted; check current prices for your dates" },
      { label: "Planning checks", value: "Confirm attraction access, transport, tour terms and entry guidance" }
    ],
    faqs: [
      { question: "Are four days enough for Dubai?", answer: "Four days can provide a flexible first outline for a Downtown visit, a Creek-area walk and one optional excursion. If you add a longer tour, reduce the number of other stops rather than packing the schedule." },
      { question: "What is a practical way to get around Dubai?", answer: "Compare current Metro, Tram, bus, taxi and ride-hailing options for each journey. Check route coverage, service hours, fare rules and payment options with the relevant operator, and allow time for traffic." },
      { question: "Should I book a desert tour in advance?", answer: "Check current availability, pickup arrangements, inclusions, safety requirements and cancellation terms with the operator. Consider weather and your own mobility or health needs before choosing an activity." },
      { question: "When should I visit Dubai?", answer: "Choose dates based on your priorities and check current weather, outdoor conditions, event calendars and attraction schedules. Conditions and opening information can change, so verify them close to travel." },
      { question: "Does this guide confirm UAE visa eligibility for Bangladeshi travelers?", answer: "No. Entry requirements depend on the traveler, purpose and current policy. Check official UAE immigration guidance or an authorized channel before booking." }
    ],
    schemaMarkup: {
      type: "DestinationGuide",
      description: "Dubai destination planning guide",
      code: `{"@context":"https://schema.org","@type":"TouristDestination","name":"Dubai"}`
    }
  },
  {
    id: "singapore-guide",
    country: "Singapore",
    title: "Singapore Destination Guide from Bangladesh: A Flexible Four-Day Plan",
    description: "A flexible first-visit outline for Singapore, with ideas for Marina Bay, Gardens by the Bay, heritage neighborhoods and Sentosa. Check current opening, access, transport and entry details for your dates.",
    bestTimeToVisit: "Choose dates around your interests, preferred weather and local events. Check current weather, attraction calendars and public-holiday schedules before booking; opening times and event schedules can change.",
    itinerary: [
      { day: 1, title: "Arrive and explore at an easy pace", activities: ["Plan around your arrival time and allow time to reach your accommodation.", "If visiting Jewel Changi or another airport attraction, check current access and operating information before building it into the day."] },
      { day: 2, title: "Marina Bay and Gardens by the Bay", activities: ["Choose the Marina Bay sights and Gardens by the Bay areas that interest you, checking current opening hours, access and ticket conditions.", "If you want to see a light or sound show, check the organizer's current schedule for your date and arrive with a flexible plan."] },
      { day: 3, title: "Explore a heritage neighborhood", activities: ["Choose Little India, Kampong Glam, Chinatown or another area based on your interests; check opening days for specific museums, shops and places of worship.", "For dietary needs, confirm ingredients and any certification directly with the venue rather than relying on a neighborhood-wide assumption."] },
      { day: 4, title: "Sentosa or a second city day", activities: ["Choose Sentosa or another city area based on your interests, current attraction access and the time available.", "Check transport and ticket arrangements in advance, and leave a suitable buffer for your onward flight or other departure plans."] }
    ],
    localTransport: ["Use the current MRT and public-bus network information to plan routes, operating hours, fares and transfers.", "Before relying on a contactless bank card, check which cards are accepted, any foreign-card fees and the current fare-payment rules; consider an alternative payment method.", "Compare taxi and ride-hailing options for journeys where public transit is less convenient, and confirm pickup and fare terms with the provider.", "Allow time for walking, station transfers and queues, especially when connecting to a timed attraction or airport departure."],
    budgetBdt: "No whole-trip total is quoted. Accommodation, meals, local transport, attraction tickets and optional activities vary by date and travel style; compare current prices and terms before booking. International airfare and entry-related charges should be checked separately.",
    quickAnswer: "This flexible four-day outline combines Singapore's waterfront, a heritage neighborhood and an optional Sentosa visit. Check current attraction access, transit and event schedules, and leave room for transfers and queues. Verify entry requirements for your circumstances through official sources; this page is not a visa decision or live price quote.",
    keyFacts: [
      { label: "Sample duration", value: "Four flexible days" },
      { label: "Route focus", value: "Marina Bay, a heritage neighborhood and optional Sentosa" },
      { label: "Costs", value: "No trip total is quoted; check current prices for your dates" },
      { label: "Planning checks", value: "Confirm attraction access, transit payment rules and entry guidance" }
    ],
    faqs: [
      { question: "Are four days enough for Singapore?", answer: "Four days can work as a flexible first outline for central sights, one heritage neighborhood and an optional Sentosa visit. If you add more paid attractions or longer visits, reduce the number of stops rather than overloading each day." },
      { question: "What is a practical way to get around Singapore?", answer: "Plan with current MRT and public-bus information, and compare taxi or ride-hailing for journeys where they fit better. Check current fare-payment rules and foreign-card fees before relying on a bank card for transit." },
      { question: "Should I include Sentosa in a short Singapore trip?", answer: "It depends on your interests and the attractions you want to visit. Check current access, opening times, tickets and travel arrangements, then allow enough time for the return journey." },
      { question: "Does this guide confirm Singapore visa eligibility for Bangladeshi travelers?", answer: "No. Entry requirements depend on the traveler, purpose and current policy. Check the Singapore government's official immigration guidance and relevant Bangladesh mission information before booking." }
    ],
    schemaMarkup: {
      type: "DestinationGuide",
      description: "Singapore destination planning guide",
      code: `{"@context":"https://schema.org","@type":"TouristDestination","name":"Singapore"}`
    }
  },
  {
    id: "maldives-guide",
    country: "Maldives",
    title: "Maldives Destination Guide from Bangladesh: Islands & Flexible Planning",
    description: "Plan a Maldives stay around one island base, with room to compare local-island and resort options, transfers and marine activities. Check current access, transfer schedules, local rules and entry details for your dates.",
    bestTimeToVisit: "Choose dates around your preferred weather, sea conditions and activities. Check current marine conditions, local weather and transfer schedules before booking; conditions can vary by atoll and change quickly.",
    itinerary: [
      { day: 1, title: "Arrive and confirm your onward transfer", activities: ["Plan around your international arrival and keep the first day flexible.", "Confirm where your onward transfer departs, how to check in and what happens if your flight is delayed."] },
      { day: 2, title: "Travel to one island base", activities: ["Choose an inhabited island or resort base after comparing accommodation, access, local rules and available activities.", "Check the current boat or domestic-flight schedule and keep plans light after arrival."] },
      { day: 3, title: "Explore at an island pace", activities: ["Choose a beach, local walk or activity offered by your accommodation or a current local operator.", "Check local visitor guidance and respect any access, clothing or environmental rules that apply at the location."] },
      { day: 4, title: "Optional marine activity or relaxed day", activities: ["If conditions and your interests allow, compare snorkeling or other marine excursions with a local operator.", "Ask about safety equipment, weather cancellation, wildlife practices, inclusions and return arrangements before booking."] },
      { day: 5, title: "Return and departure buffer", activities: ["Confirm the return transfer against your international flight and leave a practical buffer for weather or schedule changes.", "Consider staying near the departure airport the night before an early flight if the transfer plan is uncertain."] }
    ],
    localTransport: ["Inter-island travel may involve scheduled ferries, speedboats or domestic flights; confirm the current operator, departure point, baggage terms and schedule.", "Ask your accommodation or transfer provider how delays, missed connections, weather changes and cancellations are handled.", "Check whether your island base is reachable on your arrival and departure days; do not assume transfers run at every flight time.", "Compare the full transfer route and terms before paying, including any required local connections or overnight stays."],
    budgetBdt: "No whole-trip total is quoted. Accommodation, transfers, meals, activities and any applicable local charges vary by island, date and travel style; compare current prices and what is included before booking. International airfare and entry requirements should be checked separately.",
    quickAnswer: "This five-day outline centers on one island base, with an optional marine activity and a return-transfer buffer. Compare local-island and resort stays, confirm transfers for your dates and check current weather and operator terms. Verify entry requirements for your circumstances through official sources; this page is not a visa decision or live price quote.",
    keyFacts: [
      { label: "Sample duration", value: "Five flexible days, including transfer buffers" },
      { label: "Route focus", value: "One island base with optional marine activities" },
      { label: "Stay style", value: "Compare inhabited-island and resort options" },
      { label: "Costs", value: "No trip total is quoted; check current prices and inclusions" }
    ],
    faqs: [
      { question: "How many days should I plan for the Maldives?", answer: "This outline uses five flexible days around one island base. If your stay is shorter, avoid adding multiple island transfers unless the current schedules and connection buffers fit your dates." },
      { question: "How do I choose between a local island and a resort?", answer: "Compare accommodation, meals, activities, transfer arrangements, local visitor rules and the total current price for your dates. Check directly with the property about what is included and any restrictions." },
      { question: "How should I arrange island transfers?", answer: "Confirm the operator, departure point, schedule, baggage terms and missed-connection policy directly with your accommodation or transfer provider. Leave a buffer for weather and schedule changes." },
      { question: "Does this guide confirm entry or visa eligibility for Bangladeshi travelers?", answer: "No. Entry requirements depend on the traveler and current policy. Check the Maldives Immigration guidance and any required pre-arrival steps for your circumstances before booking." }
    ],
    schemaMarkup: {
      type: "DestinationGuide",
      description: "Maldives island destination planning guide",
      code: `{"@context":"https://schema.org","@type":"TouristDestination","name":"Maldives"}`
    }
  },
  {
    id: "london-guide",
    country: "London, United Kingdom",
    title: "London Destination Guide from Bangladesh: Landmarks & Planning",
    description: "Plan a London visit around its landmarks, river experiences and neighborhoods. This guide organizes existing URAL attraction-planning material; schedules, access and prices should be checked for your dates.",
    bestTimeToVisit: "Choose dates around your preferred weather, daylight and event calendar; check local conditions and attraction opening information before booking.",
    itinerary: [
      { day: 1, title: "Westminster and the Thames", activities: ["Plan a walk around Westminster and the river using current access information.", "Choose a river or city-view activity and confirm its schedule before travel."] },
      { day: 2, title: "Tower of London and central sights", activities: ["Set aside time for the Tower of London and nearby riverfront sights.", "Check official ticket, entry and opening details for your chosen date."] },
      { day: 3, title: "A flexible final day", activities: ["Choose a museum, viewpoint or neighborhood based on your interests and opening hours.", "Use current Transport for London service information to plan local journeys."] }
    ],
    localTransport: ["Use current Transport for London route, fare and service information.", "Allow time for walking, interchange and service changes; check the route on the day.", "Confirm airport-transfer options and terms with the relevant operator."],
    budgetBdt: "No trip total is quoted. Airfare, accommodation, local transport and attraction costs vary by date and traveler; check live prices before booking.",
    quickAnswer: "Plan a London visit around the landmarks and experiences that matter to you, then check current transport, opening hours and ticket terms for your travel dates. This page is a destination overview, not a live price quote or visa decision.",
    keyFacts: [
      { label: "Planning focus", value: "Landmarks, museums, river experiences and local transport" },
      { label: "Ticket prices", value: "Check the provider for your date" },
      { label: "Entry requirements", value: "Check current official UK guidance" }
    ],
    faqs: [
      { question: "How should I plan a first London visit?", answer: "Group nearby sights by area, check each attraction's current opening and ticket conditions, and leave time for local travel between stops." },
      { question: "Can I rely on an attraction price example?", answer: "Treat third-party price examples as indicative unless confirmed for your dates at checkout. The provider's current terms control." },
      { question: "Where should I check transport details?", answer: "Use current Transport for London information for routes, service updates and fares, and confirm airport-transfer terms with the operator." },
      { question: "Does this page confirm UK visa eligibility?", answer: "No. Visa and entry requirements depend on the traveler and can change. Check current official UK guidance before booking." }
    ],
    schemaMarkup: { type: "DestinationGuide", description: "London destination planning guide", code: `{"@context":"https://schema.org","@type":"TouristDestination","name":"London"}` }
  },
  {
    id: "italy-guide",
    country: "Rome, Milan & Venice, Italy",
    title: "Italy Itinerary from Bangladesh: Rome, Milan & Venice",
    description: "A flexible multi-city outline for travelers considering Rome, Milan and Venice. Use it to compare the pace and sequence, then confirm current transport, attraction access and entry requirements for your dates.",
    bestTimeToVisit: "Choose dates around your preferred weather, daylight and local events. Check opening calendars and current transport schedules before settling the route, especially around holidays and major events.",
    itinerary: [
      { day: 1, title: "Arrive and settle in Rome", activities: ["Keep the first day flexible around your arrival time and accommodation location.", "Choose a nearby walk or meal rather than relying on a tight, timed attraction booking."] },
      { day: 2, title: "Rome's historic center", activities: ["Plan a focused visit around the Colosseum and nearby archaeological sites; check official access, ticket and opening information for your date.", "Leave time for walking between areas and for security or entry procedures."] },
      { day: 3, title: "Transfer to Milan", activities: ["Compare current intercity rail and other available options, including station locations, luggage and total door-to-door time.", "After arrival, keep the afternoon light and check current visitor information for the Duomo area."] },
      { day: 4, title: "Milan at a flexible pace", activities: ["Choose a museum, neighborhood or landmark based on your interests and confirmed opening hours.", "Avoid stacking multiple timed-entry visits before checking distances and booking terms."] },
      { day: 5, title: "Transfer to Venice", activities: ["Check the current route and schedule to Venice and allow time for station access and onward local transport.", "Use the remaining time for an unhurried walk near your accommodation or the historic center."] },
      { day: 6, title: "Venice and departure planning", activities: ["Choose a short list of sights or an optional lagoon-area visit only after checking current services and opening times.", "Allow a practical buffer for your departure connection; confirm airport or station transfer details with the operator."] }
    ],
    localTransport: ["For intercity legs, compare current rail and other available services by door-to-door time, station location, luggage rules and fare conditions.", "In each city, check current public-transport routes, service notices and ticket rules with the local operator.", "Venice has different local travel patterns from road-based cities; verify the current route from your arrival point to your accommodation before booking.", "Build in time for walking, transfers and service changes; recheck the journey on the day."],
    budgetBdt: "No whole-trip total is quoted. Airfare, accommodation, intercity travel, local transport, meals and attraction tickets vary by date and travel style; compare current prices before booking.",
    quickAnswer: "This six-day outline links Rome, Milan and Venice at a deliberately flexible pace. Compare the city order and travel connections for your dates, and check attraction access, transport schedules and entry requirements before booking; this page is not a live price quote or visa decision.",
    keyFacts: [
      { label: "Route focus", value: "Rome, Milan and Venice" },
      { label: "Sample duration", value: "Six days across three city bases; reduce stops or add nights if the pace feels tight" },
      { label: "Tickets and schedules", value: "Check current official or operator information for your travel dates" },
      { label: "Entry requirements", value: "Check current official Italian and Schengen guidance for your circumstances" }
    ],
    faqs: [
      { question: "Is six days enough for Rome, Milan and Venice?", answer: "The outline uses six days across three city bases, but two intercity transfers make the pace active. If you prefer slower travel, remove a city or add nights rather than trying to fit every landmark in." },
      { question: "How should I travel between the cities?", answer: "Compare currently available rail and other options for your dates. Check door-to-door time, station locations, luggage conditions, fare rules and the time needed to reach your accommodation." },
      { question: "Should I book attraction tickets in advance?", answer: "Check each attraction's official opening calendar, timed-entry requirements and ticket terms for your date. Book only after confirming the schedule and cancellation conditions." },
      { question: "Does this itinerary confirm Schengen visa eligibility?", answer: "No. Visa and entry decisions depend on your circumstances and current rules. Check the official Italian or relevant Schengen authority guidance before booking." }
    ],
    schemaMarkup: { type: "DestinationGuide", description: "Italy destination planning guide", code: `{"@context":"https://schema.org","@type":"TouristDestination","name":"Italy"}` }
  },
  {
    id: "paris-guide",
    country: "Paris, France",
    title: "Paris Itinerary from Bangladesh: Landmarks & Planning",
    description: "A flexible Paris outline for travelers planning around museums, landmarks and the Seine. Check current attraction access, local transport and entry requirements for your dates.",
    bestTimeToVisit: "Choose dates around your preferred weather, daylight and local events. Check current opening calendars and transport information before booking, particularly during public holidays and major events.",
    itinerary: [
      { day: 1, title: "Arrival and a gentle first walk", activities: ["Keep plans light around your arrival time and accommodation location.", "Choose a nearby neighborhood walk or river-side area, and confirm any booked activity's operating schedule."] },
      { day: 2, title: "The Louvre area and central Paris", activities: ["Plan a focused visit to the Louvre only after checking its official opening calendar, entry conditions and ticket options for your date.", "Leave time for the surrounding gardens and nearby central sights; check local access information before setting a tight schedule."] },
      { day: 3, title: "Eiffel Tower and Seine", activities: ["Check current access and timed-entry terms before planning an Eiffel Tower visit.", "If choosing a Seine cruise, confirm the departure point, schedule and operating conditions with the provider."] },
      { day: 4, title: "A flexible final day", activities: ["Choose another museum, viewpoint or neighborhood based on your interests and confirmed opening hours.", "Allow time for local travel and keep a buffer before your onward flight or train."] }
    ],
    localTransport: ["Check current public-transport routes, service notices and ticket rules with the local operator before each journey.", "Allow time for walking and transfers; compare the station or airport location with your accommodation rather than relying on a map distance alone.", "Confirm airport-transfer options, schedules, luggage conditions and fare terms with the operator for your travel date.", "For timed-entry attractions and river activities, plan the route to the stated entrance or departure point and recheck it on the day."],
    budgetBdt: "No whole-trip total is quoted. Airfare, accommodation, local transport, meals and attraction tickets vary by date and travel style; compare current prices and terms before booking.",
    quickAnswer: "Plan Paris around a short list of museums, landmarks and river experiences, leaving time to move between them. Check current opening times, ticket conditions, transport schedules and entry requirements for your dates; this guide is not a live price quote or visa decision.",
    keyFacts: [
      { label: "Planning focus", value: "Museums, landmarks, the Seine and neighborhood time" },
      { label: "Sample duration", value: "Four flexible days; add time if you prefer a slower pace or more museums" },
      { label: "Tickets and schedules", value: "Check current official or operator information for your dates" },
      { label: "Entry requirements", value: "Check current official French and Schengen guidance for your circumstances" }
    ],
    faqs: [
      { question: "How many days should I plan for Paris?", answer: "This outline gives four flexible days, but the right length depends on your interests and pace. Pick a few priorities and leave space for travel between them rather than trying to cover every major sight." },
      { question: "Should I reserve Louvre or Eiffel Tower tickets in advance?", answer: "Check each attraction's official opening calendar, entry requirements and ticket terms for your date. If timed entry is offered, confirm the selected time and cancellation conditions before booking." },
      { question: "How should I plan local transport?", answer: "Use current route and service information from the local operator, allow time for station access and transfers, and recheck the route on the day." },
      { question: "Does this guide confirm Schengen visa eligibility?", answer: "No. Visa and entry decisions depend on your circumstances and current rules. Check the official French or relevant Schengen authority guidance before booking." }
    ],
    schemaMarkup: { type: "DestinationGuide", description: "Paris destination planning guide", code: `{"@context":"https://schema.org","@type":"TouristDestination","name":"Paris"}` }
  },
  {
    id: "new-york-guide",
    country: "New York City, USA",
    title: "New York City Itinerary from Bangladesh: Landmarks & Planning",
    description: "A flexible New York City outline for planning around harbor sights, parks, museums and neighborhoods. Check current attraction access, local transport and entry requirements for your dates.",
    bestTimeToVisit: "Choose dates around your preferred weather, daylight and local event calendar. Check attraction opening information and current transport service notices before finalizing the plan.",
    itinerary: [
      { day: 1, title: "Arrival and a nearby first walk", activities: ["Keep the first day light around your arrival time, accommodation and airport transfer.", "Choose a nearby neighborhood or public space, and check current local conditions before setting a timed activity."] },
      { day: 2, title: "Harbor and Statue of Liberty planning", activities: ["If visiting the Statue of Liberty, confirm the official ferry departure point, schedule, ticket terms and security requirements for your date.", "Allow time for the full harbor visit and the return journey; avoid adding several distant attractions to the same day."] },
      { day: 3, title: "Central Park and a museum", activities: ["Choose a section of Central Park and one museum or cultural stop based on current opening hours and your interests.", "Check the museum's official entry and ticket information, and leave time for local travel between stops."] },
      { day: 4, title: "Neighborhoods and departure buffer", activities: ["Pick one or two neighborhoods or viewpoints rather than trying to cover the whole city.", "Leave a practical buffer for airport or station travel and verify the current route before departure."] }
    ],
    localTransport: ["Use current Metropolitan Transportation Authority route, service and fare information for subway and bus journeys.", "Compare airport-transfer options using the actual terminal, accommodation address, luggage and time of travel; confirm fares and terms with the operator.", "Check the official ferry operator's departure location and schedule before planning harbor attractions.", "Allow time for walking, transfers and service changes; recheck important connections on the day."],
    budgetBdt: "No whole-trip total is quoted. Airfare, accommodation, local transport, meals and attraction tickets vary by date and travel style; compare current prices and terms before booking.",
    quickAnswer: "Plan New York City around a few priorities—such as a harbor visit, a park, a museum and selected neighborhoods—and allow time to move between them. Check current attraction access, transport service and entry requirements for your dates; this page is not a live price quote or visa decision.",
    keyFacts: [
      { label: "Planning focus", value: "Harbor sights, parks, museums and selected neighborhoods" },
      { label: "Sample duration", value: "Four flexible days; choose a smaller set of priorities if your stay is shorter" },
      { label: "Tickets and services", value: "Check current official or operator information for your dates" },
      { label: "Entry requirements", value: "Check current official U.S. guidance for your circumstances" }
    ],
    faqs: [
      { question: "How many days should I plan for New York City?", answer: "This outline uses four flexible days, but the right duration depends on your interests and arrival or departure times. Focus on a few areas and leave time for travel between them." },
      { question: "What should I check before visiting the Statue of Liberty?", answer: "Confirm the official ferry departure point, schedule, ticket terms and security instructions for your date. Allow time for the harbor trip and return transfer." },
      { question: "How should I plan public transport?", answer: "Check current subway and bus routes, service notices and fare information with the Metropolitan Transportation Authority, then recheck important connections on the day." },
      { question: "Does this guide confirm U.S. visa eligibility?", answer: "No. Visa and entry decisions depend on your circumstances and current rules. Check current official U.S. guidance before booking." }
    ],
    schemaMarkup: { type: "DestinationGuide", description: "New York City destination planning guide", code: `{"@context":"https://schema.org","@type":"TouristDestination","name":"New York City"}` }
  },
  {
    id: "kashmir-guide",
    country: "Pakistan",
    title: "Azad Kashmir Destination Guide from Bangladesh: Neelum Valley & Planning",
    description: "Plan an Azad Kashmir trip focusing on the Neelum Valley, Muzaffarabad, and Rawalakot. Check current road conditions and Pakistan entry requirements for Bangladeshi passports.",
    bestTimeToVisit: "Check seasonal road access in the Neelum Valley before travel; summer months offer the most reliable weather.",
    itinerary: [
      { day: 1, title: "Arrival in Islamabad & Travel to Muzaffarabad", activities: ["Arrive in Islamabad and arrange road transport to Muzaffarabad.", "Check the official travel advisories for the route before departing."] },
      { day: 2, title: "Muzaffarabad to Neelum Valley", activities: ["Travel into the Neelum Valley, stopping at Keran or Sharda.", "Verify local hotel bookings and weather conditions."] },
      { day: 3, title: "Kel, Arang Kel & Return", activities: ["Explore Arang Kel if access is open, then begin the journey back.", "Always allow buffer time for mountain road travel."] }
    ],
    localTransport: ["Hire a private vehicle or use local transport options from Islamabad.", "Confirm route safety and border-area requirements with a local operator.", "Mountain roads require experienced drivers."],
    budgetBdt: "No trip total is quoted. Airfare to Islamabad, local transport, and accommodation vary by date; check live prices before booking.",
    quickAnswer: "Apply for a Pakistan Tourist Visa online. Fly from Dhaka to Islamabad, then travel by road to Muzaffarabad and the Neelum Valley. Check current road access and entry requirements before travel.",
    keyFacts: [
      { label: "Planning focus", value: "Neelum Valley, Muzaffarabad, mountain landscapes" },
      { label: "Access", value: "Road travel from Islamabad" },
      { label: "Entry requirements", value: "Check current Pakistan eVisa rules for BD passports" }
    ],
    faqs: [
      { question: "How do I reach Azad Kashmir from Dhaka?", answer: "Fly to Islamabad and arrange road transport to Muzaffarabad." },
      { question: "Is a visa required?", answer: "Yes, Bangladeshi citizens must apply for a Pakistan visa before travel." }
    ],
    schemaMarkup: { type: "DestinationGuide", description: "Azad Kashmir destination planning guide", code: `{"@context":"https://schema.org","@type":"TouristDestination","name":"Azad Kashmir"}` }
  },
  {
    id: "japan-guide",
    country: "Japan",
    title: "Japan Destination Guide from the UK: Tokyo, Osaka, Kyoto",
    description: "A flexible Japan planning guide for UK travellers considering Tokyo, Osaka and Kyoto. Use the outline to shape a trip, then check current flight, rail and entry details for your dates.",
    bestTimeToVisit: "Choose dates around your interests — cherry blossom (late March to early April), autumn colour (November) or shoulder months for fewer crowds. Check current weather, attraction calendars and rail schedules before booking; conditions and operating hours can vary.",
    itinerary: [
      { day: 1, title: "Arrive in Tokyo", activities: ["Keep the first day flexible around arrival time, accommodation and jet-lag recovery.", "Choose a nearby walk or meal, and confirm the current route from Narita (NRT) or Haneda (HND) with your transport provider."] },
      { day: 2, title: "Tokyo core — Asakusa, Ueno, Akihabara", activities: ["Plan a focused visit to Senso-ji and nearby streets after checking current opening hours and visitor guidance.", "Group Ueno Park museums and Akihabara in the same area to minimise cross-city travel."] },
      { day: 3, title: "Tokyo west — Shinjuku, Shibuya, Harajuku", activities: ["Choose observation decks, parks or shopping areas based on current access and ticket conditions.", "Use current Tokyo Metro and JR Yamanote Line information to plan routes and transfers."] },
      { day: 4, title: "Shinkansen to Kyoto", activities: ["Book Shinkansen seats in advance where possible; compare Nozomi, Hikari and Kodama services for your JR Pass status.", "Leave luggage at the station or use takkyubin (luggage forwarding) if staying in central Kyoto with small bags only."] },
      { day: 5, title: "Kyoto — Gion, Higashiyama, Arashiyama", activities: ["Focus on one corridor (e.g., Higashiyama temples or Arashiyama bamboo grove) rather than trying to cover both in one day.", "Check current bus and subway routes, and confirm temple opening hours before setting a fixed schedule."] },
      { day: 6, title: "Day trip or second Kyoto day", activities: ["Choose Nara (Todai-ji, deer park) or a second Kyoto area based on current train times and your pace.", "If visiting Nara, confirm the Kintetsu or JR Nara Line schedule and return arrangements."] },
      { day: 7, title: "Shinkansen to Osaka", activities: ["The Shinkansen reaches Shin-Osaka in around 15 minutes; allow extra time to reach central Osaka and check in.", "Choose an evening walk in Dotonbori or a nearby neighbourhood based on current conditions."] },
      { day: 8, title: "Osaka — Umeda, Namba, Osaka Castle", activities: ["Group Umeda sky views, Osaka Castle Park and Namba food streets in a logical sequence; check the metro map for connections.", "Check Osaka Castle tower opening hours and the current Osaka Metro service map before travel."] },
      { day: 9, title: "Flexible day — day trip or deeper Osaka", activities: ["Choose Kobe (harbour, beef), Himeji Castle or a second Osaka neighbourhood based on current rail times and interests.", "If doing a day trip, confirm return train times and allow a buffer before any evening departure."] },
      { day: 10, title: "Departure from Kansai (KIX) or return to Tokyo", activities: ["Check the current airport express or limousine bus schedule against your flight time.", "If connecting via Tokyo, compare Shinkansen and domestic-flight options for door-to-door time and luggage terms."] }
    ],
    localTransport: [
      "Japan Rail Pass: compare current 7/14/21-day prices and eligibility against point-to-point fares. Purchase and exchange conditions depend on the seller; check the official site before buying.",
      "IC cards (Suica, PASMO, ICOCA): check current availability and device compatibility for physical or mobile cards. They work on many trains, subways, buses and at participating shops.",
      "Shinkansen: reserve seats at ticket machines or via the JR East/West/Central apps; Nozomi and Mizuho services require an additional special ticket with the national JR Pass; check current conditions.",
      "Metro and city buses: use current operator apps or Google Maps for routes, operating hours and fares; allow time for walking between platforms and station exits.",
      "Airport access: Narita Express (N'EX) or Keisei Skyliner from NRT; Tokyo Monorail or Keikyu Line from HND; Haruka Express or Nankai Airport Express from KIX. Compare current schedules and luggage terms.",
      "Taxis and ride-hailing: available in major cities; confirm pickup rules and fare terms with the provider. Cash is still common for taxi payment."
    ],
    budgetBdt: "No whole-trip total is quoted. Compare current flight and rail fares in GBP for your dates, including any additional fees. Accommodation, meals, local transport and attraction tickets vary by date and travel style; compare current prices and terms before booking.",
    quickAnswer: "This ten-day outline links Tokyo, Kyoto and Osaka at a deliberately flexible pace. Visitors travelling on a full British citizen passport can normally visit for up to 90 days without applying for a visa before travel (GOV.UK Japan entry requirements, checked 7 December 2026). Compare current flight, rail and accommodation prices for your dates; this page is not a live price quote or visa decision.",
    keyFacts: [
      { label: "Route focus", value: "Tokyo, Kyoto, Osaka — three main bases with Shinkansen links" },
      { label: "Sample duration", value: "Ten flexible days; reduce stops or add nights if the pace feels tight" },
      { label: "Entry for British citizens", value: "Up to 90 days without applying for a visa before travel (GOV.UK, checked 7 Dec 2026)" },
      { label: "Rail planning", value: "Compare JR Pass price vs. point-to-point Shinkansen fares for your dates" },
      { label: "Cash culture", value: "Many small shops and temples prefer cash; carry JPY alongside cards" }
    ],
    faqs: [
      { question: "Do UK citizens need a visa for Japan?", answer: "According to GOV.UK, travellers with a full British citizen passport can normally visit for tourism or business for up to 90 days without applying for a visa before travel. Entry is decided by Japanese authorities. Check current requirements for your passport and purpose before travelling." },
      { question: "Should I buy a Japan Rail Pass?", answer: "From October 2023 the JR Pass price increased significantly. Compare the current 7/14/21-day ordinary pass price against point-to-point Shinkansen fares for your specific route; whether a pass pays off depends on your route and the current fares. Regional passes (e.g., JR West Kansai, JR East Tohoku) may be better value for single-region itineraries." },
      { question: "What is the best way to get from the airport to central Tokyo?", answer: "From Narita (NRT): Narita Express (N'EX, ~60 min, covered by JR Pass) or Keisei Skyliner (~41 min, not JR Pass). From Haneda (HND): Tokyo Monorail to Hamamatsucho (~20 min, JR Pass) or Keikyu Line to Shinagawa (~15 min, not JR Pass). Compare current schedules and luggage terms." },
      { question: "Can I use contactless bank cards on Japanese transit?", answer: "Physical contactless bank cards are not widely accepted on subway or JR gates. Consider a physical Suica, PASMO or ICOCA card, or a compatible mobile IC card. Availability and device support vary; check the operator’s current guidance." },
      { question: "When should I visit for cherry blossoms?", answer: "Tokyo/Kyoto/Osaka peak bloom is typically late March to early April, but dates shift each year. Check current blossom forecasts and local reports before booking." },
      { question: "Is Japan a cash-only country?", answer: "Cards are accepted at most hotels, department stores, chain restaurants and major attractions. Many small eateries, temples, shrines and local shops prefer cash. Carry JPY for small purchases and temple offerings. Check whether your card is supported by the ATM and your bank; acceptance and fees vary." }
    ],
    schemaMarkup: {
      type: "DestinationGuide",
      description: "Japan destination planning guide from the UK",
      code: `{"@context":"https://schema.org","@type":"TouristDestination","name":"Japan"}`
    }
  },
  {
    id: "china-guide",
    country: "China",
    title: "China Destination Guide from the UK: Shanghai & Beijing",
    description: "A flexible China planning guide for UK travellers considering Shanghai and Beijing. Use the outline to shape a two-city trip, then check current flight, rail and entry details for your dates.",
    bestTimeToVisit: "Choose dates around your interests — spring (March to April) and autumn (September to November) are generally comfortable for city sightseeing; summer is hot and humid and Chinese public holidays bring heavy domestic crowds. Check current weather, attraction calendars and high-speed rail schedules before booking; conditions and operating hours can vary.",
    itinerary: [
      { day: 1, title: "Arrive in Shanghai", activities: ["Keep the first day flexible around arrival time, accommodation and jet-lag recovery.", "Choose a nearby walk or meal, and confirm the current route from Hongqiao (SHA) or Pudong (PVG) with your transport provider."] },
      { day: 2, title: "Shanghai — The Bund, Yu Garden, People's Square", activities: ["Plan a focused visit to the Bund waterfront and Yu Garden after checking current opening hours and visitor guidance.", "Group People's Square and the old-city streets in the same area to minimise cross-city travel."] },
      { day: 3, title: "Shanghai — Xintiandi and North Sichuan Road", activities: ["Use a calm afternoon for the shikumen lanes of Xintiandi and the North Sichuan Road metro area; check current opening hours for the shops and galleries you plan to visit.", "Compare the property's nearest metro station against the lines your plan needs before settling a fixed schedule."] },
      { day: 4, title: "High-speed rail to Beijing", activities: ["Book the intercity high-speed rail seat in advance where possible; compare departure times and station-to-station journeys for your route.", "Allow time from your Shanghai hotel to the departure rail station, then from the Beijing rail station to your Beijing hotel."] },
      { day: 5, title: "Beijing — Tiananmen, the Forbidden City, Jingshan", activities: ["Focus on one central corridor (Tiananmen Square, the Forbidden City and the Jingshan hill) rather than covering the old and new cities in one day.", "Check current opening hours, booking rules and ticket conditions for the Forbidden City before setting a fixed schedule."] },
      { day: 6, title: "Beijing — Temple of Heaven and Wangfujing", activities: ["Pair the Temple of Heaven in the morning with a slower afternoon on the Wangfujing shopping and food streets.", "Confirm the temple's current opening hours and the metro routes you will use between areas."] },
      { day: 7, title: "Day trip or a second Beijing day", activities: ["Choose the Great Wall section that fits your plan, or a second Beijing area, based on current rail or coach times and your pace.", "If doing a day trip, confirm return times and allow a buffer before any evening departure."] },
      { day: 8, title: "Beijing — Summer Palace and a flexible evening", activities: ["Group the Summer Palace with a nearby sight in a logical sequence and check the current metro or bus connection.", "Choose an evening walk in a quieter neighbourhood based on current conditions."] },
      { day: 9, title: "High-speed rail back to Shanghai or second Beijing day", activities: ["If returning to Shanghai, compare the rail journey time against your connecting flight and the route from the rail station to the airport.", "A second Beijing day can cover a market, park or museum you have not reached."] },
      { day: 10, title: "Departure from Shanghai", activities: ["Check the current airport express or metro schedule against your flight time.", "If departing from Pudong or Hongqiao, compare the transfer time from your hotel and the airport opening hours."] }
    ],
    localTransport: [
      "Intercity high-speed rail: the Shanghai–Beijing line is a major route. Compare the current seat classes, departure times and booking conditions for your dates; buy tickets in advance where possible.",
      "City metro: both Shanghai and Beijing run large metro networks. Compare current fares, transfer times and station access for the property you are considering; the nearest station matters more than the district label.",
      "Airport access: Shanghai serves Hongqiao (SHA) and Pudong (PVG); Beijing serves Capital (PEK) and Daxing (PKX). Match the property to the airport you are using and compare the current metro, express-bus and rail transfer times.",
      "Taxis and ride-hailing: available in both cities; confirm pickup rules, fare terms and surge conditions with the provider. Cash and card acceptance vary by operator.",
      "Tickets and reservations: major attractions and the Forbidden City may require advance booking or timed entry. Check the current rules for your dates before planning a fixed schedule."
    ],
    budgetBdt: "No whole-trip total is quoted. Compare current flight and high-speed rail fares in GBP for your dates, including any additional fees. Accommodation, meals, local transport and attraction tickets vary by date and travel style; compare current prices and terms before booking.",
    quickAnswer: "This ten-day outline links Shanghai and Beijing with a deliberate high-speed-rail pace. Visitors travelling on a full British citizen passport are currently able to enter China for short stays without applying for a visa in advance — the visa-free scheme had been running to 31 December 2028 (GOV.UK China entry requirements, checked 6 December 2026). Compare current flight, rail and accommodation prices for your dates; this page is not a live price quote or visa decision.",
    keyFacts: [
      { label: "Route focus", value: "Shanghai and Beijing — two main bases linked by high-speed rail" },
      { label: "Sample duration", value: "Ten flexible days; add nights in either city if the pace feels tight" },
      { label: "Entry for British citizens", value: "Visa-free for short stays, running to 31 Dec 2028 (GOV.UK, checked 6 Dec 2026)" },
      { label: "Inter-city planning", value: "Compare high-speed rail seat classes, times and booking conditions for your dates" },
      { label: "Tickets and reservations", value: "Book major attraction entry in advance where timed entry or caps apply" }
    ],
    faqs: [
      { question: "Do UK citizens need a visa for China?", answer: "According to GOV.UK, travellers on a full British citizen passport are currently able to enter China for short stays without applying for a visa in advance, and the scheme had been running to 31 December 2028 (GOV.UK China entry requirements, checked 6 December 2026). Entry is decided by Chinese authorities. Check the current requirements for your passport, purpose of travel and dates before travelling." },
      { question: "Is the high-speed rail between Shanghai and Beijing worth it?", answer: "The intercity high-speed rail line is the main way to move between the two cities. Compare the current seat classes, departure times and booking conditions for your route; booking in advance and choosing a seat suited to your luggage and pace makes the journey far easier. This is a planning note, not a live price quote." },
      { question: "Which Beijing airport should I use?", answer: "Beijing has two main airports — Capital (PEK) to the north-east and Daxing (PKX) to the south-west. Match the property and the metro or airport-rail line to the airport your flight actually uses, then compare the door-to-door time to your first sight or meeting." },
      { question: "Do major attractions need advance tickets?", answer: "The Forbidden City and several other major sights can require advance booking or timed entry. Check the current reservation rules and caps for your dates before setting a fixed schedule, and plan the queue or travel time around your chosen slot." },
      { question: "How much time should I leave in each city?", answer: "A first trip can work with four to five nights in Shanghai and four to five in Beijing, with the high-speed rail day between them. If you want to add a Great Wall day trip or a slower pace, add a night or two to the city you care about most." },
      { question: "Is China cash-only for travellers?", answer: "Mobile payment is widely used in both cities, but cards are accepted at most hotels, department stores and chain restaurants. Carry some RMB and check whether your bank supports the payment options you will need; acceptance and fees vary by operator and property." }
    ],
    schemaMarkup: {
      type: "DestinationGuide",
      description: "China destination planning guide from the UK",
      code: `{"@context":"https://schema.org","@type":"TouristDestination","name":"China"}`
    }
  },
  {
    id: "egypt-guide",
    country: "Egypt",
    title: "Egypt Travel Guide from the UK: Cairo, Giza & the Nile",
    description: "A flexible Egypt planning guide for UK travellers considering Cairo, Giza and a Nile-side base at Luxor. Use the outline to shape a trip, then check current visa, flight and safety advice for your dates.",
    bestTimeToVisit: "Choose dates around your interests — October to April is generally the cooler, more comfortable stretch for sightseeing, while May to September is hot and the summer months bring the strongest heat. Check current weather, opening hours and the FCDO safety advice for your exact itinerary before booking.",
    itinerary: [
      { day: 1, title: "Arrive in Cairo", activities: ["Keep the first day flexible around arrival time, accommodation and jet-lag recovery.", "Confirm the current transfer from Cairo International (CAI) with your transport provider and check the visa-on-arrival desk or portal details for your arrival terminal."] },
      { day: 2, title: "Giza Plateau and the Grand Egyptian Museum", activities: ["Check current opening hours and ticket arrangements for the Giza Plateau and the pyramids before fixing a time slot.", "Pair the plateau with the Grand Egyptian Museum if you want one site day; confirm current tickets and entry rules rather than relying on older advice."] },
      { day: 3, title: "Cairo — Egyptian Museum, Old Cairo, the Citadel", activities: ["Group the Egyptian Museum, Coptic Cairo and the Citadel into a single day to limit cross-city travel.", "Check current opening times and any timed-entry rules; buy from the official ticket desk or an operator you have verified."] },
      { day: 4, title: "Khan el-Khalili and a flexible Cairo day", activities: ["Use the day for a market walk, a neighbourhood you missed or rest; check current conditions and local guidance before a busy evening.", "If you plan a Nile dinner cruise or a guided city tour, confirm what the price includes and who operates it."] },
      { day: 5, title: "Fly or take the train to Luxor", activities: ["Compare a short flight from Cairo to Luxor with the overnight sleeper train for time, price and comfort; check current schedules with the operator.", "Leave the afternoon flexible around hotel check-in and the heat of the day."] },
      { day: 6, title: "Luxor — Karnak and the East Bank", activities: ["Visit Karnak and the East Bank temples in one day; confirm current opening hours and ticket arrangements.", "Start early where the temples are busy and drink more water than you think you need."] },
      { day: 7, title: "Luxor — the West Bank and Valley of the Kings", activities: ["Plan the Valley of the Kings, Hatshepsut's temple and the West Bank in one morning; check current tickets and which tombs are open.", "Agree the vehicle, guide and price before you set off; confirm what is included and what is not."] },
      { day: 8, title: "Flexible day — Dendera, Luxor temples or rest", activities: ["Choose a day trip to Dendera or Abydos, a second temple day, or rest, based on current road advice and your pace.", "Check current transport and site opening information before committing to a long day trip."] },
      { day: 9, title: "Return to Cairo", activities: ["Fly or take the train back to Cairo and keep the evening free for packing and any last shopping.", "Confirm the flight or train time and the transfer to your Cairo hotel or the airport."] },
      { day: 10, title: "Departure from Cairo (CAI)", activities: ["Check the current airport transfer time against your flight and allow for check-in, security and passport control.", "If you are leaving on an expired visa, remember that leaving after your visa expires carries a fine risk — check the current rules before you travel."] }
    ],
    localTransport: [
      "Intercity: compare a short domestic flight and the sleeper train between Cairo and Luxor for time, price and comfort; check current schedules and luggage terms with the operator.",
      "City metro and taxis: Cairo has a metro network, and taxis and ride-hailing apps operate across the city; agree the fare or use the app before you set off and confirm pickup rules with the provider.",
      "Airport access: Cairo International (CAI) is the main gateway; check the current airport transfer options and allow extra time for traffic and security checks.",
      "Tourist vehicles and guides: agree the vehicle, guide and total price before a day trip; confirm what is included (entry tickets, lunch, tipping) and choose a provider you have verified.",
      "Nile-side transport: for Luxor and Aswan, compare a driver for the day with a guided tour; confirm current crossing points and site access before you set a fixed schedule."
    ],
    budgetBdt: "No whole-trip total is quoted. Compare current flight and intercity fares in GBP for your dates, including any additional fees. Accommodation, meals, local transport and attraction tickets vary by date and travel style; compare current prices and terms before booking.",
    quickAnswer: "This ten-day outline links Cairo, Giza and Luxor at a deliberately flexible pace. British passport holders travelling to Egypt normally need a visa, and the rules differ by arrival point: approved airports sell a 30-day visa on arrival for US$30 in cash, Cairo has a card-only digital visa on arrival from 1 August 2026 for US$36 including the fee, and a free entry stamp covers short Sharm El-Sheikh resort stays under 15 days (GOV.UK Egypt entry requirements, checked 1 January 2027). Check the FCDO travel advice for your exact route, and compare current flight, ticket and accommodation prices for your dates; this page is not a live price quote and is not a visa decision.",
    keyFacts: [
      { label: "Route focus", value: "Cairo, Giza and Luxor — two main bases linked by a short flight or the train" },
      { label: "Sample duration", value: "Ten flexible days; cut a stop or add nights if the pace feels tight" },
      { label: "Entry for British citizens", value: "Visa normally needed: US$30 cash visa on arrival (30 days) or US$36 card-only digital visa on arrival at Cairo from 1 Aug 2026 (GOV.UK, checked 1 Jan 2027)" },
      { label: "Passport rule", value: "Valid at least 6 months beyond your arrival date, with one blank page (GOV.UK, checked 1 Jan 2027)" },
      { label: "Safety advice", value: "Check FCDO advice before booking — it advises against travel to parts of Egypt and against all but essential travel to others (GOV.UK, checked 1 Jan 2027)" },
      { label: "Intercity planning", value: "Compare a short domestic flight with the sleeper train between Cairo and Luxor for your dates" }
    ],
    faqs: [
      { question: "Do UK citizens need a visa for Egypt?", answer: "According to GOV.UK, British passport holders travelling to Egypt normally need a visa. Approved airports sell a physical visa on arrival for 30 US dollars in cash (valid up to 30 days), and from 1 August 2026 travellers arriving at Cairo International can buy a digital visa on arrival by card for 36 US dollars including a 6 US dollar service fee. You can also apply online for a tourist e-visa valid for up to 3 months, or through the Egyptian Consulate General in the UK (GOV.UK Egypt entry requirements, checked 1 January 2027). Entry is decided by Egyptian authorities — check current requirements for your passport and arrival point before travelling." },
      { question: "How much is a visa on arrival in Egypt?", answer: "GOV.UK states that approved airports sell a physical visa on arrival for 30 US dollars, cash only, valid for up to 30 days. From 1 August 2026, travellers arriving at Cairo International Airport can instead buy a digital visa on arrival by card for 36 US dollars, which includes a 6 US dollar digital service fee. GOV.UK also warns that airport agents often charge more than the required 30 US dollars — you do not need to buy from an agent (checked 1 January 2027). Check the current fee at your arrival point before you travel." },
      { question: "Can I visit Sharm El-Sheikh without a visa?", answer: "GOV.UK says that if you arrive by air at Sharm El-Sheikh and stay for less than 15 days at resorts in Sharm El-Sheikh, Dahab, Nuweiba or Taba, you do not need a visa and get a free entry permission stamp on arrival. If you plan to travel outside those resorts or stay longer than 15 days, you must get a visa. This is a planning note based on GOV.UK's current guidance (checked 1 January 2027), not a visa decision — check the rules for your exact trip." },
      { question: "Is it safe to travel to Egypt?", answer: "The FCDO publishes current travel advice for Egypt, including areas where it advises against all travel and areas where it advises against all but essential travel. Read the FCDO travel advice for Egypt and check it again close to departure, because it can change (GOV.UK, checked 1 January 2027). This guide is a planning outline and is not a safety assessment." },
      { question: "What is the best way to travel between Cairo and Luxor?", answer: "Compare a short domestic flight with the overnight sleeper train. A flight saves time; the train can cost less and adds a night of travel. Check current schedules, baggage terms and prices with the operator for your dates before you book, and leave the day of arrival flexible." },
      { question: "What passport rules apply for Egypt?", answer: "GOV.UK says your passport must have an expiry date at least 6 months after the date you arrive and at least one blank page. Check your passport against those rules before you book, and renew it if needed (GOV.UK Egypt entry requirements, checked 1 January 2027)." },
      { question: "Do I need travel insurance for Egypt?", answer: "Travel insurance is strongly recommended. The FCDO notes that your travel insurance could be invalidated if you travel against its advice, so read the current FCDO travel advice for Egypt before you book, and check what your policy covers for your itinerary and planned activities." }
    ],
    schemaMarkup: {
      type: "DestinationGuide",
      description: "Egypt destination planning guide from the UK",
      code: `{"@context":"https://schema.org","@type":"TouristDestination","name":"Egypt"}`
    }
  }
];

export { TRIP_COSTS_DATA } from "./data/tripCosts";

export const BLOG_DATA: BlogPost[] = [
  {
    id: "blog-1",
    slug: "cheap-flight-booking-hacks-dhaka",
    title: "Booking Cheaper Flights from Dhaka: 5 Tactics That Work",
    summary: "Bangladeshi travelers who fly regularly use these five habits to cut ticket costs by 20–30%. Search Tuesday nights, avoid Thursday/Friday peaks, mix budget carriers, travel with cabin bags only, and check local bank card offers before booking.",
    category: "Cheap Flight Tips",
    date: "June 12, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "4 min read",
    internalLinks: [
      { text: "Compare airline baggage and fare conditions", path: "/blog/top-airlines-from-dhaka-baggage-rules-biman-saudia-emirates-qatar-us-bangla" },
      { text: "Roundtrip and open-jaw flight comparison", path: "/blog/dhaka-to-jeddah-madinah-open-jaw-flight-strategy-biman-saudia" },
      { text: "Prepare your card and endorsement before checkout", path: "/blog/dual-currency-card-endorsement-bangladesh" },
      { text: "Check airport codes before choosing a flight", path: "/blog/bangladesh-travelers-iata-airport-codes-directory-guide" },
      { text: "Dhaka to Kathmandu flights Guide", path: "/flights/dhaka-kathmandu" },
      { text: "Dhaka to Bangkok Flight Costs", path: "/flights/dhaka-bangkok" },
      { text: "Flight Delay & Cancellation Compensation Checker", path: "/tools/flight-delay-claim" },
      { text: "Global Flight Search & Fare Benchmark", path: "/flights" }
    ],
    affiliateCTA: { provider: "aviasales", headline: "Ready to check today's fares?", body: "Compare live Dhaka departure prices before they change." }
  },
  {
    id: "blog-2",
    slug: "nepal-vs-thailand-first-trip",
    title: "Nepal vs Thailand: Which is the Best First Country to Visit for Bangladeshis?",
    summary: "Choose between Nepal and Thailand by your entry requirements, preferred activities, travel pace and full-trip quotes. Nepal's published gratis-visa rule applies to eligible SAARC visitors on their first visit in a visa year; Thailand has an advance application route. Check the conditions for your passport and dates, then compare lodging, transport, meals and flights on the same basis.",
    category: "Visa & Immigration",
    date: "May 28, 2026",
    updatedAt: "2026-10-12",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "2 min read",
    references: [
      {
        name: "Nepal Department of Immigration — Tourist Visa & SAARC Gratis Visa",
        nameBn: "নেপাল ইমিগ্রেশন বিভাগ — ট্যুরিস্ট ভিসা ও SAARC Gratis Visa",
        url: "https://pokhara.immigration.gov.np/en/page/tourist-visa-2",
      },
      {
        name: "Thailand e-Visa Portal — Ministry of Foreign Affairs",
        nameBn: "Thailand e-Visa পোর্টাল — পররাষ্ট্র মন্ত্রণালয়",
        url: "https://www.thaievisa.go.th/",
      },
    ],
    internalLinks: [
      { text: "Kathmandu and Pokhara itinerary planning", path: "/blog/nepal-pokhara-itinerary-bangladesh" },
      { text: "Thailand e-Visa document and application checks", path: "/blog/thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide" },
      { text: "First-trip preparation on a fresh passport", path: "/blog/fresh-bangladeshi-passport-travel-history-ladder-nepal-maldives-malaysia" },
      { text: "Nepal Visa step-by-step checklist", path: "/visa/nepal-visa" },
      { text: "Thailand trip cost from Dhaka", path: "/costs/thailand-costs" },
      { text: "Thailand e-Visa & Dhaka Embassy Requirements", path: "/visa/thailand-visa" },
      { text: "Dhaka to Bangkok Flight Schedule & Fares", path: "/flights/dhaka-bangkok" },
      { text: "Where to Stay in Bangkok: Hotel Neighborhoods", path: "/hotels/bangkok-hotels" },
      { text: "Dhaka to Kathmandu Flight Schedule & Fares", path: "/flights/dhaka-kathmandu" },
      { text: "Where to Stay in Kathmandu & Pokhara", path: "/hotels/kathmandu-hotels" },
      { text: "Nepal 5-Day Trip Cost Calculator in BDT", path: "/costs/nepal-costs" }
    ],
    affiliateCTA: { provider: "klook", headline: "See what there is to do first", body: "Browse top-rated tours and activities in both Nepal and Thailand before you decide." }
  },
  {
    id: "blog-3",
    slug: "hotel-savings-guide-bangkok-kl-dubai",
    title: "How to Compare Hotel Areas and Booking Terms in Bangkok, Kuala Lumpur & Dubai",
    summary: "Compare hotel neighborhoods in Bangkok, Kuala Lumpur and Dubai by itinerary, transit, room needs and booking terms. This guide avoids fixed nightly rates and savings promises: compare the same dates, guests and room type, then review the full checkout total and cancellation conditions before booking.",
    category: "Hotel Planning",
    date: "June 05, 2026",
    updatedAt: "2026-11-01",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "3 min read",
    internalLinks: [
      { text: "Check Bangkok halal-food options near your hotel", path: "/blog/halal-food-guide-bangkok-bangladesh" },
      { text: "Malaysia visa and arrival-card preparation", path: "/blog/malaysia-evisa-mdac-arrival-card-guide-bangladesh-klia-immigration" },
      { text: "Dubai trip cost from Dhaka", path: "/costs/dubai-costs" },
      { text: "Kuala Lumpur Hotels Guide", path: "/hotels/kuala-lumpur-hotels" },
      { text: "Thailand e-Visa & Dhaka Embassy Requirements", path: "/visa/thailand-visa" },
      { text: "Dhaka to Bangkok Flight Schedule & Fares", path: "/flights/dhaka-bangkok" },
      { text: "Where to Stay in Bangkok: Hotel Neighborhoods", path: "/hotels/bangkok-hotels" },
      { text: "Thailand 5-Day Trip Cost Calculator in BDT", path: "/costs/thailand-costs" },
      { text: "Dubai & UAE Tourist Visa Checklist", path: "/visa/dubai-visa" },
      { text: "Dhaka to Dubai Flight Schedule & Fares", path: "/flights/dhaka-dubai" },
      { text: "Where to Stay in Dubai: Metro & Marina Hotels", path: "/hotels/dubai-hotels" },
      { text: "Dubai Desert Safari & Burj Khalifa Passes", path: "/experiences/asia?city=dubai-klook" }
    ],
    affiliateCTA: { provider: "kiwitaxi", headline: "Agree the transfer price before you land", body: "A pre-booked private transfer is quoted and confirmed before you travel, so the fare is known in advance; a street taxi is metered at arrival instead. Compare the quoted total for your own arrival time, terminal and luggage, and check what the provider does if your flight is delayed." }
  },
  {
    id: "blog-4",
    slug: "halal-food-guide-bangkok-bangladesh",
    title: "Where to Eat Halal Food in Bangkok: A Complete Guide for Bangladeshi Travelers",
    summary: "Find Bangkok dining options around Pratunam, Sukhumvit and Siam, then check the venue's current halal certificate, menu and location before ordering. Muslim ownership and a halal sign are not the same as certification. Includes a flexible Ayutthaya day trip, food-safety checks and a meal-budget method without invented menu prices.",
    category: "Food & Culture",
    date: "June 15, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "8 min read",
    inlineFigure: {
      imageSrc: "/assets/images/ayutthaya_wat_phra_si_sanphet_chedis_1791427300000-1200.webp",
      altEn: "Three bell-shaped chedis of Wat Phra Si Sanphet at Ayutthaya under a blue cloudy sky",
      altBn: "নীল মেঘলা আকাশের নিচে আয়ুতায়ার ওয়াট ফ্রা সি সানফেটের তিনটি চেদি",
      captionEn: "The three chedis of Wat Phra Si Sanphet in the Ayutthaya Historical Park, the anchor of any day trip from Bangkok.",
      captionBn: "আয়ুতায়া হিস্টোরিক্যাল পার্কে ওয়াট ফ্রা সি সানফেটের তিনটি চেদি — ব্যাংকক থেকে দিনের ট্রিপের প্রধান আকর্ষণ।",
    },
    internalLinks: [
      { text: "Compare Bangkok hotel areas and booking terms", path: "/blog/hotel-savings-guide-bangkok-kl-dubai" },
      { text: "Food checks when continuing to Makkah and Madinah", path: "/blog/bangladeshi-halal-food-guide-makkah-madinah-budget-meals" },
      { text: "Travel Creator Resources: The Tools We Actually Use (2026)", path: "/blog/travel-creator-resources" },
      { text: "Dhaka to Bangkok Flight Guide", path: "/flights/dhaka-bangkok" },
      { text: "Bangkok Hotels Neighborhoods", path: "/hotels/bangkok-hotels" },
      { text: "Thailand e-Visa & Dhaka Embassy Requirements", path: "/visa/thailand-visa" },
      { text: "Thailand 5-Day Trip Cost Calculator in BDT", path: "/costs/thailand-costs" }
    ],
    affiliateCTA: { provider: "klook", headline: "Book a Bangkok Guided Food Tour", body: "Explore secret Halal street food alleys with an english-speaking local guide." }
  },
  {
    id: "blog-5",
    slug: "nepal-pokhara-itinerary-bangladesh",
    title: "Kathmandu to Pokhara: A 5-Day Nepal Itinerary for Bangladeshis (With Costs in BDT)",
    summary: "Plan five days around Kathmandu Valley and Pokhara's Phewa Lake, with optional Sarangkot and heritage visits. Compare bus and domestic-flight transfers for your dates, confirm applicable entry and ticket categories, and keep a buffer before your international return. Build the budget from dated quotes rather than a fixed per-person total.",
    category: "Family & Budget",
    date: "June 17, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "6 min read",
    internalLinks: [
      { text: "Nepal or Thailand for your first trip", path: "/blog/nepal-vs-thailand-first-trip" },
      { text: "Prepare for a first trip on a fresh passport", path: "/blog/fresh-bangladeshi-passport-travel-history-ladder-nepal-maldives-malaysia" },
      { text: "Kathmandu Flights from Dhaka", path: "/flights/dhaka-kathmandu" },
      { text: "Nepal Visa on Arrival Guide", path: "/visa/nepal-visa" },
      { text: "Where to Stay in Kathmandu & Pokhara", path: "/hotels/kathmandu-hotels" },
      { text: "Nepal 5-Day Trip Cost Calculator in BDT", path: "/costs/nepal-costs" },
      { text: "Kathmandu to Cox's Bazar Flights (2026): No Direct Route Yet — Dhaka Connection, Fares & Visa Guide", path: "/blog/kathmandu-to-coxs-bazar-flights-route-status-booking" },
    ],
    affiliateCTA: { provider: "aviasales", headline: "Check Dhaka to Kathmandu Flight Fares", body: "Check live availability and book cheap roundtrip flights to Nepal today." }
  },
  {
    id: "blog-6",
    slug: "dual-currency-card-endorsement-bangladesh",
    title: "How to Get Dual-Currency Card Endorsement in Bangladesh (2026 Passport Dollar Endorsement Guide)",
    summary: "Passport dollar endorsement is how a Bangladeshi resident gets foreign exchange for travel recorded against their passport — up to USD 18,000 per calendar year since Bangladesh Bank's FEPD-1 Circular No. 33 (6 September 2026), with at most USD 5,000 as dollar notes. This checked guide explains endorsement at an Authorized Dealer bank, the separate activation step that makes a dual-currency card work online, the USD 300 single-transaction online-payment rule, and how an RFCD account differs.",
    category: "Banking & Payments",
    date: "September 26, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "7 min read",
    updatedAt: "2026-10-19",
    references: [
      {
        name: "Bangladesh Bank — FEPD-1 Circular No. 33 (6 September 2026): travel entitlement raised to USD 18,000",
        nameBn: "বাংলাদেশ ব্যাংক — FEPD-1 Circular No. 33 (৬ সেপ্টেম্বর ২০২৬): ভ্রমণ entitlement USD 18,000-এ বৃদ্ধি",
        url: "https://www.bb.org.bd/mediaroom/circulars/fepd/sep062026fepd-133e.pdf",
      },
      {
        name: "Bangladesh Bank — Guidelines for Foreign Exchange Transactions, Chapter 19: Payment through International Cards",
        nameBn: "বাংলাদেশ ব্যাংক — Guidelines for Foreign Exchange Transactions, Chapter 19: আন্তর্জাতিক কার্ডে পেমেন্ট",
        url: "https://www.bb.org.bd/aboutus/regulationguideline/foreignexchange/feguidevol1/19.pdf",
      },
      {
        name: "Bangladesh Bank — FE Circular Letter No. 05 (9 May 2024): RFCD international cards, online payment at actual",
        nameBn: "বাংলাদেশ ব্যাংক — FE Circular Letter No. 05 (৯ মে ২০২৪): RFCD আন্তর্জাতিক কার্ড, প্রকৃত পরিমাণে online payment",
        url: "https://www.bb.org.bd/mediaroom/circulars/fepd/may092024fepdl05e.pdf",
      },
      {
        name: "Eastern Bank (EBL) — RFCD Account: deposit, FMJ and 30-day rules",
        nameBn: "ইস্টার্ন ব্যাংক (EBL) — RFCD Account: জমা, FMJ ও ৩০ দিনের নিয়ম",
        url: "https://www.ebl.com.bd/retail-deposit/EBL-RFCD-Account",
      },
      {
        name: "Bangladesh Bank — FEPD-2 Circular No. 01 (7 January 2026): passport endorsement fee by money changers capped at BDT 300",
        nameBn: "বাংলাদেশ ব্যাংক — FEPD-2 Circular No. 01 (৭ জানুয়ারি ২০২৬): মানি চেঞ্জারের passport endorsement fee সর্বোচ্চ BDT 300",
        url: "https://www.bb.org.bd/mediaroom/circulars/fepd-2/jan072026fepd-201e.pdf",
      },
    ],
    internalLinks: [
      { text: "Money & Banking Hub: endorsement, cards, USD 300 rule and NOC", path: "/banking" },
      { text: "Shariah-Compliant Islamic Dual-Currency Cards for Umrah", path: "/blog/shariah-compliant-islamic-dual-currency-cards-bangladesh-umrah" },
      { text: "RFCD Account vs. Travel Quota (the $300 online-payment rule)", path: "/blog/rfcd-account-vs-travel-quota-bangladesh-300-dollar-limit-fix" },
      { text: "Cash SAR / USD vs. Card Abroad (choose local currency, avoid DCC)", path: "/blog/cash-sar-usd-vs-dual-currency-card-dcc-fee-money-exchange-guide" },
      { text: "Dual-Currency Card Fee & Markup Calculator", path: "/tools/currency-converter" },
      { text: "Plain meanings of endorsement, RFCD and travel quota", path: "/glossary" }
    ],
    affiliateCTA: { provider: "aviasales", headline: "Card Endorsed & Ready?", body: "Compare live international flight fares from Dhaka and book with your endorsed card." }
  },
  {
    id: "blog-7",
    slug: "maldives-budget-trip-bangladesh-maafushi",
    title: "Maldives on a Budget from Dhaka: Maafushi Local Island vs. Private Resort Guide",
    summary: "Compare a Maldives guesthouse or resort using the full stay, meals, taxes and return-transfer quote. Maafushi and Hulhumalé are different island bases; check local beach rules and boat schedules before choosing. Includes current-entry checking routes, the free official IMUGA declaration and questions to ask about snorkeling or day-resort access. No fixed trip total is quoted.",
    category: "Family & Budget",
    date: "September 22, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "5 min read",
    internalLinks: [
      { text: "Sri Lanka and Maldives multi-city planning", path: "/blog/sri-lanka-maldives-combo-tour-from-bangladesh-eta-bdt-cost" },
      { text: "First-trip passport and entry preparation", path: "/blog/fresh-bangladeshi-passport-travel-history-ladder-nepal-maldives-malaysia" },
      { text: "Dhaka to Malé Flight Guide", path: "/flights/dhaka-maldives" },
      { text: "Maldives Free Visa & IMUGA Steps", path: "/visa/maldives-visa" },
      { text: "Maldives Full Cost Breakdown in BDT", path: "/costs/maldives-costs" },
      { text: "Where to Stay in Maldives: Local Island Stays", path: "/hotels/maldives-hotels" }
    ],
    affiliateCTA: { provider: "klook", headline: "Explore Maldives Tours & Transfers", body: "Check day tours, snorkeling excursions, and eSIM data packages before you fly to Malé." }
  },
  {
    id: "blog-8",
    slug: "singapore-visa-guide-bangladesh-agents",
    title: "Singapore Visa from Bangladesh: Agent or Local Contact",
    summary: "Ordinary Bangladeshi passports need a Singapore entry visa, applied for online through an Authorised Visa Agent on the Dhaka High Commission's published list — or by a local contact in Singapore with a Singpass account. ICA publishes no minimum bank balance (checked 1 January 2027); a steady six-month statement supports a case, and no balance guarantees approval. The SG Arrival Card is free, is not a visa, and is due within three days of arrival.",
    category: "Visa & Immigration",
    date: "September 24, 2026",
    updatedAt: "2027-01-01",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "6 min read",
    references: [
      {
        name: "Singapore ICA — Visa guidelines: Bangladesh (last updated 26 Oct 2026)",
        nameBn: "সিঙ্গাপুর ICA — ভিসা নির্দেশিকা: বাংলাদেশ (হালনাগাদ ২৬ অক্টো ২০২৬)",
        url: "https://www.ica.gov.sg/information-and-e-services/entry-and-departure/entering-singapore/visa-guidelines/visa-guideline-detail/bangladesh",
      },
      {
        name: "Singapore High Commission, Dhaka — Visa application (last updated 6 Oct 2026)",
        nameBn: "সিঙ্গাপুর হাই কমিশন, ঢাকা — ভিসা আবেদন (হালনাগাদ ৬ অক্টো ২০২৬)",
        url: "https://dhaka.mfa.gov.sg/consular-services/visa-information/visa-application/",
      },
      {
        name: "Singapore ICA — SG Arrival Card with electronic health declaration",
        nameBn: "সিঙ্গাপুর ICA — ইলেকট্রনিক স্বাস্থ্য ঘোষণাসহ SG Arrival Card",
        url: "https://www.ica.gov.sg/information-and-e-services/entry-and-departure/entering-singapore/sg-arrival-card-with-electronic-health-declaration",
      },
      {
        name: "Singapore ICA — Photo guidelines",
        nameBn: "সিঙ্গাপুর ICA — ছবির নির্দেশিকা",
        url: "https://www.ica.gov.sg/photo-guidelines",
      },
    ],
    internalLinks: [
      { text: "Singapore itinerary, MRT and halal-food planning", path: "/blog/singapore-4-day-budget-itinerary-mrt-simplygo-mustafa-halal-guide" },
      { text: "Prepare your first trip and visa evidence", path: "/blog/fresh-bangladeshi-passport-travel-history-ladder-nepal-maldives-malaysia" },
      { text: "Singapore Visa Requirements & Checklist", path: "/visa/singapore-visa" },
      { text: "Dhaka to Singapore Direct Flights", path: "/flights/dhaka-singapore" },
      { text: "Best Hotels Near Mustafa Centre Singapore", path: "/hotels/singapore-hotels" },
      { text: "Singapore 4-Day Trip Cost Calculator in BDT", path: "/costs/singapore-costs" }
    ],
    affiliateCTA: { provider: "airalo", headline: "Stay Connected at Changi Airport", body: "Install a Singapore eSIM before leaving Dhaka so your Grab and Google Maps work the second you land." }
  },
  {
    id: "blog-9",
    slug: "top-budget-family-destinations-from-dhaka",
    title: "Six Family Destinations from Dhaka: Entry, Travel Pace & Budget Checks",
    summary: "Compare Nepal, Malaysia, Thailand, Maldives, Singapore and Dubai for your family's actual needs: entry documents, journey time, halal-food checks, room occupancy and mobility. The list is not a lowest-price ranking or a visa guarantee. Gather quotes for the same dates and party, including child fares, transfers and separate visa charges, before deciding. Thailand visa-related charges are not itemized; check the current government e-Visa fee, bank/payment charges and optional agency service fees separately.",
    category: "Family & Budget",
    date: "September 26, 2026",
    updatedAt: "2026-10-14",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "7 min read",
    internalLinks: [
      { text: "Compare Nepal and Thailand for a first trip", path: "/blog/nepal-vs-thailand-first-trip" },
      { text: "Compare an overland Kolkata trip separately", path: "/blog/dhaka-kolkata-train-bus-benapole-border-bdt-cost-guide" },
      { text: "Build your own sourced trip budget", path: "/tools/budget-calculator" },
      { text: "Singapore 4-Day Budget Itinerary (MRT SimplyGo & Halal Hawkers)", path: "/blog/singapore-4-day-budget-itinerary-mrt-simplygo-mustafa-halal-guide" },
      { text: "Bumrungrad & Bangkok Hospital Medical Checkup Guide from Dhaka", path: "/blog/bumrungrad-bangkok-hospital-medical-checkup-visa-guide-bangladesh" },
      { text: "Maldives Local Island vs. Private Resort Guide", path: "/blog/maldives-budget-trip-bangladesh-maafushi" },
      { text: "Sri Lanka + Maldives 7-Day Combo Tour & BDT Cost Breakdown", path: "/blog/sri-lanka-maldives-combo-tour-from-bangladesh-eta-bdt-cost" },
      { text: "Kathmandu to Pokhara 5-Day Nepal Itinerary in BDT", path: "/blog/nepal-pokhara-itinerary-bangladesh" },
      { text: "Nepal On-Arrival Visa & Online Checklist", path: "/visa/nepal-visa" },
      { text: "Thailand e-Visa & Embassy Requirements", path: "/visa/thailand-visa" },
      { text: "Malaysia eVisa & MDAC Arrival Card Checklist", path: "/visa/malaysia-visa" },
      { text: "Maldives On-Arrival Visa & IMUGA Checklist", path: "/visa/maldives-visa" },
      { text: "Malaysia Islamic Heritage & Halal Family Trail (2026): Putrajaya Pink Mosque, Islamic Arts Museum & KLCC Guide", path: "/blog/malaysia-islamic-heritage-putrajaya-halal-family-tour-guide" },
    ],
    affiliateCTA: { provider: "klook", headline: "Compare family attractions and activity options", body: "Browse listings for Safari World Bangkok, Genting SkyWorlds, Gardens by the Bay, and Dubai desert safaris; check the selected dates, inclusions, total, ticket instructions, and cancellation terms." }
  },
  {
    id: "blog-10",
    slug: "dhaka-airport-outbound-immigration-checklist-noc-go",
    title: "Dhaka Airport (DAC) Outbound Immigration Checklist 2026: NOC, GO, Return Ticket & First-Time Flyer Rules",
    summary: "Prepare your Dhaka departure folder around the destination, transit points and purpose of travel: passport, issued visa where required, itinerary, accommodation and relevant financial or employment evidence. Check NOC or GO requirements with the responsible employer or authority. A prepared folder helps you answer questions; it does not guarantee clearance or a processing time.",
    category: "Visa & Immigration",
    date: "September 26, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "6 min read",
    internalLinks: [
      { text: "Passport application, reissue and identity checks", path: "/blog/bangladesh-epassport-application-renewal-64-districts-fee-guide" },
      { text: "First International Trip on a Fresh Passport (3-Step History Ladder)", path: "/blog/fresh-bangladeshi-passport-travel-history-ladder-nepal-maldives-malaysia" },
      { text: "Thailand Official e-Visa Guide (thaievisa.go.th Bank & Upload Rules)", path: "/blog/thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide" },
      { text: "Malaysia Online e-Visa & Free MDAC Arrival Card Guide", path: "/blog/malaysia-evisa-mdac-arrival-card-guide-bangladesh-klia-immigration" },
      { text: "Singapore Tourist Visa Guide (Authorized Agents & Form V39A)", path: "/blog/singapore-visa-guide-bangladesh-agents" },
      { text: "Dhaka Airport Pre-Departure Inspection Checklist", path: "/pre-departure" }
    ],
    affiliateCTA: { provider: "airalo", headline: "Have Internet Ready at the Arrival Immigration Desk", body: "Activate a travel eSIM before takeoff so you can pull up your return ticket, hotel voucher, or IMUGA QR code immediately upon landing." }
  },
  {
    id: "blog-11",
    slug: "umrah-hajj-guide-bangladesh-nusuk-bdt-cost",
    title: "DIY Umrah from Bangladesh: Visa Routes, Nusuk Steps & Budget Checks",
    summary: "Choose a conditional Umrah visa route from Bangladesh, check the published 1448H dates and follow the application-to-permit sequence. Includes Package Visa conditions, source limits and a historical ten-day budget—not a live quote. Official instructions reviewed 19 October 2026; personal app flows not tested.",
    category: "Hajj & Umrah",
    journeyStage: "prepare",
    date: "September 26, 2026",
    updatedAt: "2026-11-12",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "12 min read",
    internalLinks: [
      { text: "Saudi visa routes and sources", path: "/visa/saudi-arabia-visa" },
      { text: "Plan Ziyarah stops and agree transport terms", path: "/blog/makkah-madinah-badr-taif-historical-ziyarah-taxi-guide" },
      { text: "Nusuk registration, Visa Bio and Rawdah checks", path: "/blog/nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit" },
      { text: "Saudi stopover: the separate 96-hour trip", path: "/blog/saudi-stopover-visa-96-hours-bangladesh-saudia-flynas-umrah" },
      { text: "Hotel access and Haramain rail planning", path: "/blog/makkah-madinah-hotel-zones-haramain-train-guide-bangladesh" },
      { text: "Dhaka–Jeddah/Madinah flight-planning checklist", path: "/blog/dhaka-to-jeddah-madinah-open-jaw-flight-strategy-biman-saudia" },
      { text: "Separate Bangladesh Hajj registration and package guide", path: "/blog/hajj-registration-bangladesh-government-vs-private-package-cost" },
      { text: "Dual-Currency Card Endorsement Guide for Hotel & Train Bookings", path: "/blog/dual-currency-card-endorsement-bangladesh" },
      { text: "Dhaka Airport Outbound Immigration Document Checklist", path: "/blog/dhaka-airport-outbound-immigration-checklist-noc-go" },
      { text: "Dubai Stopover & UAE Visa Guide from Dhaka", path: "/destinations/dubai-guide" },
      { text: "DIY Umrah Intelligence Portal & BDT Calculator", path: "/umrah" },
      { text: "Ramadan Umrah booking dates & I'tikaf registration", path: "/blog/ramadan-umrah-itikaf-guide-bangladesh-booking-budget" },
      { text: "Tawaf and Sa'i: Seven Circuits, Counted Correctly", path: "/blog/tawaf-sai-seven-circuits-step-by-step-guide" },
      { text: "Hajj Rites Day by Day: Arafah, Mina, Jamarat (2026)", path: "/blog/hajj-rites-mina-arafah-muzdalifah-day-by-day" },
          { text: "Umrah and Hajj from the UK: visas, Nusuk and ATOL", path: "/blog/umrah-hajj-guide-united-kingdom-2026" },
    ],
    references: [
      {
        name: "Saudi Ministry of Hajj and Umrah — Nusuk Umrah launch for overseas pilgrims",
        nameBn: "সৌদি হজ ও Umrah মন্ত্রণালয় — বিদেশি যাত্রীদের জন্য Nusuk Umrah সেবা চালুর ঘোষণা",
        url: "https://haj.gov.sa/en/Media-Center/Ministry-News/Ministry-of-Hajj-and-Umrah-launches-Nusuk-Umrah-service-to-enable-pilgrims-from-outside-the-Kingdom",
      },
      {
        name: "Nusuk Umrah — registration",
        nameBn: "Nusuk Umrah — নিবন্ধন পেজ",
        url: "https://umrah.nusuk.sa/registration/signup",
      },
      {
        name: "Nusuk Umrah — Terms of Use",
        nameBn: "Nusuk Umrah — ব্যবহারের শর্ত",
        url: "https://umrah.nusuk.sa/TermsOfUse",
      },
      {
        name: "Saudi Ministry of Hajj and Umrah — FAQ",
        nameBn: "সৌদি হজ ও Umrah মন্ত্রণালয় — FAQ",
        url: "https://haj.gov.sa/en/FAQ",
      },
      {
        name: "Saudi Ministry — 1448H Umrah season calendar",
        nameBn: "সৌদি হজ ও Umrah মন্ত্রণালয় — ১৪৪৮ হিজরি Umrah মৌসুমের calendar",
        url: "https://haj.gov.sa/en/Media-Center/Ministry-News/2026/Ministry-of-Hajj-and-Umrah-Announces-the-Umrah-Season-Calendar-for-1448-AH",
      },
      {
        name: "Visit Saudi — Saudi Stopover Visa",
        nameBn: "Visit Saudi — Saudi Stopover Visa",
        url: "https://www.visitsaudi.com/en/campaigns/saudi-stopover",
      },
      {
        name: "Saudia — Transit Visa",
        nameBn: "Saudia — Transit Visa আবেদন",
        url: "https://www.saudia.com/transit-visa",
      },
      {
        name: "Visit Saudi — Package Visa",
        nameBn: "Visit Saudi — Package Visa",
        url: "https://www.visitsaudi.com/en/campaigns/package-visa",
      },
      {
        name: "Official Saudi eVisa portal",
        nameBn: "সৌদি আরবের official eVisa portal",
        url: "https://visa.visitsaudi.com/",
      },
      {
        name: "Visit Saudi — current visa requirements and eligibility checker",
        nameBn: "Visit Saudi — বর্তমান ভিসার শর্ত ও যোগ্যতা যাচাই",
        url: "https://www.visitsaudi.com/en/plan-your-trip/visa-regulations",
      },
      {
        name: "Bangladesh Haj Management Portal",
        nameBn: "বাংলাদেশ Haj Management Portal",
        url: "https://www.hajj.gov.bd/",
      },
      {
        name: "Saudi Press Agency — 1447H Hajj permit-violation notice",
        nameBn: "Saudi Press Agency — ১৪৪৭ হিজরি Hajj permit লঙ্ঘনের বিজ্ঞপ্তি",
        url: "https://www.spa.gov.sa/en/N2559888",
      },
      {
        name: "Saudi Ministry of Health — Pilgrim Health Requirements index",
        nameBn: "Saudi Ministry of Health — Pilgrim Health Requirements সূচি",
        url: "https://www.moh.gov.sa/en/healthawareness/pilgrims-health/pages/default.aspx",
      },
      {
        name: "Saudi MOH — 1447H Umrah health regulations (season-specific)",
        nameBn: "Saudi MOH — ১৪৪৭ হিজরি Umrah health rules (মৌসুমভিত্তিক)",
        url: "https://www.moh.gov.sa/en/HealthAwareness/Pilgrims-Health/Documents/Health-Regulations-Umrah-EN.pdf",
      },
      {
        name: "Saudi Ministry — Umrah Permit Application",
        nameBn: "সৌদি মন্ত্রণালয় — Umrah Permit আবেদন",
        url: "https://haj.gov.sa/en/E-Services/Umrah-Permit-Application",
      },
      {
        name: "Saudi Ministry — permit to visit Al-Rawdah Al-Sharifiyah",
        nameBn: "সৌদি মন্ত্রণালয় — Rawdah Al-Sharifiyah জিয়ারতের permit",
        url: "https://haj.gov.sa/en/E-Services/Permit-to-Visit-Al-Rawdah-Al-Sharifiyah-for-Men-Women",
      },
      {
        name: "Haramain High-Speed Railway — official fare table",
        nameBn: "Haramain High-Speed Railway — official fare table",
        url: "https://sar.hhr.sa/travel/fares",
      },
      {
        name: "Haramain High-Speed Railway — baggage guidelines",
        nameBn: "Haramain High-Speed Railway — baggage নির্দেশনা",
        url: "https://sar.hhr.sa/travel/guidelines/baggage",
      },
      {
        name: "Saudi Ministry of Tourism — Tourist Visa Regulations, Articles 5–6 (revision date unconfirmed)",
        nameBn: "সৌদি পর্যটন মন্ত্রণালয় — Tourist Visa Regulations, Article 5–6 (revision date অনিশ্চিত)",
        url: "https://cdn.mt.gov.sa/mtportal/mt-fe-production/content/policies-regulations/documents/tourism-regulations/Tourist-Visa-Regulations-En-V012.pdf",
      },
      {
        name: "SPA — Ministry foreign-visa and permanent-residence announcement, 12 June 2023",
        nameBn: "SPA — বিদেশি ভিসা ও permanent residence নিয়ে মন্ত্রণালয়ের ঘোষণা, ১২ জুন ২০২৩",
        url: "https://www.spa.gov.sa/w1919582",
      },
      {
        name: "SPA — GCC-resident eVisa without specific professions, 2 May 2023",
        nameBn: "SPA — নির্দিষ্ট পেশার শর্ত ছাড়া GCC-resident eVisa, ২ মে ২০২৩",
        url: "https://www.spa.gov.sa/w1895923",
      },
      {
        name: "Additional portal: Nusuk Saudi platform",
        nameBn: "অতিরিক্ত portal: Nusuk Saudi platform",
        url: "https://www.nusuk.sa",
      },
      {
        name: "Additional portal: Saudi Ministry of Hajj and Umrah",
        nameBn: "অতিরিক্ত portal: Saudi Ministry of Hajj and Umrah",
        url: "https://www.haj.gov.sa",
      },
      {
        name: "Additional portal: Saudi Unified Visa Platform",
        nameBn: "অতিরিক্ত portal: Saudi Unified Visa Platform",
        url: "https://ksavisa.sa",
      },
      {
        name: "Additional portal: Haramain High-Speed Railway booking",
        nameBn: "অতিরিক্ত portal: Haramain High-Speed Railway booking",
        url: "https://sar.hhr.sa",
      },
      {
        name: "Additional regional portal: UAE Government Portal (general reference only)",
        nameBn: "অতিরিক্ত regional portal: UAE Government Portal (সৌদি Umrah নিয়মের উৎস নয়)",
        url: "https://u.ae",
      },
    ],
    affiliateCTA: {
      provider: "aviasales",
      headline: "Budget worked out? Test the flight line against live fares",
      body: "Flights are usually the largest single line in this budget. Compare Dhaka–Jeddah and Dhaka–Madinah — including open-jaw returns — for your exact dates, then put the checkout total, baggage included, back into your worksheet. Live fares change and are not the dated reference figures in this guide.",
    },
  },
  {
    id: "blog-12",
    slug: "makkah-madinah-hotel-zones-haramain-train-guide-bangladesh",
    title: "Makkah & Madinah Hotels: Access Checks and Haramain Train Guide (2026)",
    summary:
      "Checked 19 October 2026: HHR basic fares, baggage and station services, plus hotel-owned examples. Confirm the exact room, mosque route, shuttle and ticket conditions before booking; no area-wide accessibility ranking, live room quote or guaranteed transfer.",
    category: "Hajj & Umrah",
    journeyStage: "prepare",
    date: "September 26, 2026",
    updatedAt: "2026-10-19",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "10 min read",
    references: [
      {
        name: "HHR — station services (operation and availability require confirmation)",
        nameBn: "HHR — station service (operation ও availability নিশ্চিত করতে হবে)",
        url: "https://sar.hhr.sa/services/stations-services",
      },
      {
        name: "HHR — basic fares, boarding and ticket-channel conditions",
        nameBn: "HHR — basic fare, boarding ও ticket-channel condition",
        url: "https://sar.hhr.sa/travel/fares",
      },
      {
        name: "HHR — baggage allowance and prohibited items",
        nameBn: "HHR — baggage allowance ও prohibited item",
        url: "https://sar.hhr.sa/travel/guidelines/baggage",
      },
      {
        name: "HHR — travel tips and identification/assistance checks",
        nameBn: "HHR — travel tips ও identification/assistance check",
        url: "https://sar.hhr.sa/travel/travel-tips",
      },
      {
        name: "Hilton — named Makkah/Madinah property descriptions (not a room or route inspection)",
        nameBn: "Hilton — নির্দিষ্ট Makkah/Madinah property description (room/route inspection নয়)",
        url: "https://www.hilton.com/en/p/discover-travel/emea/religious-travel/",
      },
      {
        name: "Hilton — accessibility varies by hotel and room",
        nameBn: "Hilton — hotel ও room অনুযায়ী accessibility বদলায়",
        url: "https://www.hilton.com/en-gb/help-center/hotel-information/accessible-features-and-rooms/",
      },
    ],
    internalLinks: [
      { text: "Nusuk visitor and separate Rawdah appointment checks", path: "/blog/nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit" },
      { text: "Complete Umrah & Hajj Visa, Nusuk & BDT Budget Guide", path: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost" },
      { text: "DIY Umrah Intelligence Portal & BDT Calculator", path: "/umrah" },
      { text: "Dual-Currency Card Endorsement for Booking the Train", path: "/blog/dual-currency-card-endorsement-bangladesh" },
      { text: "Umrah Rules for Women: Mahram, Visa and Ladies' Gates", path: "/blog/umrah-rules-for-women-bangladesh-mahram-visa-ladies-gates" },
      { text: "Wearing Ihram at Dhaka Airport or at the Miqat", path: "/blog/wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules" },
      { text: "Zamzam, Dates and Gold: Customs Rules on the Return Flight", path: "/blog/official-zamzam-water-dates-gold-customs-rules-jeddah-dhaka-airport" },
      { text: "Ramadan Umrah dates & last-10-nights booking plan", path: "/blog/ramadan-umrah-itikaf-guide-bangladesh-booking-budget" },
    ],

    affiliateCTA: {
      provider: "klook",
      headline: "Compare the exact hotel and room terms",
      body: "Search your dates and party, then confirm the total, room/beds, cancellation and access with the actual property. A search result does not verify a wheelchair route or shuttle.",
    },
  },

  {
    id: "blog-13",
    slug: "hajj-registration-bangladesh-government-vs-private-package-cost",
    title: "Hajj Registration from Bangladesh for 2027: Status, Official Portal & Package Costs",
    summary: "The latest supplied MoRA notice lists Hajj 2027 primary registration from 27 July to 24 September 2026, with no extension. The window has passed. Check hajj.gov.bd for later notices. The sources supplied do not establish 2027 package prices; 2026 prices are historical, not current quotes.",
    references: [
      {
        name: "Bangladesh Haj Management Portal — Hajj 2027 notices and e-Hajj services",
        nameBn: "বাংলাদেশ হজ ব্যবস্থাপনা পোর্টাল — ২০২৭ সালের হজ বিজ্ঞপ্তি ও ই-হজ সেবা",
        url: "https://hajj.gov.bd/",
      },
      {
        name: "e-Hajj BD — Hajj 2027 Passport Relaxation Notice",
        nameBn: "ই-হজ বিডি — ২০২৭ সালের হজে পাসপোর্ট-শিথিলতার বিজ্ঞপ্তি",
        url: "https://ehaj.hajj.gov.bd/news/uploads/6aabddbc34a0d0.215566001789648316.pdf",
      },
      {
        name: "e-Hajj BD — Signed Bank Registration Certificate Notice",
        nameBn: "ই-হজ বিডি — স্বাক্ষরিত ব্যাংক নিবন্ধন সনদের বিজ্ঞপ্তি",
        url: "https://ehaj.hajj.gov.bd/news/uploads/6ab4d8a90e95d0.059743001790236841.pdf",
      },
      {
        name: "Saudi Ministry of Health — Hajj Health Requirements (1447H/2026; historical)",
        nameBn: "সৌদি স্বাস্থ্য মন্ত্রণালয় — হজের স্বাস্থ্যবিধি (১৪৪৭ হিজরি/২০২৬; ঐতিহাসিক)",
        url: "https://www.moh.gov.sa/HealthAwareness/Pilgrims-Health/Documents/Hajj-Health-Requirements-English-language.pdf",
      },
      {
        name: "Saudi Press Agency — Hajj permit announcement (2026; historical)",
        nameBn: "Saudi Press Agency — Hajj permit বিজ্ঞপ্তি (২০২৬; ঐতিহাসিক)",
        url: "https://www.spa.gov.sa/en/w2579415",
      },
      {
        name: "Saudi Press Agency — Nusuk Smart Card announcement (2026; historical)",
        nameBn: "Saudi Press Agency — Nusuk Smart Card বিজ্ঞপ্তি (২০২৬; ঐতিহাসিক)",
        url: "https://www.spa.gov.sa/en/N2597343",
      },
      {
        name: "Saudi Ministry of Hajj and Umrah — official portal; check current Hajj season",
        nameBn: "সৌদি হজ ও Umrah মন্ত্রণালয় — সরকারি portal; চলতি হজ-মৌসুমের তথ্য দেখুন",
        url: "https://www.haj.gov.sa/",
      },
      {
        name: "Nusuk Hajj — official services portal; confirm Bangladesh applicability",
        nameBn: "Nusuk Hajj — সরকারি সেবা portal; বাংলাদেশি যাত্রীর ক্ষেত্রে প্রযোজ্যতা যাচাই করুন",
        url: "https://hajj.nusuk.sa/",
      },
      {
        name: "Saudi Ministry of Health — official portal; check current Hajj health requirements",
        nameBn: "সৌদি স্বাস্থ্য মন্ত্রণালয় — সরকারি portal; চলতি হজের স্বাস্থ্যবিধি দেখুন",
        url: "https://www.moh.gov.sa/en/Pages/Default.aspx",
      },
    ],
    category: "Hajj & Umrah",
    journeyStage: "prepare",
    date: "September 27, 2026",
    updatedAt: "2026-10-19",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "8 min read",
    internalLinks: [
      { text: "Complete DIY Umrah & Nusuk Guide from Bangladesh", path: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost" },
      { text: "Umrah & Hajj with Elderly Parents: Wheelchair & Medical Guide", path: "/blog/umrah-with-elderly-parents-bangladesh-wheelchair-medical-guide" },
      { text: "Makkah & Madinah Hotel Zones & Haramain Train Guide", path: "/blog/makkah-madinah-hotel-zones-haramain-train-guide-bangladesh" },
      { text: "DIY Umrah Intelligence Portal & BDT Calculator", path: "/umrah" }
    ],
    affiliateCTA: { provider: "airalo", headline: "Plan mobile data for your Hajj trip", body: "Consider mobile data for family messaging and maps in Saudi Arabia. Before choosing an eSIM, check device compatibility, network coverage, data allowance and activation terms." }
  },
  {
    id: "blog-14",
    slug: "umrah-with-elderly-parents-bangladesh-wheelchair-medical-guide",
    title: "Umrah with Elderly Parents from Bangladesh: Airline Wheelchair, Haram Mobility & Medical Preparation",
    summary: "Checked 19 October 2026: what a carrier can confirm for an older parent, how a personal wheelchair and powered device are handled, where the Grand Mosque's free wheelchairs and paid electric carts are booked, and which hotel and clinical questions only the property and your doctor can answer. No universal free service, guaranteed gate delivery, step-free hotel route or medical clearance.",
    category: "Hajj & Umrah",
    journeyStage: "prepare",
    date: "September 27, 2026",
    updatedAt: "2026-10-19",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "10 min read",
    references: [
      {
        name: "Saudia — Special baggage: wheelchairs, mobility aids and portable oxygen concentrators",
        nameBn: "সৌদিয়া — বিশেষ লাগেজ: হুইলচেয়ার, মোবিলিটি এইড ও পোর্টেবল অক্সিজেন কনসেনট্রেটর",
        url: "https://www.saudia.com/manage/baggage/special-baggage",
      },
      {
        name: "Saudia — Special assistance: wheelchair services and WCHR/WCHS/WCHC categories",
        nameBn: "সৌদিয়া — স্পেশাল অ্যাসিস্ট্যান্স: হুইলচেয়ার সেবা ও WCHR/WCHS/WCHC ক্যাটাগরি",
        url: "https://www.saudia.com/before-flying/special-assistance/special-care/travelling-for-people-with-a-disability/wheelchair-services",
      },
      {
        name: "Biman Bangladesh Airlines — Wheelchair assistance and request contacts",
        nameBn: "বিমান বাংলাদেশ এয়ারলাইন্স — হুইলচেয়ার সহায়তা ও আবেদনের যোগাযোগ",
        url: "https://www.biman-airlines.com/special-care/wheelchair-assistance",
      },
      {
        name: "Ministry of Hajj and Umrah — Things to remember: health advice, gates and using wheelchairs",
        nameBn: "হজ ও ওমরাহ মন্ত্রণালয় — মনে রাখার বিষয়: স্বাস্থ্য পরামর্শ, গেট ও হুইলচেয়ার ব্যবহার",
        url: "https://haj.gov.sa/en/Hajj/Things-To-Remember?id=3",
      },
      {
        name: "General Authority for the Care of the Grand Mosque and the Prophet's Mosque — mobility services",
        nameBn: "দুই পবিত্র মসজিদ পরিচর্যা ও ব্যবস্থাপনা কর্তৃপক্ষ — মোবিলিটি সেবা",
        url: "https://alharamain.gov.sa/public/?main_subject=nw&module=subj-ar&subject=subject_708051",
      },
      {
        name: "Saudi Press Agency — Grand Mosque golf cart bookings shift to digital (20 March 2025)",
        nameBn: "সৌদি প্রেস এজেন্সি — গ্র্যান্ড মসজিদের গলফ কার্ট বুকিং ডিজিটাল (২০ মার্চ ২০২৫)",
        url: "https://www.spa.gov.sa/en/N2285176",
      },
      {
        name: "Saudi Press Agency — Smart mobility system at the Two Holy Mosques (4 March 2026)",
        nameBn: "সৌদি প্রেস এজেন্সি — দুই পবিত্র মসজিদে স্মার্ট মোবিলিটি ব্যবস্থা (৪ মার্চ ২০২৬)",
        url: "https://www.spa.gov.sa/en/N2527804",
      },
      {
        name: "Saudi Press Agency — Free 24-hour wheelchair service and golf carts (9 August 2024)",
        nameBn: "সৌদি প্রেস এজেন্সি — ২৪ ঘণ্টার বিনামূল্যে হুইলচেয়ার সেবা ও গলফ কার্ট (৯ আগস্ট ২০২৪)",
        url: "https://www.spa.gov.sa/en/N2151450",
      },
      {
        name: "Saudi Press Agency — Tanaqol electric vehicle booking and service areas (14 May 2024)",
        nameBn: "সৌদি প্রেস এজেন্সি — তানাকুল ইলেকট্রিক ভেহিকল বুকিং ও সেবা এলাকা (১৪ মে ২০২৪)",
        url: "https://www.spa.gov.sa/en/N2102395",
      },
    ],
    internalLinks: [
      { text: "Makkah & Madinah hotel zones, room access and Haramain train", path: "/blog/makkah-madinah-hotel-zones-haramain-train-guide-bangladesh" },
      { text: "Complete DIY Umrah and Nusuk guide from Bangladesh", path: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost" },
      { text: "Nusuk app and Rawdah permit step by step", path: "/blog/nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit" },
      { text: "Wearing Ihram from Dhaka airport or on a transit flight", path: "/blog/wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules" },
      { text: "DIY Umrah planning portal and BDT calculator", path: "/umrah" }
    ],
    affiliateCTA: { provider: "kiwitaxi", headline: "Compare a private airport transfer for a party with a folded wheelchair", body: "If your parent uses a wheelchair, compare a pre-booked vehicle against airport taxis and confirm the vehicle size, folded-wheelchair storage, assistance at pickup and cancellation terms before paying. A transfer booking does not provide airline wheelchair assistance or access to the mosque." }
  },
  {
    id: "blog-15",
    slug: "saudi-stopover-visa-96-hours-bangladesh-saudia-flynas-umrah",
    title: "96-Hour Saudi Stopover from Bangladesh: Eligibility, Booking & Umrah",
    summary:
      "Checked 12 November 2026: Visit Saudi describes stopovers up to 96 hours and separate charges. Detailed current airline eligibility and booking flows were not verified. Umrah/Rawdah permits are separate; approval, free hotels and instant issuance are not guaranteed.",
    category: "Hajj & Umrah",
    journeyStage: "prepare",
    date: "September 27, 2026",
    updatedAt: "2026-11-12",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "9 min read",
    references: [
      {
        name: "Visit Saudi — stopover campaign, Saudia offer and Nusuk note",
        nameBn: "Visit Saudi — stopover campaign, Saudia offer ও Nusuk নির্দেশনা",
        url: "https://www.visitsaudi.com/en/campaigns/saudi-stopover",
      },
      {
        name: "Saudia — previously reviewed transit page (unavailable when reopened 12 November 2026)",
        nameBn: "Saudia — পূর্বে দেখা transit page (১২ নভেম্বর ২০২৬-এ খোলা যায়নি)",
        url: "https://www.saudia.com/transit-visa",
      },
      {
        name: "flynas — stopover launch, 30 January 2023 (historical)",
        nameBn: "flynas — stopover launch, ৩০ জানুয়ারি ২০২৩ (পুরোনো ঘোষণা)",
        url: "https://www.flynas.com/en/media-center/news-updates/stopover-visa",
      },
      {
        name: "Ministry of Hajj and Umrah — Umrah Permit Application",
        nameBn: "হজ ও ওমরাহ মন্ত্রণালয় — Umrah Permit Application",
        url: "https://haj.gov.sa/en/E-Services/Umrah-Permit-Application",
      },
      {
        name: "KSA Visa — official visa services (navigation)",
        nameBn: "KSA Visa — official visa service (navigation)",
        url: "https://ksavisa.sa",
      },
      {
        name: "Official tourist eVisa nationality list — see separate main-guide review",
        nameBn: "Official tourist eVisa nationality list — পৃথক main-guide review দেখুন",
        url: "https://visa.visitsaudi.com/",
      },
      {
        name: "Visit Saudi — official eligibility checker (personal result untested)",
        nameBn: "Visit Saudi — official eligibility checker (ব্যক্তিগত result পরীক্ষা হয়নি)",
        url: "https://www.visitsaudi.com/en/plan-your-trip/visa-regulations",
      },
      {
        name: "Haramain railway — fare/booking navigation, not repriced in this review",
        nameBn: "Haramain railway — fare/booking navigation, এই review-তে নতুন দাম যাচাই হয়নি",
        url: "https://sar.hhr.sa/travel/fares",
      },
      {
        name: "Ministry of Hajj and Umrah — separate Rawdah permit service",
        nameBn: "হজ ও ওমরাহ মন্ত্রণালয় — আলাদা Rawdah permit service",
        url: "https://haj.gov.sa/en/E-Services/Permit-to-Visit-Al-Rawdah-Al-Sharifiyah-for-Men-Women",
      },
      {
        name: "flynas — public booking site, not personal eligibility evidence",
        nameBn: "flynas — public booking site, ব্যক্তিগত যোগ্যতার প্রমাণ নয়",
        url: "https://www.flynas.com/en",
      },
    ],
    internalLinks: [
      { text: "Complete DIY Umrah & Nusuk Guide from Bangladesh", path: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost" },
      { text: "Nusuk App, Saudi Visa Bio & Rawdah Permit Guide", path: "/blog/nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit" },
      { text: "Makkah & Madinah Hotel Zones & Haramain Train Guide", path: "/blog/makkah-madinah-hotel-zones-haramain-train-guide-bangladesh" },
      { text: "Dual-Currency Card Endorsement Guide for Online Flight Booking", path: "/blog/dual-currency-card-endorsement-bangladesh" },
      { text: "DIY Umrah Intelligence Portal & BDT Calculator", path: "/umrah" },
      { text: "Umrah + Dubai 10-Day Combo Trip from Dhaka (2026): How to Combine Makkah, Madinah & UAE on One Multi-City Ticket", path: "/blog/umrah-dubai-10-day-combo-trip-dhaka-multi-city-guide" },
      { text: "Europe, UK & USA Sightseeing and Saudi Visa Planning for Bangladeshi Travelers", path: "/blog/europe-uk-usa-sightseeing-skip-the-line-passes-bangladesh-guide" },
          { text: "UK passport visa routes: ETA, e-visa or waiver for Umrah", path: "/blog/umrah-hajj-guide-united-kingdom-2026" },
      { text: "UK Umrah packages: ATOL cover and operator checks", path: "/blog/uk-umrah-packages-atol-operator-checks" },
    ],
    affiliateCTA: {
      provider: "airalo",
      headline: "Plan data access for Nusuk and your Jeddah transfer",
      body: "Check eSIM compatibility on the phone holding your permit, then compare coverage and current prices. Paid data is optional; it does not secure a visa, appointment or entry.",
    },
  },

  {
    id: "blog-16",
    slug: "nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit",
    title: "Nusuk & Saudi Visa Bio for Bangladeshis: Registration, Biometrics and Rawdah Permits",
    summary: "For Bangladeshi visitors: application-specific Saudi Visa Bio steps, Nusuk visitor registration and separate Umrah/Rawdah permits. Learn the dated annual-booking rule, confirmation window and entry-code checks, without a fixed OTP length, screenshot ban or paid-data requirement. Official published sources reviewed 19 October 2026; authenticated app screens not tested.",
    category: "Hajj & Umrah",
    journeyStage: "prepare",
    date: "September 27, 2026",
    updatedAt: "2026-10-19",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "10 min read",
    references: [
      {
        name: "Saudi Ministry FAQ — Umrah biometrics and visitor registration",
        nameBn: "সৌদি মন্ত্রণালয়ের FAQ — ওমরাহ বায়োমেট্রিক ও ভিজিটর নিবন্ধন",
        url: "https://haj.gov.sa/en/FAQ",
      },
      {
        name: "Saudi Visa Bio — MOFA KSA official app listing",
        nameBn: "Saudi Visa Bio — MOFA KSA-এর অফিশিয়াল অ্যাপ listing",
        url: "https://play.google.com/store/apps/details?id=sa.gov.mofa.saudivisabio",
      },
      {
        name: "Saudi Ministry — Umrah Permit Application",
        nameBn: "সৌদি মন্ত্রণালয় — ওমরাহ পারমিট আবেদন",
        url: "https://haj.gov.sa/en/E-Services/Umrah-Permit-Application",
      },
      {
        name: "Saudi Ministry — Rawdah Permit service",
        nameBn: "সৌদি মন্ত্রণালয় — Rawdah পারমিট সেবা",
        url: "https://haj.gov.sa/en/E-Services/Permit-to-Visit-Al-Rawdah-Al-Sharifiyah-for-Men-Women",
      },
      {
        name: "Nusuk — Rawdah booking, confirmation and entry code (Arabic)",
        nameBn: "Nusuk — Rawdah বুকিং, confirmation ও entry code (আরবি)",
        url: "https://www.nusuk.sa/rawdah",
      },
      {
        name: "Nusuk services — visitor and Nafath login options",
        nameBn: "Nusuk সেবা — ভিজিটর ও Nafath login অপশন",
        url: "https://services.nusuk.sa/nusuk-svc/auth/login",
      },
      {
        name: "Nusuk Umrah — package-platform registration",
        nameBn: "Nusuk Umrah — প্যাকেজ প্ল্যাটফর্মের নিবন্ধন",
        url: "https://umrah.nusuk.sa/registration/signup",
      },
      {
        name: "Nusuk Umrah — package-platform Terms of Use",
        nameBn: "Nusuk Umrah — প্যাকেজ প্ল্যাটফর্ম ব্যবহারের শর্ত",
        url: "https://umrah.nusuk.sa/TermsOfUse",
      },
      {
        name: "Saudi Ministry — Nusuk access without data consumption (6 August 2025 announcement)",
        nameBn: "সৌদি মন্ত্রণালয় — ডেটা খরচ ছাড়া Nusuk ব্যবহার (৬ আগস্ট ২০২৫-এর ঘোষণা)",
        url: "https://haj.gov.sa/en/Media-Center/Ministry-News/Ministry-of-Hajj-and-Umrah-activates-the-Nusuk-application-without-internet-consumption-to-serve-the",
      },
      {
        name: "Saudi Ministry — current contact and support channels",
        nameBn: "সৌদি মন্ত্রণালয় — বর্তমান যোগাযোগ ও সহায়তা চ্যানেল",
        url: "https://haj.gov.sa/en/Contact-us",
      },
      {
        name: "Bangladesh Haj Management Portal — separate Hajj process",
        nameBn: "বাংলাদেশ হজ ব্যবস্থাপনা পোর্টাল — আলাদা হজ প্রক্রিয়া",
        url: "https://hajj.gov.bd/",
      },
    ],
    internalLinks: [
      { text: "Complete DIY Umrah & 10-Day BDT Budget Guide", path: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost" },
      { text: "Women’s Umrah travel and Rawdah access guidance", path: "/blog/umrah-rules-for-women-bangladesh-mahram-visa-ladies-gates" },
      { text: "Bangladesh Hajj registration and package comparison", path: "/blog/hajj-registration-bangladesh-government-vs-private-package-cost" },
      { text: "DIY Umrah Intelligence Portal & BDT Calculator", path: "/umrah" },
      { text: "Ramadan Umrah & I'tikaf Guide: Booking, Budget & Season Rules from Bangladesh", path: "/blog/ramadan-umrah-itikaf-guide-bangladesh-booking-budget" }
    ],
    affiliateCTA: { provider: "airalo", headline: "Compare optional Saudi data plans for maps and messages", body: "An eSIM purchase is not a Nusuk permit requirement. Check your phone compatibility, provider coverage, activation terms and final price; access on your actual network can vary." }
  },
  {
    id: "blog-17",
    slug: "umrah-rules-for-women-bangladesh-mahram-visa-ladies-gates",
    title: "Umrah for Bangladeshi Women: Mahram, Visa, Rawdah & Ihram Checks (2026)",
    summary:
      "Source review, 19 October 2026; clothing answer added 31 December 2026: distinguish the Ministry’s no-mahram Umrah answer from visa/age eligibility and personal religious advice. A dated clothing table answers the underwear (bra) question through Jordan’s Iftaa Department and the Ministry’s Ihram guide. Check actual Rawdah bookings, hotel routes, menstrual contingencies and private Taqsir—not universal gates or personal rulings.",
    category: "Hajj & Umrah",
    journeyStage: "prepare",
    date: "September 27, 2026",
    updatedAt: "2026-12-31",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "11 min read",
    references: [
      {
        name: "Ministry of Hajj and Umrah — specific no-mahram Umrah answer (other FAQ items have separate limits)",
        nameBn: "হজ ও ওমরাহ মন্ত্রণালয় — নির্দিষ্ট no-mahram Umrah উত্তর (অন্য FAQ-এর সীমা আলাদা)",
        url: "https://haj.gov.sa/en/FAQ",
      },
      {
        name: "Official tourist eVisa terms — age, representation, nationality list and discretion",
        nameBn: "Official tourist eVisa terms — age, representation, nationality list ও discretion",
        url: "https://visa.visitsaudi.com/Home/TermsConditions",
      },
      {
        name: "Jordan General Iftaa — fatwa 3785, 30 July 2023 (conditional religious advice, not visa law)",
        nameBn: "Jordan General Iftaa — fatwa 3785, ৩০ জুলাই ২০২৩ (শর্তসাপেক্ষ ধর্মীয় advice, visa law নয়)",
        url: "https://www.aliftaa.jo/research-fatwa-english/3785/Islamic-Ruling-Regarding-a-Womans-Travel-for-Hajj-or-Umrah-without-a-Mahram-or-her-Husband",
      },
      {
        name: "Ministry — Rawdah appointment service for men and women",
        nameBn: "মন্ত্রণালয় — নারী-পুরুষের Rawdah appointment service",
        url: "https://haj.gov.sa/en/E-Services/Permit-to-Visit-Al-Rawdah-Al-Sharifiyah-for-Men-Women",
      },
      {
        name: "Nusuk — Rawdah visiting, confirmation, children and ordinary mosque access (Arabic)",
        nameBn: "Nusuk — Rawdah visit, confirmation, child ও সাধারণ mosque access (আরবি)",
        url: "https://www.nusuk.sa/rawdah",
      },
      {
        name: "Shaykh Ibn Baz official archive — women’s Ihram clothing, fatwa 5222 (Arabic)",
        nameBn: "Shaykh Ibn Baz official archive — নারীর Ihram clothing, fatwa 5222 (আরবি)",
        url: "https://binbaz.org.sa/fatwas/5222/%D8%B5%D9%81%D8%A9-%D9%84%D8%A8%D8%A7%D8%B3-%D8%A7%D9%84%D9%85%D8%B1%D8%A7%D8%A9-%D8%A7%D9%84%D9%85%D8%AD%D8%B1%D9%85%D8%A9",
      },
      {
        name: "Sahih al-Bukhari 1838 — niqab and gloves in Ihram",
        nameBn: "Sahih al-Bukhari 1838 — Ihram-এ niqab ও gloves",
        url: "https://sunnah.com/bukhari:1838",
      },
      {
        name: "Sahih al-Bukhari 305 — Aisha’s Hajj report and Tawaf until purity",
        nameBn: "Sahih al-Bukhari 305 — Aisha-র Hajj বর্ণনা ও পবিত্রতা পর্যন্ত Tawaf",
        url: "https://sunnah.com/bukhari:305",
      },
      {
        name: "Nusuk Umrah Journey — sequence and published women’s hair-trimming example",
        nameBn: "Nusuk Umrah Journey — sequence ও নারীর hair-trimming-এর published example",
        url: "https://umrah.nusuk.sa/Journey",
      },
      {
        name: "Sunan Abi Dawud 1985 — women’s clipping rather than shaving",
        nameBn: "Sunan Abi Dawud 1985 — নারীর shaving নয় clipping",
        url: "https://sunnah.com/abudawud:1985",
      },
      {
        name: "Jordan General Iftaa Department — fatwa 1261: is it permissible for a woman to wear underwear while performing Umrah? (checked 31 December 2026)",
        nameBn: "জর্ডান General Iftaa Department — ফতোয়া ১২৬১: ওমরাহর সময় নারীর অন্তর্বাস পরা কি বৈধ? (যাচাই ৩১ ডিসেম্বর ২০২৬)",
        url: "https://www.aliftaa.jo/brief-fatwa-english/1261/Is-it-permissible-for-a-woman-to-have-her-underwear-on-while-performing-Umrah",
      },
      {
        name: "Saudi Ministry of Hajj and Umrah — Ihram Awareness Guide: women’s Ihram clothing conditions and the two prohibitions named for women (PDF read 31 December 2026)",
        nameBn: "সৌদি হজ ও ওমরাহ মন্ত্রণালয় — Ihram Awareness Guide: নারীর Ihram পোশাকের শর্ত ও নারীর জন্য নির্দিষ্ট দুটি নিষেধ (পিডিএফ পড়া ৩১ ডিসেম্বর ২০২৬)",
        url: "https://haj.gov.sa/-/media/Project/HAJJ/PDF-and-FILES/Awareness-Guides/Ihram-Guide/English/en-ihram-guide.pdf",
      },
      {
        name: "Saudi Ministry of Hajj and Umrah — Umrah and Visit Guide: “a woman wears whatever permissible and modest clothing she wishes (without adornment)”; guide page last updated 8 November 2026 (PDF read 31 December 2026)",
        nameBn: "সৌদি হজ ও ওমরাহ মন্ত্রণালয় — Umrah and Visit Guide: “a woman wears whatever permissible and modest clothing she wishes (without adornment)”; গাইড পেজ সর্বশেষ হালনাগাদ ৮ নভেম্বর ২০২৬ (পিডিএফ পড়া ৩১ ডিসেম্বর ২০২৬)",
        url: "https://haj.gov.sa/-/media/Project/HAJJ/PDF-and-FILES/Awareness-Guides/UMRAH-VISIT-GUIDE/English/EN-Umrah-visit-Guide.pdf",
      },
    ],
    internalLinks: [
      { text: "Nusuk visitor registration and Rawdah confirmation guide", path: "/blog/nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit" },
      { text: "Hotel room/access, Haramain and separate transfer checks", path: "/blog/makkah-madinah-hotel-zones-haramain-train-guide-bangladesh" },
      { text: "Umrah with older parents: airline assistance, Haram carts and medical checks", path: "/blog/umrah-with-elderly-parents-bangladesh-wheelchair-medical-guide" },
      { text: "Quote-input Umrah planning and budget hub", path: "/umrah" },
      { text: "Ramadan and I’tikaf — separate season-specific review", path: "/blog/ramadan-umrah-itikaf-guide-bangladesh-booking-budget" },
      { text: "Main DIY guide — actual visa route, application and permit sequence", path: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost" },
      { text: "Ihram journey/intention guidance — separate specialist review", path: "/blog/wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules" },
    ],
    affiliateCTA: {
      provider: "kiwitaxi",
      headline: "Compare airport transfer options for your party",
      body: "Optional transport search: confirm exact pickup/dropoff, passenger/bag capacity, assistance, privacy needs, total and cancellation with the operator. No female-driver, wheelchair-access or mosque-entry guarantee; no ride or live quote was tested.",
    },
  },

  {
    id: "blog-18",
    slug: "dhaka-to-jeddah-madinah-open-jaw-flight-strategy-biman-saudia",
    title: "Dhaka–Jeddah/Madinah Flights: Open-Jaw, Baggage & Quote Checks (2026)",
    summary:
      "Source review, 19 October 2026: compare roundtrip and open-jaw on the same dates, passengers, baggage and terms. Check Biman directional baggage, Saudia Zamzam wording and connections; no live fare, guaranteed savings or daily schedule is established.",
    category: "Hajj & Umrah",
    journeyStage: "travel",
    date: "September 27, 2026",
    updatedAt: "2026-10-19",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "10 min read",
    references: [
      {
        name: "Biman — route/fare-specific baggage, cabin rules and notices",
        nameBn: "Biman — route/fare অনুযায়ী baggage, cabin rule ও notice",
        url: "https://www.biman-airlines.com/baggageAll",
      },
      {
        name: "Saudia — Conditions of Carriage, ticket sequence, baggage and Zamzam (relevant sections)",
        nameBn: "Saudia — Conditions of Carriage, ticket sequence, baggage ও Zamzam (প্রাসঙ্গিক অংশ)",
        url: "https://www.saudia.com/information/terms-and-conditions/general-conditions-of-carriage",
      },
      {
        name: "Saudia — branded fare comparison (not a priced itinerary)",
        nameBn: "Saudia — branded fare comparison (priced itinerary নয়)",
        url: "https://www.saudia.com/book/travel-information/branded-fares",
      },
      {
        name: "Emirates — Dubai connections and separate-ticket transfer conditions",
        nameBn: "Emirates — Dubai connection ও separate-ticket transfer condition",
        url: "https://www.emirates.com/us/english/before-you-fly/dubai-international-airport/transferring-between-terminals/",
      },
      {
        name: "Air Arabia — checked baggage and conditional Zamzam carriage",
        nameBn: "Air Arabia — checked baggage ও শর্তসাপেক্ষ Zamzam carriage",
        url: "https://www.airarabia.com/en/help/baggage-enquiries/checked-baggage_baggage-enquiries",
      },
    ],
    internalLinks: [
      { text: "Ihram planning for your journey — separate religious guidance", path: "/blog/wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules" },
      { text: "Detailed Zamzam and Bangladesh customs guide — separate review lane", path: "/blog/official-zamzam-water-dates-gold-customs-rules-jeddah-dhaka-airport" },
      { text: "Main DIY Umrah process and entry/permit boundaries", path: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost" },
      { text: "Hotel access, Haramain baggage and separate transfers", path: "/blog/makkah-madinah-hotel-zones-haramain-train-guide-bangladesh" },
      { text: "Saudia/flynas stopover route and permission checks", path: "/blog/saudi-stopover-visa-96-hours-bangladesh-saudia-flynas-umrah" },
      { text: "Quote-input Umrah budget planner", path: "/umrah" },
      { text: "Flight search — verify the full itinerary and seller terms", path: "/flights" },
    ],
    affiliateCTA: {
      provider: "aviasales",
      headline: "Compare flight options for your dates and passengers",
      body: "An optional search starting point, not a promise of every multi-city combination or seller. Verify the full itinerary, baggage, payment total and connection protection with the carrier or authorized seller; a search result is not a ticket or proof of savings.",
    },
  },

  {
    id: "blog-19",
    slug: "ramadan-umrah-itikaf-guide-bangladesh-booking-budget",
    title: "Ramadan 1448 Umrah & I'tikaf Guide from Bangladesh (2027): Dates, Season Deadlines and Who Can Register",
    summary: "Ramadan 1448 is expected to begin on Monday 8 February 2027, and the Ministry of Hajj and Umrah closes Umrah visa issuance on 9 March 2027, entry on 23 March and departure on 7 April. Checked on 19 October 2026 against the Umm al-Qura calendar, the Ministry's 1448 season calendar and the Authority's own I'tikaf announcements, this guide separates the dates you can plan on from the permit nobody should promise you — the published I'tikaf conditions have been aimed at citizens and residents, not visitors on an Umrah visa.",
    category: "Hajj & Umrah",
    journeyStage: "prepare",
    date: "September 27, 2026",
    updatedAt: "2026-10-19",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "9 min read",
    references: [
      {
        name: "Umm al-Qura Calendar — Annual reference 1448 AH (1 Ramadan 1448 = Monday 8 February 2027)",
        nameBn: "উম্মুল কুরা ক্যালেন্ডার — ১৪৪৮ হিজরি বার্ষিক রেফারেন্স (১ রমজান ১৪৪৮ = সোমবার ৮ ফেব্রুয়ারি ২০২৭)",
        url: "https://www.ummulqura.org.sa/en/annual-reference",
      },
      {
        name: "Ministry of Hajj and Umrah — Umrah Season Calendar for 1448 AH: visa issuance to 1 Shawwal (9 March 2027), entry to 15 Shawwal (23 March), departure by 30 Shawwal (7 April)",
        nameBn: "সৌদি হজ ও ওমরাহ মন্ত্রণালয় — ১৪৪৮ হিজরি ওমরাহ সিজন ক্যালেন্ডার: ভিসা ১ শাওয়াল (৯ মার্চ ২০২৭), প্রবেশ ১৫ শাওয়াল (২৩ মার্চ), প্রস্থান ৩০ শাওয়াল (৭ এপ্রিল)",
        url: "https://haj.gov.sa/en/Media-Center/Ministry-News/2026/Ministry-of-Hajj-and-Umrah-Announces-the-Umrah-Season-Calendar-for-1448-AH",
      },
      {
        name: "Saudi Press Agency — I'tikaf registration at the Two Holy Mosques opens 3 Ramadan 1447 (20 February 2026): 20–30 Ramadan, portal or Nafath, capacity review, SMS nomination",
        nameBn: "সৌদি প্রেস এজেন্সি — ৩ রমজান ১৪৪৭ (২০ ফেব্রুয়ারি ২০২৬) থেকে দুই হারাম মসজিদে ইতিকাফ নিবন্ধন: ২০–৩০ রমজান, পোর্টাল বা Nafath, আসন যাচাই, এসএমএস মনোনয়ন",
        url: "https://spa.gov.sa/en/N2518728",
      },
      {
        name: "Saudi Press Agency — I'tikaf permit service described by the Authority (5 March 2025): 18+, citizens or residents with valid residency, free of charge, awareness video, Arabic/English/Urdu",
        nameBn: "সৌদি প্রেস এজেন্সি — কর্তৃপক্ষের বর্ণিত ইতিকাফ পারমিট সেবা (৫ মার্চ ২০২৫): ১৮+, নাগরিক বা বৈধ ইকামাধারী বাসিন্দা, বিনামূল্যে, সচেতনতা ভিডিও, আরবি/ইংরেজি/উর্দু",
        url: "https://spa.gov.sa/en/N2275662",
      },
      {
        name: "Saudi Press Agency — parallel I'tikaf registration announcement for the Prophet's Mosque in Madinah, Ramadan 1447",
        nameBn: "সৌদি প্রেস এজেন্সি — মদিনার মসজিদে নববীর জন্য সমান্তরাল ইতিকাফ নিবন্ধন ঘোষণা, রমজান ১৪৪৭",
        url: "https://spa.gov.sa/en/N2518742",
      },
      {
        name: "Sahih al-Bukhari 1782 — \"Perform Umrah when Ramadan comes, for Umrah in Ramadan is equal to Hajj (in reward)\", or words to that effect",
        nameBn: "সহীহ বুখারি ১৭৮২ — “রমজান এলে ওমরাহ কর, রমজানের ওমরাহ হজের সমান (সওয়াবে)”, অথবা এর কাছাকাছি কথায়",
        url: "https://sunnah.com/bukhari:1782",
      },
      {
        name: "Saudi Railways (SAR) — Haramain High-Speed Railway timetable, booking portal and accessibility terms",
        nameBn: "সৌদি রেলওয়ে (SAR) — হারামাইন হাই-স্পিড রেলওয়ের সময়সূচি, বুকিং পোর্টাল ও অ্যাক্সেসিবিলিটি শর্ত",
        url: "https://sar.hhr.sa/en",
      },
      {
        name: "General Authority for the Care of the Two Holy Mosques — I'tikaf e-service registration portal named in the announcements (login required; not tested)",
        nameBn: "দুই হারাম মসজিদের তত্ত্বাবধায়ন কর্তৃপক্ষ — ঘোষণায় উল্লিখিত ইতিকাফ ই-সেবা নিবন্ধন পোর্টাল (লগইন প্রয়োজন; পরীক্ষা করা হয়নি)",
        url: "https://eservices.alharamain.gov.sa/login",
      },
    ],
    internalLinks: [
      { text: "Ihram & Miqat Rules for Flights from Bangladesh", path: "/blog/wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules" },
      { text: "Nusuk App, Visa & Rawdah Permit Guide", path: "/blog/nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit" },
      { text: "Makkah & Madinah Hotel Zones & Haramain Train Guide", path: "/blog/makkah-madinah-hotel-zones-haramain-train-guide-bangladesh" },
      { text: "Complete DIY Umrah & 10-Day BDT Budget Guide", path: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost" },
      { text: "Bangladeshi Halal Food, Suhoor & Iftar Guide", path: "/blog/bangladeshi-halal-food-guide-makkah-madinah-budget-meals" },
      { text: "DIY Umrah Intelligence Portal & BDT Calculator", path: "/umrah" }
    ],
    affiliateCTA: { provider: "airalo", headline: "Ramadan crowds, separated family, no signal?", body: "An optional Saudi data eSIM lets you reach your group after Taraweeh if you keep the same numbers and test the connection before you rely on it. Coverage, speed and device compatibility must be confirmed by the provider — a data plan does not replace an agreed meeting point." }
  },
  {
    id: "blog-20",
    slug: "wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules",
    title: "Ihram & Miqat Rules for Flights from Bangladesh (2026): Direct to Jeddah, Gulf Transit or Madinah First",
    summary: "Source review, 19 October 2026; men's and women's Ihram-clothing table added 31 December 2026: where exactly do you enter Ihram when flying from Dhaka? Checked against the Saudi Ministry of Hajj and Umrah's Miqat page, its Ihram guide and its Umrah and Visit Guide, this explains the published boundary rule, why Jeddah airport is not a place for entering Ihram, how the point parallel to the Miqat works on a connecting route, why a Madinah-first flight needs no Ihram on board, and what the Ministry says happens if the boundary is crossed without Ihram.",
    category: "Hajj & Umrah",
    journeyStage: "travel",
    date: "September 27, 2026",
    updatedAt: "2026-12-31",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "9 min read",
    references: [
      {
        name: "Ministry of Hajj and Umrah — Miqat locations, the air-travel rule, distances and the return/Fidyah sequence (page stamp 18 October 2026)",
        nameBn: "সৌদি হজ ও ওমরাহ মন্ত্রণালয় — মিকাতের স্থান, আকাশপথের বিধান, দূরত্ব এবং ফিরে যাওয়া/ফিদইয়ার ক্রম (পেজ স্ট্যাম্প ১৮ অক্টোবর ২০২৬)",
        url: "https://haj.gov.sa/en/Umrah/Miqaats",
      },
      {
        name: "Ministry of Hajj and Umrah — Ihram Awareness Guide (English PDF, G07_EN_V3): intention and Talbiyah, garments, prohibitions, categories of pilgrims, airline announcement practice",
        nameBn: "সৌদি হজ ও ওমরাহ মন্ত্রণালয় — ইহরাম সচেতনতা গাইড (ইংরেজি পিডিএফ, G07_EN_V3): নিয়ত ও তালবিয়া, পোশাক, নিষেধাজ্ঞা, যাত্রীর শ্রেণি, বিমানের ঘোষণা",
        url: "https://haj.gov.sa/-/media/Project/HAJJ/PDF-and-FILES/Awareness-Guides/Ihram-Guide/English/en-ihram-guide.pdf",
      },
      {
        name: "Sahih al-Bukhari 1526 — Ibn Abbas on the Mawaqit appointed by the Prophet, for residents and for those who pass them",
        nameBn: "সহিহ বুখারি ১৫২৬ — ইবনে আব্বাস (রা.): রাসূলুল্লাহ (সা.) নির্ধারিত মাওয়াকিত, বাসিন্দা ও পথ অতিক্রমকারীদের জন্য",
        url: "https://sunnah.com/bukhari:1526",
      },
      {
        name: "Nusuk — Umrah Journey: Ihram as the first step (intention and Talbiyah)",
        nameBn: "নুসুক — ওমরাহ জার্নি: প্রথম ধাপ ইহরাম (নিয়ত ও তালবিয়া)",
        url: "https://umrah.nusuk.sa/Journey",
      },
      {
        name: "Nusuk Hajj — Hajj rituals: intention for Ihram when the aircraft approaches the Miqat, and recommended pre-Ihram acts",
        nameBn: "নুসুক হজ — হজের ইবাদত: বিমান মিকাতের কাছে এলে ইহরামের নিয়ত এবং ইহরামের আগের সুন্নত কাজ",
        url: "https://hajj.nusuk.sa/nusuk/hajj-rituals",
      },
      {
        name: "Jordan General Iftaa Department, Fatwa 2982 (29 September 2014) — wearing Ihram garments before the flight and making the intention at the point parallel to the Miqat",
        nameBn: "জর্ডান জেনারেল ইফতা বিভাগ, ফতোয়া ২৯৮২ (২৯ সেপ্টেম্বর ২০১৪) — উড়ানের আগে ইহরামের কাপড় এবং মিকাতের সমান্তরাল বিন্দুতে নিয়ত",
        url: "https://aliftaa.jo/research-fatwa-english/2982/A-Pilgrim-Traveling-by-Plane-Assumes-Ihram-upon-Reaching-the-Miqat",
      },
      {
        name: "Ministry of Hajj and Umrah — Umrah and Visit Guide: men’s izar and rida, and “a woman wears whatever permissible and modest clothing she wishes (without adornment)” (PDF read 31 December 2026)",
        nameBn: "সৌদি হজ ও ওমরাহ মন্ত্রণালয় — Umrah and Visit Guide: পুরুষের ইজার ও রিদা, এবং “a woman wears whatever permissible and modest clothing she wishes (without adornment)” (পিডিএফ পড়া ৩১ ডিসেম্বর ২০২৬)",
        url: "https://haj.gov.sa/-/media/Project/HAJJ/PDF-and-FILES/Awareness-Guides/UMRAH-VISIT-GUIDE/English/EN-Umrah-visit-Guide.pdf",
      },
    ],
    internalLinks: [
      { text: "Umrah Rules for Bangladeshi Women: Mahram, Visa & Ihram Clothing", path: "/blog/umrah-rules-for-women-bangladesh-mahram-visa-ladies-gates" },
      { text: "Complete DIY Umrah & 10-Day BDT Budget Guide", path: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost" },
      { text: "Makkah & Madinah Hotel Zones & Haramain Train Guide", path: "/blog/makkah-madinah-hotel-zones-haramain-train-guide-bangladesh" },
      { text: "Dhaka to Jeddah & Madinah Open-Jaw Flight Comparison", path: "/blog/dhaka-to-jeddah-madinah-open-jaw-flight-strategy-biman-saudia" },
      { text: "DIY Umrah Intelligence Portal & BDT Calculator", path: "/umrah" },
      { text: "Tawaf and Sa'i: Seven Circuits, Counted Correctly", path: "/blog/tawaf-sai-seven-circuits-step-by-step-guide" },
    ],
    affiliateCTA: { provider: "kiwitaxi", headline: "Landing at Jeddah in Ihram with family and luggage?", body: "Compare an optional private sedan or family minivan from Jeddah Arrivals to your Makkah hotel. Vehicle size, luggage capacity, meet-and-greet and availability must be confirmed with the provider before you rely on it — a transfer does not change when or where you enter Ihram." }
  },
  {
    id: "blog-21",
    slug: "official-zamzam-water-dates-gold-customs-rules-jeddah-dhaka-airport",
    title: "Zamzam, Dates & Gold: What You Can Actually Bring Back to Bangladesh (2026)",
    summary: "Checked on 19 October 2026 against the Madinah airport operator, Saudia's conditions of carriage, the Ministry of Hajj and Umrah's Zamzam guidance, Dhaka airport customs and the NBR's 2025 baggage rules: one sealed 5-litre Zamzam bottle at SAR 12.50, no published kilogram allowance for dates (a personal-use test instead), and 100 g of gold ornaments or 200 g of silver once a calendar year, with a 117 g declared bar cap.",
    category: "Hajj & Umrah",
    journeyStage: "return",
    date: "September 27, 2026",
    updatedAt: "2026-10-19",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "9 min read",
    internalLinks: [
      { text: "Dhaka Airport Pre-Departure & Baggage Hub", path: "/pre-departure" },
      { text: "Ihram & Miqat Rules for Flights from Bangladesh", path: "/blog/wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules" },
      { text: "Dhaka to Jeddah & Madinah Open-Jaw Flight Comparison", path: "/blog/dhaka-to-jeddah-madinah-open-jaw-flight-strategy-biman-saudia" },
      { text: "Makkah & Madinah Hotel Zones & Haramain Train Guide", path: "/blog/makkah-madinah-hotel-zones-haramain-train-guide-bangladesh" },
      { text: "Complete DIY Umrah & 10-Day BDT Budget Guide", path: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost" },
      { text: "DIY Umrah Intelligence Portal & BDT Calculator", path: "/umrah" }
    ],
    affiliateCTA: { provider: "kiwitaxi", headline: "Returning with 46 kg suitcases and a Zamzam box?", body: "Compare an optional larger vehicle from your Makkah or Madinah hotel to the airport so the boxes and suitcases fit in one trip. Seats, luggage capacity and availability must be confirmed with the provider — a vehicle does not change the airline's Zamzam or baggage rules." },
    references: [
      {
        name: "Tibah Airports (Madinah) — Zamzam Sale Point: SAR 12.50 per 5-litre bottle, passport required, one per purchase, carried separately, not in checked baggage",
        nameBn: "তিবাহ এয়ারপোর্টস (মদিনা) — জমজম বিক্রয়কেন্দ্র: ৫ লিটার বোতল ১২.৫০ রিয়াল, পাসপোর্ট প্রয়োজন, প্রতি ক্রয়ে একটি, আলাদাভাবে বহন, চেক-ইন লাগেজে নয়",
        url: "https://tibahairports.com/en-EN/airport-services-facilities/page/zamzam-sales-service-en",
      },
      {
        name: "Saudia — General Conditions of Carriage: one 5-litre Zamzam bottle from Jeddah or Madinah, counted in the checked allowance, extras as excess, no compensation for loss or delay",
        nameBn: "সৌদিয়া — জেনারেল কন্ডিশনস অব ক্যারেজ: জেদ্দা বা মদিনা থেকে একটি ৫ লিটার জমজম, চেক-ইন ছাড়ের ভেতরে গণ্য, অতিরিক্তে এক্সেস, হারানো বা দেরিতে ক্ষতিপূরণ নেই",
        url: "https://www.saudia.com/information/terms-and-conditions/general-conditions-of-carriage",
      },
      {
        name: "Saudi Gazette — Ministry of Hajj and Umrah guidance on carrying Zamzam: authorised airport sales points, designated belts, not in checked luggage, one bottle, Umrah visa or Nusuk permit",
        nameBn: "সৌদি গেজেট — জমজম বহনে হজ ও ওমরাহ মন্ত্রণালয়ের নির্দেশনা: বিমানবন্দরের অনুমোদিত কেন্দ্র, নির্ধারিত বেল্ট, লাগেজে নয়, একটি বোতল, ওমরাহ ভিসা বা নুসুক পারমিট",
        url: "https://saudigazette.com.sa/article/650555",
      },
      {
        name: "Hazrat Shahjalal International Airport — Customs: duty-free list (100 g gold, 200 g silver, 12 of a type), gold-bar duty, 117 g cap, once per year, confiscation, commercial quantities seized (SRO 261-Act/2025)",
        nameBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর — কাস্টমস: শুল্কমুক্ত তালিকা (১০০ গ্রাম স্বর্ণ, ২০০ গ্রাম রুপা, একই ধরনের ১২টি), স্বর্ণবারের শুল্ক, ১১৭ গ্রাম সীমা, বছরে একবার, জব্দ, বাণিজ্যিক পরিমাণ আটক (এসআরও ২৬১-অ্যাক্ট/২০২৫)",
        url: "https://www.hsia.gov.bd/content-details/10/Customs",
      },
      {
        name: "National Board of Revenue via BSS — 2025 baggage rules: 100 g gold or 200 g silver per calendar year, one 10-tola bar at Tk 5,000/tola, declaration mandatory before leaving the customs hall",
        nameBn: "জাতীয় রাজস্ব বোর্ড, বিএসএস সূত্রে — ২০২৫ ব্যাগেজ বিধি: ক্যালেন্ডার বছরে ১০০ গ্রাম স্বর্ণ বা ২০০ গ্রাম রুপা, ১০ তোলার একটি বার প্রতি তোলায় ৫,০০০ টাকা, কাস্টমস হল ছাড়ার আগে ঘোষণা বাধ্যতামূলক",
        url: "https://www.bssnews.net/others/288568",
      },
      {
        name: "Dhaka Tribune — Biman Zamzam delivery delay on a Madinah–Dhaka flight (October 2026) and the airline's response",
        nameBn: "ঢাকা ট্রিবিউন — মদিনা–ঢাকা ফ্লাইটে বিমানের জমজম সরবরাহে দেরি (অক্টোবর ২০২৬) ও এয়ারলাইন্সের প্রতিক্রিয়া",
        url: "https://www.dhakatribune.com/bangladesh/421147/",
      },
      {
        name: "National Board of Revenue — Bangladesh Customs Tariff, Chapter 8: dried dates (HS 0804.10.21/29) at 25% customs duty when assessed as a consignment",
        nameBn: "জাতীয় রাজস্ব বোর্ড — বাংলাদেশ কাস্টমস ট্যারিফ, অধ্যায় ৮: শুকনো খেজুর (এইচএস ০৮০৪.১০.২১/২৯) চালান হিসেবে গণ্য হলে ২৫% শুল্ক",
        url: "https://nbr.gov.bd/uploads/tariff_schedule/Chapter-8.pdf",
      },
      {
        name: "Tibah Airports (Madinah) — Tax Refunds: Global Blue desk in the main terminal",
        nameBn: "তিবাহ এয়ারপোর্টস (মদিনা) — ট্যাক্স রিফান্ড: মেইন টার্মিনালে গ্লোবাল ব্লু ডেস্ক",
        url: "https://tibahairports.com/en-EN/airport-services-facilities/page/tax-refunds-en",
      },
      {
        name: "Saudi Gazette — tourist VAT refund scheme launch: 15% VAT, SAR 500 minimum per retailer, unused goods, 90-day export, verification points at Riyadh, Jeddah and Dammam",
        nameBn: "সৌদি গেজেট — পর্যটক ভ্যাট ফেরত স্কিমের সূচনা: ১৫% ভ্যাট, প্রতি বিক্রেতায় ৫০০ রিয়াল, অব্যবহৃত পণ্য, ৯০ দিনে রপ্তানি, রিয়াদ/জেদ্দা/দাম্মামে যাচাই কেন্দ্র",
        url: "https://saudigazette.com.sa/article/653942",
      },
    ],
  },
  {
    id: "blog-22",
    slug: "bangladeshi-halal-food-guide-makkah-madinah-budget-meals",
    title: "Bangladeshi & Pakistani Food in Makkah & Madinah (2026): Where to Eat and How to Budget Honestly",
    summary: "Checked on 19 October 2026 against the SFDA's halal statements, the Balady municipal health-certificate service, WHO food-safety guidance, the official Al Baik branch and menu pages, BinDawood's store locator and a June 2026 Daily Star report: halal is the national baseline, hygiene is a local question, the documented South Asian food streets in Makkah are Hijra Road and Ibrahim Khaleel Road, and no per-plate price is printed because no kitchen publishes one that can be re-checked.",
    category: "Hajj & Umrah",
    journeyStage: "perform",
    date: "September 27, 2026",
    updatedAt: "2026-10-19",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "7 min read",
    internalLinks: [
      { text: "Umrah with Elderly Parents: Wheelchair & Medical Guide", path: "/blog/umrah-with-elderly-parents-bangladesh-wheelchair-medical-guide" },
      { text: "Makkah & Madinah Hotel Zones & Haramain Train Guide", path: "/blog/makkah-madinah-hotel-zones-haramain-train-guide-bangladesh" },
      { text: "Complete DIY Umrah 10-Day BDT Budget Breakdown", path: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost" },
      { text: "Zamzam, Dates & Gold: Bangladesh Customs Rules", path: "/blog/official-zamzam-water-dates-gold-customs-rules-jeddah-dhaka-airport" },
      { text: "Ramadan Suhoor, Iftar and Taraweeh Crowd Tips", path: "/blog/ramadan-umrah-itikaf-guide-bangladesh-booking-budget" },
      { text: "DIY Umrah Intelligence Portal & BDT Calculator", path: "/umrah" }
    ],
    affiliateCTA: {
      provider: "airalo",
      headline: "Using maps and delivery apps while you eat your way around the Haram",
      body: "An optional Saudi Arabia eSIM makes it easier to open a branch map pin or a delivery app without hunting for hotel Wi-Fi. Coverage and speed depend on the network on the day, and an app only helps if it shows your hotel address — it changes no restaurant's price or the customs rules for food you carry home.",
    },
    references: [
      {
        name: "Saudi Food and Drug Authority — Halal Center: certification, audits and the halal standards applied in the Kingdom",
        nameBn: "সৌদি খাদ্য ও ওষুধ কর্তৃপক্ষ — হালাল সেন্টার: সনদ, অডিট ও রাজ্যে প্রযোজ্য হালাল মান",
        url: "https://www.sfda.gov.sa/en/halal",
      },
      {
        name: "Saudi Gazette — SFDA statement (5 January 2023): all food sold in the Kingdom is halal",
        nameBn: "সৌদি গেজেট — এসএফডিএ বিবৃতি (৫ জানুয়ারি ২০২৩): রাজ্যে বিক্রি হওয়া সব খাবার হালাল",
        url: "https://saudigazette.com.sa/article/628636",
      },
      {
        name: "U.S. International Trade Administration — Saudi Arabia prohibited and restricted imports: alcohol, pork and pork products (page last published 11 May 2026)",
        nameBn: "মার্কিন আন্তর্জাতিক বাণিজ্য প্রশাসন — সৌদি আরবে নিষিদ্ধ আমদানি: মদ, শূকরের মাংস ও তার পণ্য (সর্বশেষ প্রকাশ ১১ মে ২০২৬)",
        url: "https://www.trade.gov/country-commercial-guides/saudi-arabia-prohibited-and-restricted-imports",
      },
      {
        name: "Balady (Ministry of Municipalities and Housing) — health certificates for food and public-health workers, with Makkah and Madinah in the health-education programme",
        nameBn: "বালাদি (পৌর ও আবাসন মন্ত্রণালয়) — খাদ্য ও জনস্বাস্থ্য প্রতিষ্ঠানের কর্মীদের স্বাস্থ্যসনদ, মক্কা ও মদিনা স্বাস্থ্য-শিক্ষা কর্মসূচিতে",
        url: "https://balady.gov.sa/en/services/issuance-health-certificate",
      },
      {
        name: "World Health Organization — Five Keys to Safer Food",
        nameBn: "বিশ্ব স্বাস্থ্য সংস্থা — নিরাপদ খাবারের পাঁচ নিয়ম",
        url: "https://www.who.int/activities/promoting-safe-food-handling",
      },
      {
        name: "The Daily Star — 'Where Chittagong meets Makkah' (3 June 2026): Bangladeshi kitchens on Hijra Road and Ibrahim Khaleel Road, signage, dishes and the Misfalah street economy",
        nameBn: "দ্য ডেইলি স্টার — 'হোয়ার চিটাগং মিটস মক্কা' (৩ জুন ২০২৬): হিজরা রোড ও ইব্রাহিম খলিল রোডের বাংলাদেশি রেস্তোরাঁ, সাইনবোর্ড, খাবার ও মিসফালাহর বাজার",
        url: "https://www.thedailystar.net/slow-reads/big-picture/news/where-chittagong-meets-makkah-4189471",
      },
      {
        name: "ALBAIK — official branch list for Makkah and Madinah, each branch linked to a map pin",
        nameBn: "আল বাইক — মক্কা ও মদিনার অফিশিয়াল শাখা-তালিকা, প্রতিটি শাখা ম্যাপ পিনে সংযুক্ত",
        url: "https://www.albaik.com/branches",
      },
      {
        name: "ALBAIK — official menu (items published, prices not published)",
        nameBn: "আল বাইক — অফিশিয়াল মেনু (আইটেম প্রকাশিত, দাম প্রকাশিত নয়)",
        url: "https://www.albaik.com/menu",
      },
      {
        name: "BinDawood — store locator: Makkah (Abraj Al Bait, Jabal Omar, Al Kakiyyah, Azizia) and Madinah (Taiba, Al Anwar, Al Hijra, Rotana, Al Jammat)",
        nameBn: "বিনদাউদ — স্টোর লোকেটর: মক্কা (আবরাজ আল বাইত, জাবাল ওমর, আল কাকিয়্যাহ, আজিজিয়া) ও মদিনা (তাইবা, আল আনোয়ার, আল হিজরা, রোটানা, আল জাম্মাত)",
        url: "https://bindawood.sa/en/store_locations/",
      },
      {
        name: "BinDawood Holding — 26 locations, 'Pilgrim's Brand', branch directory for Makkah and Madinah",
        nameBn: "বিনদাউদ হোল্ডিং — ২৬টি লোকেশন, 'পিলগ্রিমস ব্র্যান্ড', মক্কা ও মদিনার শাখা-তালিকা",
        url: "https://www.bindawoodholding.com/bindawood-supermarkets/",
      },
    ],
  },
  {
    id: "blog-23",
    slug: "makkah-madinah-badr-taif-historical-ziyarah-taxi-guide",
    title: "Makkah, Madinah, Badr & Taif Ziyarah Guide (2026): Verified Sites, Opening Hours and How to Book a Car Honestly",
    summary: "Checked on 19 October 2026 against the Hira district site, two SPA releases, Visit Saudi, Saudipedia, the Madinah bus operator and the Ministry of Tourism. The Hira museums publish three different schedules and all three are printed; the Quba hadith is Ibn Majah 1412, Hasan; the Madinah bus is SR 90 for 24 hours; Badr is about 150 km west. No car tariff is published anywhere, so the guide prints none and teaches the reader to fix the total, the hours and the stops first.",    category: "Ziyarah & Stopovers",
    date: "September 27, 2026",
    updatedAt: "2026-10-19",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "10 min read",
    references: [
      { name: "Hira Cultural District — hours, ticketed experiences, ticket link", nameBn: "হেরা কালচারাল ডিস্ট্রিক্ট — সময়, টিকিট, লিংক", url: "https://hiradistrict.com/en/" },
      { name: "SPA, 31 Jul 2026 — museums 24 h except Friday 07:00–15:30", nameBn: "সৌদি প্রেস এজেন্সি, ৩১ জুলাই ২০২৬ — শুক্রবার ০৭:০০–১৫:৩০ বাদে ২৪ ঘণ্টা", url: "https://www.spa.gov.sa/en/w2609834" },
      { name: "Visit Saudi — Revelation Exhibition, from SAR 25, daily 07:30–23:30", nameBn: "Visit Saudi — রেভেলেশন এক্সিবিশন, ২৫ রিয়াল থেকে", url: "https://www.visitsaudi.com/en/makkah/attractions/revelation-exhibition" },
      { name: "Sunan Ibn Majah 1412 — Quba hadith, Hasan (Darussalam)", nameBn: "সুনান ইবনে মাজাহ ১৪১২ — কুবার হাদিস, হাসান", url: "https://sunnah.com/ibnmajah:1412" },
      { name: "Visit Saudi — Masjid Quba, 3 km walkway, no booking", nameBn: "Visit Saudi — মসজিদে কুবা, ৩ কিমি পথ", url: "https://www.visitsaudi.com/en/madinah/attractions/masjid-quba-in-madinah" },
      { name: "Visit Saudi — Masjid al-Qiblatain, 3.8 km north-west", nameBn: "Visit Saudi — মসজিদে কিবলাতাইন, ৩.৮ কিমি", url: "https://www.visitsaudi.com/en/madinah/attractions/masjid-al-qiblatain-in-madinah" },
      { name: "Visit Saudi — Uhud Mountain and battle site", nameBn: "Visit Saudi — উহুদ পাহাড় ও যুদ্ধস্থল", url: "https://www.visitsaudi.com/en/madinah/attractions/uhud-mountain-in-madinah" },
      { name: "Visit Saudi — Badr Battle Site, about 150 km west", nameBn: "Visit Saudi — বদর যুদ্ধস্থল, প্রায় ১৫০ কিমি পশ্চিমে", url: "https://www.visitsaudi.com/en/madinah/attractions/badr-battle-site" },
      { name: "City Sightseeing Al-Madinah — fares, routes, stops, 920014044", nameBn: "City Sightseeing Al-Madinah — ভাড়া, রুট, স্টপ, ৯২০০১৪০৪৪", url: "https://csmadinah.com/" },
      { name: "SPA, 18 Jul 2026 — Al-Hada cable car specifications", nameBn: "সৌদি প্রেস এজেন্সি, ১৮ জুলাই ২০২৬ — আল-হাদা কেবল কার", url: "https://www.spa.gov.sa/en/N2636455" },
      { name: "Visit Saudi — Al-Hada and the Al-Kar Tourist Village", nameBn: "Visit Saudi — আল-হাদা ও আল-কার ট্যুরিস্ট ভিলেজ", url: "https://www.visitsaudi.com/en/destinations/taif/attractions/alhada-mountain-in-taif" },
      { name: "Saudipedia — Qarn al-Manazil (as-Sayl al-Kabir)", nameBn: "সৌদিপিডিয়া — কারন আল-মানাজিল", url: "https://saudipedia.com/en/qarn-al-manazil" },
      { name: "Saudipedia — Taif Governorate, Ibn Abbas mosque and Masjid Addas", nameBn: "সৌদিপিডিয়া — তায়েফ গভর্নরেট, ইবনে আব্বাস ও মসজিদে আদাস", url: "https://saudipedia.com/en/taif-governorate" },
      { name: "Jannat al-Mu'alla — north of the Haram, 1925–26 demolition", nameBn: "জান্নাতুল মুআল্লা — হারামের উত্তরে, ১৯২৫–২৬ ভাঙন", url: "https://en.wikipedia.org/wiki/Jannat_al-Mu%27alla" },
      { name: "Ministry of Tourism — tourists' rights and guide licensing", nameBn: "ট্যুরিজম মন্ত্রণালয় — পর্যটকদের অধিকার ও গাইড লাইসেন্স", url: "https://cdn.mt.gov.sa/files/A360/TouristsRights-EN.pdf" },
    ],
    internalLinks: [
      { text: "Makkah & Madinah Hotel Zones & Haramain Train Guide", path: "/blog/makkah-madinah-hotel-zones-haramain-train-guide-bangladesh" },
      { text: "Umrah with Elderly Parents: Wheelchair & Medical Guide", path: "/blog/umrah-with-elderly-parents-bangladesh-wheelchair-medical-guide" },
      { text: "Complete DIY Umrah 10-Day BDT Budget Breakdown", path: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost" },
      { text: "Zamzam, Dates & Gold: Bangladesh Customs Rules", path: "/blog/official-zamzam-water-dates-gold-customs-rules-jeddah-dhaka-airport" },
      { text: "Bangladeshi Halal Food Guide for Makkah & Madinah", path: "/blog/bangladeshi-halal-food-guide-makkah-madinah-budget-meals" },
      { text: "DIY Umrah Intelligence Portal & BDT Calculator", path: "/umrah" }
    ],
    affiliateCTA: { provider: "kiwitaxi", headline: "Pre-book a car only when the total, the hours and the stops are written down", body: "An optional pre-booked transfer gives you a fixed price before you land, which is the same discipline this guide asks of any car you hire for Ziyarah. Vehicle class, luggage space, waiting time, cancellation terms and availability must be confirmed with the supplier — a transfer booking does not change any site's opening hours or any rule about ihram." }
  },
  {
    id: "blog-24",
    slug: "umrah-dubai-10-day-combo-trip-dhaka-multi-city-guide",
    title: "Umrah + Dubai 10-Day Combo Trip from Dhaka (2026): How to Combine Makkah, Madinah & UAE on One Multi-City Ticket",
    summary: "Explore a ten-day Umrah and UAE itinerary as a planning option, not a saving guarantee. Check each traveller's Saudi and UAE entry route independently, then compare multi-city flights against separate tickets using the same dates, baggage and change terms. Keep visa, permits, accommodation and transfers in the right sequence before committing to a booking.",
    category: "Ziyarah & Stopovers",
    date: "September 27, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "8 min read",
    internalLinks: [
      { text: "Ziyarah sites and transport checks in Saudi Arabia", path: "/blog/makkah-madinah-badr-taif-historical-ziyarah-taxi-guide" },
      { text: "Abu Dhabi Sheikh Zayed Mosque Day Trip Guide from Dubai", path: "/blog/abu-dhabi-sheikh-zayed-mosque-day-trip-from-dubai-guide" },
      { text: "96-Hour Saudi Stopover Visa Guide for Bangladeshis", path: "/blog/saudi-stopover-visa-96-hours-bangladesh-saudia-flynas-umrah" },
      { text: "Dubai Destination Itinerary & UAE Visa Guide", path: "/destinations/dubai-guide" },
      { text: "DIY Umrah Intelligence Portal & BDT Calculator", path: "/umrah" },
      { text: "Dubai & UAE Tourist Visa Checklist", path: "/visa/dubai-visa" },
      { text: "Dhaka to Dubai Flight Schedule & Fares", path: "/flights/dhaka-dubai" },
      { text: "Where to Stay in Dubai: Metro & Marina Hotels", path: "/hotels/dubai-hotels" },
      { text: "Dubai 5-Day Trip Cost Calculator in BDT", path: "/costs/dubai-costs" },
      { text: "Dubai Desert Safari & Burj Khalifa Passes", path: "/experiences/asia?city=dubai-klook" }
    ],
    affiliateCTA: { provider: "klook", headline: "Compare Dubai Desert Safari, Burj Khalifa & Museum of the Future listings", body: "Check the selected date, total price, inclusions, ticket delivery and cancellation terms on Klook; compare with the attraction or operator before booking." }
  },

  {
    id: "blog-25",
    slug: "abu-dhabi-sheikh-zayed-mosque-day-trip-from-dubai-guide",
    title: "Abu Dhabi Sheikh Zayed Grand Mosque, Qasr Al Watan & Louvre Day Trip Guide from Dubai (2026 BDT Costs)",
    summary: "Plan an Abu Dhabi day trip from Dubai around Sheikh Zayed Grand Mosque and an optional Qasr Al Watan or Louvre visit. Use the mosque's official access-pass route and current visitor rules, then check RTA transport, each attraction's opening times and the return journey. No bus fare, tour price or fixed journey time is promised.",
    category: "Ziyarah & Stopovers",
    date: "September 27, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "7 min read",
    internalLinks: [
      { text: "Umrah + Dubai 10-Day Multi-City Combo Guide from Dhaka", path: "/blog/umrah-dubai-10-day-combo-trip-dhaka-multi-city-guide" },
      { text: "Dubai Safari, Burj Khalifa & Abu Dhabi Passes Hub", path: "/experiences/asia?city=dubai-klook" },
      { text: "Compare Hotel Areas and Booking Terms in Bangkok, Kuala Lumpur & Dubai", path: "/blog/hotel-savings-guide-bangkok-kl-dubai" },
      { text: "Dubai & UAE Tourist Visa Checklist", path: "/visa/dubai-visa" },
      { text: "Dhaka to Dubai Flight Schedule & Fares", path: "/flights/dhaka-dubai" },
      { text: "Where to Stay in Dubai: Metro & Marina Hotels", path: "/hotels/dubai-hotels" },
      { text: "Dubai 5-Day Trip Cost Calculator in BDT", path: "/costs/dubai-costs" }
    ],
    affiliateCTA: { provider: "klook", headline: "Book Abu Dhabi Grand Mosque, Qasr Al Watan & Ferrari World Combo Tours", body: "Skip intercity bus queues with a roundtrip air-conditioned Abu Dhabi day tour from your Dubai hotel or instant Qasr Al Watan & Louvre e-tickets via Klook." }
  },
  {
    id: "blog-26",
    slug: "malaysia-islamic-heritage-putrajaya-halal-family-tour-guide",
    title: "Malaysia Islamic Heritage & Halal Family Trail (2026): Putrajaya Pink Mosque, Islamic Arts Museum & KLCC Guide",
    summary: "Build a flexible Kuala Lumpur and Putrajaya family itinerary around mosques, the Islamic Arts Museum, KLCC and optional Genting. Check each venue's visiting rules, the actual transit route and halal certification instead of assuming every restaurant or station has the same facilities. Compare current tickets and transport for your dates; no fixed MRT fare is quoted.",
    category: "Ziyarah & Stopovers",
    date: "September 27, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "7 min read",
    internalLinks: [
      { text: "Malaysia 5-Day Family Destination & e-Visa Guide", path: "/destinations/malaysia-guide" },
      { text: "Top 6 Budget-Friendly Family Destinations from Dhaka", path: "/blog/top-budget-family-destinations-from-dhaka" },
      { text: "Compare Hotel Areas and Booking Terms in Kuala Lumpur, Bangkok & Dubai", path: "/blog/hotel-savings-guide-bangkok-kl-dubai" },
      { text: "Malaysia eVisa & MDAC Arrival Card Checklist", path: "/visa/malaysia-visa" },
      { text: "Dhaka to Kuala Lumpur Flight Schedule & Fares", path: "/flights/dhaka-kuala-lumpur" },
      { text: "Where to Stay in KL: Hotel Neighborhoods", path: "/hotels/kuala-lumpur-hotels" },
      { text: "Malaysia 5-Day Trip Cost Calculator in BDT", path: "/costs/malaysia-costs" }
    ],
    affiliateCTA: { provider: "kkday", headline: "Compare KLIA Ekspres and Malaysia attractions on KKday", body: "Check current availability, validity, inclusions, total price, and cancellation terms for your dates before booking." }
  },
  {
    id: "blog-27",
    slug: "europe-uk-usa-sightseeing-skip-the-line-passes-bangladesh-guide",
    title: "Europe, UK & USA Sightseeing and Saudi Visa Planning for Bangladeshi Travelers",
    summary: "Plan sightseeing bookings in Europe and North America and review Saudi visa requirements separately when considering an onward stopover. A foreign visa does not guarantee Saudi approval or entry.",
    category: "Ziyarah & Stopovers",
    date: "September 27, 2026",
    updatedAt: "2026-11-12",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "7 min read",
    internalLinks: [
      { text: "Saudi visa routes and sources", path: "/visa/saudi-arabia-visa" },
      { text: "Browse Official Europe, UK & USA Skip-the-Line Passes (Tiqets Hub)", path: "/experiences/europe" },
      { text: "Saudi Stopover Visa: eligibility and Umrah planning", path: "/blog/saudi-stopover-visa-96-hours-bangladesh-saudia-flynas-umrah" },
      { text: "Dual-Currency Card Endorsement ($18,000 Quota Guide)", path: "/blog/dual-currency-card-endorsement-bangladesh" }
    ],
    affiliateCTA: { provider: "tiqets", headline: "Book Instant Mobile Skip-the-Line Tickets for Paris, London, Rome & NYC (Tiqets)", body: "Secure guaranteed timed-entry QR passes for the Louvre, Eiffel Tower, London Eye, Colosseum, and Statue of Liberty with instant confirmation." }
  },
  {
    id: "blog-28",
    slug: "shariah-compliant-islamic-dual-currency-cards-bangladesh-umrah",
    title: "Shariah-Compliant Dual-Currency Cards in Bangladesh: Riba-Free Travel Card Guide (2026)",
    summary: "Many Bangladeshi Muslims preparing for Umrah, Hajj or a Halal family holiday want to book flights, Makkah and Madinah hotels and the Haramain High-Speed Train online without using an interest-bearing card. A Shariah-compliant dual-currency debit or prepaid card lets you spend your own endorsed travel-quota foreign exchange, while an Ujrah charge card substitutes a disclosed fee for a loan. Structures, fees and features differ by bank, so this checked guide explains how the two models work, the questions to ask each bank, the current Bangladesh Bank single online-purchase limit for travel-quota spending that applies whoever issued the card, and three practical steps for using the card in Makkah and Madinah.",
    category: "Banking & Payments",
    date: "September 27, 2026",
    updatedAt: "2026-10-19",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "7 min read",
    references: [
      {
        name: "Bangladesh Bank — FEPD-1 Circular No. 33 (6 September 2026): travel entitlement raised to USD 18,000",
        nameBn: "বাংলাদেশ ব্যাংক — FEPD-1 Circular No. 33 (৬ সেপ্টেম্বর ২০২৬): ভ্রমণ entitlement USD 18,000-এ বৃদ্ধি",
        url: "https://www.bb.org.bd/mediaroom/circulars/fepd/sep062026fepd-133e.pdf",
      },
      {
        name: "Bangladesh Bank — GFET Volume 1, Chapter 19: payment through international cards (USD 300 single online purchase)",
        nameBn: "বাংলাদেশ ব্যাংক — GFET Volume 1, Chapter 19: আন্তর্জাতিক কার্ডে পেমেন্ট (একবারে USD 300 online purchase)",
        url: "https://www.bb.org.bd/aboutus/regulationguideline/foreignexchange/feguidevol1/19.pdf",
      },
      {
        name: "Bangladesh Bank — FE Circular Letter No. 05 (9 May 2024): RFCD cards may pay online at the actual amount",
        nameBn: "বাংলাদেশ ব্যাংক — FE Circular Letter No. 05 (৯ মে ২০২৪): RFCD কার্ড প্রকৃত পরিমাণে online payment করতে পারে",
        url: "https://www.bb.org.bd/mediaroom/circulars/fepd/may092024fepdl05e.pdf",
      },
    ],
    internalLinks: [
      { text: "Complete $18,000 Passport Dollar Endorsement Guide", path: "/blog/dual-currency-card-endorsement-bangladesh" },
      { text: "Makkah & Madinah Hotel Zones & Haramain Bullet Train Guide", path: "/blog/makkah-madinah-hotel-zones-haramain-train-guide-bangladesh" },
      { text: "Money & Banking Hub: endorsement, cards, USD 300 rule and NOC", path: "/banking" },
      { text: "10-Day DIY Umrah Cost Calculator in BDT", path: "/umrah" },
      { text: "Dual-Currency Card Fee & Markup Calculator", path: "/tools/currency-converter" }
    ],
    affiliateCTA: { provider: "aviasales", headline: "Compare Dhaka–Jeddah & Madinah Flights with Your Islamic Card", body: "Check live Biman, Saudia, and Gulf carrier fares and pay directly with your endorsed Shariah-compliant dual-currency card." }
  },
  {
    id: "blog-29",
    slug: "rfcd-account-vs-travel-quota-bangladesh-300-dollar-limit-fix",
    title: "RFCD Account vs. Travel Quota in Bangladesh (2026): How to Handle the $300 Online-Payment Limit",
    summary: "Bangladesh Bank's general card rule caps a single online purchase on a travel-quota card at USD 300. For a larger documented flight or hotel payment, ask your bank before checkout; approval is the bank's decision. An RFCD card may pay online at the actual amount, but its account can hold only foreign cash brought back from travel—not remittances or foreign income. Checked 16 October 2026 against Bangladesh Bank GFET Chapter 19, FE Circular Letter No. 05, and EBL/SIBL RFCD terms.",
    category: "Banking & Payments",
    date: "September 27, 2026",
    updatedAt: "2026-10-19",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "7 min read",
    references: [
      {
        name: "Bangladesh Bank — GFET Volume 1, Chapter 19: Payment through International Cards",
        nameBn: "বাংলাদেশ ব্যাংক — GFET Volume 1, Chapter 19: আন্তর্জাতিক কার্ডে পেমেন্ট",
        url: "https://www.bb.org.bd/aboutus/regulationguideline/foreignexchange/feguidevol1/19.pdf",
      },
      {
        name: "Bangladesh Bank — FE Circular Letter No. 05 (9 May 2024): RFCD cards and online payment at actual",
        nameBn: "বাংলাদেশ ব্যাংক — FE Circular Letter No. 05 (৯ মে ২০২৪): RFCD কার্ড ও প্রকৃত পরিমাণে online payment",
        url: "https://www.bb.org.bd/mediaroom/circulars/fepd/may092024fepdl05e.pdf",
      },
      {
        name: "Eastern Bank (EBL) — RFCD Account: deposits, FMJ window and no inward remittance",
        nameBn: "ইস্টার্ন ব্যাংক (EBL) — RFCD Account: জমা, FMJ সময়সীমা ও inward remittance নিষেধ",
        url: "https://www.ebl.com.bd/retail-deposit/EBL-RFCD-Account",
      },
      {
        name: "Social Islami Bank (SIBL) — RFCD Account: transfers and international card facility",
        nameBn: "সোশ্যাল ইসলামী ব্যাংক (SIBL) — RFCD Account: transfer ও আন্তর্জাতিক card facility",
        url: "https://www.siblbd.com/rfcd-account",
      },
      {
        name: "Bangladesh Bank — FEPD-1 Circular No. 33 (6 September 2026): travel entitlement raised to USD 18,000",
        nameBn: "বাংলাদেশ ব্যাংক — FEPD-1 Circular No. 33 (৬ সেপ্টেম্বর ২০২৬): travel entitlement USD 18,000-এ বৃদ্ধি",
        url: "https://www.bb.org.bd/mediaroom/circulars/fepd/sep062026fepd-133e.pdf",
      },
    ],
    internalLinks: [
      { text: "Money & Banking Hub: endorsement, cards, USD 300 rule and NOC", path: "/banking" },
      { text: "Passport Dollar Endorsement and Card Activation Guide", path: "/blog/dual-currency-card-endorsement-bangladesh" },
      { text: "Cash vs. Card Abroad (choose local currency and avoid DCC)", path: "/blog/cash-sar-usd-vs-dual-currency-card-dcc-fee-money-exchange-guide" },
      { text: "Shariah-Compliant Islamic Dual-Currency Cards for Umrah", path: "/blog/shariah-compliant-islamic-dual-currency-cards-bangladesh-umrah" },
      { text: "Dual-Currency Card Fee and Markup Calculator", path: "/tools/currency-converter" }
    ],
    affiliateCTA: { provider: "aviasales", headline: "Compare the Fare Before You Ask Your Bank", body: "Check the live flight price and exact checkout amount, then ask your card issuer about documented travel-payment approval before paying." }
  },
  {
    id: "blog-31",
    slug: "cash-sar-usd-vs-dual-currency-card-dcc-fee-money-exchange-guide",
    title: "Cash SAR / USD vs. Dual-Currency Card Abroad: Choosing the Local Currency and Avoiding Money-Changer Traps",
    summary: "Should Bangladeshi pilgrims buy Saudi Riyals (SAR) in Dhaka or carry US Dollars (USD) to exchange in Makkah? And how much do travellers lose through airport money changers and POS Dynamic Currency Conversion (DCC)? Bangladesh Bank publishes no fixed DCC percentage — the prescribed rule is simply to choose the local currency at the terminal, so the markup you actually pay depends on the machine and the network. Checked against Bangladesh Bank FX rules and ground exchange practice in Makkah, Bangkok (SuperRich Pratunam) and Kuala Lumpur (Bukit Bintang), this is a practical Cash vs. Dual-Currency Card strategy from Dhaka.",
    category: "Banking & Payments",
    date: "September 27, 2026",
    updatedAt: "2026-10-19",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "7 min read",
    references: [
      {
        name: "Bangladesh Bank — FEPD-1 Circular No. 33 (6 September 2026): travel entitlement raised to USD 18,000",
        nameBn: "বাংলাদেশ ব্যাংক — FEPD-1 Circular No. 33 (৬ সেপ্টেম্বর ২০২৬): ভ্রমণ entitlement USD 18,000-এ বৃদ্ধি",
        url: "https://www.bb.org.bd/mediaroom/circulars/fepd/sep062026fepd-133e.pdf",
      },
      {
        name: "Bangladesh Bank — FEPD-2 Circular No. 01 (7 January 2026): passport endorsement fee by money changers capped at BDT 300",
        nameBn: "বাংলাদেশ ব্যাংক — FEPD-2 Circular No. 01 (৭ জানুয়ারি ২০২৬): মানি চেঞ্জারের passport endorsement fee সর্বোচ্চ BDT 300",
        url: "https://www.bb.org.bd/mediaroom/circulars/fepd-2/jan072026fepd-201e.pdf",
      },
      {
        name: "Bangladesh Bank — GFET Volume 1, Chapter 19: payment through international cards (choose local currency, USD 300 single online purchase)",
        nameBn: "বাংলাদেশ ব্যাংক — GFET Volume 1, Chapter 19: আন্তর্জাতিক কার্ডে পেমেন্ট (local currency বেছে নিন, একবারে USD 300 online purchase)",
        url: "https://www.bb.org.bd/aboutus/regulationguideline/foreignexchange/feguidevol1/19.pdf",
      },
    ],
    internalLinks: [
      { text: "Money & Banking Hub: endorsement, cards, USD 300 rule and NOC", path: "/banking" },
      { text: "How to Get Dual-Currency Card Endorsement ($18,000 Quota)", path: "/blog/dual-currency-card-endorsement-bangladesh" },
      { text: "Shariah-Compliant Islamic Dual-Currency Cards for Umrah", path: "/blog/shariah-compliant-islamic-dual-currency-cards-bangladesh-umrah" },
      { text: "RFCD Account vs. Regular Travel Quota ($300 Cap Fix)", path: "/blog/rfcd-account-vs-travel-quota-bangladesh-300-dollar-limit-fix" },
      { text: "Bangladeshi Halal Food in Makkah & Madinah (SAR Meal Prices)", path: "/blog/bangladeshi-halal-food-guide-makkah-madinah-budget-meals" },
      { text: "Dual-Currency Card Fee & Markup Calculator", path: "/tools/currency-converter" }
    ],
    affiliateCTA: { provider: "airalo", headline: "Get Instant Bank OTPs & Rate Checks Abroad with an eSIM", body: "Install an Airalo eSIM before departure so your mobile banking app and live currency calculator work the moment you land." }
  },
  {
    id: "blog-51",
    slug: "pakistan-evisa-uk-passport-nadra-online-visa-walkthrough",
    title: "Pakistan e-Visa for UK Passport Holders: Exit Permit and Family Rules (2027)",
    summary: "UK applicants file online through the Pakistan Online Visa System (NADRA). Checked 1 January 2027: the portal's category list has no Visa Prior to Arrival row for the UK (only six GCC countries are listed), the tourist page shows 7-10 working days and a 7-day deadline to answer a document request, and the FCDO points to an online exit permit if a visa expires before you leave. The High Commission's guidance (also checked 1 January 2027) asks for a Share Code and either a notarised host invitation or a confirmed booking for your stay, and sets out the documents for a spouse and children.",
    category: "Visa & Immigration",
    date: "December 13, 2026",
    updatedAt: "2027-01-01",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "11 min read",
    references: [
      {
        name: "Pakistan Online Visa System (NADRA) - Ministry of Interior, visa categories (checked 1 January 2027)",
        nameBn: "পাকিস্তান অনলাইন ভিসা সিস্টেম (NADRA) - স্বরাষ্ট্র মন্ত্রণালয়, ভিসা ক্যাটাগরি (১ জানুয়ারি ২০২৭-এ যাচাই)",
        url: "https://visa.nadra.gov.pk/visa-categories/",
      },
      {
        name: "Pakistan Online Visa System (NADRA) - Tourist/Visit visa: documents, duration, processing (checked 1 January 2027)",
        nameBn: "পাকিস্তান অনলাইন ভিসা সিস্টেম (NADRA) - পর্যটন/ভ্রমণ ভিসা: ডকুমেন্ট, মেয়াদ, প্রসেসিং (১ জানুয়ারি ২০২৭-এ যাচাই)",
        url: "https://visa.nadra.gov.pk/tourist-visa",
      },
      {
        name: "Pakistan Online Visa System (NADRA) - Exit Permit: eligibility, documents, 15-day validity (checked 1 January 2027)",
        nameBn: "পাকিস্তান অনলাইন ভিসা সিস্টেম (NADRA) - এক্সিট পারমিট: যোগ্যতা, ডকুমেন্ট, ১৫ দিনের মেয়াদ (১ জানুয়ারি ২০২৭-এ যাচাই)",
        url: "https://visa.nadra.gov.pk/exit-permit/permit",
      },
      {
        name: "Pakistan Online Visa System (NADRA) - list of countries for visa prior to arrival (six GCC countries; checked 1 January 2027)",
        nameBn: "পাকিস্তান অনলাইন ভিসা সিস্টেম (NADRA) - ভিসা প্রায়র টু অ্যারাইভালের দেশের তালিকা (ছয়টি জিসিসি দেশ; ১ জানুয়ারি ২০২৭-এ যাচাই)",
        url: "https://visa.nadra.gov.pk/list-of-countries-for-visa-prior-to-arrival",
      },
      {
        name: "FCDO Foreign Travel Advice - Pakistan: Entry requirements (checked 1 January 2027)",
        nameBn: "ইউকে পররাষ্ট্র দপ্তর - পাকিস্তান: প্রবেশের শর্ত (১ জানুয়ারি ২০২৭-এ যাচাই)",
        url: "https://www.gov.uk/foreign-travel-advice/pakistan/entry-requirements",
      },
      {
        name: "Pakistan High Commission London - Visa Application Guidelines (checked 1 January 2027)",
        nameBn: "পাকিস্তান হাই কমিশন, লন্ডন - ভিসা আবেদনের নির্দেশিকা (১ জানুয়ারি ২০২৭-এ যাচাই)",
        url: "https://phclondon.org/consular-services/online-visa/",
      },
      {
        name: "Pakistan High Commission London - Temporary suspension of NADRA, passport and visa services (18 November 2026)",
        nameBn: "পাকিস্তান হাই কমিশন, লন্ডন - NADRA, পাসপোর্ট ও ভিসা সেবার সাময়িক স্থগিতাদেশ (১৮ নভেম্বর ২০২৬)",
        url: "https://phclondon.org/press-release/temporary-suspension-of-nadra-passport-and-visa-services/",
      },
    ],
    internalLinks: [
      { text: "Azad Kashmir destination guide", path: "/destinations/kashmir-guide" },
      { text: "United Kingdom travel hub", path: "/uk" },
      { text: "UK passport Umrah visa: ETA, e-visa or waiver", path: "/blog/uk-passport-umrah-visa-eta-evisa-waiver-step-by-step" },
      { text: "UK Hajj & Umrah fraud guide", path: "/blog/uk-hajj-umrah-fraud-guide" },
      { text: "UK to Saudi flights: direct or connecting", path: "/blog/uk-to-saudi-flights-umrah-direct-or-connecting" },
      { text: "Search live flights", path: "/flights" },
      { text: "Paid visa application help", path: "/visa-assistance" },
    ],
    affiliateCTA: { provider: "evisas", headline: "Compare paid application assistance for your Pakistan visa", body: "eVisas is a private, paid service, not a government portal. Compare its Pakistan options with the official NADRA requirements, and confirm eligibility, documents and the full fee before paying." }
  },
  {
    id: "blog-52",
    slug: "kashmir-itinerary-uk-passport-holders-azad-kashmir-visa-guide-2026",
    title: "Kashmir Travel from the UK: FCDO Warning, NADRA Visa and Azad Kashmir Itinerary (2026)",
    summary: "The FCDO advises against all but essential travel to Azad Jammu and Kashmir and against all travel within 10 miles of the Line of Control (checked 13 December 2026). UK passport holders also need an advance visa through Pakistan's NADRA online system before travel. This guide covers the FCDO warning, entry rules, how to reach Muzaffarabad and the Neelum Valley from the UK, and what to do if you cannot travel. No money figure is quoted without a date and source.",
    category: "Visa & Immigration",
    date: "December 13, 2026",
    updatedAt: "2026-12-13",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "6 min read",
    references: [
      {
        name: "FCDO Foreign Travel Advice - Pakistan",
        nameBn: "ইউকে পররাষ্ট্র, কমনওয়েলথ ও উন্নয়ন দপ্তর - পাকিস্তান ভ্রমণ উপদেশ",
        url: "https://www.gov.uk/foreign-travel-advice/pakistan",
      },
      {
        name: "FCDO Entry Requirements - Pakistan",
        nameBn: "ইউকে পররাষ্ট্র, কমনওয়েলথ ও উন্নয়ন দপ্তর - পাকিস্তান প্রবেশের শর্ত",
        url: "https://www.gov.uk/foreign-travel-advice/pakistan/entry-requirements",
      },
      {
        name: "Pakistan High Commission London - Visa Application Guidelines",
        nameBn: "পাকিস্তান হাই কমিশন, লন্ডন - ভিসা আবেদনের নির্দেশিকা",
        url: "https://phclondon.org/consular-services/online-visa/",
      },
      {
        name: "Pakistan Online Visa System (NADRA)",
        nameBn: "পাকিস্তান অনলাইন ভিসা সিস্টেম (NADRA)",
        url: "https://visa.nadra.gov.pk/",
      },
      {
        name: "Pakistan Tourism Development Corporation",
        nameBn: "পাকিস্তান পর্যটন উন্নয়ন কর্পোরেশন",
        url: "https://tourism.gov.pk/",
      },
    ],
    internalLinks: [
      { text: "Pakistan e-Visa for UK passport holders: exit permit and family rules", path: "/blog/pakistan-evisa-uk-passport-nadra-online-visa-walkthrough" },
      { text: "Azad Kashmir destination guide", path: "/destinations/kashmir-guide" },
      { text: "United Kingdom travel hub", path: "/uk" },
      { text: "UK passport Umrah visa: ETA, e-visa or waiver", path: "/blog/uk-passport-umrah-visa-eta-evisa-waiver-step-by-step" },
      { text: "Search live flights", path: "/flights" },
    ],
    affiliateCTA: { provider: "evisas", headline: "Compare paid application assistance for your Pakistan visa", body: "eVisas is a private, paid service, not a government portal. Compare its Pakistan options with the official NADRA requirements, and confirm eligibility, documents and the full fee before paying." }
  },
  {
    id: "blog-32",
    slug: "thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide",
    title: "Thailand Official e-Visa from Bangladesh: Dhaka Documents, Bank Evidence & Application Checks (2026)",
    summary: "Bangladeshi applicants use Thailand's official e-Visa portal, but approval and processing time are not guaranteed. The Royal Thai Embassy Dhaka's public Tourist Visa TR checklist, last updated November 30, 2022, lists six-month bank statements and financial evidence of BDT 60,000 per person or BDT 120,000 per family; confirm current requirements on the live portal. Check the current government visa fee in the portal or Embassy schedule; bank/payment charges and optional agency fees are separate.",
    category: "Visa & Immigration",
    date: "September 27, 2026",
    updatedAt: "2026-10-14",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "3 min read",
    references: [
      {
        name: "Thailand e-Visa Portal — Ministry of Foreign Affairs",
        nameBn: "Thailand e-Visa পোর্টাল — পররাষ্ট্র মন্ত্রণালয়",
        url: "https://www.thaievisa.go.th/",
      },
      {
        name: "Thailand e-Visa — Tourist Visa requirements",
        nameBn: "Thailand e-Visa — Tourist Visa-এর প্রয়োজনীয়তা",
        url: "https://www.thaievisa.go.th/visa/tourist-visa",
      },
      {
        name: "Royal Thai Embassy Dhaka — Tourist Visa TR checklist (updated Nov 30, 2022)",
        nameBn: "রয়্যাল থাই এমব্যাসি ঢাকা — Tourist Visa TR চেকলিস্ট (হালনাগাদ: ৩০ নভেম্বর ২০২২)",
        url: "https://dhaka.thaiembassy.org/en/publicservice/tourist-visa-tr?page=5d83296315e39c2540006a6c&menu=5d83296315e39c2540006a6d",
      },
      {
        name: "Royal Thai Embassy Dhaka — Consular Service Fee (updated September 2025)",
        nameBn: "রয়্যাল থাই এমব্যাসি ঢাকা — কনস্যুলার সার্ভিস ফি (হালনাগাদ: সেপ্টেম্বর ২০২৫)",
        url: "https://dhaka.thaiembassy.org/en/content/consular-service-fee-updated-september-2025?page=5d83296215e39c2540006a05&menu=5d83296215e39c2540006a0e",
      },
      {
        name: "Royal Thai Embassy Dhaka — Facilitation of E-Visa Payment",
        nameBn: "রয়্যাল থাই এমব্যাসি ঢাকা — ই-ভিসা পেমেন্টের নির্দেশনা",
        url: "https://dhaka.thaiembassy.org/en/content/facilitation-ofe-visa-payment?page=5d83296215e39c2540006a05&menu=5d83296215e39c2540006a0e",
      },
    ],
    internalLinks: [
      { text: "Thailand Visa Checklist & Fee Calculator", path: "/visa/thailand-visa" },
      { text: "Is a paid visa service worth it? What eVisas covers and what it never refunds", path: "/blog/evisas-service-review-worth-paying-2026" },
      { text: "Where to Eat Halal Food in Bangkok (Pratunam & Sukhumvit)", path: "/blog/halal-food-guide-bangkok-bangladesh" },
      { text: "Dhaka Airport Outbound Immigration 5-Document Checklist", path: "/blog/dhaka-airport-outbound-immigration-checklist-noc-go" },
      { text: "Thailand 5-Day Trip Budget in BDT", path: "/costs/thailand-costs" },
      { text: "Dhaka to Bangkok Flight Schedule & Fares", path: "/flights/dhaka-bangkok" },
      { text: "Where to Stay in Bangkok: Hotel Neighborhoods", path: "/hotels/bangkok-hotels" },
      { text: "Bumrungrad & Bangkok Hospital Medical Checkup Guide from Bangladesh (2026): Appointment Booking, BDT Costs & Halal Stays", path: "/blog/bumrungrad-bangkok-hospital-medical-checkup-visa-guide-bangladesh" },
      { text: "Where the eVisa application is actually submitted (paid help, if you want it)", path: "/visa-assistance" },
      { text: "Official Thai immigration and embassy portals URAL cites", path: "/resources" },
      { text: "What financial evidence and TR visa mean", path: "/glossary" },
    ],
    affiliateCTA: { provider: "klook", headline: "Compare Bangkok family activities and ticket options", body: "Browse relevant Bangkok activity listings and check the total, selected date, inclusions, pickup details where offered, and cancellation terms before booking." }
  },
  {
    id: "blog-33",
    slug: "malaysia-evisa-mdac-arrival-card-guide-bangladesh-klia-immigration",
    title: "Malaysia Online e-Visa & Free MDAC Arrival Card Guide for Bangladeshi Passports (2026 — KLIA Immigration Rules)",
    summary: "Malaysia is one of the fastest and most family-friendly international destinations for Bangladeshi citizens, offering a 100% online 30-day Tourist e-Visa approved in just 2 to 4 business days with zero physical passport drop-off. However, landing at Kuala Lumpur International Airport (KLIA Terminal 1 or Terminal 2) requires two mandatory steps after your e-Visa is approved: submitting the free Malaysia Digital Arrival Card (MDAC) within 3 days before departure, and carrying printed return tickets, hotel vouchers, and sufficient USD/MYR funds for KLIA immigration inspection. Here is your verified 2026 step-by-step Malaysia e-Visa and MDAC playbook.",
    category: "Visa & Immigration",
    date: "September 27, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "7 min read",
    internalLinks: [
      { text: "Malaysia Islamic Heritage, Putrajaya Pink Mosque & Halal Guide", path: "/blog/malaysia-islamic-heritage-putrajaya-halal-family-tour-guide" },
      { text: "Malaysia Visa Requirements & Checklist", path: "/visa/malaysia-visa" },
      { text: "Dhaka Airport Outbound Immigration 5-Document Checklist", path: "/blog/dhaka-airport-outbound-immigration-checklist-noc-go" },
      { text: "Malaysia 5-Day Trip Cost Breakdown in BDT", path: "/costs/malaysia-costs" },
      { text: "Dhaka Airport Pre-Departure Inspection Checklist", path: "/pre-departure" },
      { text: "Dual-Currency Card Fee & Markup Calculator", path: "/tools/currency-converter" },
      { text: "Dhaka to Kuala Lumpur Flight Schedule & Fares", path: "/flights/dhaka-kuala-lumpur" },
      { text: "Where to Stay in KL: Hotel Neighborhoods", path: "/hotels/kuala-lumpur-hotels" }
    ],
    affiliateCTA: { provider: "kkday", headline: "Book Malaysia Attraction Passes & KLIA Ekspres on KKday", body: "Pre-book KLIA Ekspres high-speed airport train, Petronas Twin Towers, and Genting Highlands cable car tickets before flying." }
  },
  {
    id: "blog-34",
    slug: "fresh-bangladeshi-passport-travel-history-ladder-nepal-maldives-malaysia",
    title: "First International Trip on a Fresh Bangladeshi Passport (2026): The 3-Step Travel History Ladder",
    summary: "If you are holding a brand-new, blank Bangladeshi e-Passport with zero visas or stamps, applying directly for a Singapore, Schengen, UK, or US tourist visa without prior travel history often leads to a frustrating refusal under 'insufficient travel compliance.' Seasoned Bangladeshi travelers solve this Catch-22 using a proven 3-Step Travel History Ladder: starting with zero-risk Visa-on-Arrival countries (Nepal or the Maldives), stepping up to fast online Southeast Asian e-Visas (Malaysia and Thailand), and unlocking global destinations (Singapore, Dubai, Saudi Umrah, and Europe). Here is your complete 12-to-18 month passport-building roadmap with BDT budgets.",
    category: "Visa & Immigration",
    date: "September 27, 2026",
    updatedAt: "2026-11-12",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "7 min read",
    internalLinks: [
      { text: "Saudi visa routes and sources", path: "/visa/saudi-arabia-visa" },
      { text: "Apply for or reissue your passport accurately", path: "/blog/bangladesh-epassport-application-renewal-64-districts-fee-guide" },
      { text: "Dhaka Airport Outbound Immigration 5-Document Checklist", path: "/blog/dhaka-airport-outbound-immigration-checklist-noc-go" },
      { text: "Malaysia Online e-Visa & Free MDAC Arrival Card Guide", path: "/blog/malaysia-evisa-mdac-arrival-card-guide-bangladesh-klia-immigration" },
      { text: "Thailand Official e-Visa Guide (thaievisa.go.th)", path: "/blog/thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide" },
      { text: "Singapore Tourist Visa Guide (Authorized Agents & LOI V39A)", path: "/blog/singapore-visa-guide-bangladesh-agents" },
      { text: "Malaysia eVisa & MDAC Arrival Card Checklist", path: "/visa/malaysia-visa" },
      { text: "Dhaka to Kuala Lumpur Flight Schedule & Fares", path: "/flights/dhaka-kuala-lumpur" },
      { text: "Where to Stay in KL: Hotel Neighborhoods", path: "/hotels/kuala-lumpur-hotels" },
      { text: "Malaysia 5-Day Trip Cost Calculator in BDT", path: "/costs/malaysia-costs" },
      { text: "Nepal On-Arrival Visa & Online Checklist", path: "/visa/nepal-visa" },
      { text: "Dhaka to Kathmandu Flight Schedule & Fares", path: "/flights/dhaka-kathmandu" },
      { text: "Where to Stay in Kathmandu & Pokhara", path: "/hotels/kathmandu-hotels" },
      { text: "Nepal 5-Day Trip Cost Calculator in BDT", path: "/costs/nepal-costs" },
      { text: "Maldives On-Arrival Visa & IMUGA Checklist", path: "/visa/maldives-visa" },
      { text: "Dhaka to Maldives Flight Schedule & Fares", path: "/flights/dhaka-maldives" },
      { text: "Where to Stay in Maldives: Local Island Stays", path: "/hotels/maldives-hotels" },
      { text: "Maldives 5-Day Trip Cost Calculator in BDT", path: "/costs/maldives-costs" },
      { text: "Dhaka Airport Pre-Departure Inspection Checklist", path: "/pre-departure" },
      { text: "Visa-Free Countries for a Bangladeshi Passport", path: "/visa-free-countries" }
    ],
    affiliateCTA: { provider: "aviasales", headline: "Start Step 1: Check Dhaka to Kathmandu, Malé & Kuala Lumpur Fares", body: "Compare live roundtrip airfares from Dhaka and begin building your international travel history." }
  },
  {
    id: "blog-35",
    slug: "singapore-4-day-budget-itinerary-mrt-simplygo-mustafa-halal-guide",
    title: "Singapore Four-Day Family Itinerary: SimplyGo, Halal Dining & Sentosa",
    summary: "Plan four flexible days in Singapore around Little India, Kampong Glam, waterfront sights and optional Sentosa. Check SimplyGo card compatibility and charges, each food outlet's halal status, hotel occupancy and attraction access. Price the same dates and family composition using actual quotes; the guide does not promise a trip below a fixed budget.",
    category: "Family & Budget",
    date: "September 27, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "7 min read",
    internalLinks: [
      { text: "Singapore Tourist Visa Guide (Authorized Agents & Form V39A)", path: "/blog/singapore-visa-guide-bangladesh-agents" },
      { text: "Singapore 4-Day Cost Calculator in BDT", path: "/costs/singapore-costs" },
      { text: "Dual-Currency Card Endorsement for MRT SimplyGo", path: "/blog/dual-currency-card-endorsement-bangladesh" },
      { text: "Top 6 Budget Family Destinations from Dhaka", path: "/blog/top-budget-family-destinations-from-dhaka" },
      { text: "Singapore Entry Visa & SG Arrival Card", path: "/visa/singapore-visa" },
      { text: "Dhaka to Singapore Flight Schedule & Fares", path: "/flights/dhaka-singapore" },
      { text: "Where to Stay in Singapore: MRT Hotel Guide", path: "/hotels/singapore-hotels" }
    ],
    affiliateCTA: { provider: "klook", headline: "Compare Gardens by the Bay, Universal Studios & Sentosa tickets", body: "Check the selected date, admission instructions, inclusions, total price, and cancellation terms on Klook and with the attraction before booking." }
  },
  {
    id: "blog-36",
    slug: "bumrungrad-bangkok-hospital-medical-checkup-visa-guide-bangladesh",
    title: "Bumrungrad & Bangkok Hospital Medical Checkup Guide from Bangladesh (2026): Appointment Booking, BDT Costs & Halal Stays",
    summary: "Every year, tens of thousands of Bangladeshi patients and families travel from Dhaka to Bangkok for comprehensive annual health checkups, cardiac evaluations, oncology second opinions, and gastrointestinal diagnostics at Bumrungrad International Hospital (Sukhumvit Soi 3) and Bangkok Hospital (New Petchaburi Road). This verified 2026 medical travel playbook explains how to book a direct hospital appointment online with free Bangla interpreter support, whether to apply for a Thai Tourist Visa (TR) or Medical Visa (MT) on thaievisa.go.th, exact health checkup package prices in THB and BDT, and the closest wheelchair-friendly Halal hotels.",
    category: "Family & Budget",
    date: "September 27, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "8 min read",
    internalLinks: [
      { text: "Thailand Official e-Visa Guide (thaievisa.go.th Upload Rules)", path: "/blog/thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide" },
      { text: "Where to Eat Halal Food in Bangkok (Pratunam & Sukhumvit Soi 3)", path: "/blog/halal-food-guide-bangkok-bangladesh" },
      { text: "Dual-Currency Card Endorsement & Medical Quota Rules", path: "/blog/dual-currency-card-endorsement-bangladesh" },
      { text: "Thailand e-Visa & Dhaka Embassy Requirements", path: "/visa/thailand-visa" },
      { text: "Dhaka to Bangkok Flight Schedule & Fares", path: "/flights/dhaka-bangkok" },
      { text: "Where to Stay in Bangkok: Hotel Neighborhoods", path: "/hotels/bangkok-hotels" },
      { text: "Thailand 5-Day Trip Cost Calculator in BDT", path: "/costs/thailand-costs" }
    ],
    affiliateCTA: { provider: "kiwitaxi", headline: "Pre-Book a Private Wheelchair-Friendly Minivan from Suvarnabhumi Airport", body: "Arriving in Bangkok with elderly parents for a checkup? Pre-book a private door-to-door minivan from BKK Airport straight to your Sukhumvit Soi 3 hotel." }
  },
  {
    id: "blog-37",
    slug: "best-travel-esim-and-schengen-travel-insurance-bangladesh-guide",
    title: "Travel eSIM & Schengen Travel Insurance Guide for Bangladeshi Travelers (2026 — Umrah, Asia & Europe)",
    summary: "Compare travel eSIMs with roaming for your actual device and destination, including Oman plan checks and bank OTP limitations. Review Schengen medical-insurance requirements and family-policy exclusions separately. A data-only eSIM does not guarantee bank SMS delivery, and a policy must meet the visa and treatment conditions that apply to your trip.",
    category: "Family & Budget",
    date: "September 27, 2026",
    updatedAt: "2026-10-16",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "7 min read",
    references: [
      {
        name: "Airalo — Oman eSIM product specifications (Omantel network)",
        nameBn: "Airalo — ওমান eSIM প্রোডাক্ট বিবরণ (Omantel নেটওয়ার্ক)",
        url: "https://www.airalo.com/oman-esim",
      },
      {
        name: "Airalo Help Center — Installation and validity activation timing",
        nameBn: "Airalo হেল্প সেন্টার — ইনস্টলেশন ও মেয়াদ শুরুর সময় সংক্রান্ত নিয়ম",
        url: "https://www.airalo.com/help/getting-started-with-airalo/E8DFWD88SHUX/when-can-i-install-my-esim/EQOCBMXDPSB2",
      },
      {
        name: "Airalo Help Center — Device compatibility and carrier unlock requirements",
        nameBn: "Airalo হেল্প সেন্টার — ডিভাইসের সামঞ্জস্য ও ক্যারিয়ার আনলক শর্তাবলী",
        url: "https://www.airalo.com/help/about-airalo/NFHQSUXFCZOM/what-devices-support-esim/D2N6OZSVVM9W",
      },
      {
        name: "Apple Support — Using Dual SIM with an eSIM for separate data and voice lines",
        nameBn: "অ্যাপল সাপোর্ট — ডাটা ও ভয়েস লাইনের জন্য ডুয়াল সিম ও eSIM ব্যবহার",
        url: "https://support.apple.com/en-us/109317",
      },
      {
        name: "Grameenphone — International SMS Roaming terms and incoming SMS",
        nameBn: "গ্রামীণফোন — আন্তর্জাতিক এসএমএস রোমিং শর্ত ও ইনকামিং বার্তা",
        url: "https://roaming.grameenphone.com/personal/services/roaming/sms-roaming",
      },
      {
        name: "Airalo — Middle East and North Africa (MENA) regional eSIM coverage",
        nameBn: "Airalo — মধ্যপ্রাচ্য ও উত্তর আফ্রিকা (MENA) রিজিওনাল eSIM কভারেজ",
        url: "https://www.airalo.com/middle-east-and-north-africa-esim",
      },
      {
        name: "Yesim — Oman data eSIM plan details and activation terms",
        nameBn: "Yesim — ওমান ডাটা eSIM প্ল্যানের বিবরণ ও অ্যাক্টিভেশন শর্ত",
        url: "https://yesim.app/country/oman/",
      },
      {
        name: "EUR-Lex — Regulation (EC) No 810/2009 (EU Visa Code), Article 15",
        nameBn: "EUR-Lex — রেগুলেশন (EC) No 810/2009 (ইইউ ভিসা কোড), আর্টিকেল ১৫",
        url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02009R0810-20240611",
      },
      {
        name: "Embassy of Germany, Dhaka — Schengen visa required documents and insurance checklist",
        nameBn: "জার্মান দূতাবাস ঢাকা — শেনজেন ভিসা প্রয়োজনীয় কাগজপত্র ও ইনস্যুরেন্স চেকলিস্ট",
        url: "https://dhaka.diplo.de/bd-en/service/2689060-2689060",
      },
      {
        name: "Delta Life Insurance — Overseas Mediclaim Policy scope and terms",
        nameBn: "ডেল্টা লাইফ ইনস্যুরেন্স — ওভারসিজ মেডিক্লেইম পলিসির পরিধি ও শর্ত",
        url: "https://www.deltalife.org/overseas-mediclaim-policy",
      },
      {
        name: "Delta Life Insurance — Policy Terms and pre-existing condition exclusions",
        nameBn: "ডেল্টা লাইফ ইনস্যুরেন্স — পলিসি শর্তাবলী ও পূর্ববর্তী অসুস্থতা সংক্রান্ত ছাড়",
        url: "https://www.deltalife.org/assets/userfiles/OMP_Terms_and_Conditions_v9.pdf",
      },
      {
        name: "Green Delta Insurance — Overseas Mediclaim Policy wording and coverage limitations",
        nameBn: "গ্রীন ডেল্টা ইনস্যুরেন্স — ওভারসিজ মেডিক্লেইম পলিসি ও কভারেজ সীমাবদ্ধতা",
        url: "https://green-delta.com/wp-content/uploads/2024/03/BH-Policy-Wording_-Including-19-Covid-Cover-2.pdf",
      },
      {
        name: "Visit Saudi — Official Stopover Transit Visa insurance terms",
        nameBn: "ভিজিট সৌদি — অফিশিয়াল স্টপওভার ট্রানজিট ভিসা স্বাস্থ্যবীমা শর্ত",
        url: "https://www.visitsaudi.com/en/campaigns/saudi-stopover",
      },
    ],
    internalLinks: [
      { text: "How to Use Nusuk App in Makkah & Madinah (Rawdah Permit Guide)", path: "/blog/nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit" },
      { text: "Passport Dollar Endorsement and Card Activation Guide", path: "/blog/dual-currency-card-endorsement-bangladesh" },
      { text: "Europe, UK & USA Sightseeing and City Passes Guide", path: "/blog/europe-uk-usa-sightseeing-skip-the-line-passes-bangladesh-guide" },
      { text: "Travel Tools Hub: Currency & Preparation Tools", path: "/tools" },
    ],
    affiliateCTA: {
      provider: "airalo",
      headline: "Browse Airalo Travel eSIM Plans for Your Destination",
      body: "Install your eSIM over Wi-Fi before flying from Dhaka so you can connect to a supported mobile network when you land abroad.",
    },
  },
  {
    id: "blog-38",
    slug: "sri-lanka-maldives-combo-tour-from-bangladesh-eta-bdt-cost",
    title: "Sri Lanka + Maldives 7-Day Combo Tour from Bangladesh (2026): Colombo ETA Visa, Kandy Scenic Train, Maafushi & BDT Budget",
    summary: "Consider a seven-day Sri Lanka and Maldives itinerary with Colombo, a limited hill-country visit and an island stay. Check Sri Lanka's current ETA instructions and Maldives entry requirements separately, then compare multi-city flights, room nights and transfers. Seven days may be tight for several hill-country stops; neither a fixed price nor visa approval is promised.",
    category: "Family & Budget",
    date: "September 27, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "7 min read",
    internalLinks: [
      { text: "Maldives Local Island Guide", path: "/blog/maldives-budget-trip-bangladesh-maafushi" },
      { text: "First International Trip on a Fresh Passport (3-Step Ladder)", path: "/blog/fresh-bangladeshi-passport-travel-history-ladder-nepal-maldives-malaysia" },
      { text: "Maldives 5-Day Cost Calculator in BDT", path: "/costs/maldives-costs" },
      { text: "Maldives On-Arrival Visa & IMUGA Checklist", path: "/visa/maldives-visa" },
      { text: "Dhaka to Maldives Flight Schedule & Fares", path: "/flights/dhaka-maldives" },
      { text: "Where to Stay in Maldives: Local Island Stays", path: "/hotels/maldives-hotels" }
    ],
    affiliateCTA: { provider: "aviasales", headline: "Search Dhaka → Colombo → Malé Multi-City Flight Fares", body: "Use the Multi-City search tab on Aviasales to lock in Sri Lanka + Maldives combo tickets on a single itinerary." }
  },
  {
    id: "blog-39",
    slug: "bangladesh-epassport-application-renewal-64-districts-fee-guide",
    title: "Bangladesh e-Passport Application & MRP Renewal Guide Across All 64 Districts (2026): 48 vs. 64 Pages, Fees & Police Verification",
    summary: "Every international journey—whether for obligatory Hajj, DIY Umrah, medical treatment in Bangkok, or a family holiday to Malaysia—starts with a valid Bangladeshi e-Passport with at least 6 months remaining validity. Verified against the Department of Immigration & Passports (DIP - epassport.gov.bd), this complete 2026 guide covers online application across all 72 Regional Passport Offices (RPOs) in 64 districts, exact 15% VAT-inclusive BDT fee tables for 48-page vs. 64-page passports (5-year and 10-year validity), how MRP-to-e-Passport renewals bypass new police verification, and fixing NID-to-Passport name/age mismatches.",
    category: "Visa & Immigration",
    date: "September 27, 2026",
    updatedAt: "2026-11-11",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "8 min read",
    internalLinks: [
      { text: "First International Trip on a Fresh e-Passport (3-Step Ladder)", path: "/blog/fresh-bangladeshi-passport-travel-history-ladder-nepal-maldives-malaysia" },
      { text: "How to Get $18,000 Dollar Endorsement on Your New e-Passport", path: "/blog/dual-currency-card-endorsement-bangladesh" },
      { text: "Dhaka Airport Outbound Immigration 5-Document Checklist", path: "/blog/dhaka-airport-outbound-immigration-checklist-noc-go" },
      { text: "Official Hajj Registration with NID & e-Passport (hajj.gov.bd)", path: "/blog/hajj-registration-bangladesh-government-vs-private-package-cost" },
      { text: "Dhaka Airport Pre-Departure Inspection Checklist", path: "/pre-departure" },
      { text: "Visa-Free Countries for a Bangladeshi Passport", path: "/visa-free-countries" },
      { text: "Official passport and immigration portals URAL cites", path: "/resources" },
      { text: "What RPO, MRP and e-Passport mean", path: "/glossary" }
    ],
    affiliateCTA: { provider: "aviasales", headline: "Got Your New e-Passport? Check First-Trip Flight Fares from Dhaka", body: "Compare live roundtrip fares to Nepal, Maldives, Malaysia, Thailand, and Saudi Arabia." }
  },
  {
    id: "blog-40",
    slug: "flight-delay-cancellation-lost-baggage-compensation-bangladesh-airhelp",
    title: "Flight Delay, Cancellation & Baggage Compensation Guide for Bangladeshi Flyers (2026)",
    summary: "Understand your legal rights when international flights are delayed, cancelled or arrive without luggage. Review EC 261/UK 261 rules, Turkey's SHY-YOLCU passenger regulation, Saudi GACA protections, Montreal Convention limits (1,519 SDR) and how to file directly or via AirHelp.",
    category: "Cheap Flight Tips",
    date: "September 27, 2026",
    updatedAt: "2026-11-02",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "7 min read",
    references: [
      {
        name: "EUR-Lex — Regulation (EC) No 261/2004 (Air passenger rights and compensation)",
        nameBn: "EUR-Lex — রেগুলেশন (EC) No 261/2004 (বিমানযাত্রী অধিকার ও ক্ষতিপূরণ)",
        url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32004R0261",
      },
      {
        name: "European Union (Your Europe) — Air passenger rights and delay assistance rules",
        nameBn: "ইউরোপীয় ইউনিয়ন (Your Europe) — বিমানযাত্রী অধিকার ও ফ্লাইট বিলম্ব সহায়তা নিয়ম",
        url: "https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_en.htm",
      },
      {
        name: "UK Civil Aviation Authority (CAA) — UK261 route applicability and scope",
        nameBn: "যুক্তরাজ্য সিভিল এভিয়েশন অথরিটি (CAA) — UK261 রুট ও আইনি পরিধি",
        url: "https://www.caa.co.uk/media/jn3npj1h/uk-261-annex-1.pdf",
      },
      {
        name: "UK Civil Aviation Authority (CAA) — Flight delays: passenger care and compensation rates",
        nameBn: "যুক্তরাজ্য সিভিল এভিয়েশন অথরিটি (CAA) — ফ্লাইট বিলম্ব: যাত্রী সহায়তা ও ক্ষতিপূরণের হার",
        url: "https://www.caa.co.uk/air-passengers/travel-problems-and-rights/flight-delays-and-cancellations/delays/",
      },
      {
        name: "UK Legislation — Regulation (EC) No 261/2004 (as incorporated into UK law), Article 7",
        nameBn: "যুক্তরাজ্য আইন — রেগুলেশন (EC) No 261/2004 (যুক্তরাজ্যের আইনে অন্তর্ভুক্ত), আর্টিকেল ৭",
        url: "https://www.legislation.gov.uk/eur/2004/261/article/7",
      },
      {
        name: "UK Civil Aviation Authority (CAA) — Flight cancellations, notice periods and refunds",
        nameBn: "যুক্তরাজ্য সিভিল এভিয়েশন অথরিটি (CAA) — ফ্লাইট বাতিল, নোটিশের সময়সীমা ও রিফান্ড",
        url: "https://www.caa.co.uk/air-passengers/travel-problems-and-rights/flight-delays-and-cancellations/cancellations/",
      },
      {
        name: "UK Civil Aviation Authority (CAA) — Claiming compensation directly from airlines",
        nameBn: "যুক্তরাজ্য সিভিল এভিয়েশন অথরিটি (CAA) — সরাসরি এয়ারলাইন্সে ক্ষতিপূরণ দাবি নির্দেশিকা",
        url: "https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/making-a-claim/claiming-for-costs-and-compensation/",
      },
      {
        name: "EUR-Lex — The Montreal Convention (Convention for the Unification of Certain Rules for International Carriage by Air)",
        nameBn: "EUR-Lex — মন্ট্রিল কনভেনশন (আন্তর্জাতিক বিমান পরিবহনের অভিন্ন নীতিমালা চুক্তি)",
        url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:22001A0718(01)",
      },
      {
        name: "International Civil Aviation Organization (ICAO) — Revised 2024 liability limits for baggage and delay",
        nameBn: "আন্তর্জাতিক বেসামরিক বিমান চলাচল সংস্থা (ICAO) — ২০২৪ সংশোধিত লাগেজ ও বিলম্ব দায়সীমা",
        url: "https://www.icao.int/news/international-air-travel-liability-limits-set-increase-enhancing-customer-compensation-0",
      },
      {
        name: "International Civil Aviation Organization (ICAO) — List of Parties to the Montreal Convention 1999",
        nameBn: "আন্তর্জাতিক বেসামরিক বিমান চলাচল সংস্থা (ICAO) — ১৯৯৯ মন্ট্রিল কনভেনশনের সদস্য রাষ্ট্রের তালিকা",
        url: "https://www.icao.int/sites/default/files/secretariat/legal/CurrentListofParties/Mtl99_EN.pdf",
      },
      {
        name: "Directorate General of Civil Aviation, Turkey (SHGM) — SHY-YOLCU Passenger Rights Regulation",
        nameBn: "তুরস্ক বেসামরিক বিমান চলাচল মহাপরিচালক (SHGM) — SHY-YOLCU যাত্রী অধিকার নীতিমালা",
        url: "https://web.shgm.gov.tr/doc4/shy-yolcu.pdf",
      },
      {
        name: "AirHelp — Service Terms and no-win, no-fee claims processing conditions",
        nameBn: "AirHelp — সেবা শর্তাবলী ও নো-উইন নো-ফি ক্লেইম প্রক্রিয়াকরণ নীতিমালা",
        url: "https://www.airhelp.com/en/terms/",
      },
      {
        name: "General Authority of Civil Aviation, Saudi Arabia (GACA) — Passenger Rights Protection Regulations",
        nameBn: "সৌদি জেনারেল অথরিটি অব সিভিল এভিয়েশন (GACA) — যাত্রী অধিকার সুরক্ষা প্রবিধান",
        url: "https://gaca.gov.sa/-/media/Files/PDF/LawsAndRegulation/Consumer-Protection/Passenger-Rights-Protection-Regulations-EN.pdf?as=0&hash=CAA102A31F884894A517602A4264F99C",
      },
      {
        name: "AirHelp — Current service and membership fees",
        nameBn: "AirHelp — বর্তমান দাবি-সেবা ও মেম্বারশিপ ফি",
        url: "https://www.airhelp.com/en/our-fees/",
      },
      {
        name: "Court of Justice of the European Union — Pešková and Peška v Travel Service (Case C-315/15), extraordinary circumstances and reasonable measures",
        nameBn: "ইউরোপীয় ইউনিয়নের বিচার আদালত — Pešková ও Peška বনাম Travel Service (মামলা C-315/15), অসাধারণ পরিস্থিতি ও যুক্তিসঙ্গত ব্যবস্থা",
        url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62015CJ0315",
      },
      {
        name: "General Court of the European Union — D S.A. v P S.A. (Case T-134/25), air-traffic-management decisions and adverse weather",
        nameBn: "ইউরোপীয় ইউনিয়নের জেনারেল কোর্ট — D S.A. বনাম P S.A. (মামলা T-134/25), এয়ার ট্রাফিক ম্যানেজমেন্ট সিদ্ধান্ত ও প্রতিকূল আবহাওয়া",
        url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62025TJ0134",
      },
      {
        name: "Court of Justice of the European Union — McDonagh v Ryanair (Case C-12/11), duty of care during extraordinary circumstances",
        nameBn: "ইউরোপীয় ইউনিয়নের বিচার আদালত — McDonagh বনাম Ryanair (মামলা C-12/11), অসাধারণ পরিস্থিতিতেও যাত্রী-যত্নের দায়িত্ব",
        url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62011CJ0012",
      },
      {
        name: "UK Legislation — Air Passenger Rights and Air Travel Organisers' Licensing (Amendment) (EU Exit) Regulations 2019, regulation 8 (UK261 scope)",
        nameBn: "যুক্তরাজ্যের আইন — Air Passenger Rights and Air Travel Organisers' Licensing (Amendment) (EU Exit) Regulations 2019, regulation 8 (UK261-এর পরিধি)",
        url: "https://www.legislation.gov.uk/uksi/2019/278/regulation/8",
      },
      {
        name: "European Union — Regulation (EU) 2026/2202 amending Regulation (EC) No 261/2004; compensation amounts and application date",
        nameBn: "ইউরোপীয় ইউনিয়ন — Regulation (EU) 2026/2202, Regulation (EC) No 261/2004 সংশোধনী; ক্ষতিপূরণের হার ও প্রযোজ্যতার তারিখ",
        url: "https://eur-lex.europa.eu/eli/reg/2026/2202/oj/eng",
      },
      {
        name: "Official Gazette of the Republic of Türkiye — 10 December 2024 SHY-YOLCU amendment (Official Gazette No. 32748)",
        nameBn: "তুরস্কের সরকারি গেজেট — ১০ ডিসেম্বর ২০২৪-এর SHY-YOLCU সংশোধনী (গেজেট নং ৩২৭৪৮)",
        url: "https://resmigazete.gov.tr/eskiler/2024/12/20241210-10.htm",
      },
      {
        name: "Court of Justice of the European Union — SL v Vueling Airlines (Case C-86/19), the Montreal baggage limit is a maximum and compensation requires proof of actual loss",
        nameBn: "ইউরোপীয় ইউনিয়নের বিচার আদালত — SL বনাম Vueling Airlines (মামলা C-86/19), মন্ট্রিল লাগেজ দায়সীমা সর্বোচ্চ সীমা এবং ক্ষতিপূরণের জন্য প্রকৃত ক্ষতির প্রমাণ প্রয়োজন",
        url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:62019CJ0086",
      },
    ],
    internalLinks: [
      { text: "AirHelp Flight Compensation & Promo Code in Travel Tools", path: "/tools/flight-delay-claim" },
      { text: "Best Airlines Flying from Dhaka Compared (Baggage Rules)", path: "/blog/top-airlines-from-dhaka-baggage-rules-biman-saudia-emirates-qatar-us-bangla" },
      { text: "Dhaka to Jeddah & Madinah Open-Jaw Flight Strategy", path: "/blog/dhaka-to-jeddah-madinah-open-jaw-flight-strategy-biman-saudia" },
      { text: "Best Travel eSIM and Schengen Travel Insurance Guide", path: "/blog/best-travel-esim-and-schengen-travel-insurance-bangladesh-guide" },
      { text: "Global Flight Search and Live Inventory", path: "/flights" },
      { text: "What SDR, EC 261 and duty of care mean", path: "/glossary" },
    ],
    affiliateCTA: {
      provider: "airhelp",
      headline: "Check Whether AirHelp Can Review Your Disruption or Baggage Case",
      body: "AirHelp offers a free eligibility check; its optional claims service has separate terms and fees. TravelPass by AirHelp is a separate membership.",
    },
  },
  {
    id: "blog-41",
    slug: "top-airlines-from-dhaka-baggage-rules-biman-saudia-emirates-qatar-us-bangla",
    title: "Top Airlines Operating from Dhaka (2026 Comparison): Biman, Saudia, Emirates, Qatar Airways, Singapore Airlines & US-Bangla Baggage Rules",
    summary: "Compare airlines from Dhaka using your actual itinerary and fare family. Check the operating carrier, piece or weight allowance, cabin bags, meals, transit documents, connection protection and Zamzam conditions for every sector. A low headline fare is not the full trip cost; there is no universal baggage allowance or guaranteed cheapest airline.",
    category: "Cheap Flight Tips",
    date: "September 27, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "8 min read",
    internalLinks: [
      { text: "Understand airport codes and multi-airport cities", path: "/blog/bangladesh-travelers-iata-airport-codes-directory-guide" },
      { text: "Compare departures from Chattogram separately", path: "/blog/chattogram-to-dubai-middle-east-direct-flights-cgp-dxb-biman-flydubai" },
      { text: "5 Insider Secrets to Booking Cheaper Flights from Dhaka", path: "/blog/cheap-flight-booking-hacks-dhaka" },
      { text: "Dhaka to Jeddah & Madinah Open-Jaw Flight Strategy", path: "/blog/dhaka-to-jeddah-madinah-open-jaw-flight-strategy-biman-saudia" },
      { text: "Flight Delay & Lost Baggage Compensation (Claim Up to €600)", path: "/blog/flight-delay-cancellation-lost-baggage-compensation-bangladesh-airhelp" },
      { text: "Official Zamzam Water & Gold Customs Rules at Dhaka Airport", path: "/blog/official-zamzam-water-dates-gold-customs-rules-jeddah-dhaka-airport" },
      { text: "Flight Delay & Cancellation Compensation Checker", path: "/tools/flight-delay-claim" },
      { text: "Global Flight Search & Fare Benchmark", path: "/flights" }
    ],
    affiliateCTA: { provider: "aviasales", headline: "Compare All 10 Airlines from Dhaka on One Screen", body: "Check live roundtrip and multi-city fares across Biman, Saudia, US-Bangla, Emirates, Qatar Airways, and low-cost carriers." }
  },
  {
    id: "blog-42",
    slug: "bangladesh-travelers-iata-airport-codes-directory-guide",
    title: "The Ultimate Airport Codes Directory for Bangladeshi Travelers (2026 Guide)",
    summary: "Mastering 3-letter IATA airport codes is the single most important skill for booking international and domestic flights from Bangladesh. From avoiding costly twin-airport mixups like Dubai DXB vs. DWC or Bangkok BKK vs. DMK, to understanding airline ticketing systems for Biman, US-Bangla, and Emirates, this complete directory covers all 8 Bangladesh domestic and international airports, plus 50 major hubs across the Middle East, Southeast Asia, Europe, and North America with baggage rules and live booking advice.",
    category: "Cheap Flight Tips",
    date: "October 03, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "5 min read",
    internalLinks: [
      { text: "Compare fares for the airport you actually need", path: "/blog/cheap-flight-booking-hacks-dhaka" },
      { text: "Read the operating airline's baggage rules", path: "/blog/top-airlines-from-dhaka-baggage-rules-biman-saudia-emirates-qatar-us-bangla" },
      { text: "Chattogram departures and route checks", path: "/blog/chattogram-to-dubai-middle-east-direct-flights-cgp-dxb-biman-flydubai" },
      { text: "Cox's Bazar flights, rail and trip planning", path: "/blog/coxs-bazar-travel-guide-flights-train-hotels-costs-bangladesh" },
      { text: "Kolkata overland travel and border checks", path: "/blog/dhaka-kolkata-train-bus-benapole-border-bdt-cost-guide" },
      { text: "Open Interactive Airport Codes & WhatsApp Inquiry Tool", path: "/tools/airport-codes" },
      { text: "Dhaka to Dubai Flight Schedule & Fares", path: "/flights/dhaka-dubai" },
      { text: "Flight Delay & Cancellation Compensation Checker", path: "/tools/flight-delay-claim" },
      { text: "Dhaka Airport Pre-Departure Inspection Checklist", path: "/pre-departure" },
      { text: "Global Flight Search & Fare Benchmark", path: "/flights" }
    ],
    affiliateCTA: { provider: "aviasales", headline: "Search Flights Using Your 3-Letter Airport Code", body: "Compare live fares from DAC, CGP, and ZYL across 100+ airlines with instant BDT conversion." }
  },
  {
    id: "blog-43",
    slug: "chattogram-to-dubai-middle-east-direct-flights-cgp-dxb-biman-flydubai",
    title: "Chattogram to Dubai & Middle East Direct Flights (2026): CGP to DXB Schedules, Fares & Shah Amanat Rules",
    summary: "Compare a Chattogram departure with travelling via Dhaka on the same dates, baggage and ticket terms. Check whether the carrier sells a nonstop or connecting itinerary from CGP, then include any domestic transfer, overnight stay and missed-connection risk. Confirm airline check-in instructions and entry documents; no fixed fare, daily schedule or saving is published.",
    category: "Cheap Flight Tips",
    date: "October 03, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "6 min read",
    internalLinks: [
      { text: "Plan an Abu Dhabi day trip from Dubai", path: "/blog/abu-dhabi-sheikh-zayed-mosque-day-trip-from-dubai-guide" },
      { text: "Compare airline baggage and ticket terms", path: "/blog/top-airlines-from-dhaka-baggage-rules-biman-saudia-emirates-qatar-us-bangla" },
      { text: "Dubai & UAE Tourist Visa Checklist", path: "/visa/dubai-visa" },
      { text: "Dhaka to Dubai Flight Schedule & Fares", path: "/flights/dhaka-dubai" },
      { text: "Where to Stay in Dubai: Metro & Marina Hotels", path: "/hotels/dubai-hotels" },
      { text: "Dubai 5-Day Trip Cost Calculator in BDT", path: "/costs/dubai-costs" },
      { text: "Airport Codes & WhatsApp Inquiry Tool", path: "/tools/airport-codes" },
      { text: "Flight Delay Compensation Checker (€600)", path: "/tools/flight-delay-claim" }
    ],
    affiliateCTA: { provider: "aviasales", headline: "Compare Direct Flights from Chattogram (CGP)", body: "Search direct flights from Shah Amanat International Airport to Dubai, Sharjah, Abu Dhabi, and Muscat." }
  },
  {
    id: "blog-44",
    slug: "havana-cuba-travel-guide-bangladesh",
    title: "Havana, Cuba Travel Guide from Dhaka: Classic Cars, Old Havana & the Gran Teatro (2026)",
    summary: "Plan a flexible Havana visit around Old Havana's squares, the Gran Teatro exterior, classic-car excursions, the Malecón and Vedado. Confirm current theatre access, visa and health documents, payment options and connectivity before booking. Includes casa-versus-hotel and food-sourcing questions; published sources do not establish a current car tariff or whole-trip budget.",
    category: "Family & Budget",
    date: "October 8, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "9 min read",
    internalLinks: [
      { text: "Travel Creator Resources: The Tools We Actually Use (2026)", path: "/blog/travel-creator-resources" },
      { text: "5 Insider Secrets to Booking Cheaper Flights from Dhaka", path: "/blog/cheap-flight-booking-hacks-dhaka" },
      { text: "Top Airlines from Dhaka: Baggage Rules Compared", path: "/blog/top-airlines-from-dhaka-baggage-rules-biman-saudia-emirates-qatar-us-bangla" },
      { text: "Best Travel eSIM & Travel Insurance Guide", path: "/blog/best-travel-esim-and-schengen-travel-insurance-bangladesh-guide" },
      { text: "Dual-Currency Card Endorsement Guide", path: "/blog/dual-currency-card-endorsement-bangladesh" },
      { text: "RFCD Account vs. BDT 300 Travel Quota Guide", path: "/blog/rfcd-account-vs-travel-quota-bangladesh-300-dollar-limit-fix" },
      { text: "Global Flight Search & Fare Benchmark", path: "/flights" },
      { text: "Flight Delay Compensation Checker (EUR 600)", path: "/tools/flight-delay-claim" },
      { text: "Chefchaouen, Morocco Travel Guide from Dhaka: Exploring Morocco's Blue City (2026)", path: "/blog/chefchaouen-morocco-travel-guide-bangladesh" },
    ],
    affiliateCTA: { provider: "aviasales", headline: "Comparing fares to Havana?", body: "Search multi-city routings from Dhaka via Istanbul or European gateways and watch how fares move before you lock your travel dates." }
  },
  {
    id: "blog-45",
    slug: "chefchaouen-morocco-travel-guide-bangladesh",
    title: "Chefchaouen, Morocco Travel Guide from Dhaka: Exploring Morocco's Blue City (2026)",
    summary: "Explore Chefchaouen's blue medina, Place Outa el-Hammam, the Kasbah, Ras El Maa and optional Rif Mountain walks. Check the actual road connection, visa route, riad access and weather before planning Akchour. Includes a flexible Morocco-loop outline and food, cash and connectivity checks, without fixed accommodation rates or a per-person total.",
    category: "Family & Budget",
    date: "October 8, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "9 min read",
    internalLinks: [
      { text: "Travel Creator Resources: The Tools We Actually Use (2026)", path: "/blog/travel-creator-resources" },
      { text: "Havana, Cuba Travel Guide: Classic Cars & the Gran Teatro", path: "/blog/havana-cuba-travel-guide-bangladesh" },
      { text: "5 Insider Secrets to Booking Cheaper Flights from Dhaka", path: "/blog/cheap-flight-booking-hacks-dhaka" },
      { text: "Top Airlines from Dhaka: Baggage Rules Compared", path: "/blog/top-airlines-from-dhaka-baggage-rules-biman-saudia-emirates-qatar-us-bangla" },
      { text: "Best Travel eSIM & Travel Insurance Guide", path: "/blog/best-travel-esim-and-schengen-travel-insurance-bangladesh-guide" },
      { text: "Dual-Currency Card Endorsement Guide", path: "/blog/dual-currency-card-endorsement-bangladesh" },
      { text: "Global Flight Search & Fare Benchmark", path: "/flights" },
      { text: "Flight Delay Compensation Checker (EUR 600)", path: "/tools/flight-delay-claim" }
    ],
    affiliateCTA: { provider: "evisas", campaign: "morocco", headline: "Check your Morocco eVisa route", body: "Morocco eVisa eligibility depends on your passport and, for some applicants, a qualifying residence permit or existing visa. Check your category on the official Accès Maroc portal before using eVisas’ paid application assistance. Confirm the supporting documents and full fee before paying." }
  },
  {
    id: "blog-46",
    slug: "travel-creator-resources",
    title: "Travel Creator Resources: The Tools We Actually Use (2026)",
    summary:
      "A no-hype 2026 resource list for travel creators: the free SEO tools, phone-photography workflow, trusted research sources, and one monetization hub we actually use at URAL Travel, chosen for creators building from Bangladesh. Includes honest answers on how travel blogs really earn, where affiliate tools belong in an article, and what a creator in Dhaka should verify before joining any platform.",
    category: "Travel Creator Economy",
    date: "October 8, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "10 min read",
    internalLinks: [
      { text: "Halal Food Guide to Bangkok for Bangladeshi Travelers", path: "/blog/halal-food-guide-bangkok-bangladesh" },
      { text: "Havana, Cuba Travel Guide from Dhaka", path: "/blog/havana-cuba-travel-guide-bangladesh" },
      { text: "Chefchaouen, Morocco Travel Guide from Dhaka", path: "/blog/chefchaouen-morocco-travel-guide-bangladesh" },
      { text: "5 Insider Secrets to Booking Cheaper Flights from Dhaka", path: "/blog/cheap-flight-booking-hacks-dhaka" },
      { text: "Flight Delay, Cancellation & Lost Baggage Compensation Guide", path: "/blog/flight-delay-cancellation-lost-baggage-compensation-bangladesh-airhelp" },
      { text: "Best Travel eSIM and Schengen Travel Insurance Guide", path: "/blog/best-travel-esim-and-schengen-travel-insurance-bangladesh-guide" },
      { text: "Turn Your Travel Experience Into Income — Without Building a Website", path: "/blog/turn-travel-experience-into-income-without-a-website" },
      { text: "Can You Really Make Money With Travel Affiliate Marketing? I'm Building Ural Travel to Find Out", path: "/blog/can-you-make-money-travel-affiliate-marketing-ural-experiment" },
    ],
  },
  {
    id: "blog-48",
    slug: "dhaka-kolkata-train-bus-benapole-border-bdt-cost-guide",
    title: "Dhaka to Kolkata by Train & Bus: Benapole Border Crossing, Maitree Express Status & Complete BDT Cost Guide (2026)",
    summary: "India is a major overland destination for Bangladeshi travelers, and the Dhaka–Kolkata land corridor via Benapole–Petrapole is the primary road route. Cross-border passenger trains (Maitree, Bandhan, and Mitali Express) have been suspended since July 2024 with no confirmed restart date as of our October 15, 2026 review. This guide covers the suspended rail status and Padma Bridge reroute proposal, active Dhaka–Benapole–Petrapole–Kolkata bus legs, the step-by-step border procedure, IVAC sticker-visa requirements (e-Visa is not available for Bangladeshi passports; verify live appointment availability at ivacbd.com), and how to plan a 3-day Kolkata budget from current operator prices.",
    category: "Family & Budget",
    date: "October 15, 2026",
    updatedAt: "2026-10-15",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "8 min read",
    internalLinks: [
      { text: "Top 6 Budget-Friendly Family Destinations from Dhaka", path: "/blog/top-budget-family-destinations-from-dhaka" },
      { text: "Dhaka Airport Outbound Immigration Checklist (NOC & GO Rules)", path: "/blog/dhaka-airport-outbound-immigration-checklist-noc-go" },
      { text: "Dual-Currency Card & Passport Dollar Endorsement Guide", path: "/blog/dual-currency-card-endorsement-bangladesh" },
      { text: "Global Flight Search & Dhaka Departure Fare Comparison", path: "/flights" },
      { text: "Outbound Trip Cost Benchmarks & BDT Budget Planner", path: "/costs" },
    ],
    references: [
      {
        name: "Bangladesh Railway — Official Portal & Passenger Service Notices",
        nameBn: "বাংলাদেশ রেলওয়ে — অফিশিয়াল পোর্টাল ও যাত্রীসেবা বিজ্ঞপ্তি",
        url: "https://railway.gov.bd/",
      },
      {
        name: "Bangladesh Railway — Official e-Ticketing Service",
        nameBn: "বাংলাদেশ রেলওয়ে — অফিশিয়াল ই-টিকিটিং পোর্টাল",
        url: "https://eticket.railway.gov.bd/",
      },
      {
        name: "Indian Railways — Official Passenger & Cross-Border Rail Portal",
        nameBn: "ভারতীয় রেলওয়ে — অফিশিয়াল যাত্রী ও আন্তঃসীমান্ত রেল পোর্টাল",
        url: "https://indianrailways.gov.in/",
      },
      {
        name: "Indian Visa Application Centre (IVAC) Bangladesh — Notices, Fee & Appointment Portal",
        nameBn: "ইন্ডিয়ান ভিসা অ্যাপ্লিকেশন সেন্টার (IVAC) বাংলাদেশ — বিজ্ঞপ্তি, ফি ও অ্যাপয়েন্টমেন্ট পোর্টাল",
        url: "https://www.ivacbd.com/",
      },
      {
        name: "IVAC Bangladesh — Visa Categories & Required Document Checklists",
        nameBn: "IVAC বাংলাদেশ — ভিসা ক্যাটাগরি ও প্রয়োজনীয় কাগজপত্রের তালিকা",
        url: "https://www.ivacbd.com/kind-of-visas-documents",
      },
      {
        name: "Government of India — Online Visa Application Portal for Bangladesh",
        nameBn: "ভারত সরকার — বাংলাদেশের জন্য অনলাইন ভিসা আবেদন পোর্টাল",
        url: "https://indianvisa-bangladesh.nic.in/",
      },
      {
        name: "High Commission of India, Dhaka — Consular & Visa Information",
        nameBn: "ভারতীয় হাইকমিশন, ঢাকা — কনস্যুলার ও ভিসা বিজ্ঞপ্তি",
        url: "https://www.hcidhaka.gov.in/",
      },
      {
        name: "National Board of Revenue (NBR) Bangladesh — Travel Tax Rules",
        nameBn: "জাতীয় রাজস্ব বোর্ড (NBR) বাংলাদেশ — স্থলসীমান্ত ভ্রমণ কর",
        url: "https://nbr.gov.bd/",
      },
      {
        name: "Bangladesh Land Port Authority (BLPA) — Benapole Land Port",
        nameBn: "বাংলাদেশ স্থলবন্দর কর্তৃপক্ষ (BLPA) — বেনাপোল স্থলবন্দর তথ্য",
        url: "https://blpa.gov.bd/",
      },
      {
        name: "Land Ports Authority of India (LPAI) — ICP Petrapole",
        nameBn: "ল্যান্ড পোর্টস অথরিটি অব ইন্ডিয়া (LPAI) — পেট্রাপোল ইন্টিগ্রেটেড চেক পোস্ট",
        url: "https://lpai.gov.in/",
      },
    ],
    affiliateCTA: {
      provider: "aviasales",
      headline: "Compare Dhaka to Kolkata Direct Flight Fares",
      body: "While cross-border passenger trains remain suspended, direct Dhaka (DAC) to Kolkata (CCU) flights take about 1 hour 10 minutes — compare live fares and baggage terms across airlines before booking.",
    },
  },
  {
    id: "blog-49",
    slug: "tawaf-sai-seven-circuits-step-by-step-guide",
    title: "Tawaf and Sa'i: Seven Circuits, Counted Right (2026)",
    summary:
      "Checked 2 November 2026 against the Ministry of Hajj and Umrah and Nusuk: where a tawaf circuit starts and ends, why gates are the wrong place to count, how sa'i is seven one-way lengths rather than three and a half rounds, and what finishing (halq or taqsir) does to your Ihram. Not a fatwa; school differences are named, not decided.",
    category: "Hajj & Umrah",
    journeyStage: "perform",
    date: "November 2, 2026",
    updatedAt: "2026-11-02",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "7 min read",
    references: [
      {
        name: "Saudi Ministry of Hajj and Umrah — Umrah: the pillars of Umrah (Tawaf and Saa'i defined)",
        nameBn: "সৌদি হজ ও ওমরাহ মন্ত্রণালয় — উমরাহ: উমরাহর রুকন (তাওয়াফ ও সাঈর সংজ্ঞা)",
        url: "https://haj.gov.sa/en/Umrah",
      },
      {
        name: "Nusuk Umrah — Umrah Journey: rite-by-rite steps, sunnah list and halq/taqsir",
        nameBn: "নুসুক উমরাহ — উমরাহ জার্নি: ধাপে ধাপে আমল, সুন্নাহর তালিকা ও হালক/তাকসির",
        url: "https://umrah.nusuk.sa/Journey",
      },
      {
        name: "Nusuk Hajj — Hajj rituals: tawaf, sa'i and Tawaf al-Wadaa in the Hajj context",
        nameBn: "নুসুক হজ — হজের আমল: হজের প্রেক্ষাপটে তাওয়াফ, সাঈ ও তাওয়াফুল বিদা",
        url: "https://hajj.nusuk.sa/nusuk/hajj-rituals",
      },
    ],
    internalLinks: [
      { text: "DIY Umrah Planning Portal & BDT Calculator", path: "/umrah" },
      { text: "Complete Umrah & Hajj Visa, Nusuk & BDT Budget Guide", path: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost" },
      { text: "Wearing Ihram at Dhaka Airport or at the Miqat", path: "/blog/wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules" },
      { text: "Umrah Rules for Women: Mahram, Visa and Ladies' Gates", path: "/blog/umrah-rules-for-women-bangladesh-mahram-visa-ladies-gates" },
      { text: "Umrah with Elderly Parents: Wheelchair and Medical Guide", path: "/blog/umrah-with-elderly-parents-bangladesh-wheelchair-medical-guide" },
          { text: "Nusuk App & Saudi Visa Bio Guide: Rawdah Permit", path: "/blog/nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit" },
      { text: "Makkah & Madinah Hotel Zones and Haramain Train Guide", path: "/blog/makkah-madinah-hotel-zones-haramain-train-guide-bangladesh" },
      { text: "Hajj Rites Day by Day: Mina, Arafah, Muzdalifah, Jamarat", path: "/blog/hajj-rites-mina-arafah-muzdalifah-day-by-day" },
    ],
  },
  {
    id: "blog-50",
    slug: "hajj-rites-mina-arafah-muzdalifah-day-by-day",
    title: "Hajj Rites Day by Day: Arafah, Mina, Jamarat (2026)",
    summary:
      "Checked 2 November 2026: the day order the Ministry of Hajj and Umrah publishes, joined to the dated rulings it does not publish — the Arafah window that runs to dawn, why shaving is missing from the ministry's Day 10 list, the pebble counts, and the sunset rule that decides whether you leave Mina on the 12th or the 13th. Not a fatwa; school differences are named, not decided.",
    category: "Hajj & Umrah",
    journeyStage: "perform",
    date: "November 2, 2026",
    updatedAt: "2026-11-02",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "8 min read",
    references: [
      {
        name: "Saudi Ministry of Hajj and Umrah — Hajj: the pillars and the day-by-day journey order (Mina, Arafah, Muzdalifah, Jamarat, sacrifice, Tawaf Al-Ifadhah, Tashreeq nights)",
        nameBn: "সৌদি হজ ও ওমরাহ মন্ত্রণালয় — হজ: রুকনসমূহ ও দিনভিত্তিক ক্রম (মিনা, আরাফাহ, মুজদালিফাহ, জামারাত, কুরবানি, তাওয়াফুল ইফাদাহ, তাশরিকের রাত)",
        url: "https://haj.gov.sa/en/Hajj",
      },
      {
        name: "Islam Q&A no. 27090 — How to perform Hajj: the full rite-by-rite sequence, Day 10 order, Tashreeq stoning and the involuntary-detention exception",
        nameBn: "ইসলাম প্রশ্নোত্তর নং ২৭০৯০ — হজ কীভাবে আদায় করবেন: ধাপে ধাপে পূর্ণ ক্রম, ১০ তারিখের ধারাবাহিকতা, তাশরিকের কঙ্কর ও অনিচ্ছাকৃত আটকে পড়ার ব্যতিক্রম",
        url: "https://islamqa.info/en/answers/27090/how-to-perform-hajj",
      },
      {
        name: "Islam Q&A no. 144830 — Extending the standing in Arafah until dawn on the Day of Sacrifice (the window, and the schools' positions)",
        nameBn: "ইসলাম প্রশ্নোত্তর নং ১৪৪৮৩০ — কুরবানির দিনের ফজর পর্যন্ত আরাফাহতে অবস্থানের সময়সীমা (সীমা ও মাযহাবভেদ)",
        url: "https://islamqa.info/en/answers/144830",
      },
      {
        name: "Islam Q&A no. 36436 — The time for stoning the Jamarat: Aqabah after sunrise to sunset, Tashreeq after the zenith to the end of the night",
        nameBn: "ইসলাম প্রশ্নোত্তর নং ৩৬৪৩৬ — জামারাতে কঙ্কর নিক্ষেপের সময়: আকাবাহ সূর্যোদয় থেকে সূর্যাস্ত, তাশরিক জাওয়াল থেকে রাতের শেষ পর্যন্ত",
        url: "https://islamqa.info/en/answers/36436",
      },
      {
        name: "Islam Q&A no. 205161 — Hastening to depart from Mina: the sunset condition on the 12th, and the Standing Committee ruling",
        nameBn: "ইসলাম প্রশ্নোত্তর নং ২০৫১৬১ — মিনা থেকে তাড়াতাড়ি ফেরা: ১২ তারিখে সূর্যাস্তের শর্ত ও স্থায়ী কমিটির ফতোয়া",
        url: "https://islamqa.info/en/answers/205161",
      },
      {
        name: "Islam Q&A no. 31822 — Description of Hajj: types of Hajj, and halq or taqsir by men and women",
        nameBn: "ইসলাম প্রশ্নোত্তর নং ৩১৮২২ — হজের বর্ণনা: হজের প্রকারভেদ এবং পুরুষ ও নারীর হালক বা তাকসির",
        url: "https://islamqa.info/en/answers/31822",
      },
      {
        name: "Islam Q&A no. 34293 — Mistakes made when going to 'Arafah and in 'Arafah itself: standing outside the boundary, the Talbiyah, and facing the qiblah",
        nameBn: "ইসলাম প্রশ্নোত্তর নং ৩৪২৯৩ — আরাফাহগমনে ও আরাফাহতে সচরাচর ভুল: সীমানার বাইরে অবস্থান, তালবিয়া এবং কিবলার দিকে মুখ",
        url: "https://islamqa.info/en/answers/34293",
      },
      {
        name: "Islam Q&A no. 43274 — What hastening to depart from Mina actually means: stoning the jamarat first, then leaving before sunset",
        nameBn: "ইসলাম প্রশ্নোত্তর নং ৪৩২৭৪ — মিনা থেকে তাড়াতাড়ি ফেরার প্রকৃত অর্থ: আগে কঙ্কর নিক্ষেপ, তারপর সূর্যাস্তের আগে প্রস্থান",
        url: "https://islamqa.info/en/answers/43274",
      },
    ],
    internalLinks: [
      { text: "Tawaf and Sa'i: Seven Circuits, Counted Correctly", path: "/blog/tawaf-sai-seven-circuits-step-by-step-guide" },
      { text: "Hajj Registration in Bangladesh: Government vs Private Package Cost", path: "/blog/hajj-registration-bangladesh-government-vs-private-package-cost" },
      { text: "Complete Umrah & Hajj Visa, Nusuk & BDT Budget Guide", path: "/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost" },
      { text: "Umrah with Elderly Parents: Wheelchair and Medical Guide", path: "/blog/umrah-with-elderly-parents-bangladesh-wheelchair-medical-guide" },
      { text: "DIY Umrah Planning Portal & BDT Calculator", path: "/umrah" },
    ],
  },
  {
    id: "blog-51",
    slug: "bangkok-day-trips-attractions-bangladesh-guide",
    title: "Bangkok Day Trips & Attractions for Bangladeshis (Dec 2026)",
    summary: "First-time Bangkok itinerary: Cabaret Show, SkyWalk, river temples, floating markets — Klook deal windows checked against partner data.",
    category: "Travel Tips",
    // Published 2 December 2026 (PR #176). The draft's planned 5 December date
    // shipped three days early, which put a future lastmod and datePublished on a
    // live URL; test:published-dates now fails on that, so the date is the real one.
    date: "December 2, 2026",
    // Copy edited 4 December 2026 (deal windows now render from partner data,
    // Bengali FAQ prose rewritten). dateModified/lastmod must say so.
    updatedAt: "2026-12-04",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "5 min read",
    references: [
      {
        name: "Royal Thai Embassy Dhaka — e-Visa portal (thaievisa.go.th)",
        nameBn: "রয়েল থাই এম্বেসি ঢাকা — ই-ভিসা পোর্টাল (thaievisa.go.th)",
        url: "https://www.thaievisa.go.th",
      },
      {
        name: "Klook Thailand activity catalogue (snapshot 2026-12-02)",
        nameBn: "Klook থাইল্যান্ড অ্যাক্টিভিটি ক্যাটালগ (স্ন্যাপশট ২০২৬-১২-০২)",
        url: "https://www.klook.com/en-GB/activity/thailand/",
      },
      {
        name: "SuperRich Thailand — currency exchange rates (Pratunam/Ratchadamri branches)",
        nameBn: "SuperRich থাইল্যান্ড — মুদ্রা বিনিময় রেট (প্রাতুনাম/রাচাদামরি শাখা)",
        url: "https://www.superrich.co.th/",
      },
    ],
    internalLinks: [
      { text: "Thailand e-Visa document guide", path: "/blog/thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide" },
      { text: "Bangkok hotel area guide", path: "/hotels/bangkok-hotels" },
      { text: "Dhaka → Bangkok flight search", path: "/flights/dhaka-bangkok" },
      { text: "Thailand cost planner tool", path: "/costs/thailand-costs" },
      { text: "Nepal vs Thailand — first-trip comparison", path: "/blog/nepal-vs-thailand-first-trip" },
    ],
    affiliateCTA: { provider: "klook", headline: "Check live Bangkok activity prices", body: "Compare current rates for Mahanakhon SkyWalk, Calypso Cabaret, Riverside temple loop and Amphawa floating market." }
  },
  {
    id: "blog-52",
    slug: "mount-fuji-lake-kawaguchiko-day-tour-from-tokyo",
    title: "Mount Fuji & Lake Kawaguchiko Day Tour from Tokyo (2026): What a Full Day Covers",
    summary: "For UK travellers in Tokyo, a Mount Fuji and Lake Kawaguchiko day tour is the one excursion most first-time visitors want to lock in. What the day covers (the Fifth Station, Chureito Pagoda, Oshino Hakkai, the Kawaguchiko lakeside), which Klook tours depart from central Tokyo, the UK entry rule for Japan, and what to check before you book — with no fixed price or invented deal window.",
    category: "Travel Tips",
    date: "December 6, 2026",
    updatedAt: "2026-12-07",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "6 min read",
    references: [
      {
        name: "GOV.UK — Japan entry requirements (UK Foreign, Commonwealth & Development Office)",
        nameBn: "GOV.UK — জাপান প্রবেশ শর্তাবলী (UK Foreign, Commonwealth & Development Office)",
        url: "https://www.gov.uk/foreign-travel-advice/japan/entry-requirements",
      },
      {
        name: "Klook — Mt. Fuji & Lake Kawaguchiko day tours from Tokyo",
        nameBn: "Klook — টোকিও থেকে মাউন্ট ফুজি ও লেক কাওয়াগুচিকো দিনভর ভ্রমণ",
        url: "https://www.klook.com/en-GB/activity/116133",
      },
    ],
    internalLinks: [
      { text: "Global Flight Search & Fare Benchmark", path: "/flights" },
      { text: "Compare Asia tours and day-trip listings", path: "/experiences" },
    ],
    affiliateCTA: { provider: "klook", headline: "Browse Mt. Fuji & Lake Kawaguchiko day tours", body: "Compare Klook's Mount Fuji and Lake Kawaguchiko day tours departing from central Tokyo — inclusions, hotel pickup options and cancellation terms — before you book." }
  },
  {
    id: "blog-53",
    slug: "uk-muslim-travellers-halal-china-japan-guide",
    title: "A Halal-Forward Asia Trip for UK Muslim Travellers: China & Japan (2026)",
    summary: "For UK Muslim travellers planning an Asia trip, China is the halal-forward core — Beijing's Muslim Quarter (Niujie) and Xi'an's Muslim Bazaar run on halal food and have Klook's most direct halal listings — while Japan is the family-friendly side that pairs with a Mt. Fuji day tour. The UK visa rule for China, what halal-forward means in each city, which Klook tours and listings open live, and what to check before you book — with no fixed price, no invented deal window and the visa fact sourced to GOV.UK.",
    category: "Travel Tips",
    date: "December 9, 2026",
    author: "Farhan Momen (Founder & Travel Editor)",
    readTime: "7 min read",
    references: [
      {
        name: "GOV.UK — China entry requirements (UK Foreign, Commonwealth & Development Office)",
        nameBn: "GOV.UK — চীন প্রবেশ শর্তাবলী (UK Foreign, Commonwealth & Development Office)",
        url: "https://www.gov.uk/foreign-travel-advice/china/entry-requirements",
      },
      {
        name: "Klook — halal and Muslim-friendly China tours and food experiences",
        nameBn: "Klook — চীনের হ্যালাল ও মুসলিম-বান্ধব ভ্রমণ ও খাবারের অভিজ্ঞতা",
        url: "https://www.klook.com/en-GB/activity/219174",
      },
    ],
    internalLinks: [
      { text: "Mount Fuji & Lake Kawaguchiko Day Tour from Tokyo", path: "/blog/mount-fuji-lake-kawaguchiko-day-tour-from-tokyo" },
      { text: "UK Umrah & Hajj Guide 2026: Nusuk, Dates and Budget", path: "/blog/umrah-hajj-guide-united-kingdom-2026" },
      { text: "UK Umrah Packages: ATOL and the Operator Checks to Run", path: "/blog/uk-umrah-packages-atol-operator-checks" },
      { text: "Compare Asia tours, tickets and food experiences", path: "/experiences" },
    ],
    affiliateCTA: { provider: "klook", headline: "Browse halal-forward China and Mt. Fuji tours on Klook", body: "Compare Klook's halal and Muslim-friendly listings in Beijing and Xi'an — plus Mount Fuji and Lake Kawaguchiko day tours from Tokyo — for inclusions, group size, meeting point and cancellation terms before you book." }
  },
  ...SCHEDULED_BLOG_DATA,
];
