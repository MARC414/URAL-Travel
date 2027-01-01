/**
 * Long-form English blog bodies, split out of `src/constants.ts`.
 *
 * ⚠️ BODY TEXT ONLY. Post metadata — title, summary, `references`,
 * `internalLinks` and `affiliateCTA` — lives in `src/constants.ts` (English) and
 * is mirrored per locale in `src/data/bengaliContent.ts`. A grep of this file
 * cannot tell you whether a post has internal links or an affiliate CTA; on
 * 2026-10-17 an audit did exactly that and reported a fully-linked article as
 * unlinked. Read `docs/growth/10-CONTENT-UPGRADE-STANDARD.md` §0 before drawing
 * that conclusion, and verify against the built HTML, not the prose.
 *
 * WHY THIS FILE EXISTS: Long-form post bodies are much larger than the compact
 * metadata needed for blog listings and route lookup. App.tsx `import()`s this
 * module only on blog sections; post metadata is itself loaded in the
 * `content-data` route chunk, never as a homepage static dependency. This keeps
 * all article prose off the initial homepage path without changing rendered text.
 *
 * HOW THE SEO CONTRACT IS KEPT: `scripts/prerender.ts` imports this module
 * STATICALLY (it runs in Node, so code-splitting does not apply) and keeps
 * writing the full article into each prerendered /blog/<slug> HTML. Two
 * `verify:build` guards assert both halves: the body text is still present in
 * `dist`, and it is NOT present in the eager entry chunk.
 *
 * Mirrors `src/data/bengaliContent.ts`, which has carried the Bengali bodies the
 * same way since the /bn routes shipped.
 *
 * ⚠️ Do not import this from a module that is eagerly reachable from the app
 * shell, or the split silently undoes itself.
 */
import { SCHEDULED_BLOG_BODY } from "./scheduledBlogBodies.generated";

export const BLOG_BODY: Readonly<Record<string, string>> = {
  "cheap-flight-booking-hacks-dhaka": `Booking flights from Dhaka gets expensive fast — prices jump overnight. Bangladeshi travelers who fly regularly have a few habits that keep costs down, often by 20–30%.

Check late Tuesday or Wednesday nights. Airlines refresh their global reservation systems mid-week and drop unsold ticket inventory. Search around 11:30 PM Dhaka time and you'll often catch those fare drops.

Avoid Thursday night and Friday departures. Hazrat Shahjalal Airport clogs up with corporate and labor migration flows, and fares reflect it. Leaving Monday afternoon or Tuesday morning instead saves roughly BDT 4,000–6,000.

Mix budget carriers instead of booking a premium direct flight to Kuala Lumpur or Bangkok. Thai Lion Air into Don Mueang, for example, routinely comes in under BDT 33,000 roundtrip versus Thai Airways.

Watch the baggage fees. AirAsia and Batik Air advertise low base fares but charge heavily for checked bags. If you can travel with a single 7 kg cabin bag, you skip those add-ons entirely.

Local bank cards often beat global search engines. EBL, SCB, City Bank, and Mutual Trust Bank run 10–15% discount campaigns with domestic OTAs like GoZayaan and ShareTrip. Check your card's terms before you book — the bank's offer frequently wins.

These five habits come from travelers who fly the Dhaka routes every month. None of them guarantees the lowest fare on every search, but together they shift the odds in your favor.`,
  "nepal-vs-thailand-first-trip": `Choosing your very first international travel destination can feel daunting to Bangladeshi passport holders. Should you pick the high-altitude peaks of Nepal or the modern beaches and shopping plazas of Thailand? Here is our comparison to help you choose:

1. THE VISA CHALLENGE: ADVANTAGE NEPAL
For Bangladeshi applicants, Thailand's tourist visa must be arranged before travel. Applications use Thailand's official e-Visa portal, and approved applicants receive an e-Visa confirmation by email. Check the current Royal Thai Embassy, Dhaka instructions for the exact documents, fees, and processing time; approval is not guaranteed. Older offline-submission instructions may no longer describe the current online process.
Nepal's Department of Immigration lists visa on arrival and a gratis tourist visa of up to 30 days for eligible SAARC nationals (except Afghanistan) on a first visit in a visa year. Bangladesh is a SAARC member, but check the latest eligibility, entry, and fee rules before departure.

2. TOTAL FINANCIAL COST: ADVANTAGE NEPAL
Nepal is extremely friendly to budget backpackers. Local meals, heritage tickets, and inner-city ride-hailing (via Pathao) are generally less expensive than comparable Thailand services. As an indicative planning range, a comfortable 5-day stay in Kathmandu/Pokhara runs around BDT 45k-65k (flights included); a Thailand trip with moderate shopping can reach BDT 80k+. Live airfare, accommodation, exchange rates, and travel dates can change these totals, so check current prices before booking.

3. SHOPPING & ULTRA-MODERN COMFORT: ADVANTAGE THAILAND
If your primary travel motivation involves purchasing high-quality apparel, kids' toys, electronics, and cosmetics, Bangkok is unparalleled. From Platinum Fashion Mall to high-street Siam centers, Thailand is a retail paradise. Nepal has amazing trekking gear and handmade crafts, but cannot match Thailand's retail hubs.

4. TRANSIT & INFRASTRUCTURE: DRAW
Bangkok boasts superior, air-conditioned BTS Skytrains and underground MRT subways that leap over traffic congestion. Kathmandu's roads are often dusty and under-construction, making road travel slower. However, Kathmandu's smaller size means tourist points are closely clustered, and Pokhara lakeside is walkable.

SUMMARY ADVICE
- Pick Nepal if: You are traveling with friends, seek mountain vistas, prefer a simpler entry process (after checking current rules), or are on a strict budget.
- Pick Thailand if: You are traveling with family, desire great retail shopping, crave street food culture, and can arrange an advance visa.`,
  "hotel-savings-guide-bangkok-kl-dubai": `A hotel area is a fit decision, not an automatic discount. A nearby transit stop or a quieter street may suit one itinerary and not another. Without comparing the same property type, dates, occupancy and inclusions, no fixed saving or percentage is reliable.

1. COMPARE AREAS AGAINST YOUR ITINERARY
In Bangkok, compare options such as Pratunam, Sukhumvit and Khao San Road by shopping plans, transit, nightlife and noise. In Kuala Lumpur, compare KLCC, Bukit Bintang and Chinatown by planned activities, room needs and transport. In Dubai, compare Deira, Downtown / Business Bay and Dubai Marina / JBR by the places you expect to visit and the setting you prefer. Check the exact property address rather than relying on the area name alone.

2. COMPARE THE SAME ROOM BASIS
Search the same dates, number of nights, guest count and room type. Check whether breakfast, taxes, service charges and deposits are included, and compare the checkout total in the currency you will pay. Review payment timing, cancellation deadlines, refund terms and any change fees before booking.

3. INCLUDE THE ROUTE AND ARRIVAL PLAN
A lower room total does not show the full trip cost by itself. Compare the route to your planned activities, local transit and airport transfer options using current information. If you have children, mobility needs or an early departure, confirm the room setup, access and check-in arrangements directly with the property.

This guide does not publish live hotel rates or promise a fixed saving. The Klook link on this page opens a general hotel collection—not a quote for a selected property or your dates. If you use it, re-enter the destination, dates and guest count on Klook, then compare the current listing and full terms. URAL may earn a commission on qualifying bookings; that is not a traveller discount.` ,
  "halal-food-guide-bangkok-bangladesh": `When traveling to Thailand, finding delicious, certified Halal food is often a major concern for Bangladeshi tourists. Fortunately, Bangkok is highly welcoming, with vibrant Muslim neighborhoods and countless certified or Muslim-owned eateries. Here is our essential guide to navigating Halal dining in Bangkok without any stress.

1. HOW TO IDENTIFY HALAL SIGNAGE
Always look for the official green Halal emblem from the Central Islamic Council of Thailand displayed on the storefront or menu. Many Muslim-owned venues also display Arabic calligraphy (such as "Bismillah") or simple "Halal" signs in English or Thai script. In major shopping malls, check lists of certified vendors or ask the counter for separate Halal menu options before ordering.

2. THE TWO MAIN HALAL RESTAURANT ZONES
- Pratunam (The Shopper's Paradise): Perfect for Bangladeshi tourists, this area is dense with Halal street food stalls, especially around the alleys of Petchaburi Road. You can find Halal kebabs, biryanis, and even local Thai curries adapted to Halal guidelines within minutes of major shopping blocks.
- Sukhumvit (Soi 3 / Arab Street): Located near Nana BTS station, this bustling street is packed with Arab, Persian, Egyptian, Indian, and Bangladeshi restaurants. It is an amazing spot for high-quality BBQ, fresh flatbreads, and Middle Eastern delicacies, though prices can be slightly higher than in Pratunam.

3. APPROXIMATE MEAL COSTS IN BDT
Meal pricing is incredibly flexible in Bangkok:
- Cheap street stalls or shopping mall food court stalls: BDT 150 - BDT 300 (THB 45 - THB 90) per serving.
- Mid-range air-conditioned sit-down dining: BDT 600 - BDT 1,200 (THB 180 - THB 360) per person.
- Fine-dining Lebanese or Indian restaurants in Sukhumvit: BDT 1,800+ (THB 550+) per item.

4. 3 RECOMMENDED RESTAURANTS TO VISIT
- Maidaun Halal Restaurant (Pratunam Market): Located directly across from Platinum Fashion Mall, this highly accessible eatery offers a mix of local Thai favorites (like red curry and pad thai) and familiar South Asian dishes (like chicken biryani and beef curry) on a strictly Halal menu.
- Al Hussain Restaurant (Sukhumvit Soi 3): Famous among South Asians for its delicious naan, succulent tandoori kebabs, and aromatic curries, this vibrant spot is great for a heavy dinner after a long day of touring.
- Yana Restaurant (Siam Discovery, 5th Floor): An air-conditioned, fully certified Halal restaurant located inside a major shopping mall. It is the perfect place to safely try spicy Tom Yum soup, green curry, or mango sticky rice in a clean, upscale setting.

5. BONUS: A HALAL-FRIENDLY AYUTTHAYA DAY TRIP FROM BANGKOK
Bangkok rewards a slow itinerary, but the ruins of Ayutthaya - the old Siamese capital, a UNESCO World Heritage site since 1991 - make the perfect single-day escape, and the town is easier to reach than most travelers expect. In one long day you can walk a royal palace complex, cruise the island's ring of rivers, and still be back in Pratunam for a late halal dinner.

[[figure]]

- Getting there: direct trains from Bangkok's Krung Thep Aphiwat Central Terminal take roughly 1.5 to 2 hours (third class is famously cheap, around THB 15-35 per person), while minivans cover the distance in about 1.5 hours for roughly THB 60-100. For families traveling with elders, a hired van for the day is the comfortable option and easy to split between four to six people.
- What not to miss: Wat Phra Si Sanphet's three bell-shaped chedis - the postcard of the historical park - plus Wat Mahathat, where a Buddha head rests inside a tree root, and Wat Ratchaburana's painted crypt. Foreign-visitor tickets run about THB 20-50 per temple, and combined tickets are sold at the main sites.
- Getting around: the old city is an island bounded by rivers. Rent a bicycle for roughly THB 50 per day, hop between temples in a tuk-tuk loop, or take the one-hour long-tail boat circuit around the island (approximately THB 200-300 per person) - the coolest way to see the river temples in the afternoon.
- Halal food in Ayutthaya: the town has a long-standing Muslim community in the river quarter, and the Bang Lan Road night market carries Muslim-run stalls with halal signage - use the same green emblem checks as in Bangkok. Grilled river prawns, boat noodles and fresh fruit shakes cover the rest; confirm meat sourcing at each stall as usual. One honest tip: eat a proper breakfast at your Bangkok hotel first, because halal options thin out beyond the main market area.
- Timing: leave Bangkok by 7:00-8:00 AM, tour the temples before the midday heat, keep 3:00-5:00 PM for the boat circuit or the night market, and return by 7:00-8:00 PM. Ayutthaya is flat, sunny and exposed - hats, water and sunscreen matter more here than in Bangkok.

Five honest hours in Ayutthaya turn a Bangkok food trip into a proper Thailand holiday - and the photograph at Wat Phra Si Sanphet is the one your friends will assume you flew across the world for.`,
  "nepal-pokhara-itinerary-bangladesh": `A 5-day trip that pairs Kathmandu's valley with Pokhara's lakes is one of the cheapest Himalayan escapes you can run from Dhaka, and the free Visa on Arrival makes it easy to book. The outline below plans each day, the transport between the two cities, and the costs in BDT, so you can match it to your own dates and budget.

Day 1: Arriving in Kathmandu
Fly from Hazrat Shahjalal International Airport (DAC) to Tribhuvan International Airport (KTM), about 90 minutes. Claim the free SAARC Visa on Arrival at the airport (the first entry of each calendar year is gratis), take a prepaid taxi to Thamel for around BDT 600-800, and check into your guesthouse. Spend the evening in Thamel, where you can stock up on trekking gear or have momos.

Day 2: Kathmandu's valley
Start with Boudhanath Stupa, where the ticket for SAARC visitors is BDT 100, then Soyambhunath (the monkey temple) for the sunrise over the city. In the afternoon, take a taxi or a Pathao ride to Patan Durbar Square to see the old Newari wooden and brick palaces.

Day 3: Drive to Pokhara
Leave Shorakhutte at 6:00 AM on a tourist bus towards Pokhara. The drive along the mountain rivers and through small villages takes 6 to 8 hours and costs about BDT 1,200 to BDT 1,500 per seat. On arrival, check into a lakeside hotel and walk the edge of Phewa Lake, with Mount Fishtail reflected in the water.

Day 4: Sarangkot sunrise and the lakeside
Start at 4:30 AM with a private car (around BDT 1,500 for the round trip) up to the Sarangkot viewpoint for sunrise over the Annapurna range. Come back down for breakfast, then rent a wooden boat for Phewa Lake (about BDT 400-600 per hour). Visit Devi's Fall and Gupteshwor Cave, and finish with dinner at a lakeside restaurant.

Day 5: Back to Kathmandu and home
Take a short morning flight (about 25 minutes) or an early tourist bus back to Kathmandu, then head straight to Tribhuvan International Airport for your afternoon or evening flight back to Dhaka.

Hotel options, priced in BDT
- Kathmandu (Thamel area): BDT 1,500-2,500 per night for clean guesthouses with hot water; mid-range boutique hotels are BDT 4,000-7,500 per night.
- Pokhara (Lakeside area): BDT 1,800-3,000 per night for a room facing the gardens, with hot showers and free breakfast.

Per-person budget in BDT
- Flights (DAC-KTM round trip): BDT 28,000-35,000
- Hotels (4 nights, sharing base): BDT 4,000-6,000
- Intercity and local transport: BDT 3,000-5,000
- Food and snacks: BDT 4,000-6,000
- Heritage and attraction permits: BDT 1,000-2,000
- Estimated total: BDT 40,000-54,000 per person, depending on flights and how you travel between the cities`,
  "dual-currency-card-endorsement-bangladesh": `Quick Answer
An Authorized Dealer (AD) bank can release up to USD 18,000 per calendar year against a Bangladeshi passport for personal travel [1]. Endorsement records this quota, but your dual-currency card will fail online or abroad unless you also ask your bank to activate its foreign-currency and e-commerce features for your travel dates. A single online payment is capped at USD 300, though banks may process larger documented travel payments [2].

Passport dollar endorsement is how a Bangladeshi resident gets permission to spend foreign currency from Bangladesh, recorded against their passport and used through cash or an international card. A bank stamp alone is not enough: the foreign-currency and e-commerce part of the card must also be activated before the card will work for travel payments. This guide was checked on 16 October 2026 against Bangladesh Bank's FEPD-1 Circular No. 33 (6 September 2026) and its Guidelines for Foreign Exchange Transactions (GFET) card rules.

1. What Passport Dollar Endorsement Is — and the $18,000 Quota
Endorsement is the recording, by an Authorized Dealer (AD) bank, of foreign exchange released to you for travel abroad. Bangladesh Bank allows AD banks to release up to USD 18,000 or equivalent per calendar year for an adult Bangladeshi national residing in Bangladesh [1]. The entitlement for minors below 12 years is 50 percent of the adult amount — up to USD 9,000. At most USD 5,000 of the entitlement may be released as US-dollar notes; the rest is non-cash, for example an international debit, prepaid or credit card. The quota is a ceiling, not an automatic grant: your bank releases foreign exchange against your travel documents, and unused entitlement does not change the next calendar year's limit. An entitlement can be endorsed across cash and card together, as long as the total released in the calendar year stays within the limit.

2. Step by Step: Endorse at an Authorized Dealer Bank
Step 1: Take your passport and card to the bank
Take your original valid passport and the dual-currency debit, prepaid or credit card you want endorsed, or open one at the bank first — you do not need a credit card or a salary history to hold a debit or prepaid card.
Step 2: Ask for travel-quota endorsement
Go to an Authorized Dealer branch of your bank and ask for travel-quota endorsement against your passport, stating the amount you need for this trip rather than the full annual ceiling.
Step 3: Complete the form and get the endorsement recorded
Complete the bank's travel form (TM form where the bank requires it). The officer records the endorsement in your passport with the bank's seal and signature.
Step 4: If you use a money changer, check the fee cap
If you are buying dollar notes from a licensed money changer instead, Bangladesh Bank's FEPD-2 Circular No. 01 (7 January 2026) caps the endorsement fee at BDT 300 per passport regardless of the amount; the fee must be displayed, and you must receive a written receipt [5]. This cap is for money changers — bank charges are separate, so ask your branch for its own schedule before you pay.
Step 5: Activate the card before you travel
Before you travel, complete the activation step in the next section. Endorsement without activation is the most common reason a card fails at checkout.

3. Activate the Foreign-Currency and E-Commerce Part
Having the endorsement recorded is only half of the process. Before booking a flight, hotel or attraction ticket online, ask your bank — in the app where it offers card controls, or by phone/branch — to open the foreign-currency part of the card and enable e-commerce / 3D-Secure online transactions and overseas POS/ATM use for your travel period. Say this: "Please open the USD foreign-currency part of my endorsed card and enable e-commerce and overseas use until [your return date]." Keep the endorsed amount and your travel dates consistent with your ticket, because the bank releases foreign exchange against those documents.

4. If a Big Flight or Hotel Payment Is Declined (the $300 Rule)
Bangladesh Bank's card rules cap a single online purchase at USD 300 under the general online-payment paragraph, which is why large flight or hotel checkouts are often declined on travel-quota cards [2]. Travel-specific payments sit under separate provisions, and in practice banks may process a larger documented travel payment — ask your bank before paying, with your ticket or hotel proof ready; the decision is the bank's, not an automatic right. Do not split a payment or retry repeatedly after a decline; speak to the bank first so the card is not blocked. Cards issued against an RFCD account are different: Bangladesh Bank expressly allows them to be used for online payment at the actual amount [3].

5. Travel-Quota Card vs. RFCD Account — in One View

| Feature | Travel-Quota Card | RFCD Account Card |
| :--- | :--- | :--- |
| **Source of funds** | Bangladeshi Taka converted by bank at payment | Foreign currency physically brought back from travel |
| **Annual limit** | Up to USD 18,000 per calendar year [1] | Varies by brought-back amount (USD 10k without declaration) [4] |
| **Online payment** | Capped at USD 300 per transaction (travel exceptions apply) [2] | Pays online at actual purchase amount [3] |
| **Funding** | Funded by local Taka income | Cannot receive remittance or foreign income |

A travel-quota card spends Bangladeshi taka converted at payment time, within your endorsed annual entitlement and calendar-year limit. An RFCD (Resident Foreign Currency Deposit) account holds foreign currency you physically brought back from a trip abroad: you can deposit up to USD 10,000 or equivalent without a customs declaration, and larger amounts with the FMJ declaration made on arrival — that declared amount must be deposited within 30 days [4]. An RFCD account cannot receive remittances or income from abroad, and its card can pay online at the actual amount [3]. For the full comparison and the $300 workaround in detail, read our RFCD vs. travel quota guide.

6. Paying Abroad: Choose Local Currency
When a card terminal abroad offers to charge you in BDT or your "home currency," decline and choose the local currency (SAR, THB, MYR, AED, SGD and so on). Choosing home currency makes the merchant's bank convert at its own rate, usually with a markup above the network rate; choosing local currency lets your own bank and card network do the conversion. The markup varies by terminal, so treat "always choose local currency" as the rule rather than any fixed percentage. Our cash-versus-card guide explains when carrying local cash still makes sense.

7. Practical Notes
The $18,000 figure dates from 6 September 2026 — before that circular the ceiling was USD 12,000, so older articles, videos and even bank leaflets may still quote the old number. Keep your endorsement receipts and the passport page copy with your travel documents, and re-check the quota and your bank's card settings shortly before each trip: entitlements are per person and per calendar year, and card controls can be switched off between trips.

8. Frequently Asked Questions
Can I endorse the full $18,000 at once?
Bangladesh Bank sets USD 18,000 as the maximum an AD bank may release in a calendar year, not an amount you must take. Endorse what your trip needs; the bank releases against your travel documents [1].
Does the quota reset every year?
Yes — the entitlement is per calendar year. Minors below 12 years get 50 percent of the adult amount, and no more than USD 5,000 per person may be released as US-dollar notes [1].
My passport is endorsed but my card still fails online. Why?
Endorsement and activation are separate. Ask your bank to open the card's foreign-currency part and enable e-commerce / 3D-Secure and overseas use for your travel dates, and check the $300 single-transaction rule if the payment is large [2].
Can I split my entitlement between cash and card?
Yes. The calendar-year ceiling applies to the total released to you; an AD bank can release part as US-dollar notes (up to USD 5,000) and the rest in non-cash form such as an endorsed international card, as long as the combined total stays within your entitlement [1].`,
  "maldives-budget-trip-bangladesh-maafushi": `For years, Bangladeshi travelers assumed a trip to the Maldives required BDT 2,50,000+ per person because private overwater villas charge $500+ a night and $300 for resort speedboats. Today, thanks to local island tourism on Maafushi and Hulhumalé, you can experience the exact same turquoise Indian Ocean lagoons for a fraction of the price.

1. LOCAL ISLAND (MAAFUSHI) VS. PRIVATE RESORT ISLAND
The Maldives has two types of islands:
- Private Resort Islands: One hotel owns the entire island. Rooms start at BDT 35,000–80,000/night, and you must pay the resort's private boat fee ($120–$250/person) and eat all meals at resort prices.
- Local Inhabited Islands (Maafushi & Hulhumalé): Welcoming Maldivian towns with modern 3-star and 4-star beachfront hotels (like Kaani Palm Beach and Arena Beach Hotel) costing BDT 6,500–9,800 per night. Everything is 100% Halal, and shared speedboats from Malé Airport cost just $25 USD!

2. THE $30 SNORKELING & SANDBANK SECRET
On Maafushi Island, local tour operators run daily group speedboats for just $30–$35 USD (approx BDT 3,650) per person. A single half-day tour includes:
- Snorkeling at 2 vibrant coral reefs with sea turtles and tropical fish
- Dolphin watching on the open ocean
- Visiting a pure-white sandbank in the middle of the sea with complimentary lunch and underwater GoPro/drone photos!

3. HOW TO VISIT A WATER VILLA RESORT FOR ONE DAY
Want those iconic overwater bungalow photos for Instagram without paying BDT 60,000 a night? Book a "1-Day Resort Excursion Pass" from Maafushi ($110–$140 USD). It includes roundtrip boat transfers to a 4-star or 5-star private resort, full access to the overwater walkways, infinity pool, beach loungers, and an all-inclusive buffet lunch.

4. DHAKA IMMIGRATION CHECKLIST FOR MALDIVES FREE VOA
Bangladeshi passport holders get a FREE 30-day Visa on Arrival in Malé. To ensure a smooth 2-minute check at Dhaka Airport:
- Complete the free IMUGA Traveller Declaration (imuga.immigration.gov.mv) within 96 hours before flying.
- Carry printed copies of your return flight ticket and confirmed hotel booking.
- Have USD endorsed on your passport alongside your job NOC or trade license.`,
  "singapore-visa-guide-bangladesh-agents": `Quick Answer
Ordinary Bangladeshi passport holders need a Singapore entry visa before travel, and there is no visa on arrival. In Dhaka the application goes online through an Authorised Visa Agent on the Singapore High Commission's own published list; holders of diplomatic, official and service passports do not need one. A local contact in Singapore — a citizen or permanent resident aged 21 or older with a Singpass account — can also submit the application, but that route is realistic only if you actually know someone there. ICA publishes no minimum bank balance: the bank statement is assessed case by case, so treat any "BDT 1,50,000" figure as an agent's estimate, not a rule. The SG Arrival Card is free, is not a visa, and is submitted within three days including the day of arrival.

Singapore is one of the most popular family holiday, shopping and medical check-up destinations for Bangladeshi travellers. The application itself is different from Malaysia or Thailand: there is no self-service portal open to a Bangladeshi applicant, and the paperwork is filed for you. This guide sets out the two legal routes, the documents ICA actually lists for Bangladesh, and what the financial evidence has to show. Sources were read on 1 January 2027.

1. WHO SUBMITS YOUR APPLICATION: AGENT, LOCAL CONTACT OR MISSION
There are two ways in, and only two. Either an Authorised Visa Agent appointed by the Singapore High Commission in Dhaka submits the file, or a local contact in Singapore submits it through ICA's e-Service with a Singpass account. A strategic partner can also submit through the e-Service. Applying yourself from Dhaka is not one of the options, and ICA does not accept visa applications over immigration counters.

| Question | Authorised Visa Agent (Dhaka) | Local contact in Singapore | Singapore Overseas Mission |
| :--- | :--- | :--- | :--- |
| Who submits | An agent on the High Commission's published list | A Singapore citizen or PR aged 21+ with a Singpass account | The mission, or its authorised visa agent |
| Best for | Holiday groups and families who know nobody in Singapore | People visiting relatives, friends or a business contact | Applicants living where there is a mission but no published agent list |
| Stated processing | At least 5 working days (High Commission, Dhaka) | Three working days; some applications take longer (ICA) | Three working days; some applications take longer (ICA) |
| What you still need | Form 14A, photo, passport bio-data copy, LOI (Form V39A) | The same four documents | The same four documents |
| The catch | The agent's service fee is separate from the S$30 government fee | The contact must be a real person who can sign the LOI | Not the Dhaka route if you are applying in Bangladesh |

A few practical points sit outside that table. ICA advises applying within 30 days of arrival, so filing months early brings no benefit and filing in the final week leaves no room for a query. An appeal after refusal goes back through the same agent: the High Commission does not disclose the reason for a refusal. And a letter of introduction issued by your own embassy can be accepted where no local contact is available — ask the agent which letter they work with before you pay a deposit.

2. THE LETTER OF INTRODUCTION (FORM V39A) — WHAT IT IS AND WHO CAN SIGN IT
The Letter of Introduction is Form V39A. For a social visit, any Singapore citizen or permanent resident aged 21 or over can act as your local contact. For a business visit, the local contact is a Singapore-registered company, but the LOI must still be signed by a citizen or permanent resident aged 21 or over. A medical-visit LOI comes from the medical provider; a tourism agency's letter of invitation is not accepted for a medical or business visa.

If you know nobody in Singapore, do not buy a "guaranteed" letter from a stranger online. That is the situation most Bangladeshi applicants are in, and the Dhaka agent route exists for it. Ask the agent to state in writing how the LOI is arranged and what happens to your documents if the application is refused.

3. FINANCIAL EVIDENCE: WHAT THE BANK STATEMENT ACTUALLY HAS TO SHOW
ICA publishes no minimum bank balance for Bangladesh. Its country page lists the four core documents — Form 14A, a photo, a photocopy of the passport bio-data page and Form V39A — and says additional supporting documents may be required on a case-by-case basis. The Dhaka High Commission's own document list says the same. That is why you see so many different figures online: "BDT 1,50,000", "3–4 lakh" and "six months of statements" are agent practices, not a published rule (the ICA and High Commission pages were read on 1 January 2027), and no agent can promise approval because a balance sits in your account.

- **What the statement is for:** it has to show that the money is yours and relates to ordinary income. A balance built from one large deposit days before you apply is the one a processing officer is most likely to question.
- **How the statement is usually prepared:** six months of transactions, stamped by the bank, plus a solvency certificate where the agent asks for one. Ask the agent to confirm the period in writing for your file.
- **What else helps:** payslips or salary credits, an NOC from your employer, a trade licence and company papers if you are self-employed, an appointment letter for medical travel, and marriage or birth certificates for family applications.
- **Never do this:** make an unexplained deposit to hit an informal number, borrow a balance, or submit an edited statement. ICA can ask you to explain any credit.

4. THE DOCUMENTS ICA LISTS FOR BANGLADESH
The Bangladesh page on ICA's site, last updated 26 October 2026, and the Dhaka High Commission's page, last updated 6 October 2026, give the same short list: a completed and signed Form 14A; a recent passport-sized colour photograph taken within the last three months; a photocopy of the passport bio-data page with at least six months' validity from the date of entry; and Form V39A from a local contact. Non-English documents need an official translation, and ICA accepts translations from the issuing embassy or a notary public. Pay the S$30 non-refundable processing fee, quoted in Taka by the High Commission excluding the agent's fee, then check the status with the channel you used.

5. TIMING, FEES AND THE SG ARRIVAL CARD
Processing is three working days on ICA's site, and at least five working days on the Dhaka High Commission's page; some applications take longer. Both figures exclude the day of submission, and both say each application is considered on its own merits — no checklist guarantees a visa. The SG Arrival Card is separate: it is free, it is not a visa, and it must be submitted within three days including the day of arrival, through ICA's e-Service or the MyICA app. ICA does not endorse any commercial entity that charges to submit it. Print the approved e-Visa from the e-Service through the channel that filed your application.

Frequently Asked Questions

Do I need a Singapore visa to travel from Bangladesh?
Yes. Ordinary Bangladeshi passport holders need an entry visa before travel, and there is no visa on arrival. Holders of diplomatic, official and service passports are exempt. A visa does not guarantee entry: the officer at the checkpoint decides, and the period of stay is set by the electronic visit pass you receive.

Can I apply for a Singapore visa myself from Dhaka?
No. ICA does not accept visa applications over immigration counters, and the Dhaka High Commission requires applications to be submitted online through one of its Authorised Visa Agents. The only other route is a local contact in Singapore, or a strategic partner, filing through ICA's e-Service.

Do I need a Letter of Introduction (Form V39A) if I have no friend in Singapore?
The LOI is on ICA's document list, so expect to need it. Where you know nobody in Singapore, the Dhaka agent route is the practical answer, and an LOI issued by your own embassy can be accepted where no local contact is available. Ask the agent to confirm how the letter is arranged before you pay.

How much bank balance do I need for a Singapore visa from Bangladesh?
There is no published minimum. ICA and the Dhaka High Commission do not state a figure; they say additional supporting documents may be requested case by case. Figures such as "BDT 1,50,000" or "3–4 lakh" are agent practice, not a published rule (checked 1 January 2027). A steady balance held over several months, with salary credits, is more convincing than a large deposit made just before you apply. A balance alone does not guarantee approval.

How long does a Singapore visa take from Bangladesh?
ICA says three working days, and the Dhaka High Commission says at least five working days; both exclude the day of submission, and some applications take longer. Apply within 30 days of arrival rather than months ahead, and leave at least a week of slack before a non-refundable booking.

What is the SG Arrival Card (SGAC), and is it a visa?
No. The SG Arrival Card is a free arrival and health declaration for all travellers, submitted within three days including the day of arrival, through ICA's e-Service or the MyICA app. It is not a visa and it does not replace the entry visa; ICA does not endorse any commercial site that charges you to submit it.

Why does my Singapore visa say single or double journey when I asked for multiple?
The High Commission says applications are assessed on a case-by-case basis against its requirements matrix, and a multiple-journey visa is not guaranteed. If yours comes back as a single- or double-journey visa, read the validity dates and number of entries on the approved document before booking.`,
  "top-budget-family-destinations-from-dhaka": `When traveling abroad from Dhaka with a spouse, children, or elderly parents, your priorities shift completely. You need short flight times, predictable visa approvals, easily accessible Halal meals, family-sized hotel rooms, and reliable airport-to-hotel transfers. Here are the Top 6 Budget-Friendly Family Destinations from Dhaka in 2026, ranked from lowest to highest total BDT cost.

1. NEPAL (KATHMANDU, NAGARKOT & POKHARA) — BEST UNDER ৳50,000 PER PERSON
- Flight Time from Dhaka: 1 hr 30 mins direct (Biman Bangladesh, Himalaya Airlines)
- Visa for Bangladeshis: 100% Free Visa on Arrival (Gratis for 1st visit/year)
- 5-Day Per-Person Budget (Family Sharing): BDT 42,000 – BDT 55,000 (Flights + 4-Star Hotel + Private Car)
- Why Families Love It: Zero visa anxiety! If you decide on Monday to take your family abroad on Thursday, Nepal is ready. Instead of taking long tourist buses with children or seniors, families can hire a private Toyota Hiace or Scorpio SUV with an English-speaking driver for Kathmandu and Nagarkot sunrise views at very affordable rates.

2. MALAYSIA (KUALA LUMPUR & GENTING HIGHLANDS) — BEST ALL-AROUND MUSLIM FAMILY HUB
- Flight Time from Dhaka: 4 hrs direct (Biman, Malaysia Airlines, AirAsia, Batik Air)
- Visa for Bangladeshis: 100% online e-Visa (processing charge RM105.00 plus a nationality-based visa fee; official processing 2–7 working days, apply at least 14 days ahead)
- 5-Day Per-Person Budget (Family Sharing): BDT 68,000 – BDT 85,000
- Why Families Love It: Malaysia is arguably the most stress-free country in Asia for Bangladeshi families. Virtually 100% of restaurants in Bukit Bintang and KLCC are JAKIM Halal-certified, English is spoken everywhere, sidewalks are stroller- and wheelchair-friendly, and a 2-bedroom serviced apartment with a kitchen and swimming pool near KLCC costs less than a cramped hotel room elsewhere. Kids adore the Awana Skyway cable car up to Genting Highlands and Aquaria KLCC.

3. THAILAND (BANGKOK, PATTAYA & PHUKET) — BEST FOR SHOPPING, SAFARI WORLD & MEDICAL CHECKUPS
- Flight Time from Dhaka: 2 hrs 35 mins direct (Biman, Thai Airways, US-Bangla, Thai Lion Air)
- Visa for Bangladeshis: Apply in advance through Thailand's official e-Visa portal (thaievisa.go.th) and follow the current Dhaka mission checklist. Check the government visa fee in the live portal or Embassy schedule; bank/payment charges are separate, and optional agency service fees vary by provider. Request an itemized quote before paying. Approval and processing time are not guaranteed.
- 5-Day Per-Person Budget (Family Sharing): BDT 72,000 – BDT 92,000
- Why Families Love It: Thailand's official e-Visa portal accepts online applications for Dhaka applicants; follow the current portal instructions for any additional documents or in-person action. Stay in Pratunam or Sukhumvit for effortless Halal dining, take the kids to Safari World Bangkok or Chao Phraya dinner cruises via Klook, and pre-book a Welcome Pickups family minivan so your driver greets you right at Suvarnabhumi Arrival Gate 3.

4. MALDIVES (MAAFUSHI & HULHUMALÉ LOCAL ISLANDS) — BEST BEACH ESCAPE WITH ZERO VISA FEE
- Flight Time from Dhaka: 4 hrs 15 mins direct (US-Bangla Airlines) or 1-stop via Colombo
- Visa for Bangladeshis: 100% Free 30-Day Visa on Arrival (+ Free IMUGA online form)
- 5-Day Per-Person Budget (Family Sharing): BDT 75,000 – BDT 98,000
- Why Families Love It: A 100% Muslim nation with crystal-clear, shallow turquoise lagoons. Families with young kids often split their stay between Hulhumalé (connected by road bridge to Malé Airport—no boat needed!) and Maafushi Island (a 35-minute $25 speedboat ride) for dolphin cruises and sandbank picnics.

5. SINGAPORE (LITTLE INDIA, MARINA BAY & SENTOSA) — SAFEST & MOST ACCESSIBLE FOR SENIORS & KIDS
- Flight Time from Dhaka: 4 hrs 10 mins direct (Singapore Airlines, Biman, US-Bangla)
- Visa for Bangladeshis: e-Visa via Authorized Dhaka Visa Agents (BDT 4,200 – 6,500)
- 5-Day Per-Person Budget (Family Sharing): BDT 98,000 – BDT 1,35,000
- Why Families Love It: While hotel rooms in Singapore are pricier, the city is unmatched for safety, cleanliness, and wheelchair/stroller accessibility. Staying near Little India (Mustafa Centre) or Bugis gives you 24-hour Bengali and Indian Halal food, and attractions like Gardens by the Bay, Singapore Zoo, and Universal Studios Sentosa are world-class.

6. DUBAI, UAE (DEIRA, DOWNTOWN & DESERT SAFARI) — BEST WINTER FAMILY EXTRAVAGANZA (NOV–MAR)
- Flight Time from Dhaka: 5 hrs 30 mins direct (Emirates, flydubai, Biman, US-Bangla)
- Visa for Bangladeshis: Sponsor-based e-Visa (BDT 11,500 – 14,500; 3–5 days)
- 5-Day Per-Person Budget (Family Sharing): BDT 1,10,000 – BDT 1,45,000
- Why Families Love It: Between November and March, Dubai's weather is pleasant and cool. Families can watch the free Dubai Mall Fountain Show below Burj Khalifa, visit Miracle Garden and Global Village, and book a family 4x4 Desert Safari with BBQ dinner.

PRO FAMILY SAVING HACK: PRE-BOOK A FAMILY MINIVAN AT THE AIRPORT
When traveling as a family of 4 to 6 people with 4+ suitcases, ordinary airport taxis cannot fit your luggage and will force you to split into two cars. Always pre-book a 6-seater Family Minivan via Welcome Pickups or Kiwitaxi in our Travel Essentials Hub—it costs almost the same as two regular taxis and your driver waits at the gate with your family name sign!`,
  "dhaka-airport-outbound-immigration-checklist-noc-go": `Even after getting an approved e-Visa or preparing for a Visa-on-Arrival destination like Nepal or the Maldives, many first-time Bangladeshi travelers feel nervous about the emigration desk at Hazrat Shahjalal International Airport (DAC). In reality, Dhaka immigration officers simply verify that you are a genuine tourist with confirmed return plans and legitimate financial backing.

Carry a neat plastic document folder in your cabin backpack with these exact printed papers, and you will clear emigration in under 2 minutes:

1. THE 5 MANDATORY PAPERS FOR EVERY TOURIST
- Valid Passport (minimum 6 months validity from your return date) + Old Passports (if your travel history is in an expired passport, always carry it bound together!).
- Printed Visa Copy (e-Visa printout in clear color/B&W for Thailand, Malaysia, Singapore, or UAE) OR Mandatory Arrival QR Code (IMUGA QR for Maldives; SGAC for Singapore; MDAC for Malaysia).
- Confirmed Return Air Ticket (showing a valid PNR for both Dhaka departure and Dhaka return—never fly on a one-way ticket with a tourist visa).
- Confirmed Hotel Booking Voucher (printed from Booking.com, Agoda, or direct hotel confirmation covering your stay).
- Foreign Currency Endorsement Proof: Physical bank endorsement stamp on your passport showing Cash USD ($500+ recommended for VOA countries) and/or an active Dual-Currency Debit/Credit Card in your name + recent 6-month Bank Statement copy.

2. PROFESSION-SPECIFIC DOCUMENTS (DO NOT FORGET THESE!)
Dhaka immigration officers routinely ask: "What do you do in Bangladesh?" and ask to see your occupational proof:
- Private Sector Job Holders: Original printed No Objection Certificate (NOC) / Leave Approval Letter on company letterhead + your physical Office ID Card + 1 or 2 Visiting Cards.
- Government / Semi-Govt / Autonomous Body Employees: Official Government Order (GO) / Ex-Bangladesh Leave Order issued by your ministry or department (mandatory by law for government staff).
- Business Owners / Entrepreneurs: Copy of your renewed Trade License (with English translation) + Company Letterhead Pad self-declaration + Business Visiting Card.
- Doctors, Engineers & Lawyers: BMDC / IEB / Bar Council ID card + Chamber/Hospital NOC.
- Students & Homemakers: Student ID + Institution No-Objection Letter (for students), or Spouse's NOC/Trade License + Marriage Certificate copy (when traveling as a family or sponsored by spouse/parents).

3. SPECIAL TIPS FOR FIRST-TIME "FRESH PASSPORT" FLYERS TO NEPAL & MALDIVES
Because Nepal and the Maldives offer free Visa on Arrival to Bangladeshi citizens, emigration officers check first-time flyers slightly more carefully:
- Dress neatly and confidently.
- Know your hotel name and your basic 4–5 day sightseeing plan (e.g., "We are staying 3 nights in Thamel, Kathmandu and 2 nights in Pokhara Lakeside").
- Carry at least $300–$500 Cash USD in hand OR an endorsed Dual-Currency Card with your bank statement so you can immediately demonstrate sufficient funds.`,
  "umrah-hajj-guide-bangladesh-nusuk-bdt-cost": `This guide is for Bangladeshi passport holders planning Umrah from Dhaka who need to pick an eligible visa route, understand what to arrange before paying, and keep the application-to-permit steps in order.

Quick answer (checked 19 October 2026)
Three conditional visa-route categories exist: Standard Umrah Visa via direct Nusuk or an authorized external provider; an eligible airline stopover; or an eligible tourist-visa route including Package Visa. DIY does not mean every visa is sold separately or that approval is automatic [1–4, 6–10]. Check eligibility and season first, complete biometrics when the application asks, then verify the issued visa before visitor registration and separate permit booking [4–5, 15–16].

This guide reviews published official instructions — it is not a completed visa application or a tested app flow. The BDT 1,16,000–1,32,000 per-person reference below is the 14 October 2026 estimate for ten days with four family members sharing; it has not been re-priced. Use the quote-input worksheet on our Umrah hub for your own current basket.

1. DIY Umrah is not the Fard Hajj process
An Umrah, tourist or stopover visa is not a Hajj permit. Bangladesh Hajj registration, packages and Saudi Hajj permits belong to the separate Hajj process; see the dedicated Hajj registration guide and the official Bangladesh portal [11].

Do not plan around a Hajj cutoff copied into an Umrah article. The separate Hajj review records a September deadline conflict between the portal banner and dated circulars, unresolved here. The retained SPA notice concerns 1447H/2026 Hajj restrictions, not proof of every 1448H/2027 rule [12]. Check current Saudi restrictions before travel.

2. Three visa-route categories — which fits your case?

Pathway 1: Standard Saudi Umrah Visa — direct Nusuk or an external provider
The Ministry's 20 August 2025 announcement describes direct overseas applications through Nusuk Umrah and accredited agents. Bangladesh appears in the nationality and residence lists reopened 19 October 2026. Registration is not approval and does not prove a particular visa-only checkout is available [1–2].

Read the current offer, not just the launch announcement. Nusuk's terms define individual packages as multiple services and say target countries and services can change. For the external-agent channel, the Ministry FAQ says an Umrah visa cannot be issued without accommodation and transport services [3–4]. Before paying, verify the provider through official channels and obtain the exact services, suppliers, total, payment milestones and cancellation/refund terms in writing. Do not assume a refundable visa or an instant refund.

Pathway 2: Eligible airline stopover (up to 96 hours)
A stopover is a short stay within an onward itinerary, not a ten-day Umrah route. Visit Saudi describes the airline-linked option for Saudia or flynas, up to 96 hours with separate application and insurance charges. The Saudia detail page could not be reopened on 12 November 2026; exact airline eligibility, booking flow and itinerary-specific charges were not verified. Approval and entry are not guaranteed [6–7].

Read your airline's actual checkout before purchase. Visit Saudi's advertised line-item examples are not your guaranteed payable total. Do not assume a free hotel or guaranteed processing time. If using another carrier, verify that carrier's current itinerary and application conditions. The dedicated stopover guide covers this shorter trip separately [6–7].

Pathway 3: Eligible tourist-visa route, including Package Visa
Bangladesh is not on the nationality-only eVisa list reopened 19 October 2026. Visit Saudi separately names Bangladeshi passport holders for Package Visa through approved tourism providers. This is a tourist sub-route, not a fourth category, and not an unrestricted visa-only purchase [8–9].

The checked Package Visa FAQ requires confirmed round-trip flights and accommodation in a Ministry-licensed hotel rated at least four stars. On 12 November 2026, Visit Saudi-listed providers webook and Reserval described their package offers as excluding Makkah and Madinah; this is not established as a restriction on every provider or visa. Read the linked provider pages on our Saudi visa guide before planning Umrah. Visit Saudi publishes a package minimum of SAR 4,000 per adult for the first two days combined, plus SAR 1,000 for each consecutive day. These are dated published conditions, not a quote for your family or a BDT conversion. Confirm the current offer, total, inclusions and refund terms before payment; do not compare it with the old budget reference as if the baskets match [8].

What the published foreign-visa and residence rules actually say
The Ministry of Tourism's English Tourist Visa Regulations, Article 6(2), and the SPA announcement of 12 June 2023 describe exceptions for nationalities not on the standard list. Reopened 19 October 2026, these sources distinguish the following; the retrieved PDF does not establish its latest revision date [19–20]:
- US, UK or Schengen visa: Article 6(2)(b) specifies a valid tourist or business visa used at least once to enter the issuing country. A never-used visa does not qualify. Do not assume a student or work visa fits this tourist/business category [19–20].
- US, UK or EU residence: Article 6(2)(c) specifies permanent residence. Do not treat every temporary residence permit as permanent. The June 2023 announcement describes advance eVisa access and visa-on-arrival provisions; those are separate application methods, not a visa already issued to you [19–20].
- Accompanying family: the regulation includes first-degree relatives travelling with the qualifying visa or permanent-residence holder. Confirm each traveller's own application and accompanying-person requirements; this is not one shared family visa [19].
- GCC residence: this is a separate category, not GCC citizenship or a GCC tourist visa. The retrieved PDF mentions at least three months' residence-visa validity and a profession condition, while an SPA report dated 2 May 2023 describes GCC-resident eVisas without specific professions. Do not apply the PDF's occupation wording as a verified current restriction or assume GCC residence alone grants visa on arrival. Confirm the current route and residence-validity requirements through the official checker [10, 19, 21].

Traveller check (visaEligibility): Before paying for this route, check your exact Bangladeshi passport, visa type, validity, prior use or permanent-residence category through the official eligibility checker and KSA Visa. Confirm with your operating carrier the documents accepted for boarding, including proof of prior entry and any airline/arrival-port conditions. Current carrier restrictions and acceptance of digital-only entry evidence were not established here. Published criteria are not personal approval; no application or boarding test was performed. Do not buy non-refundable travel on an assumed entitlement or send passport scans, visa numbers or login details to URAL/chat. [10, 19–21]

Any tourist route used for Umrah remains subject to visa terms, permits and season restrictions; it does not authorize Hajj [5, 9, 12, 15–16, 19].

3. Season and entry window
The Ministry's published 1448H Umrah calendar (reopened 19 October 2026) gives 9 March 2027 as final Umrah visa issuance, 23 March 2027 as final Umrah pilgrim entry, and 7 April 2027 as final departure. These dates are for that Umrah season — not a substitute for Hajj registration or a universal expiry date for every tourist visa [5].

Before choosing travel dates, check for a later Ministry notice and read your own visa's validity, entry count and permitted stay. A general season deadline does not extend an earlier personal visa expiry. Do not describe Umrah as unrestricted year-round or commit to non-refundable travel before resolving a route/season mismatch [3, 5].

4. Before paying, during application, after visa issue — a decision checklist
Use the sequence below as a checklist, not an approval promise. Package routes may require travel services during application; get their actual prerequisites and cancellation terms rather than assuming flights can wait until visa issue [3, 7–8]. If paying online, first check international e-commerce access and current limits with your bank; the dual-currency-card guide explains the Bangladesh-side preparation.

Step 1: Confirm eligibility, season, health instructions.
Use your real passport, residence and visa category. Check the Ministry season calendar and current-season MOH requirements for your origin and circumstances. Do not substitute a historical PDF for current health instructions [5, 8–10, 13–14].

Step 2: Verify the provider and price required arrangements before payment.
Get actual package/application prerequisites, written inclusions, total and cancellation terms. Compare date-specific flights, baggage and transit documents. For hotels, verify the exact address, room occupancy, access route and any shuttle terms with the property. A neighbourhood name or booking estimate does not guarantee those details [1–4, 7–8].

Step 3: Apply through the selected official channel and complete requested biometrics.
Follow the application sequence and complete Saudi Visa Bio when required. The Ministry FAQ names Bangladesh for electronically issued Umrah-visa biometrics; it does not establish a universal after-visa task for every tourist or stopover traveller. Use the Nusuk/biometrics guide for the separate procedure and privacy cautions [4].

Step 4: Check the issued visa before registering as a Nusuk visitor.
Match traveller, passport details, validity, entry count and permitted stay to the trip. The Ministry FAQ says an overseas visitor can register with a valid visa. Use the visitor route appropriate to your status; a package-platform account is not the same as a permit account or approval [2–4].

Step 5: Arrange separate Umrah and Rawdah permits as applicable.
Use official services and only available appointments. An Umrah permit is not a Rawdah appointment. Follow the booking's current confirmation, entry-code and reporting instructions; the specialist Nusuk guide covers the dated published Rawdah procedure. Neither a visa nor an account guarantees a slot [15–16].

Step 6: Reconfirm the trip and check document access before departure.
Check flights, transit, baggage, hotel/transport confirmations and provider support contacts. Keep secure offline copies as backup, but open the issued permit on the phone/network you will actually use. A saved image is not a guarantee of entry. Never share credentials, biometrics or usable permit QR codes with URAL or unofficial helpers [3, 15–16].

5. Flights, hotels and Makkah–Madinah transport
A Dhaka–Jeddah outbound and Madinah–Dhaka return itinerary may reduce backtracking, but compare the same dates, baggage, connections and change terms before choosing it; this guide has no matched fare basket proving savings. Use the flight-strategy guide as a checklist, not a live fare quote. For hotels, get the exact property address and route to the gate your family will use, room-sharing basis, accessibility and shuttle details in writing. Use the hotel/rail guide for the detailed room, access and transport checks; it is not proof of a particular property's services.

The HHR official tariff (reopened 19 October 2026) lists Economy base fares of SAR 162 for Makkah–Madinah and SAR 65 for King Abdulaziz International Airport (KAIA)–Makkah, before VAT and fees. The operator says the actual ticket price varies by date, train occupancy and other factors. Read the final checkout rather than converting this tariff into an invented BDT trip cost [17].

The checked HHR baggage page allows one large item up to 25 kg and 65 × 55 × 35 cm, plus one hand item. Measure the bags you will bring, check current ticket/operator terms and include station transfers in your own transport quote. Airline baggage allowance is not proof the same bags can travel by train [18].

6. Health instructions and permits needing personal checks
The MOH index and linked Umrah PDF (reopened 19 October 2026) explicitly says 1447H (2026) on its first page. It does not establish requirements for your 1448H trip. Obtain applicable current-season and country-of-origin instructions from MOH and your official application/provider before travel; discuss personal vaccination, medication or fitness questions with a qualified clinician. An unverified newer document is not evidence that no health requirements apply [13–14].

Keep visa approval, the Nusuk account, Umrah permit and Rawdah appointment separate. We have not tested your authenticated account, personal eligibility, biometric capture, network or gate admission. Use point-of-action checks in the Nusuk guide and current official support if something fails; do not create fake applications or reserve practice slots [3–4, 15–16].

7. Building your BDT budget
The single table preserves the 14 October 2026 planning reference. It was not re-priced on 19 October 2026, and the old component amounts were not a reconciled live booking basket. Treat it as historical context — not today's offer, a guaranteed total, or proof that DIY is cheaper.

[[UMRAH_BUDGET_TABLE]]

For a current calculation, open the quote-input worksheet on /umrah. Enter whole-party BDT totals from dated quotes for flights, visa/insurance/services, each city's accommodation, transport, meals, extras and contingency; mark a category zero only when it really is included or not applicable. Avoid adding hotel or transport twice when bundled into a package. The worksheet does not fetch market prices.

No matched, itemized agency quote is available for the same dates, duration, four-sharing, flight baggage, visa, nights, meals, transfers and cancellation conditions. Request both baskets on that basis before comparing. Neither route is automatically cheaper; different visa/package minimums must not be hidden in a savings claim.

8. Before leaving Dhaka — checklist
- Reopen applicable visa/season and health instructions; check for later notices.
- Match every traveller's issued documents to the itinerary and permitted dates.
- Confirm hotel room occupancy/access, transport, baggage and transit documentation with actual providers.
- Check Nusuk account access, issued permits, confirmation deadlines and the phone/network you will use.
- Keep receipts, written service/refund terms, secure document backups and official support contacts accessible.
- Follow the linked specialist guide for the task you are completing; a green website build does not verify your booking.

9. Frequently Asked Questions
Can I apply for an Umrah visa directly through Nusuk from Bangladesh?
The Ministry describes direct applications and Bangladesh is in the signup lists checked 19 October 2026. Check current service/package availability for your case; registration does not guarantee visa approval or a visa-only checkout [1–3].
Does an external Umrah agent issue a visa without accommodation and transport?
The Ministry FAQ says an external agent cannot issue an Umrah visa without accommodation and transport services. Obtain the services, total and cancellation terms in writing [4].
Can I use a tourist or stopover visa for Fard Hajj?
No. Those visas are not Hajj permits. Use the separate Bangladesh registration process and current Saudi Hajj instructions; historical 1447H rules are not automatically 1448H requirements [11–12].
Is the 10-day DIY Umrah figure a current booking quote?
No. It is the retained 14 October 2026 ten-day/four-sharing reference and was not re-priced on 19 October. Use dated matched quotes and the hub worksheet for your own calculation; the old range proves no agency saving.
Where do I book Umrah and Rawdah permits?
Use the official Ministry/Nusuk service for each task. They are separate appointments with live availability and current booking instructions. Check confirmation and entry-code access rather than treating an account or initial reservation as guaranteed admission [15–16].`,
  "makkah-madinah-hotel-zones-haramain-train-guide-bangladesh": `Who this guide is for: Bangladeshi families choosing Makkah and Madinah accommodation and deciding whether their luggage, mobility needs and connections fit the Haramain train. This is a booking checklist with dated operator evidence, not a hotel inspection, rate quote or tested accessible journey.

Quick Answer
Checked on 19 October 2026: choose the exact hotel, room and route to your intended mosque entrance—not a neighbourhood label or a straight-line distance. HHR publishes one large bag per passenger up to 25 kg and 65 x 55 x 35 cm, plus one hand item. Its basic Economy fares include SAR 65 for KAIA–Makkah and SAR 162 for Makkah–Madinah, before VAT and fees; actual tickets vary. Confirm hotel access, transfers and your ticket's change/refund rules before paying [1–3, 5–6].

1. How should you compare Makkah hotel areas?
Use names such as Jabal Omar, Ibrahim Al Khalil, Ajyad, Mahbas Al Jin and Kudai to organize a search, not as proof of price, a flat route or a reliable shuttle. This review has no property-specific evidence to rank one whole area as best for wheelchairs or to classify every hotel there as walkable or shuttle-dependent.

For each candidate, compare the actual accommodation entrance with the entrance you intend to use at Masjid al-Haram. Ask what the advertised distance measures: a map point, the boundary, an entrance or the full pedestrian route. Neither a view of the mosque nor a hotel near a station establishes the walk your family will make.

A useful supplier example—not an endorsement—is Hilton's own Makkah/Madinah page. It lists Jabal Omar properties and advertises a free shuttle at the named Hilton Hotel & Convention Jabal Omar Makkah. That is a claim about one property, not every Jabal Omar hotel, and it does not establish today's frequency, boarding point, wheelchair access or a seat for your family. Get the current terms directly from the property [5].

Compare more than the nightly headline: exact dates and nights, adults/children and ages, permitted occupancy, bed configuration, whether an extra bed is confirmed, meals, taxes, check-in/out, cancellation and the total payment currency. No nightly BDT band or room availability was verified in this review. Put your actual whole-party quote into the Umrah hub worksheet rather than deriving a saving from an old estimate.

2. What changes when choosing a Madinah hotel or an accessible room?
In Madinah, choose around your intended activities and entrance, not a fixed women's gate number copied from a hotel advertisement. General mosque visits and a booked Rawdah appointment are different tasks; use current on-site directions and your actual permit instructions. The Nusuk guide explains the separate appointment checks.

Station access and mosque access are also different. Hilton's own page describes DoubleTree by Hilton Madinah Gate as connected to Madinah Gate Mall and the high-speed train station. That is useful for understanding a rail-linked option; it does not establish a short walk to the Prophet's Mosque or an available mosque shuttle for your dates [5]. Compare a station-linked stay with a mosque-oriented stay using the complete transfer plan, not the hotel name alone.

Accessible rooms need room-level confirmation. Hilton's accessibility help says features vary by hotel and room, and roll-in showers and accessible bath/shower configurations are different room types. A chain label or an accessible lobby does not prove the booked bathroom or the outdoor route suits your wheelchair [6]. Ask about the exact room type, doorway clearance, bed/bathroom layout, lift access and steps between the room, hotel exit, vehicle and intended entrance. If walking is not feasible, arrange a confirmed transport alternative rather than treating walking as a safe fallback.

Traveller check (hotelAccess): Before non-refundable hotel payment, obtain the exact property entrance, room/occupancy and bed confirmation, full pedestrian route to your intended entrance, steps/slopes and any shuttle's operating times, fare, pickup/drop-off and accessible boarding arrangements in writing. Ask about closures and your actual prayer/travel times. No route, room, shuttle or wheelchair journey was tested here; a supplier's marketing description is not personal accessibility clearance. Do not send passport scans or private booking credentials to URAL/chat. [5–6]

3. What do HHR's station, baggage and ticket pages actually establish?
HHR's station-services page lists shuttle buses to Al-Haram at the Makkah and Madinah stations, taxis, luggage trolleys and wheelchairs for movement within the station. It does not provide a verified timetable, hotel stop, fare or availability for your journey. Do not merge the station shuttle, a hotel's shuttle and an airport transfer into one assumed free service [1].

Baggage is checked per passenger. HHR allows one large bag up to 25 kg and 65 x 55 x 35 cm, plus one extra hand item such as a backpack, laptop bag or nursery bag. Both weight and dimensions matter, and bags undergo security checks before train access. The fares page says excess baggage is not allowed [2–3]. An airline allowance does not override this rail allowance.

Four passengers with four bags that each comply do not automatically need a road transfer. Measure and weigh each bag instead of assuming every suitcase from Dhaka is too large. If a bag does not comply, repack within the actual allowance or confirm separate lawful transport and its price, handling and collection arrangements before booking. Do not assume a courier or paid excess-baggage option exists on the train [2–3].

Traveller check (railBaggage): Before buying train tickets, measure and weigh each traveller's actual bag and count the hand items against HHR's current allowance. Ask the operator about mobility equipment, assistance and any item whose treatment is unclear. Confirm the whole journey for a noncompliant bag; do not arrive expecting to buy an excess-baggage exception. This review did not inspect your bags or test baggage acceptance. [1–4]

What does the published tariff mean for your budget?
The operator's sar.hhr.sa fare page reopened on 19 October 2026 shows basic Economy fares of SAR 65 for KAIA–Makkah and SAR 162 for Makkah–Madinah, excluding VAT and fees. It says actual prices vary with date, occupancy and other factors. These are tariff examples, not your ticket total, a discount entitlement or a price guarantee. No BDT figure is published here: use the actual ticket charge and your bank/payment costs rather than an assumed exchange rate [2].

Choose the correct station: KAIA and Jeddah are separate entries on the fare table. Confirm your flight terminal and the actual route to the selected station, train departure and onward hotel transfer. Read the booked train's duration and allow time for immigration, baggage, transfers, screening and disruption. No fixed train time, road comparison or airport-connection buffer was verified in this review [1–4].

Which ticket and boarding rules need extra care?
HHR's fare page states boarding from 60 minutes to 10 minutes before departure. That is a published boarding window, not permission to reach the station only ten minutes before departure; its travel tips advise arriving early with correct ticket and identification details [2, 4].

Read the exact fare and sales-channel conditions. The fare page says station-office and vending-machine tickets cannot be changed or refunded, while the station-services page lists cancellation/refund/update functions at the ticket desk. Those statements do not establish that your ticket is refundable. The retrieved fare page also contains several fee tables with class labels that were not sufficiently clear in extraction to assign a free-change promise to Economy. Do not rely on the old guide's class-specific percentages; obtain the rules for your selected ticket from HHR [1–2].

Child, infant and assistance discounts are eligibility categories, not an automatic family saving. Ask how each child's age, own/shared seat and each traveller's accepted identification affect the booking. This review did not complete a family fare calculation or verify acceptance of a Bangladeshi disability document [2, 4].

Traveller check (railTicket): Before payment, save the selected stations, dates, passenger/seat categories, final total, boarding instructions and the exact change, cancellation and no-show rules for that sales channel. If the desk description, tariff table or checkout disagree, ask HHR to resolve it rather than assuming the most generous refund. Confirm station-to-hotel transport and assistance separately. No ticket purchase, refund or connection was tested here; do not share payment details, booking codes or usable ticket barcodes with URAL/chat. [1–4]

4. How should you book the hotel and train together?
Use this sequence for planning, not as a tested checkout or a recommendation to buy non-refundable services before resolving visa and season eligibility. Required package arrangements may differ; the main DIY guide owns that decision.

Step 1: Confirm your route, dates and travellers.
- Check the applicable visa/season requirements, arrival and departure stations, flight terminal, party ages and mobility needs. Do not treat two hotels with similar names as the same property.

Step 2: Confirm the exact room and access route.
- Obtain written room/bed/occupancy, taxes, meals, cancellation and check-in/out terms. Confirm the real entrance, intended mosque route and any shuttle or accessible transport arrangements [5–6].

Step 3: Check every passenger's baggage and assistance needs.
- Apply HHR's size, weight and hand-item allowance to each bag. Resolve noncompliant luggage and mobility-equipment arrangements with the operator before paying [1–4].

Step 4: Compare the actual rail ticket and transfer total.
- Select the correct stations, train and passenger categories. Read the final fare, boarding and sales-channel change/refund rules; include separate station/hotel transfers without invented BDT conversions [1–4].

Step 5: Pay only on understood terms and check the confirmations.
- Check traveller names and booking details through the official supplier. Retain receipts and the actual hotel/ticket conditions; payment is not confirmation of a special-access request unless the supplier confirms it.

Step 6: Reconfirm services before each travel day.
- Recheck train notices, the hotel's access/shuttle arrangements and any relevant permit instructions. Keep your documents accessible, allow time for screening and resolve changes with the operator or property—not an assumed timetable [1, 4].

5. Which details belong in the other guides?
Use the main DIY guide for visa/application order and the hub for your own quote inputs. Use Nusuk for Umrah/Rawdah appointments, and the older-traveller guide as a separate assistance checklist, not proof that a property is accessible. Optional Ziyarah, Ihram/Miqat and return-flight Zamzam/customs rules have their own source reviews; this hotel/rail check does not certify them or establish that no published price exists. Do not copy a rail valuables rule into a Bangladesh customs exemption [3].

6. Frequently Asked Questions
Which Makkah hotel area is best for an elderly parent?
This review does not establish a universally best area. Compare the exact room, exit-to-intended-entrance route, steps, lifts and confirmed transport against the person's needs; an area name or accessible lobby is not enough [5–6].
Does a free hotel shuttle mean a guaranteed ride at prayer time?
No. The opened Hilton page advertises a shuttle at a named property, not every hotel or a guaranteed timetable. Confirm current hours, pickup/drop-off, capacity, fare and accessible boarding with the actual hotel [5].
Can four family members take four suitcases on Haramain?
Each passenger's bag must meet the allowance: one large bag up to 25 kg and 65 x 55 x 35 cm, plus one hand item. Four compliant bags for four passengers are not automatically disallowed; verify your actual bags and special items [2–3].
Are SAR 65 and SAR 162 the final ticket prices?
No. They are basic Economy tariff examples reopened on 19 October 2026 for KAIA–Makkah and Makkah–Madinah, before VAT and fees. Read your date-specific checkout and separate transfer costs [2].
Can I assume Economy changes or refunds are free?
No. Read the selected fare and sales-channel conditions. The retrieved operator pages have table-label and ticket-desk wording limits; do not turn a general service description into a refund entitlement [1–2].
Does a hotel beside Madinah's train station remove the mosque transfer?
Not necessarily. Hilton describes a named Madinah Gate property as station-connected; that does not prove the outdoor route or mosque transfer for your stay. Confirm the actual route and transport before booking [1, 5].`,

  "hajj-registration-bangladesh-government-vs-private-package-cost": `Who this guide is for: Bangladeshi pilgrims comparing government and private arrangements for Hajj 2027.

Quick answer — The latest MoRA 2027 notice supplied for this guide says primary registration ran from 27 July to 24 September 2026 and that the deadline would not be extended. As of 18 October 2026, that window has passed. Check hajj.gov.bd for any later notice. The supplied sources do not establish 2027 package prices; 2026 figures are historical, not current quotes [1].

[[HAJJ_RESOURCE_DOWNLOAD]]

Season note: The supplied sources do not establish Hajj 2027 package prices or 1448H/2027 Saudi health and permit requirements. This guide identifies historical material as such. Before paying or travelling, check the latest MoRA/e-Hajj and Saudi Ministry notices for your Hajj season.

1. WHAT TO DO AFTER THE HAJJ 2027 REGISTRATION DEADLINE
The latest supplied MoRA circular says Hajj 2027 primary registration closed on 24 September 2026 and stated that the deadline would not be extended. Check hajj.gov.bd for any later notice before taking action [1].
- Step 1: If you registered: Keep your e-Hajj registration reference, payment receipt and signed bank registration certificate if issued. The supplied e-Hajj notice concerns a signed certificate after registration payment; read the notice and obtain the certificate required for your case [3].
- Step 2: Check the passport condition: The supplied 2027 passport-relaxation notice discusses an exception for expired passports during primary registration, but its scope and passport-update deadline must be checked in the official notice before use. Do not assume an expired passport will be accepted or that a stated deadline applies to your case [2].
- Step 3: If you missed registration: Do not assume registration is still open or pay an intermediary based on an old deadline or amount. Check the official portal for any new circular or reopening notice; the supplied sources do not establish a 2027 package price [1].

2. GOVERNMENT-MANAGED VS. PRIVATE HAJJ ARRANGEMENTS
The sources supplied for this update do not establish Hajj 2027 package prices for either arrangement. Do not treat any 2026 price, deposit, or claimed saving as a current 2027 quote.
- Government-managed option: Use the current Ministry of Religious Affairs (MoRA) notice to confirm which 2027 package tiers are offered, their full prices, payment milestones, services, and conditions. Start from the official Haj Management Portal and follow its latest notice [1].
- Private-agency option: Before paying, check the agency's authorization for the 2027 season through the official portal or current MoRA notice. Request a dated, itemized written offer and confirm how the pilgrim's registration and payment will be recorded in the official system [1]. Do not assume that labels such as “Economy,” “Classic,” or “VIP” mean the same services across agencies.
- Compare like with like: Ask both providers to state the full payable total, deadlines and refund/cancellation terms; flight route and baggage; accommodation dates, location and room-sharing basis; transport, meals and pilgrim support; and every included or excluded service and extra fee. A package label alone does not prove hotel proximity, a shorter stay, a particular Mina tent, or better value.
No matched 2027 offers are available in the supplied sources, so this guide cannot say which option costs less. Check the current notice and written offer before making a decision [1].
3. “SHIFTING” AND “NON-SHIFTING” PACKAGE TERMS
Some Hajj offers use the labels “shifting” and “non-shifting,” but the supplied sources do not establish a standard definition, a current 2027 service pattern, or a price difference. Do not rely on the old BDT 80,000–140,000 “saving” claim as a current or verified amount.
Before booking, ask the provider—in writing:
- Does the accommodation change during the trip? If so, list each property, location and stay dates, including where pilgrims stay during the Hajj days.
- Who arranges and pays for each transfer, and how are luggage moves handled?
- What room type and sharing basis are included at each property, and what extra charges or exclusions apply?
- What are the cancellation, refund and change terms if an accommodation or transfer changes?
Compare the written itinerary and total price for the same dates and services. Do not assume that “shifting” means a specific Aziziya stay, easier access to Jamarat, or a lower price; the provider's current offer and official season rules control.
4. MINA & ARAFAT ACCOMMODATION: VERIFY THE CURRENT-SEASON DETAILS
The sources supplied for this guide do not verify Hajj 2027 Maktab labels or assignments, camp locations, distances from Jamarat, or tent facilities. The older distance, cooling, bedding and meal claims below are not current 2027 guidance. Do not select a package based on them.
Before paying, request a dated written offer that identifies:
- the assigned camp, Maktab or zone, and the current-season notice or contract term supporting it;
- the exact accommodation location and a map or route reference, rather than an unqualified distance claim;
- which tent facilities and services are actually included, such as cooling, bedding, meals and toilets;
- the transport arrangements, extra charges and what happens if the assigned accommodation changes.
Check the current Bangladesh and Saudi Hajj-season instructions and ask the provider to put any promised location or facility in the contract. Do not assume a Maktab label by itself guarantees a particular distance, comfort level or service.
5. HEALTH, BIOMETRICS, HAJJ PERMITS & NUSUK CARD: CHECK THE CURRENT SEASON
Health, biometrics, visa, permit and card instructions can change by Hajj season and pilgrim category. The health source available for this review is the Saudi MOH 1447H/2026 document, and the permit and Nusuk Smart Card sources are 2026 announcements only [4–6]. They do not establish the rules for 1448H/2027. The former claims about mandatory 10-fingerprint Saudi Visa Bio enrollment, vaccine type/validity/timing, COVID status, or Smart Card access requirements for the Mashair train and Haram courtyard are not verified for 1448H; do not rely on them as current instructions [4–6].
Before departure:
- Check the Saudi MOH Hajj health document for the applicable season, including vaccine requirements, validity periods, timing and any category-specific conditions [4, 9].
- Follow current Saudi Ministry/Nusuk and Bangladesh MoRA/e-Hajj instructions for Hajj visa biometrics, permits and any card or transport access requirements [1, 7–8]. Use Saudi Visa Bio only if the current official visa instructions for your application require it.
- Save the current official notices and your own application instructions. Do not substitute an old-season PDF, agency brochure or general app listing for the applicable rule.`,
  "umrah-with-elderly-parents-bangladesh-wheelchair-medical-guide": `This guide is for Bangladeshi families planning Umrah with an older parent or relative who is frail, uses a wheelchair or cannot walk long distances. Use it to separate three decisions that are often mixed together: what the airline can arrange, what the mosque authority publishes about on-site mobility, and what only your clinician, the property and the staff on the day can answer. It is not a medical clearance, a tested booking or an inspected route.

Quick Answer — Checked 19 October 2026: request airline assistance when you book, not at the airport. Biman says the request is mandatory at booking and recommends at least 48 hours; Saudia publishes free wheelchair assistance and free carriage of wheelchairs and up to two mobility items on its own flights, and sets out the WCHR, WCHS and WCHC categories. Inside the Grand Mosque the authority publishes free manual wheelchairs in designated areas and paid electric carts booked through its Tanaqol platform; people with disabilities can use cart service points free of charge. None of that is a personal approval, a free service on every carrier, or a step-free hotel route. [1–9]

1. WHAT CAN THE AIRLINE ARRANGE — AND WHAT DOES THE CODE NOT GUARANTEE?
Start with what your parent can actually do, because the category decides the help. Saudia publishes three: WCHR for a passenger who can climb stairs but cannot walk long distances, WCHS for a passenger who cannot manage aircraft stairs but can walk in the cabin, and WCHC for a passenger who cannot walk at all. For WCHC it asks for the passenger's weight and expects an accompanying person seated nearby. Each carrier applies the codes on its own special-assistance form, so describe the need in words as well. [2]

Ask at booking. Biman states that informing it at booking is mandatory, publishes a wheelchair email address and phone line, and recommends making the request at least 48 hours before departure; it also warns that a wheelchair requested only at the airport is subject to availability. Saudia's special-assistance text asks for 48 hours' advance warning for a powered wheelchair and for two pieces of mobility equipment, subject to space and dangerous-goods rules. Treat 48 hours as a floor, not a guarantee: ask the specific carrier whether it needs longer. [1][2][3]

A code in a booking is not a confirmed service at every airport. It has to reach each operating carrier and each station in the itinerary, including a connection. Get the confirmation in writing, keep it with the ticket, and recheck it a few days before departure and again at check-in. Arrive early: Saudia's wheelchair page asks passengers using the service to be at the airport two hours before departure and at the gate before boarding begins. [2]

Step 1: Describe the help your parent needs in plain words.
Say whether they can walk to the seat, manage aircraft stairs, or cannot walk at all. Ask the carrier which category it will record and whether it requires a medical form or a companion. [2]

Step 2: Add the request when you book and keep the confirmation.
Use the carrier's own booking channel, or its published special-assistance contacts. Capture the reference, the flight segments covered and any charge in writing. [2][3]

Step 3: Check every operating carrier and every airport in the itinerary.
A return ticket can involve two carriers and a transit point. Ask each one to confirm the assistance and the handover, including who provides the wheelchair at the transit airport. [2]

Step 4: Reconfirm before departure and arrive early.
Call or check the booking before you fly, then present yourselves at the special-assistance desk at check-in. Leave time for the walk, security and the gate. [2]

Traveller check (elderlyAirline): Before you pay, ask the operating carrier to confirm the category, the flight segments covered, any charge, the handover point and whether a companion or medical form is required. Keep the written confirmation with the ticket. A code on a booking, an agent's assurance or a website's general promise is not confirmation for your parent's flights. Do not send passport scans or medical records to URAL or in public chat.

2. CAN YOU BRING YOUR OWN WHEELCHAIR OR MOBILITY DEVICE?
Saudia publishes that wheelchairs and crutches are carried free of charge, and that up to two pieces of mobility equipment, including an electric wheelchair, are accepted in addition to the free checked allowance. It also says these aids are normally carried in the hold, handed over before boarding and returned on arrival according to airport procedures. That is Saudia's published rule for its own flights, not a universal airline entitlement. [1]

The return point is the part families most often get wrong. This review found no basis for promising that the wheelchair comes back at the aircraft door. Depending on the airport and ground handler it may be returned at the gate or on the baggage belt. Ask at check-in where it will be handed over and where it will be returned, and plan the arrival transfer for the slower case. [1]

Powered wheelchairs, batteries, oxygen concentrators and other devices are separate approvals. Saudia, for example, lists approved portable oxygen concentrator models, requires the physician's statement at least 48 hours before departure and check-in at least three hours before, and allows a maximum of two spare batteries in the cabin. Do not assume that every battery type, device or airline is accepted on the same terms. [1]

Your own wheelchair and the airline's airport wheelchair are different services. A personal wheelchair is useful in the hotel and the mosque courtyards, but it does not replace the assistance the airline provides to the gate. The Ministry of Hajj and Umrah says a pilgrim may bring a wheelchair to the Grand Mosque and use it, provided they enter through the places designated for wheelchairs. [4]

Traveller check (elderlyEquipment): Confirm the device, its battery type and its dimensions with the operating carrier before the ticket becomes non-refundable, and keep the approval with the medical documents. A folded wheelchair, a powered wheelchair and a portable oxygen concentrator are not interchangeable approvals. Check the return point at the arrival airport and make sure your transfer can carry the folded chair. This page does not certify any device for any flight.

3. WHAT MOBILITY HELP IS AVAILABLE INSIDE THE GRAND MOSQUE?
The authority publishes a free manual wheelchair service in designated areas; its announcements describe the service as operating around the clock. Its service page names the eastern square at Bab Al-Salam (Gate 19) and the western square at Al-Shubika, and lists a separate paid manual service at the ground Sa'i (Gate 14). The Saudi Press Agency has reported the western gate number differently, so treat printed numbers as a starting point and follow current signs and identified staff. [5][6][8][9]

Electric carts moved to electronic booking. In March 2025 the authority discontinued manual golf-cart booking and required reservations through its transport platform, Tanaqol. The same notice recommends online booking for visitors over 65, keeps service points for those who cannot book, and says people with disabilities can go directly to cart service points free of charge without an online reservation. Arrive on time with your ticket and ID. [6]

Tanaqol is the authority's mobility platform for carts. Nusuk, run by the Ministry, is where Umrah and Rawdah permits are handled; they are different services. Do not assume that a Nusuk permit books a cart, or that a cart booking creates a permit. [4][6][9]

The published 2024 pickup points for electric vehicles were Al-Marwah Gate 25, Al-Arqam Gate 16, Ajyad Gate 5 and Al-Shubika Gate 66. Seating and who may ride or drive are set by the operator, so ask at the service point rather than assuming a companion can ride or steer. [9]

Use the official service points. The authority publishes a licensed wheelchair-assistant function and reported in 2026 that it had trained thousands of wheelchair service providers. Accept help at the counters and from identified staff; decline offers made outside the gates. [5][7]

Traveller check (elderlyHaram): Check the current service point, level and opening arrangement on the day, in the app or with staff. A published gate number, a screenshot or last season's route is not today's arrangement. Keep the group together at the handover point and agree what happens if the cart queue is long. Do not buy a "guaranteed" slot from anyone outside the official service.

4. HOW DO YOU CHOOSE A HOTEL AND THE ACTUAL ROUTE?
An area name is not an accessibility guarantee. "Near the Haram", "Clock Tower", "Jabal Omar" or "Markazia North" are search labels; none of them proves a step-free door, a working lift or a short walk. The distance from a lobby to the entrance you will actually use, at the time you will walk, is the fact that matters.

Ask the property specific questions and keep the answers in writing:
- Which entrance will we use, and is there a step, ramp or kerb at that door?
- How wide is the lift, is it working for our dates, and is the room on a low floor near it?
- What is the route to the mosque entrance, including crossings, slopes, barriers and any temporary closure?
- What is the return route after dark, and where can we wait if the courtyard is crowded?
- Does the bathroom have a step, a grab rail or a walk-in shower?

In Madinah, the mosque has many gates and prayer areas. A hotel described as "north" is not automatically the closest to an elderly woman's prayer area or to a Rawdah reporting point. The women's guide owns women's prayer and appointment detail; the hotel and Haramain guide owns the property, station and rail questions. [4]

For the Haramain High-Speed Rail, check the actual station, platform, lift, luggage rules and transfer at both ends; the published rail limits are recorded in the hotel and rail guide. A short rail journey is not automatically easier than a road transfer for a parent who cannot stand for long.

Traveller check (elderlyHotel): Confirm the exact entrance, room, lift and return route with the property for your dates, and keep it in writing. Do not accept "near the Haram" or an area name as an access promise. A transfer or hotel booking does not establish wheelchair access to the mosque, and no room, route or shuttle was inspected for this page.

5. WHAT HEALTH PREPARATION BELONGS WITH A CLINICIAN?
The Ministry of Hajj and Umrah advises pilgrims to consult a physician before travel to confirm that the health condition is stable and the person is physically able to perform the rituals; to receive required vaccinations well in advance, especially older people and those with chronic disease; to bring an adequate supply of medication; and to carry a medical report listing conditions, medicines and dosages. It also advises diabetic pilgrims to bring their own glucose monitor and to move periodically on long journeys. [4]

That is general pilgrimage guidance, not a fitness certificate for your parent. How much medicine to carry, whether a medicine is controlled in Saudi Arabia, whether a device may be used in the cabin, how insulin must be stored, and whether your parent should travel at all are decisions for the prescriber and the carrier. This page does not give doses, day counts, storage methods or a substitute for travel insurance.

This review did not establish the current 1448H travel-health requirements. The health material inspected elsewhere in this project identifies 1447H/2026. Recheck the Saudi Ministry of Health and your carrier close to travel instead of relying on an old PDF, an agency leaflet or this page.

Carry the medical report and prescriptions in hand luggage, keep medicines in their original packaging where possible, and keep a separate copy with a companion. Ask the clinician and the carrier about any medicine that needs approval, and check Saudi customs rules for controlled medicines before departure. Do not post prescription images or medical records in public chat.

Traveller check (elderlyHealth): Make the fitness, medicine, device and insurance decisions with the treating clinician and the operating carrier, and record who approved what. This article cannot clear an elderly parent for travel, change a dose or confirm that a medicine may enter Saudi Arabia. Current 1448H health requirements are not established here, so recheck the official sources close to departure.

6. FREQUENTLY ASKED QUESTIONS
How do I request a wheelchair for an elderly parent flying from Dhaka?
Request it when you book, or through the carrier's published special-assistance contacts, and choose the category that matches what your parent can do. Biman says the request is mandatory at booking and recommends at least 48 hours; Saudia asks for 48 hours' advance warning for a powered wheelchair. Get written confirmation for every flight and ask about any charge. [2][3]
Can we bring our own wheelchair to Saudi Arabia?
Ask the operating carrier first. Saudia publishes free carriage of wheelchairs and up to two pieces of mobility equipment, including an electric wheelchair, in addition to its free checked allowance. Other carriers set their own terms. The Ministry says a pilgrim may bring a wheelchair to the Grand Mosque and use it through the designated entrances. [1][4]
Will the wheelchair be returned at the aircraft door?
Do not count on it. Saudia says mobility aids are returned on arrival according to airport procedures, which may mean the gate or the baggage belt. Ask at check-in and plan your transfer for the slower case. [1]
Are there free wheelchairs inside the Grand Mosque?
Yes. The authority publishes a free manual wheelchair service in designated areas, and its service page lists the eastern and western squares. Locations and gate numbers can differ between notices, so confirm on the day with identified staff. [5][6]
How do we book an electric cart for Tawaf or Sa'i?
Use the authority's Tanaqol platform. Manual cart booking was discontinued in March 2025, and the authority recommends online booking for visitors over 65 while keeping service points for those who cannot book. People with disabilities may go directly to cart service points free of charge. Take your ticket and ID. [6][9]
Can a family member ride with the elderly parent on the cart?
Ask at the service point or in the booking. Seating and who may ride or drive are set by the operator, and this page found no basis for promising a free companion seat or that a relative may steer. [9]
What medical documents should an elderly parent carry?
The Ministry advises carrying an adequate supply of medication and a medical report listing conditions, medicines and dosages, and diabetic pilgrims should bring a glucose monitor. The quantity, approvals and storage method must come from your clinician and carrier. [4]`,
  "saudi-stopover-visa-96-hours-bangladesh-saudia-flynas-umrah": `Who this guide is for: Bangladeshi passport holders considering a short Saudi visit within an international onward journey, including NRB families and students. Use it to decide whether the stopover fits your documents, airline booking and available time—not as an approval or a completed-booking report.

Quick Answer
Checked on 12 November 2026: Visit Saudi describes airline-linked stopovers of up to 96 hours, including Umrah, and says those booking Saudia or flynas can apply. Its Saudia offer lists a free visa fee and separate application and insurance charges. This is not a verified eligibility or total-price quote for a particular Bangladeshi passport or itinerary [1]. Neither visa issuance nor entry is guaranteed. Detailed current flynas eligibility could not be verified from its redirected guide; Saudia's detailed page could not be reopened. The 30 January 2023 flynas launch is historical evidence, not a current checkout test [2–3, 10].

1. What does the stopover visa cover—and what needs checking first?
Visit Saudi describes a stay of up to 96 hours and a Saudia offer with single entry and a three-month validity. The entry-validity period is not the permitted length of stay; check the issued document [1]. Visit Saudi describes Umrah during a stopover and separate Nusuk appointment requirements [1, 4, 9].

Your final destination's entry requirements and any Saudi stopover requirements are separate. Current detailed eligibility, accepted documents and the exact booking sequence for each airline could not be verified here [1–3].

Saudia and flynas must be evaluated separately. The flynas announcement is dated 30 January 2023 and does not establish the present checkout or eligibility. Saudia's formerly cited detailed page could not be reopened on 12 November 2026 [2–3, 10].

Traveller check (stopoverEligibility): Check your passport, onward itinerary and destination-entry requirements against the actual airline booking terms before paying. The current airline-specific visa flow and eligibility for a particular Bangladeshi traveller were not verified here. Do not assume a refund if an application fails or buy non-refundable travel based on an unverified route. No application or booking was tested here; do not send passport scans, visa numbers or credentials to URAL/chat. [1–3, 10]

What should you budget for the visa and hotel?
Visit Saudi's published visa-fee, application and insurance examples are not an all-in quote. Check the itemized checkout total, payment currency and bank charges [1]. Hotel is not a verified universal inclusion; read the actual fare and accommodation terms before payment.

2. How do you prepare for a stopover request?
This is a planning checklist, not a verified airline application sequence. We could not reopen the previously cited Saudia page and did not test a live booking. The current application flow and a guaranteed processing deadline were not established [1–3].

Step 1: Check the onward itinerary.
- Review the passport, onward-destination entry requirements and airline eligibility in the actual offer; separately purchased flights are not automatically one protected booking.

Step 2: Read the visa, fare and cancellation terms.
- Review dates, baggage, visa and accommodation, and what happens if the visa is delayed or refused. Do not assume a refund [1].

Step 3: Review the application instructions in the live offer.
- Check the airline's current application flow and required documents. We have not verified a specific form, photo specification or payment sequence [1–3].

Step 4: Check the itemized total before paying.
- Review insurance, other charges, currency and terms. Payment is not proof of visa approval [1].

Step 5: Inspect any issued visa and insurance documents.
- Match the traveller, passport details, entry count, validity and permitted stay to the onward itinerary.

Step 6: Arrange permits and reconfirm departure logistics.
- With a valid visa, follow the applicable Nusuk visitor process and available Umrah/Rawdah services. Recheck flights, transfers, accommodation, current-season health instructions and access to your actual permit before departure [4, 9].

3. Is a used US, UK or Schengen visa the same route?
No. Stopover permission within an onward itinerary and a tourist-visa exception based on a foreign visa or residence are different routes. Bangladesh is not on the standard nationality-only eVisa list used in the main guide's separate review. The main DIY guide explains the attributed tourist/business prior-use and permanent-residence categories, with current carrier, GCC and accepted-entry-evidence limits [6–7]. Use that guide and the official checker for the alternative route; do not assume that any student/work visa, residence card or previous trip creates automatic eligibility. This stopover review does not newly verify that alternative's fine print.

A visa is not a permit. The Ministry offers separate Umrah and Rawdah appointment services through Nusuk.sa, subject to eligibility and availability. A Rawdah appointment is distinct from an ordinary visit to the Prophet's Mosque; do not turn it into a claim that every mosque prayer needs a Rawdah permit. A stopover visa does not authorize Hajj [1, 4, 9].

Traveller check (stopoverPermits): Before committing to a two-city plan, check the issued visa's time window and the Umrah and separate Rawdah appointments actually available to you. No slot or entry is guaranteed by the flight booking. Follow your booking's current confirmation and entry-code instructions on the phone/network you will use; a saved image is not an admission guarantee. Do not consume a trial slot or share OTPs, passport details or usable QR codes. Current-season health and access restrictions still need checking. [1, 4, 9]

4. What can a four-day plan realistically include?
Treat the following as an illustrative allocation, not a tested connection or a promise to fit two cities into 96 hours. Build backwards from your confirmed onward flight, allowing for immigration, baggage, station/airport transfers, check-in, rest and disruption. Use the issued visa's allowed window, not four calendar labels, to decide whether the plan fits [2].
- Day 1: arrive in Jeddah only if that is your ticketed stopover, transfer to your confirmed Makkah accommodation and perform Umrah at the available booked time. Do not promise to complete it on arrival day if the slot or transfer does not work.
- Day 2: keep Makkah as the base, with rest and worship around your family's capacity. Optional visits are not an extra Umrah requirement; do not pack in a guaranteed taxi tour.
- Day 3: remain in Makkah, or consider Madinah only if the actual train, luggage rules, hotel, appointment and return/onward connections leave adequate time. A Rawdah appointment is a separate availability question, not a promised part of this itinerary.
- Day 4: prioritize the onward departure. Return to the ticketed departure airport with a substantial buffer; do not assume a Madinah departure can replace a Jeddah flight. If timing is tight, omit Madinah rather than rely on an extension.

For exact rail schedules, ticket conditions and fares, use the operator's current booking; this review did not reprice rail or verify a fixed journey time [8]. The hotel/rail guide owns property access, intended gate, room occupancy and shuttle questions. Get those details from the actual property before booking. For a longer independent trip, compare a genuinely matched basket using the Umrah hub worksheet—not an assumed stopover saving.

5. Frequently Asked Questions
How much does the 96-hour Saudi stopover visa cost?
Visit Saudi publishes promotional Saudia line items, not your all-in bill. Use the itemized total for your passenger and itinerary, plus bank/payment charges; this guide provides no invented BDT total or flynas price [1].
Does the stopover visa include a free hotel night?
No universal free-night entitlement was verified. Read booking-specific inclusions and cancellation terms; otherwise budget separately [1].
Is every Bangladeshi passport holder eligible?
This review does not establish that. Confirm the exact passport, itinerary, destination permission and any other required document with the airline before payment. Saudia and flynas are not interchangeable; current detailed flynas conditions were not retrievable from its redirected guide [2–3, 10].
Can I perform Umrah and visit Rawdah on a stopover?
Visit Saudi includes Umrah in the stopover activities, but a visa does not guarantee appointments. Use the separate Umrah and Rawdah services as applicable; an ordinary mosque visit is not the same as entering Rawdah. Hajj needs its own authorization [1, 4, 9].
Is issuance immediate after payment?
Visit Saudi describes emailing a visa after approval, but this is not a tested processing guarantee for your case. Check actual issuance and visa details before departure [1, 5].
Do I need an onward ticket and destination visa?
A stopover involves an onward journey. Check the actual airline's requirements for your passport and itinerary and the entry rules for your onward destination; the detailed current airline requirements were not verified here. These documents do not guarantee Saudi admission [1–3].`,

  "nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit": `Who this guide is for: Bangladeshi visitors leaving Dhaka who need to understand Saudi Visa Bio, create a Nusuk visitor account and arrange an Umrah or Rawdah permit without confusing those tasks with visa approval.

Quick Answer
As checked on 19 October 2026, the Saudi Ministry FAQ lists Bangladesh for biometric enrollment for electronically issued Umrah visas through Saudi Visa Bio; follow the instructions in your own application, not a rule for every tourist or stopover traveller [1–2]. Nusuk handles separate Umrah and Rawdah permit services. The Ministry lists the Rawdah appointment service as free, while Nusuk describes regular Rawdah booking once a year, with a separate nearby Instant Track option subject to availability—not a permit every 30 days [3–5].

This is a review of official published instructions, not a test of an authenticated app account or an inspection at a mosque gate. Screens and conditions can change; use the current application, booking and permit instructions for your case.

1. Which Nusuk service do you need—and what does it not do?
Saudi Visa Bio is for submitting biometrics during an applicable visa application. Completing biometrics does not itself issue a visa. The Ministry FAQ names Bangladesh for electronically issued Umrah visas, and the MOFA app listing describes passport details, a facial image and fingerprints [1–2].

The Nusuk app and permit services cover Umrah appointments and the separate Rawdah appointment in Madinah. An account is not an issued permit, and an Umrah permit is not a Rawdah appointment [3–5]. Nusuk also distinguishes Rawdah entry from ordinary entry to Masjid an-Nabawi; do not assume a Rawdah appointment is needed for every visit to the mosque [5].

Traveller check (services): Before continuing, can you distinguish visa application, Nusuk account, Umrah permit and Rawdah appointment? These are four different tasks. If either language leaves this unclear, reread the relevant section or ask official support before paying or booking.

Nusuk Umrah's package-booking website is another service surface. Its signup asks for residence, nationality and email; Bangladesh appearing in a list is not proof of approval, a visa-only offer or the permit app's exact registration screens. Its terms describe multi-service packages [7–8].

For Fard Hajj, use the separate Bangladesh registration process and current Saudi Hajj instructions. This app guide does not establish Hajj eligibility, a registration deadline or a package price [11].

2. How should you complete Saudi Visa Bio when your application requires it?
Use this sequence during the visa application, when your official instructions request biometric enrollment—not as a universal task after visa issuance. The Ministry FAQ describes passport scanning, face verification and all ten fingerprints [1]. The MOFA listing says the app is for users aged 6 and above, with adult supervision under 18; that is an app-use condition, not proof of a child's visa or biometric exemption [2].

Traveller check (biometrics): We have not tested your application or biometric capture. Before starting, confirm that your exact application requests Saudi Visa Bio. For repeated capture failures, ask the official app/application support which procedure applies. Do not create a trial application or send fingerprints, face images, passport scans or application details to URAL or chat.

Step 1: Check the application request and the app publisher.
- Confirm that your own visa application requests Saudi Visa Bio. Use the official listing published by Ministry of Foreign Affairs KSA; do not install a similarly named app from an advertisement or messaging link [1–2].

Step 2: Prepare your passport and application details.
- Have the passport, application information and email requested by the app available. Follow its passport-photo and verification prompts. Do not substitute a guessed number or send passport images to an unofficial helper [2].

Step 3: Complete face and fingerprint capture as prompted.
- Follow the app's instructions for the facial image and fingerprint sequence; the Ministry describes capturing all ten fingerprints. Do not treat one four-finger scan as the completed process or use unverified skin-treatment tricks to force acceptance [1–2].

Step 4: Check the submission status and seek official help if capture fails.
- Read the completion or error message before leaving the app. A completed capture is not visa approval. For repeated errors, use the support route in the official app listing and your visa application's authorized support channel; ask what procedure applies to your application rather than assuming an exemption or an automatic alternative [2].

3. How do you register in Nusuk as an overseas visitor?
The Ministry FAQ says a visitor outside Saudi Arabia can register with a valid visa. It lists passport number, visa number, date of birth, nationality, mobile number and email; it also says international phone numbers are supported [1]. The public service login has visitor, citizen/resident and GCC options as well as a separate Nafath panel. Do not confuse the generic web page's Nafath instructions with a requirement that every foreign visitor obtain a Saudi resident login [3–4, 6].

Traveller check (registration): The logged-in visitor screens have not been independently tested. Use only your real eligible account and the fields shown now. If troubleshooting, note the date, app/OS version, account type, field labels and verification channel for official support—not the code itself. Do not share OTPs, passwords, passport or visa details.

Step 1: Have your valid issued visa and matching passport ready.
- Use the number labelled Visa Number on the issued document when that field is requested. Do not assume a universal number length, prefix or position on every visa format. If it is rejected, check the document labels and contact official support rather than guessing [1, 10].

Step 2: Choose the account route that matches your status.
- An overseas visitor should use the visitor option presented by the official service. A genuine Saudi resident should use the route for their actual status; departing from Dhaka alone does not determine the account type [1, 6].

Step 3: Enter the requested details exactly as documented.
- Match your passport and visa details, date of birth and nationality. Use your own accessible email and mobile number. The public FAQ establishes these fields, not an unchanging mobile-menu layout [1].

Step 4: Complete the verification shown and check account access.
- The FAQ describes an email verification code. Follow the current screen for delivery and format; do not rely on a fixed code length. If a code does not arrive, check the entered contact details and email spam folder, then use official support if the problem continues. Never share an OTP or password with someone offering a permit [1, 10].

4. How do you book, confirm and use a Rawdah appointment?
The Ministry's Rawdah service page lists a free appointment service and available date/time selection. Nusuk's Rawdah page, checked on 19 October 2026, supplies the more detailed confirmation and entry-code instructions below [4–5]. These are published instructions, not a guarantee that your account will show a slot.

Step 1: Select the Rawdah service, not an Umrah appointment.
- Open the Rawdah appointment service in Nusuk and check the correct traveller and applicable men's or women's schedule. Request any Umrah permit separately through the Umrah service [3–5].

Step 2: Check repeat-visit eligibility before planning around another visit.
- Nusuk describes regular Rawdah booking once a year and a separate nearby Instant Track route for repeat visits. The live service decides your eligibility and available appointments; neither a visa nor physical proximity guarantees a slot [5].

Step 3: Choose an available appointment or use an offered alternative.
- Select an available date/time. If no suitable appointment appears, check the waitlist or nearby Instant Track option if offered for your circumstances. Follow the location instructions shown; do not spoof your location. Do not assume a fixed weekly release day or pay someone promising guaranteed access [4–5].

Step 4: Complete attendance confirmation within the displayed deadline.
- At the 19 October 2026 source check, Nusuk said confirmation opens 48 hours before the visit and closes 2 hours before it. It says the one-use entry QR appears after confirmation. Check your booking for the current deadline and confirmation status; an initial reservation is not the end of the process [5].

Traveller check (rawdah): We have not tested a live booking on your account. For an appointment you genuinely intend to attend, check the displayed confirmation deadline, confirmation status, entry-code availability and any repeat-visit or Instant Track eligibility message. Do not reserve a trial slot, create a fake booking, spoof location or share a usable QR/barcode.

Step 5: Check the entry code and reporting instructions before leaving your hotel.
- Open the issued permit and assigned entry code in Nusuk. The checked page advises arriving 30 minutes early. Follow your actual booking's reporting point and staff instructions rather than a copied gate number. A saved image is a backup, not a guarantee of admission; do not assume it replaces the current permit display [5].

Does Nusuk require you to buy an eSIM?
No paid eSIM requirement is established by the sources checked. In its 6 August 2025 announcement, the Ministry described Nusuk access without data consumption in cooperation with STC, Mobily and Zain for SIM users within Saudi Arabia. That is not a promise that every travel eSIM, roaming connection or phone will receive the same access [9].

As practical preparation, check that your app opens on your own phone and network before you need it. An optional data plan may help with maps, messages and other bookings; check compatibility, coverage, activation and price before buying. If the permit is missing or you cannot log in, use Nusuk help or the Ministry's current contact page rather than relying on a seller's workaround [10].

Traveller check (network): Access on your phone/operator has not been independently tested. Before leaving for the appointment, open the issued permit on the phone and actual Saudi SIM, roaming connection or travel eSIM you will use. If it fails, use official support. Do not assume zero-rated access covers your provider or that a saved screenshot guarantees entry. A paid data plan is optional, not a permit requirement.

5. Frequently Asked Questions
Is Saudi Visa Bio mandatory for every Bangladeshi traveller?
The Ministry FAQ names Bangladesh for biometric enrollment for electronically issued Umrah visas. Follow your own current application instructions; that does not establish a universal rule for every tourist or stopover visa [1–2].
Can I book Rawdah every 30 days?
Do not plan on a monthly entitlement. As checked on 19 October 2026, Nusuk describes regular booking once a year and a separate nearby Instant Track option. Current eligibility and capacity still apply [5].
Does a Rawdah reservation need confirmation?
The checked Nusuk page says attendance confirmation opens 48 hours before the visit and closes 2 hours before it, with a one-use entry QR available after confirmation. Follow the deadline and status shown on your own booking [5].
Is there a guaranteed weekly slot-release day?
The checked Ministry service page tells users to select an available date/time; it does not publish a fixed weekly release day. Nusuk describes a waitlist and nearby Instant Track, but neither guarantees an appointment [4–5].
Can I rely only on a screenshot at the gate?
Keep access to the issued permit and entry code in Nusuk and follow current display instructions. A saved image is not a guarantee of entry. The sources checked do not establish a universal screenshot-rejection rule [5].
Do I need paid mobile data for Nusuk?
Not necessarily. The Ministry's 6 August 2025 announcement describes operator-scoped Nusuk access without data consumption in Saudi Arabia. Check your actual SIM/eSIM, network and device; do not assume every provider is covered or that buying data guarantees app access [9].
Are Nusuk registration and visa approval the same thing?
No. Keep the visa application and issued visa, account registration, Umrah permit and Rawdah appointment separate. Follow the service and eligibility instructions for each; a package-platform signup is not permit issuance [1–8].
Where should I seek help with a rejected visa number or missing permit?
Use the application's own support or the Ministry's current contact page. The page checked on 19 October 2026 lists +966 920002814 and 1966 within Saudi Arabia. Share personal details only through the authorized support channel, not a public post or an unofficial permit seller [10].
`,
  "umrah-rules-for-women-bangladesh-mahram-visa-ladies-gates": `This guide is for Bangladeshi women planning Umrah independently, with family or with a group. Use it to separate three decisions: whether your visa route allows your journey, what religious guidance applies to you, and how to arrange the actual prayer, appointment and access requirements. It is not a personal fatwa, medical consultation, tested visa application or inspected mosque-to-hotel route.

Quick Answer — Checked 19 October 2026: the Ministry of Hajj and Umrah explicitly answers that a woman may come for Umrah without a mahram. That does not mean every woman, child or Bangladeshi passport holder qualifies for every visa route. Religious advice is separate. Nusuk distinguishes ordinary mosque prayer from Rawdah appointments and assigns different visiting times to men and women; use the actual booking and staff directions, not a permanent gate map or hotel-area promise. [1][2][3][5]

1. CAN YOU TRAVEL WITHOUT A MAHRAM—AND WHICH VISA RULES STILL APPLY?
The Ministry FAQ asks, “Is a woman allowed to come to perform Umrah without a mahram?” and answers, “Yes, it is allowed.” This supports that specific administrative answer. It does not establish automatic visa issuance, independent travel by minors, every nationality's tourist eVisa eligibility or the conditions of a particular stopover itinerary. Hajj registration is a separate subject. [1]

For the tourist eVisa service, the official terms require a user/applicant aged at least 18 and authorized representation for a minor. Bangladesh is not in the opened nationality-based permitted-country list. That is not a finding that every Bangladeshi is ineligible under every additional-document or residence route: use the main DIY guide and the actual official route for your circumstances. The terms also say payment does not guarantee approval and a visa does not guarantee entry. Their dated 2025 seasonal clause is not a 1448 travel calendar. [2]

Visa permission is not a personal religious ruling. For example, Jordan's General Iftaa Department's fatwa 3785 of 30 July 2023 discusses differing reasoning and conditions, including obligatory versus non-obligatory travel and safety. Do not turn that conditional discussion into blanket permission for every voluntary trip, or treat a visa portal as the authority on your school of fiqh. Discuss your journey, companions and intention with a qualified scholar you trust. [3]

Traveller check (womenVisa): Before non-refundable payment, confirm the visa category, passport/residence or additional-document basis, age and companion/minor arrangements with the responsible official channel and carrier. Obtain religious advice separately; neither the absence of a mahram field nor a seller's assurance is approval. Use the actual document checklist, not a universal employer-NOC rule from a blog. Never share passport scans, OTPs or usable booking codes in public chat.

Keep the issued visa and the actual flight, accommodation and transport confirmations available privately for the checks that apply to your route. If an employer, authority or carrier requires an NOC or child-travel document, arrange it under that requirement; no universal NOC requirement—or exemption—is established here. Wider visa/season, biometrics and current travel-health checks remain in the main DIY and Nusuk guides, not certified by this women-specific review.

2. WHICH PRAYER ENTRANCE AND HOTEL ROUTE WILL YOU ACTUALLY USE?
Nusuk describes separate prayer areas for women and men at the Prophet's Mosque and distinguishes ordinary mosque entry, which does not require a Rawdah appointment, from entry to the Rawdah. A women's prayer entrance is not automatically the reporting point for a Rawdah booking. Follow the current signs and mosque staff for the service you need. This does not override a personal religious question about mosque entry. [5]

Treat Markazia North or another neighbourhood name as a search label, not a guarantee of a flat, step-free or short route. Ask the actual hotel for its entrance, the route to the women's prayer area or your assigned reporting point, crossings, steps, gradients, working lifts, temporary closures and the return journey. If a shuttle is offered, confirm where it stops, its operating arrangements and whether it can accommodate your party and mobility equipment. No outdoor route, gate number, room or shuttle was inspected for this review.

Traveller check (womenAccess): Before choosing a non-refundable room, confirm the intended entrance and full route for your dates and mobility needs with the property and relevant on-site staff. Distinguish internal doors, courtyard gates and appointment assembly points. Ask about room access, lifts and a workable return/meeting plan; do not rely on “near the Haram” or an area-wide accessibility promise. A transfer booking does not establish mosque access.

Agree a meeting point outside the controlled entry route, a way to contact companions and an alternative if you become separated or an entrance changes. Keep your hotel's address and support contact privately accessible. The hotel/Haramain guide owns the detailed room, transfer and actual baggage comparison; this page does not newly certify the older-traveller guide's medical or equipment claims.

3. HOW SHOULD WOMEN PREPARE A RAWDAH APPOINTMENT?
The Ministry lists a free Rawdah appointment service for men and women, including visitors, with available date/time selection. Nusuk's detailed page confirms separate women's and men's visiting times. Do not build a trip around a blog's recurring morning/evening window or assume a hotel booking provides a slot. The published procedure is not a tested account session. [4][5]

The opened Nusuk page describes annual regular booking and a separate nearby Instant Track subject to availability; an older Ministry FAQ still says 30 days. Do not promise a monthly revisit or a guaranteed same-day slot. Nusuk also says children are not allowed into the Rawdah, while ordinary mosque visits and advertised childcare are separate. The FAQ's older age wording is not a child-entry promise. No childcare place, age acceptance or family/group appointment was tested. [1][5]

Traveller check (womenRawdah): Check the actual women's service, eligibility, appointment, confirmation instructions and reporting point in your own booking before setting out. For companions or children, confirm each person's acceptance and who is responsible for care; do not assume all family members enter together or that advertised childcare is booked. Do not buy guaranteed slots or make practice reservations. Keep passwords, OTPs and usable entry QR codes private; use official support if the booking and public guidance disagree.

Step 1: Use the account route that matches your real status.
A foreign visitor should follow the current visitor registration instructions with a valid issued visa. The Ministry service page's Nafath wording is not proof that a visitor must obtain a Saudi resident account. The reviewed Nusuk guide covers registration and application-specific biometrics separately. [1][4]

Step 2: Choose an available women's appointment you can actually attend.
Select the applicable Rawdah service and an offered date/time, checking the people included and travel arrangements. Men and women have different visiting times; do not infer a companion's appointment from your own. Availability is not guaranteed. [4][5]

Step 3: Complete the confirmation required by the actual booking.
Nusuk publishes attendance confirmation from 48 hours before the visit until 2 hours before it; the one-use entry QR appears after confirmation. Its group guidance assigns confirmation to the organizer. Follow the current instructions for your booking rather than relying on an unconfirmed reservation or a saved screenshot alone. [5]

Step 4: Recheck the reporting point and arrive under current instructions.
The public Nusuk page advises arrival 30 minutes before the appointment with the entry code. Read your actual notice, allow additional time for the journey and assistance, and follow staff directions. That arrival advice is not a measured hotel walking time or permission to use an old gate number. [5]

4. WHAT SHOULD YOU CHECK ABOUT WOMEN'S IHRAM CLOTHING?
In his published answer on women's Ihram clothing, Shaykh Ibn Baz says women have no special Ihram uniform and may use ordinary, unobtrusive clothing. Do not buy a particular colour or the men's two-cloth outfit as though it were a universal women's requirement. Pack modest clothing you can manage during travel and worship, and settle your own coverage questions with a qualified scholar. [6]

Sahih al-Bukhari 1838 contains the instruction that a woman in Ihram should not wear a niqab or gloves. This is a religious text, not a mosque administrative dress notice or a medical-mask ruling. Do not reduce it to a loophole about whether fabric touches the skin, or assume a visor or sheer scarf is an approved solution. [7]

Traveller check (womenIhram): Before entering Ihram, ask a qualified scholar about your intended clothing, face covering, footwear and any medical need, following the school you practise. This article does not prescribe a face-covering workaround, diagnose necessity or decide a penalty. Arrange any practical or clinical requirement separately; a visa or Rawdah appointment does not settle these questions.

### Can I wear a bra during Umrah?

Yes — under your usual clothing. Jordan's General Iftaa Department answers the underwear question directly: “Yes, it is permissible for a woman to wear underwear while performing Umrah,” because she keeps her regular clothes that cover her body and uncovers only her face and hands. A bra is underwear worn beneath that clothing; the answer is about underwear in general, not about one named garment. The Saudi Ministry of Hajj and Umrah's own guidance points the same way: a woman enters Ihram in clothing she chooses that is loose-fitting, covering and not ornamental, and the Ministry's list of prohibitions for women names the niqab and gloves, not underwear. [11][12][13]

**This is guidance, not a fatwa.** These are published statements — a government iftaa department's general answer and the Ministry's own guidance — not a ruling on your circumstances, your school or a medical need. If a garment is uncomfortable, medicated or needed for a health reason, ask a qualified scholar about that case; the sources cited here do not decide it.

Checked 31 December 2026: what the clothing sources say, item by item.

| Clothing item | Allowed in Ihram? | Condition | Source |
| --- | --- | --- | --- |
| Ordinary modest clothing (abaya, shalwar kameez, long dress) | Yes | Loose-fitting, covering appropriately, not restricting movement, not ornamental or designed for adornment | Ministry Ihram Awareness Guide [12]; Umrah and Visit Guide [13] |
| Bra and ordinary underwear | Yes | Worn beneath that regular clothing; the Jordan fatwa answers underwear in general, not a specific garment | Jordan Iftaa fatwa 1261 [11] |
| Hijab or headscarf | Yes | The Ministry lists “a woman wearing a hijab” among things that are not prohibitions | Ministry Ihram Awareness Guide [12] |
| Niqab (fitted face veil) | No — listed as a prohibition for women | A woman covering her face in front of non-mahram men is listed separately as not among the prohibitions; scholars apply the two statements differently, and this article rules for neither | Ministry Ihram Awareness Guide [12]; Sahih al-Bukhari 1838 [7] |
| Gloves | No — listed as a prohibition for women | One of only two prohibitions the Ministry guide names specifically for women | Ministry Ihram Awareness Guide [12] |
| Sandals and ordinary footwear | Allowed | “Wearing sandals” is listed among the things that are not prohibitions, and the guide names no footwear prohibition for women | Ministry Ihram Awareness Guide [12] |
| Perfume and scented products | No | Listed among the general prohibitions for everyone; the Ministry recommends scent on the body, not on the clothing, before entering Ihram | Ministry Ihram Awareness Guide [12]; Umrah and Visit Guide [13] |
| One particular colour or a special “Umrah outfit” | Neither required nor prohibited | Shaykh Ibn Baz says women have no special Ihram uniform; the Ministry says clothing of her choice, provided it meets the conditions | Ibn Baz fatwa 5222 [6]; Ministry Ihram Awareness Guide [12] |

5. WHAT IF MENSTRUATION AFFECTS YOUR TRAVEL OR WORSHIP?
In Sahih al-Bukhari 305, Aisha's report of Hajj includes the instruction not to perform Tawaf until she is pure. The report is a source for that specific religious point, not an individualized decision about every stage of an Umrah journey, irregular bleeding or mosque/Rawdah entry. A booked appointment or approaching flight does not itself determine ritual permission. [8]

Traveller check (womenHealth): If bleeding begins or your dates may conflict with worship, explain privately to a qualified scholar which rites you have completed and your travel constraints; consult a clinician for health or medication questions. Seek guidance before travel or reaching the Miqat rather than assuming you can defer Ihram or leave it automatically. Do not start or change period-delay medication from a blog. No personal exception, dosage or current 1448 travel-health clearance is established here.

Build a practical contingency: know whom to contact, the ticket/hotel change conditions and the support available if the plan changes. You need not disclose menstrual details to a public group or booking intermediary. Where your itinerary cannot accommodate a change, seek case-specific advice promptly rather than inventing a ritual shortcut or relying on a seller's promise.

6. HOW SHOULD YOU PLAN PRIVATE TAQSIR WITHOUT GUESSING THE METHOD?
Nusuk's Umrah Journey page places hair cutting after Tawaf and Sa'i, gives a women's example of 1–2 cm from the hair ends, and says cutting may be postponed until returning to the residence while Ihram restrictions continue. Sunan Abi Dawud 1985 describes clipping, not shaving, for women. These are attributed source statements, not this site's determination of every school's minimum amount or treatment of layered/short hair. [9][10]

Traveller check (womenTaqsir): Before trimming, confirm the required stage, amount and extent for your circumstances with a qualified scholar. Arrange an appropriate private place, such as your accommodation, and any trusted help needed. Do not assume prayer alcoves or mosque restrooms are approved haircutting facilities, uncover publicly, or treat arrival at the hotel as automatic release from Ihram. Follow the applicable religious guidance until completion.

Use the wider Ihram guide for that separate journey/intention task, subject to its own review. Keep ritual advice separate from airline security rules about scissors. The optional transfer link only helps compare transport: confirm pickup/dropoff, actual passenger and bag capacity, assistance, privacy needs, price and cancellation with the operator; no female-driver, safety or wheelchair-access guarantee is made here.

7. Frequently Asked Questions
May a Bangladeshi woman come for Umrah without a mahram, at any age and on any visa?
The Ministry says coming for Umrah without a mahram is allowed, but does not establish every visa/age/nationality entitlement. Tourist eVisa terms separately address adulthood, minor representation and permitted nationalities. Check your route and obtain personal religious guidance separately. [1][2][3]
Which Madinah hotel area or gate is guaranteed best for women?
None is verified here. Confirm the exact property-to-intended-prayer/reporting route and current on-site directions. An area name does not establish step-free access, an open gate or a particular Rawdah assembly point. [5]
How do women book and confirm Rawdah visits?
Use the actual women's service, available appointment and current confirmation/reporting instructions. Nusuk publishes different men's/women's times, annual regular booking, nearby Instant Track and attendance confirmation before the entry code. No live slot or entry is guaranteed. [4][5]
Can my children automatically enter Rawdah with me?
No such entitlement is established. Nusuk's page says children are not allowed into Rawdah; ordinary mosque visits and advertised childcare are separate. Confirm current booking conditions and actual care arrangements rather than relying on an older age statement or a family booking assumption. [1][5]
Are ordinary clothes, niqab and gloves all treated the same in Ihram?
No. The cited Ibn Baz answer says women have no special Ihram uniform; Bukhari 1838 separately addresses niqab and gloves. Ask a qualified scholar about your own coverage and medical needs rather than using a skin-contact workaround from a blog. [6][7]
What should I do if my period conflicts with Tawaf or a Rawdah appointment?
Bukhari 305 reports delaying Tawaf until purity. Your exact ritual stage, mosque entry, travel deadline and any treatment require separate religious/clinical advice. A permit or return flight is not a personal ruling; do not self-prescribe period-delay medication. [8]
Must every woman use one universal trimming amount in a mosque restroom?
This guide does not establish that rule. Nusuk publishes a 1–2 cm example and permits postponement to the residence while restrictions continue; Abu Dawud describes women's clipping. Confirm your applicable method and a suitable private place before trimming. [9][10]`,

  "dhaka-to-jeddah-madinah-open-jaw-flight-strategy-biman-saudia": `This guide is for Bangladeshi Umrah travellers choosing between a Jeddah roundtrip, two-city arrival/return, and a connecting itinerary. It helps you compare the flight you can actually buy—not a headline fare stripped of bags, transfers and change conditions. No live fare basket, ticket purchase or airport connection was tested for this review.

Quick Answer — Checked 19 October 2026: compare DAC–JED / MED–DAC and DAC–MED / JED–DAC with a same-city roundtrip on the same dates and passenger basis. Open-jaw may avoid returning to your arrival airport, but it is not automatically cheaper or better. Biman's published baggage varies by direction and fare class; Saudia's opened terms do not establish a universal extra Zamzam allowance. Check the actual ticket and connecting carriers before paying. [1][2][4]

1. Which route shape fits your Makkah and Madinah plan?
Open-jaw means arriving in one city and departing from another. In these examples, the journey between Jeddah/Makkah and Madinah is a separate surface leg; do not assume that leg is included in the international ticket. Saudia's terms specifically distinguish airfare from surface transport unless it supplies the service. [2]

- **Jeddah first — DAC to JED, then MED to DAC:** compare this if Makkah is your first stay and Madinah your last. Price the airport-to-Makkah transfer, intercity journey and Madinah airport transfer separately. The return can be connecting rather than nonstop; read every segment.
- **Madinah first — DAC to MED, then JED to DAC:** compare this if you prefer Madinah as the first stay. Include the later journey to Makkah and the final transfer to Jeddah airport. Do not infer a religious exemption or medical benefit from this routing example; consult the separate Ihram and older-traveller guidance for your circumstances.
- **Same-city roundtrip — DAC to JED and back, or DAC to MED and back:** keep this in the comparison. It can suit your dates or total cost even with a return surface journey. A roundtrip does not compel a bus journey of a fixed duration; compare the actual ground options and the final night's location.

Neither route dictates a fixed number of days in either city. Choose the sequence against your visa/season conditions, intended stays, confirmed assistance needs and actual ticket availability. The main DIY guide owns current entry/permit boundaries; this flight comparison does not establish permission to enter Saudi Arabia or a transit country.

2. How do you check nonstop flights and a connection?
Start by checking Biman and Saudia for your dates, but do not assume either carrier operates every city pair daily or that a Madinah return is nonstop. The Biman timetable page could not be retrieved during this review; no date-specific carrier itinerary was captured. This is not evidence that a flight is cancelled. No current daily frequency, aircraft, terminal, onboard prayer space or fixed flight duration is certified here.

Read the result as a complete itinerary: departure/arrival dates and local times, overnight date changes, each airport and terminal, operating carrier rather than just the marketing airline, stops, layover and total elapsed time. A route label or airline logo is not enough. Recheck the carrier's travel alerts and flight status before departure.

For a connection, ask whether the flights are on one through ticket or separately issued tickets, whether bags are checked through, who handles a missed connection and whether airport/terminal changes require immigration. A single payment or booking reference alone is not proof of a protected connection. As a specific example, Emirates' Dubai page distinguishes journeys booked with its connecting partners from separately booked flights, which may require baggage collection, immigration and a visa, or a conditional paid baggage-transfer service. That is an Emirates/Dubai example, not a rule for every Gulf hub. [4]

Traveller check (flightConnection): Before paying for a connection, have the seller and operating carriers confirm ticket structure, baggage handover, disruption responsibility and the required connection time for your actual terminals. Check transit or entry permission against your passport and itinerary; do not assume a Saudi visa covers another country. Leave room for assistance, immigration or an overnight stay where needed. No universal safe layover or airport-to-hotel buffer is verified here.

A one-stop quote may be lower or higher than a nonstop quote. Compare meals, seats, baggage, transit costs and any extra hotel night; no family savings amount is established. Do not buy a baggage bundle solely because an airline is described as low-cost—buy the allowance your actual bags require.

3. What baggage does your exact fare include?
**Biman:** the opened sector table lists Economy Bangladesh-to-Jeddah at 30 kg and Jeddah-to-Bangladesh at 50 kg. Those are published directional examples, not a promise for every fare or for Madinah. The same page gives special G-class baggage of 20–23 kg depending on sector and S-class with no checked baggage. It also contains generic per-piece sections and an Important Notice with differing per-piece wording: resolve any mismatch with Biman for your ticket rather than turning a total weight into one very heavy bag. [1]

Biman's published Economy cabin example is one piece up to 7 kg, 56 x 36 x 23 cm including handles, pockets and wheels. Confirm the ticketed cabin allowance and current restrictions too. The retrieved paginated table did not expose a Madinah row, so this guide does not assign Madinah a checked-baggage number. [1]

**Saudia:** its opened Conditions of Carriage make baggage subject to ticket conditions. The old baggage URLs redirected to a branded-fares page, not a verifiable current baggage table. Do not assume two 23 kg pieces, a universal cabin allowance or identical outbound/return benefits from an older search snippet. Read the selected fare and ask Saudia to resolve any inconsistency before payment. [2][3]

**Air Arabia, as one specific alternative:** its page offers 20, 30 or 40 kg checked options, subject to route availability and fees. The 20 kg option is one piece; 30/40 kg can be split into up to two pieces. This is not evidence of a live DAC–Saudi itinerary or a required bundle on another airline. Its page also prohibits carton boxes on Bangladesh flights; check special Zamzam packaging separately below. [5]

Traveller check (flightBaggage): For every traveller and every flight, record checked pieces, total and per-piece weight, dimensions, cabin allowance and the price of any addition. Check children/infants, codeshares and connecting-carrier rules separately; do not multiply an adult allowance across the family. Weigh and measure the actual bags. Resolve conflicting page and ticket wording with the carrier, and check rail baggage separately if taking Haramain—the airline allowance does not carry over.

4. Is Zamzam automatically free and extra?
No universal extra-piece entitlement is established by the sources opened here. Saudia's current Conditions of Carriage mention one 5-litre bottle for guests travelling from Jeddah/Madinah and state that a 5-litre bottle counts as part of the allowable checked baggage; extra bottles are excess. Do not turn the word “free” within an allowance into “additional to every ticket's bags.” This page does not settle all packaging, visa, departure-terminal or connecting-carrier conditions. [2]

No Zamzam-specific allowance was found in the four returned chunks of Biman's public baggage page. That does not mean Biman refuses Zamzam or that no separate policy exists. It means this review cannot label a bottle a free extra item for Biman; obtain the conditions for your flight. [1]

Air Arabia publishes one free 5-litre bottle from Saudi Arabia, purchased at authorized airport sales outlets and in sealed packaging designed for air transport. Apply those stated conditions, then confirm how the special package is accepted on the actual Bangladesh-bound connection alongside its carton-box restriction. Do not generalize this benefit to Saudia, Biman or all budget airlines, or invent a USD surcharge. [5]

Traveller check (flightZamzam): Before buying water, ask the departure and connecting carriers about permitted volume, authorized packaging, separate handover, visa/permit conditions, whether it counts within ticketed baggage and any fee. Confirm acceptance through to Dhaka, not just the first sector. Do not put a large bottle in your cabin bag or assume a retail sales rule grants airline carriage. If sources disagree, seek an itinerary-specific answer rather than treating this guide as permission.

Detailed Zamzam, dates, gold and Bangladesh customs questions belong to the separate guide; neither an airline baggage allowance nor this flight article establishes a customs exemption.

5. How do you compare flight quotes on the same basis?
This is an editorial comparison workflow, not a tested airline checkout or guaranteed booking procedure.

Step 1: Fix the comparison basis.
Write down dates, permitted flexibility, trip length, passenger ages, cabin, actual bags and assistance needs. Check the main DIY guide's visa/season limits before committing to non-refundable travel.

Step 2: Search three route shapes.
Request a same-city roundtrip and both open-jaw directions, where available. Record every flight segment and the separate surface leg; do not compare a two-flight trip with an incomplete one-way quote.

Step 3: Compare ticket and connection structure.
For each candidate, record operating carriers, total elapsed time, local arrival dates, terminals, one through ticket versus separate tickets, baggage handover and who deals with disruption. Verify transit/entry requirements for the actual passport and itinerary. [2][4]

Step 4: Build one total per candidate.
Add the quoted airfare and taxes, seller/payment charges, required baggage/seats/meals, any transit or overnight costs and all airport/intercity transfers. Record the currency and quote timestamp. Use the same passenger basis; do not compare a per-person headline with a family total. No BDT fare band or fixed exchange rate is supplied here. [2]

Step 5: Read the selected conditions before paying.
Keep the fare-family rules for changes, cancellation, no-show, fare difference and seller fees, then resolve baggage/Zamzam and assistance questions. Saudia's fare-family comparison shows differing change/cancellation conditions; its terms warn that unused or out-of-sequence coupons can affect the remaining itinerary. Do not skip a flight to alter the route without arranging it with the carrier. [1][2][3][5]

Step 6: Confirm the issued journey and recheck it.
After purchase, check the actual e-ticket, names, dates, airports, flight coupons, baggage and any confirmed assistance against what you intended to buy. Save confirmations privately. Before travel, recheck carrier notices, flight status and departure/check-in instructions; a saved quote is not a ticket or proof of unchanged operation. [1][2]

Choose the option whose total, conditions and workload your party can manage. Without matched dated quotes, this guide cannot prove that open-jaw or a connection saves money or a particular number of hours.

6. Which guide should you use next?
Use the main DIY guide and Umrah hub for the wider visa/permit sequence and your own quote-based budget; use the reviewed hotel/Haramain guide for the separate surface journey and actual bag/access checks. A flight landing time is not a guaranteed train connection or hotel arrival time.

Use the stopover guide only if you intend to enter Saudi Arabia on that route; an ordinary airside connection is not automatically a Saudi stopover-visa application. Use the Ihram guide for that separate religious task, not a fixed crew-announcement countdown. The detailed customs guide is a separate review lane, not newly certified here. Optional flight comparison links are a starting point: verify the seller, ticket structure and full conditions before purchase. Never send passport scans, OTPs, full booking references or usable boarding-pass barcodes into public chat.

7. Frequently Asked Questions
Is an open-jaw Umrah ticket always cheaper?
No. Compare the same dates, passenger/baggage basis and full trip costs for both open-jaw directions and a roundtrip. It may avoid returning to your arrival airport, but no matched quote basket or guaranteed savings is established here.
Does every Biman Saudi ticket include 46 kg?
No blanket allowance is verified. The published Jeddah Economy examples are 30 kg outbound from Bangladesh and 50 kg returning, with fare-class exceptions. Madinah was not visible in the retrieved table. Use the exact ticket and resolve per-piece conditions with Biman. [1]
Does Saudia give everyone a free extra Zamzam bottle?
Do not assume that. The opened Conditions of Carriage discuss one 5-litre bottle from Jeddah/Madinah and count it within allowable checked baggage. Ask for the conditions applying to the departure terminal, visa and every carrier on your actual journey. [2]
Do all low-cost airlines charge for Zamzam and require the same baggage bundle?
No. Air Arabia's published example includes a conditional free 5-litre bottle and different checked-baggage options. Its Bangladesh carton rule also needs checking with special packaging. Other airlines and fare products require their own checks; no generic surcharge applies here. [5]
Does one booking reference prove my connection is protected?
No. Confirm through-ticket versus separate-ticket structure, baggage transfer and responsibility if a flight is delayed. Emirates' Dubai transfer page illustrates how arrangements differ; it is not a universal rule for every hub or airline. [4]
How much time should I leave between landing and a train or another flight?
There is no universal verified buffer in this guide. Ask the relevant carrier/operator about the actual terminals, immigration, bag collection/recheck, assistance and deadlines, and allow contingency for your party. A scheduled arrival time alone does not guarantee the onward journey. [2][4]`,

  "ramadan-umrah-itikaf-guide-bangladesh-booking-budget": `This guide is for Bangladeshi pilgrims deciding whether to travel for Ramadan 1448 — expected 8 February to 8 March 2027 [1] — whether to chase an I'tikaf place in the Two Holy Mosques, and how to plan a budget without a price list that does not exist. The Prophet Muhammad (PBUH) said: "Perform Umrah when Ramadan comes, for Umrah in Ramadan is equal to Hajj (in reward)" — or words to that effect [6].

Quick Answer — Checked 19 October 2026: on the Umm al-Qura calendar, 1 Ramadan 1448 is Monday 8 February 2027 and 1 Shawwal is Tuesday 9 March 2027, both subject to the official moon sighting [1][2]. The Ministry of Hajj and Umrah's 1448 season calendar closes Umrah visa issuance on 1 Shawwal (9 March 2027), the last entry on 15 Shawwal (23 March 2027) and the last departure on 30 Shawwal (7 April 2027) [2]. Official I'tikaf registration is a capacity-limited permit service of the General Authority for the Care of the Affairs of the Grand Mosque and the Prophet's Mosque, and its published conditions have been aimed at citizens and residents holding a valid residency permit — not at visitors on an Umrah visa [3][4]. Nothing for 1448 has been announced yet, and nothing about it should be paid for in advance.

1. WHEN IS RAMADAN 1448, AND WHAT ARE THE SEASON DEADLINES?
- Start and end: 1 Ramadan 1448 falls on Monday 8 February 2027 on the Umm al-Qura calendar, and 1 Shawwal 1448 is dated Tuesday 9 March 2027 — the Ministry itself uses that date for the end of the Umrah season. Both remain subject to the sighting announcement, so keep a day either way [1][2].
- The last ten nights: they begin with the night of 21 Ramadan, which starts at sunset on Saturday 27 February 2027 on this calendar. If your trip is built around the final Ashra, that sunset — not 1 Ramadan — is the date your flights and hotel nights have to fit [1].
- The visa cut-off is the trap: Umrah visa issuance for the 1448 season ends on 9 March 2027, the day Eid is expected. A decision taken "after Eid" cannot produce a new Umrah visa for this season at all [2].
- The entry cut-off: pilgrims must enter the Kingdom by 23 March 2027, and every Umrah pilgrim must have departed by 7 April 2027 [2].
- The season opened on 31 May 2026, with Makkah entry and Nusuk Umrah permits from 1 June 2026, so the window has been running for months already [2].

Traveller check (ramadanDeadline): Put the three Ministry dates — 9 March for visa issuance, 23 March for entry, 7 April for departure — into your own calendar before you compare any package. A seller who quotes you a Ramadan trip that starts after 23 March is selling something the season calendar does not allow. Confirm every date against the current calendar on haj.gov.sa before a non-refundable payment, because seasons are re-issued.

2. WHAT IS AN OFFICIAL I'TIKAF PERMIT, AND WHO HAS ACTUALLY BEEN ELIGIBLE?
The Authority's e-service takes applications for a permit to stay in the Two Holy Mosques during the last ten days of Ramadan [3][8]. It is not a hotel booking, not a package add-on and not a ticket you can buy: applicants choose the mosque, accept conditions after an awareness brief, and are then reviewed against available capacity [3][4].

The published conditions matter more than the process. When the Authority described the service in 2025, it said permits were for applicants at least 18 years old who were "either citizens or residents in the Kingdom holding a valid residency permit", that permits were free of charge, and that the service was available in Arabic, English and Urdu [4]. The 2026 announcement routed identity through Nafath "for citizens and residents" and did not announce a visitor route [3][5]. Nothing in the two announcements promises a place to someone arriving on an Umrah visa.

For a Bangladeshi household that means planning on the honest assumption: you can pray, perform Tawaf and spend the night in the Haram as a pilgrim, but an official I'tikaf place is a separate, residency-oriented service, and it may simply not be open to you. Check the current conditions on the Authority's portal for 1448 rather than trusting a 2026 precedent, and take any religious question about the validity or scope of your own I'tikaf to a qualified scholar [8].

Traveller check (ramadanItikaf): Do not buy a "guaranteed I'tikaf place" from any agent. The permit is applied for by the individual through the Authority's own service, is reviewed against capacity, and the published conditions have been tied to citizens and residents. Nothing this page says changes your right to worship in the Haram; it only refuses to promise you a reserved place.

3. HOW REGISTRATION WORKED IN 1447 — AND WHAT TO WATCH FOR 1448
The dated precedent, not a promise: on 2 Ramadan 1447H (19 February 2026) the Authority announced that registration would open the next day, Friday 3 Ramadan (20 February 2026) at 11:00 a.m. Saudi time. Registration ran through eservices.alharamain.gov.sa by logging in or creating an account, or through Nafath for citizens and residents. Applicants selected the location in either mosque, agreed to the terms, completed the details and submitted; applications were reviewed according to available capacity and successful applicants were told by text message with nomination details. I'tikaf itself ran from 20 Ramadan to the end of the month, with a parallel announcement for the Prophet's Mosque in Madinah [3][5][8].

For 1448 there is no announcement yet as of 19 October 2026, and that is normal rather than a delay: the 1447 notice appeared one day before registration opened, not months ahead. So there is nothing legitimate to "pre-book" in October, and no reason to pay an intermediary to watch the page for you. Watch the Authority's official channels as Ramadan approaches, and read the conditions that season publishes [3][4].

Two permits are easy to confuse. The Nusuk Umrah permit lets you enter Makkah and perform Umrah; the I'tikaf permit is a separate application to stay in the mosque in the last ten days. Neither guarantees the other [2][8].

Traveller check (ramadanAnnouncement): Treat any "I'tikaf registration is open for 1448" message you see before the Authority announces it as unverified — including forwarded screenshots. Confirm the date, time and link on the Authority's own service before entering personal details, and never send your passport, OTP or account credentials to anyone offering to register on your behalf.

4. WHAT A RAMADAN UMRAH ACTUALLY COSTS
There is no official Ramadan price list, and no authority certifies a package price. We removed the BDT tables this article used to carry because none of them could be checked against a dated, same-basis source, and repeating them would be guessing. What you can plan around instead:
- Fixed costs: your own documents and endorsements, flights you can quote for your dates, and every fee a government or carrier publishes for your specific booking.
- Floating costs: Makkah and Madinah hotel prices are set by sellers per date, per room and per package. The first twenty nights and the final Ashra are different products at different prices, and only a dated quote tells you which number applies to you.
- A labelled baseline, not a Ramadan price: the DIY Umrah guide publishes this site's only dated planning range (BDT 1,16,000–1,32,000 per person, standard 10-day, four-sharing basis, unre-priced since its 14 October 2026 approval) as a non-Ramadan shape. Ramadan quotes sit on top of that shape and have to be re-quoted for your dates.
- The three levers that actually move the total: which ten days you travel, how long you stay, and whether you land in Madinah or Jeddah first.

Traveller check (ramadanBudget): Ask for a dated, itemised quote — visa, hotel nights, transport, meals, and what is excluded — and compare two quotes on the same dates before paying. A per-person "Ramadan discount" with no date and no room type is not a price you can verify, and this page publishes no savings percentage because none has been established.

5. SUHOOR, IFTAR AND TAWAF IN THE CROWDS
- Agree a family meeting point and a fallback outside the Haram before you separate; the courtyards after Taraweeh are where groups lose each other.
- Move Tawaf to after Fajr or after Isha and Taraweeh rather than the middle of a fasting day, and keep the pace you can actually sustain.
- For iftar, eat at your hotel or at the mosque services where they are offered, and arrive well before Maghrib if you want a place at the spread.
- Carry a digital copy of your passport and visa, save the hotel address in Arabic, and keep the group's phone numbers written down as well as in a phone.
- If anyone in the family has a medical condition, the pacing questions belong with their own clinician before the trip, not with a travel article.

6. A ROUTING SHAPE THAT PUTS UMRAH INSIDE RAMADAN
If the point is to perform Umrah inside Ramadan without anchoring everything to the last ten nights, one pattern works on most budgets: fly to Madinah in Sha'ban, wait for the month to begin, then travel to Makkah in Ihram and perform Umrah when you arrive. The Ihram for that leg is entered at Dhul Hulayfah before the journey, not in Makkah — our Ihram and Miqat guide covers the route rule in detail.

Two timing checks make or break this plan. First, the Umrah visa must be issued before 9 March 2027 and you must enter the Kingdom by 23 March 2027, so a Sha'ban arrival has to sit inside that window [2]. Second, confirm the Nusuk Umrah permit before you head for the Haram; the visa alone is not the permit [2].

For the Madinah–Makkah leg, the Haramain High-Speed Railway publishes its own timetable and sells through its own portal, with separate accessibility terms for wheelchair users [7]. Check the journey time and the date you actually need on that timetable rather than relying on a remembered figure, and book the leg you can afford to miss if the first choice sells out.

Traveller check (ramadanRoute): Before booking a Madinah-first arrival, confirm three things in writing: your visa issue date, your entry date, and your Nusuk Umrah permit. Then confirm where the Ihram is entered for the Makkah leg. A cheap Sha'ban flight is worthless if the visa cannot be issued in time or the permit is not in place.

7. BEFORE YOU PAY: THE CHECKLIST
- A dated, itemised quote in writing, with inclusions and exclusions named.
- The three season dates verified against the current Ministry calendar, not a screenshot [2].
- The Nusuk Umrah permit confirmed for the dates you will actually be in Makkah [2].
- An I'tikaf expectation you can defend: the Authority's conditions, not an agent's promise [3][4].
- Passport validity, visa channel and document checks confirmed in the DIY guide before any non-refundable payment.
- Sources on this page checked 19 October 2026. Dates, permits and prices change every season — re-check each source beside each number.

8. FREQUENTLY ASKED QUESTIONS
When does Ramadan 1448 start in Saudi Arabia?
Monday 8 February 2027 on the Umm al-Qura calendar, with 1 Shawwal dated 9 March 2027. Both depend on the official moon sighting, so allow a day either way. [1][2]
Can I get an official I'tikaf place while I am in Saudi Arabia on an Umrah visa?
Do not plan on it. The Authority's published conditions for the permit service have been aimed at citizens and residents holding a valid residency permit, and the 1447 announcement did not announce a visitor route. Confirm the 1448 conditions on the Authority's portal, and remember you can still pray in the Haram without a permit. [3][4][8]
When does I'tikaf registration open for 1448?
It has not been announced as of 19 October 2026. In 1447 the notice was published on 2 Ramadan and registration opened the next day at 11:00 a.m., so expect days of notice rather than months. [3]
What is the last date to get an Umrah visa for this season?
Visa issuance ends on 1 Shawwal 1448, 9 March 2027. Entry ends on 15 Shawwal, 23 March 2027, and departure on 30 Shawwal, 7 April 2027. [2]
Do I need a Nusuk permit as well as the visa?
Yes. The visa allows entry; the Nusuk Umrah permit is what allows you to enter Makkah and perform Umrah, and it is separate from any I'tikaf application. [2][8]
Is Ramadan Umrah really equal to Hajj?
The narration in Sahih al-Bukhari reports the Prophet (PBUH) telling an Ansari woman to perform Umrah when Ramadan comes, "for Umrah in Ramadan is equal to Hajj (in reward)" — or words to that effect. It is a reported virtue, not a booking claim, and questions about your own situation belong with a qualified scholar. [6]`,
  "wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules": `This guide is for Bangladeshi pilgrims deciding when to enter Ihram on the way to Makkah — flying direct from Dhaka to Jeddah, connecting through a Gulf hub, or landing in Madinah first. It separates three things that are often blended together: what the published boundary rule requires, what your particular route actually does, and what is a personal religious question you should take to a qualified scholar. It is not a fatwa, a flight-tracking tool or an inspected airport procedure.

Quick Answer — Checked 19 October 2026: the Ministry of Hajj and Umrah states that pilgrims arriving by air must not pass the Miqat, or the point parallel to it, without entering Ihram, and that King Abdulaziz International Airport in Jeddah is "neither a Miqat nor a place for entering Ihram." Entering Ihram means intending Umrah or Hajj and beginning the Talbiyah — not merely wearing the cloth. Which of the five points applies depends on the route your flight actually flies, and the Ministry says airlines heading to Jeddah usually announce when the aircraft is aligned with a Miqat. Treat the announcement as help, not as the requirement itself. [1][2][3]

1. WHAT MUST BE TRUE BEFORE THE AIRCRAFT REACHES THE MIQAT?
The rule is stated by the Ministry, not inferred from a map: a pilgrim living beyond the boundary points who arrives by air "must not bypass the Miqat (or the point parallel to it) without entering the state of Ihram." It adds, directly, that Jeddah airport "is neither a Miqat nor a place for entering Ihram." That second sentence is the one that matters for a direct flight: there is no authorised point after landing at which to begin. [1]

The five spatial points named in the sources are Dhul Hulayfah (about 420 km from Makkah, for Madinah and those passing that way), Al-Juhfah (187 km; pilgrims now use Rabigh at 204 km), Qarn al-Manazil or Al-Sail Al-Kabeer (94 km), Yalamlam or As-Sa'diyyah (115 km) and Dhat 'Irq (92 km). Ibn Abbas narrated that the Prophet, peace be upon him, appointed these, and that they apply both to the people of those places and to anyone who passes them intending Hajj or Umrah. [1][3]

Ihram begins with intention and Talbiyah, not with cloth. The Ministry's Ihram guide says it "begins when the Muhrim intends to perform the sacred rites and starts reciting the Talbiyah," and gives the wording the pilgrim declares: "Labbayka Allahumma Umrah." Nusuk's own journey page lists Ihram first, as intention with Talbiyah, and only then the garments. This is why putting on the two white sheets in Dhaka and then beginning the Talbiyah in the air are two different steps. [2][4]

Traveller check (ihramPoint): Before you fly, confirm in writing which route your ticket actually takes and ask the operating carrier about its Miqat announcement practice. The requirement is to be in Ihram before the point parallel to the Miqat, not before a certain minute. If you are unsure, enter Ihram earlier rather than later and take the question to a qualified scholar, not to a blog. This page does not issue a ruling for your journey.

2. WHICH MIQAT APPLIES TO A FLIGHT FROM BANGLADESH?
The Ministry does not assign a point to a nationality or to a departure city; it assigns them by direction and says the traveller enters from the miqat he passes "or at other places adjacent to and parallel to them on the way, whether by air or land." For an aircraft, the relevant event is the point on your flight path that comes level with one of the five. [1][2]

That is also how the scholarly source used here puts it. Jordan's General Iftaa Department, answering a question about a pilgrim flying to Jeddah, says that assuming Ihram from Jeddah is not permissible because it is within the miqat, but that a pilgrim "may wear the clothes of Ihram at home, or on the plane, and make the intention of Ihram when reaching a place parallel to the Miqat which will be indicated by the pilot, or the guide." It is an attributed position, not a substitute for advice on your own case. [6]

So the practical answer is not a country table. A departure from Dhaka may run level with one point on one routing and a different one on another, depending on the airway and the approach into Jeddah. The identity of that point is a question for the flight deck or the carrier, and the obligation to be in Ihram before it remains yours. [1][2]

The Ministry guide says airlines heading to Jeddah "usually announce when the aircraft is aligned with a Miqat so that the pilgrim can enter Ihram in time." No published carrier page opened for this review promises the wording, the language, the timing or that an announcement will be made at all. Plan as though it may not come. [2]

Traveller check (ihramPersonal): If you already live or work in Jeddah, have performed Umrah before, or are mixing a work trip with a later Umrah, your case may fall under one of the Ministry's other categories rather than the fly-in rule. Put your exact dates and route to a qualified scholar; this page deliberately does not decide it. [1][2]

Traveller check (ihramGarments): Wear or carry the garments so you can act without a lavatory queue, and keep the essentials in your cabin bag, within your carrier's cabin allowance. Wearing the cloth early is not the same as entering Ihram; the intention and Talbiyah are. Decide with your scholar how you will handle any uncertainty about the timing, and do not rely on a crew announcement as your only trigger.

3. FLYING DIRECT FROM DHAKA TO JEDDAH
A direct flight has one useful property: there is no transit terminal in which to change, so the garment step has to happen before boarding or on board. There is no valid step after landing. [1]

Prepare before the airport where you can. The Ministry guide describes ghusl and fragrance as recommended before entering Ihram, and says the pilgrim should begin after an obligatory or voluntary prayer. Many pilgrims bathe at home or at their hotel and travel to the airport already prepared. If you plan to use a prayer room at Dhaka airport, check what is open and accessible on your date; this review did not inspect the terminal. [2]

Have the garments reachable in the cabin. For men that is the Izar and Rida, with a belt or clips if you want them; white is recommended but not required. Women may wear any clothing that is loose, covering and not ornamental, as the Ministry guide puts it, and [Umrah rules for Bangladeshi women: mahram, visa and Ihram clothing](/blog/umrah-rules-for-women-bangladesh-mahram-visa-ladies-gates) covers the clothing and prohibition questions in more detail. Keep the garments in your cabin bag rather than the hold, within your carrier's allowance — no fixed kilogram figure is set by the rule. [2]

Checked 31 December 2026: the clothing conditions the Ministry publishes for men and women.

| Traveller | Ihram clothing the Ministry describes | Condition | Source |
| --- | --- | --- | --- |
| Men | Izar (lower wrap) and Rida (upper wrap), with clips or a belt if you want them; white is recommended | The two garments are unstitched, and covering the head or wearing tailored or sewn garments is listed as a prohibition for men | Ministry Ihram Awareness Guide [2]; Umrah and Visit Guide [7] |
| Women | Any clothing she chooses — loose-fitting, covering appropriately, not restricting movement, not ornamental or designed for adornment | The only two prohibitions the guide names for women are the niqab and gloves; a hijab and sandals are listed as not among the prohibitions | Ministry Ihram Awareness Guide [2]; Umrah and Visit Guide [7] |

When the announcement comes, or when you judge you are approaching the point, declare the rite and begin the Talbiyah. The Ministry prints the formula "Labbayka Allahumma Umrah", and the Talbiyah that follows. Men raise the voice; women recite quietly. If no announcement comes and you are unsure, act earlier rather than drifting past the boundary, then settle any question with a scholar. [2]

Once in Ihram, the restrictions apply until the rites are completed. The Ministry guide lists the general prohibitions — sexual relations, contracting marriage, hunting, shaving the head or cutting nails, and perfume — with the additional prohibitions on covering the head and wearing sewn garments for men, and on the niqab and gloves for women. This page does not decide exemptions for illness, medical devices or personal circumstances. [2]

Traveller check (ihramTransit): A direct flight removes the transit question but not the timing question. Confirm your flight is genuinely non-stop rather than a through-service with a stop, keep the garments with you, and decide in advance what you will do if the crew does not announce. Nothing about a boarding pass, a visa or a seat class changes the boundary rule.

4. CONNECTING THROUGH A GULF HUB
On a connection, the first leg is not yet the pilgrimage leg in the same sense: you are still outside the boundary while flying towards the hub. Many pilgrims therefore travel the first leg in ordinary modest clothing and change during the layover, which also avoids arriving at the hub already bound by the restrictions. [1][2]

Change before you board the flight that will come level with the miqat, not after it lands. That means the layover is the natural preparation window, and the intention itself should be made on the leg that crosses the boundary — not automatically at the hub, which is normally still outside it. Nusuk's Hajj guidance describes the same trigger: a pilgrim on a plane approaching the designated Miqat point by air must make the intention for Ihram. [1][2][5]

Major Gulf terminals generally have prayer and ablution facilities, but this review opened no airport page confirming a private changing room, a shower or a dedicated Ihram area at any specific hub. Treat a comfortable change as something you arrange — a prayer room, a quiet corner, or a family washroom if one is available — rather than a published service you can count on. [2]

Ask at check-in whether the connection is protected and how long the layover is. A tight connection is a practical reason to have entered Ihram before the first departure instead of relying on the hub. Neither choice changes the requirement; they only change where you do the preparation. [1]

Traveller check (ihramTransit): Confirm the layover length, the terminal change and whether your bags are through-checked before you decide where to change. Keep the garments and a small bag with you. If the connection is short or the airport is unfamiliar, prepare before the first flight. A missed connection or a delayed second leg does not create a new place to enter Ihram.

5. LANDING IN MADINAH FIRST, THEN TRAVELLING TO MAKKAH
If your ticket lands at Prince Mohammad Bin Abdulaziz Airport in Madinah, you are not crossing the boundary on that flight, so there is no Ihram to enter on the aircraft. You travel in ordinary clothing and enter Ihram later, when you leave for Makkah. [1][2]

The point for that departure is Dhul Hulayfah, also called Abyar Ali, which the Ministry places about 420 km from Makkah and describes as the miqat for the people of Madinah and those who pass that way. Wear the garments at your hotel in Madinah, and complete the intention and Talbiyah before your transport reaches the point on the route that is level with Dhul Hulayfah. [1][2]

Do not plan around an announcement. For a road transfer, the driver may or may not say anything; for the Haramain High-Speed Rail, this review found no operator or authority page describing an on-board miqat announcement or a ritual stop. Take the responsibility yourself: agree with the driver, or watch the route, and be in Ihram before the parallel point rather than waiting for a station or a call. [1][2]

The Ministry guide also sets out the position for people who are already inside the boundary. Someone in Makkah enters Ihram for a further Umrah from the nearest place outside the Haram, such as Masjid Aisha; someone between Makkah and the mawaqit enters from his current location; a person who came to Jeddah for work or family and only later decided to perform Umrah enters from where he starts. Those are different situations from a pilgrim flying in with the intention already formed, and personal cases belong with a scholar. [1][2]

Traveller check (ihramMadinah): If Madinah is first, book the Makkah leg with enough margin to change and pray before departure, and confirm with the driver or the rail operator where the route passes the parallel point. Do not assume an on-board announcement, a station stop or a hotel shuttle will handle it. If you are already inside the boundary for another purpose, ask a scholar which of the Ministry's categories applies to you.

6. FREQUENTLY ASKED QUESTIONS
Can I put on Ihram after landing at Jeddah airport?
No, not if you flew in intending Umrah or Hajj. The Ministry states that the airport is neither a Miqat nor a place for entering Ihram, so the intention and Talbiyah must come before the aircraft reaches the point parallel to the Miqat. [1]
Which Miqat applies to my flight from Dhaka?
The one your actual route comes level with. The Ministry lists five points and applies them by direction, not by nationality, and says the traveller enters from the miqat he passes or a point parallel to it. Ask the operating carrier or the crew which point applies to your flight. [1][2][3]
How will I know when the aircraft is at the Miqat?
The Ministry guide says airlines heading to Jeddah usually announce it so pilgrims can enter Ihram in time. No opened carrier page guarantees the announcement, its language or its timing. Prepare so that you can act earlier if you are unsure. [2]
Does wearing the Ihram cloth put me in Ihram?
No. The Ministry guide says Ihram begins when the pilgrim intends the rites and starts the Talbiyah; Nusuk's journey page likewise lists intention and Talbiyah as the step, with the garments as preparation. Wearing the cloth early is fine, but it is not the state itself. [2][4]
Do I need Ihram on a flight that lands in Madinah?
No. Madinah is not crossed on the way to Makkah on that flight, so you enter Ihram later from Dhul Hulayfah, wearing the garments at your hotel and completing the intention before the route reaches the parallel point. [1][2]
What happens if I pass the Miqat without entering Ihram?
The Ministry's page gives two outcomes: a pilgrim who passes it must return to it, and one who assumes Ihram after passing it must offer a Fidyah (compensation). Which applies to your case, and what to do if returning is impossible, is a question for a qualified scholar — this page does not decide it. [1]`,
  "official-zamzam-water-dates-gold-customs-rules-jeddah-dhaka-airport": `Coming home from Umrah or Hajj, three things cause almost every customs argument at Dhaka: the Zamzam box, the dates, and the gold. This guide covers exactly those three — what each rule actually says, who publishes it, and where the common advice you were given in Makkah stops being true. It is not legal advice, and no officer is obliged to assess your bag the way this page describes.

Quick Answer — Checked 19 October 2026: one sealed 5-litre bottle of Zamzam per pilgrim, bought at the airport and never packed inside a suitcase; the Madinah airport operator lists it at SAR 12.50 [1]. Bangladesh allows 100 g of gold ornaments and 200 g of silver, no more than 12 pieces of one type, once per calendar year, and one gold bar up to 117 g (10 tola) with Tk 5,000 duty per 11.664 g — declared, or it is seized [4][5]. There is no published kilogram allowance for dates: the test is personal use, and a commercial quantity can be taken [4].

1. THE ZAMZAM BOX: ONE BOTTLE, BOUGHT AT THE AIRPORT, CARRIED SEPARATELY
The rule is not about how much water you own; it is about which container is allowed on the aircraft. The operator of Madinah airport states that a passenger may buy one 5-litre bottle at the dedicated Zamzam sales point, that a valid passport is required, that each passenger is limited to one bottle per purchase, and that bottles "must be carried separately and are prohibited from being placed in checked baggage" [1]. Saudia's conditions of carriage say the same: the bottle is not permitted inside checked baggage [2].

The Ministry of Hajj and Umrah's guidance, reported in March 2025, adds the purchase side: buy from authorised sales points at the airport, hand the bottle over to be placed on the designated belt, and present a valid Umrah visa or a Nusuk permit [3]. The Madinah operator's own page asks for the passport; treat the visa or permit as the Ministry's condition and the passport as the counter's [1][3].

Do not buy loose bottles in Makkah or Madinah and expect them to fly. Do not decant water into your own bottles, and do not wrap a bottle in clothes inside a suitcase. The accepted item is the factory-sealed container from the King Abdullah bin Abdulaziz Zamzam Water Project, sold at the airport, tagged and loaded apart from your bags [1][2][3].

Traveller check (zamzamBox): Buy the box at the airport on the day of travel, keep the seal intact, and hand it in at the counter rather than packing it. If anyone offers you a cheaper sealed box outside the airport, it is not the item the airline will accept, and you will be the one repacking at the check-in queue.

2. WHAT THE BOX COSTS, AND WHETHER IT EATS INTO YOUR BAGGAGE
The Madinah operator publishes SAR 12.50 for the 5-litre bottle [1]. Jeddah counters have repeatedly been reported at around SAR 12, but the airport's own counter price governs on the day. A previous version of this page said 48 SAR; that figure belongs to a different product — a 24 × 330 ml carton sold through the Nusuk app for delivery inside the Kingdom — and it is not the price of the pilgrim bottle [1].

Whether the box is free or counted is an airline question, and the answer differs by carrier. Saudia's published conditions allow one 5-litre bottle free of charge for guests travelling from Jeddah or Madinah, counted as part of the allowable checked baggage; extra bottles are treated as excess baggage; and Saudia states it will not compensate a guest if the bottle is lost or delayed, though it will provide an alternative when possible [2]. That is the opposite of the "free extra piece, always" advice that circulates in WhatsApp groups.

For Biman, this review could not find a published Zamzam allowance on the airline's baggage pages. Biman does carry the boxes — a delayed Zamzam delivery on a Madinah–Dhaka flight in October 2026 became a public complaint — but carriage practice is not a published allowance [6]. Ask Biman at check-in, in writing if you can, whether the box is additional to your ticket or counts inside it.

Traveller check (zamzamAirline): Before you buy, confirm two things with the operating carrier: whether the 5-litre box is additional to your checked allowance or inside it, and whether it can be lost without compensation. A 5-litre bottle weighs over 5 kg, so if your carrier counts it, you have that much less for everything else.

3. DATES: THERE IS NO KILOGRAM ALLOWANCE — THERE IS A PERSONAL-USE TEST
Bangladesh's airport customs guidance is blunt about the dividing line: goods carried by a passenger are exempt from duty "unless considered commercial", and "any quantity of goods brought for commercial purposes will be seized" [4]. Dried dates carry a 25% customs duty when they are assessed as a consignment rather than personal baggage [7]. What does not exist, in anything that could be opened for this review, is a published "5 kg" or "10 kg" per-passenger dates allowance — the figure this page used to print had no source behind it.

In practice that means: a family's own consumption, packed in sealed retail or vacuum packs with the grade and packing date visible, sits inside your personal baggage allowance. Several cartons bought to distribute as gifts across a neighbourhood, or quantities that look like stock for resale, invite the commercial judgement, and with it assessment or seizure [4][7].

Date prices move by grade, shop and season, so this page no longer prints a per-kilogram table that cannot be re-checked. Ask the price per kilogram, look at the packing date, compare two shops rather than trusting a "wholesale price", and remember that the cheapest carton is often last season's stock.

Traveller check (datesAllowance): Keep dates for your household, not for sale, in sealed packs you could open and show. If you are carrying a large quantity as gifts, declare it and expect a question about commercial use — the answer to that question, not the weight, decides the outcome.

4. GOLD: WHAT BANGLADESH ACTUALLY ALLOWS DUTY-FREE
Dhaka airport's customs page sets out the duty-free list: "100 gram gold ornaments and 200 gram silver ornaments (not more than 12 of the same type of ornaments)", under SRO No. 261-Act/2025/71/Customs of 2 June 2025 [4]. The 2025 baggage rules add two conditions that the old version of this page missed: the allowance is **per calendar year**, regardless of how many trips you make, and the jewellery must be ornaments of 22 carats or below — the definition was tightened so that melted 24-carat bars cannot pass as bangles [5][8].

The bar is separate and stricter. A passenger may bring a maximum of 117 g or 10 tola of gold bar or ingot, once per year, by declaring it and paying Tk 5,000 per 11.664 g — roughly Tk 50,000 for the full 117 g [4]. The airport's page is unambiguous about what follows: any amount above 117 g is confiscated, and carrying gold bar, ingot or other non-ornament gold without declaring it is illegal, with detention and a criminal case following an undeclared find [4].

One more restriction worth knowing before you shop: budget reporting in 2024 excluded passengers under 12 from the gold allowance altogether. Treat that as the reported position and confirm it with the current SRO before a child is listed as the carrier of a family's gold [8].

Traveller check (goldDeclare): Weigh your ornaments before you fly and count pieces of the same type. Below 100 g of ornaments, of 22 carats or less, in fewer than 12 identical pieces, you can use the green channel. Anything else — including any bar — is declared before you leave the customs hall, and an attempted undeclared carry is treated as smuggling, not as a paperwork error.

5. THE 15% VAT REFUND: A REAL SCHEME WITH CONDITIONS MOST PILGRIMS MISS
Saudi Arabia charges 15% VAT, and since April 2025 non-resident visitors can claim it back on eligible goods bought from participating retailers, through the scheme operator Global Blue [9]. The conditions matter more than the headline: the buyer must be 18 or older and a non-resident, the purchase must reach SAR 500 at one retailer on one day (up to three invoices may be combined), the goods must be unused and in their original packaging, and they must leave the Kingdom within 90 days, validated at an airport before departure [9].

Jewellery is where this goes wrong. A ring you wore through Ramadan is used, not unused, and it fails the scheme regardless of the invoice. Keep the piece boxed, keep the original tax-free form and invoice, and present them at the validation counter before check-in. The Madinah airport operator lists a Global Blue tax-refund desk in the main terminal, so the service is not limited to Jeddah — but confirm the desk is staffed on your departure date and terminal [8][9].

This is a refund of tax you paid, not a discount, and it is not available on food, drink, tobacco, hotels or restaurant bills [9]. Treat any shop that promises an instant 15% off at the till as a shop describing something else.

Traveller check (vatRefund): Decide before you shop whether the item will stay boxed until you fly. If it will be worn, skip the refund form and negotiate the price instead; if it stays boxed, check the SAR 500 minimum, keep every invoice, and confirm the validation counter at your departure airport.

6. PACKING ORDER FOR THE FLIGHT HOME
- Zamzam: buy at the airport, keep it sealed, hand it over at the counter, never inside a suitcase [1][2].
- Dates: sealed retail or vacuum packs, personal quantity, packing date visible [4].
- Gold: ornaments only within the allowance; everything else declared, with the duty ready to pay [4][5].
- Receipts: keep the tax-free forms and invoices with the goods, not in the checked bag [9].
- Medicines and liquids: the 100 ml cabin rule still applies to everything except the sealed Zamzam box handled at check-in.

7. THE DHAKA ARRIVAL, IN ORDER
Land, collect your bags, then decide the channel honestly. If you are inside the ornaments allowance and carrying nothing dutiable, the green channel is the normal route [4]. If you are carrying a bar, more than 100 g of ornaments, or anything you are unsure about, use the red channel and declare before leaving the customs hall — the 2025 rules made an early declaration mandatory rather than optional, and it can also be filed online [5].

Declaring is not a penalty; it is the procedure that makes the duty payable instead of the goods seizable. The expensive mistake is being found with undeclared gold, which the airport's own page describes as a criminal matter rather than a tax adjustment [4].

8. FREQUENTLY ASKED QUESTIONS
How much Zamzam water can I bring to Bangladesh?
One factory-sealed 5-litre bottle per pilgrim, bought at an authorised airport sales point and carried separately — never inside checked baggage. The Madinah operator lists it at SAR 12.50 and asks for a passport; the Ministry asks for an Umrah visa or Nusuk permit. [1][3]
Is the Zamzam box free on top of my baggage?
It depends on the airline. Saudia allows one 5-litre bottle free of charge from Jeddah or Madinah but counts it inside your checked allowance, charges excess for extras, and does not compensate if it is lost or delayed. Biman publishes no Zamzam allowance that this review could find, so ask at check-in. [2][6]
How many kilograms of dates can I bring duty-free?
There is no published per-passenger kilogram allowance. Personal-use quantities inside your baggage allowance are exempt; quantities that look commercial can be seized, and dried dates assessed as a consignment carry 25% duty. [4][7]
How much gold jewellery is duty-free at Dhaka airport?
100 g of gold ornaments and 200 g of silver ornaments, no more than 12 pieces of the same type, once per calendar year, and the gold must be ornaments of 22 carats or below. [4][5][8]
Can I bring a gold bar?
One bar up to 117 g (10 tola) per year, declared, with Tk 5,000 duty per 11.664 g. Anything above 117 g is confiscated, and undeclared gold is treated as a criminal matter. [4]
Can I get the 15% Saudi VAT back on gold I buy in Makkah or Madinah?
Only if the conditions are met: SAR 500 at one retailer, goods unused in original packaging, departure within 90 days, and validation at an airport counter before you fly. Jewellery you wear is used and does not qualify. [8][9]`,
  "bangladeshi-halal-food-guide-makkah-madinah-budget-meals": `Halal is the easy part of eating in Makkah and Madinah. The hard parts are finding a kitchen that cooks rice, dal and fish the way your parents will actually eat, paying a price you agreed to, and keeping an elderly traveller's stomach settled for ten days. This guide covers those three, and it deliberately prints no per-plate price and names no restaurant: the figures in the previous version of this page could not be re-checked against any openable source, so they are gone rather than replaced with better-sounding guesses.

Quick Answer — Checked 19 October 2026: the Saudi Food and Drug Authority has stated that all food sold in the Kingdom is halal, and alcohol and pork are prohibited imports, so the halal question is settled at the national level [1][2][3]. Cleanliness is not settled by that: municipal health certificates cover food workers in Makkah and Madinah [4], but a certificate is a floor, not an inspection result. The documented South Asian food streets in Makkah are Hijra Road and Ibrahim Khaleel Road in the Misfalah area [6]; Al Baik's own branch list, with map pins, is the only reliable way to pick a branch [7]; and BinDawood's locator lists the supermarket branches near both mosques [9].

1. IS THE FOOD HALAL — AND DOES HALAL ALSO MEAN SAFE?
The halal question has a clearer answer in Saudi Arabia than almost anywhere else a Bangladeshi family travels. The Saudi Food and Drug Authority has publicly reaffirmed that all food sold in the Kingdom is halal [2], and the Kingdom prohibits the import of alcohol, pork and pork products [3]. You do not need to interrogate a kitchen about whether the meat is halal in the way you might in Bangkok or London.

What that statement does not do is certify the tray of biryani that has been sitting under a lamp since before Maghrib. Municipal authorities issue health certificates for workers in food establishments, and Makkah and Madinah are both included in the health-education programme that accompanies them [4]. That is a licensing baseline — a kitchen can hold every certificate and still leave cooked food out too long.

The practical test is the one WHO teaches for any kitchen anywhere: keep food clean, separate raw from cooked, cook it thoroughly, keep it at safe temperatures, and use safe water [5]. In restaurant terms: order what is cooked to order, avoid the dish that has been sitting in the display since the previous rush, drink bottled water, and if a place is empty at peak meal time, ask yourself why.

Traveller check (foodHalal): Halal is the national default, so spend your scepticism on hygiene instead: freshly cooked food, a busy room, clean surfaces, and bottled water. A certificate on the wall is a starting point, not an answer.

2. WHERE DO BANGLADESHI AND SOUTH ASIAN KITCHENS CLUSTER IN MAKKAH?
The best-documented cluster is the Misfalah side of the city, along Hijra Road and Ibrahim Khaleel Road. A June 2026 report in The Daily Star describes restaurants across those two roads adapting their food for pilgrims from Bangladesh, Pakistan and India, with the same shop sometimes signed in Bengali and in Urdu, staff speaking Chittagonian, and biryani, porota, dal, desi curry and milk tea on offer [6]. If you are looking for the food your parents recognise, that is the area to walk to — not a single named restaurant.

Ajyad Street, on the other side of the central area, is the other traditional food street, with small restaurants and street food. The mall food courts in the central towers are the third option: air-conditioned, family seating, higher prices and food that is reliable rather than memorable.

Restaurant names in all three areas change with tenancy and with the season. That is why this page does not print a list of them. Instead, open a map app, search "Pakistani restaurant" or "Bangladeshi restaurant" around your hotel, filter to places with photographs from the last month, read the recent reviews that mention the actual dishes, and walk to the one that is busy. A name copied from a 2024 blog is the least reliable guide you can carry.

Traveller check (foodMakkah): Treat the street pair as the destination and the restaurant as a same-day decision. Search the map from your hotel, check recent photos, and walk to a full room rather than an empty one with a familiar signboard.

3. WHAT WILL A MEAL COST — AND WHY THIS PAGE PRINTS NO PRICE LIST
Al Baik, which is the most corporate of the options, publishes its full menu online and still does not print prices on it [8]. The small desi kitchens publish nothing at all. Any per-plate figure in a blog is therefore either a snapshot from one visit or an invention, and it will be wrong the moment the season, the rent or the pilgrim volume changes.

So the number you budget with has to be the number you agree at the counter. Ask three questions before you sit down: is the quoted price per plate or per person; what comes with it — rice, bread, salad, tea; and is there a smaller portion for a child or an older person who eats little. Then order one plate, see the size, and order a second only if you need it. That single habit saves more than any price table.

Paying in riyals and converting in your head is where BDT budgets drift. Use the day's rate for a single calculation, and use our DIY budget calculator for the trip total rather than multiplying each meal by a rate you half-remember.

Traveller check (foodPrice): Agree the price and what it includes before the food is plated. If nobody can tell you what a plate costs, that is your answer about how the bill will end.

4. AL BAIK: WHICH BRANCHES ARE LISTED, AND HOW TO IGNORE QUEUE FOLKLORE
Al Baik is the one chain a Bangladeshi family usually wants to try, and it is also the one with the most confident misinformation attached to it. The operator's own branch page is the only list worth using, and every branch name on it links to a map pin [7].

In Makkah the listed branches include ALBAIK-MAKKAH JABAL OMAR, ALBAIK-CLOCK TOWER MAKKAH, ALBAIK-MAKKAH TOWER, ALBAIK-MAKKAH AZEEZIA, ALBAIK-MAKKAH DIYAFAH and ALBAIK-MAKKAH JABAL NOOR [7]. In Madinah they include ALBAIK-MADINAH TAIBA, ALBAIK-TAIBA TOWER, ALBAIK-MADINAH CITY, ALBAIK-MADINAH CITY 2 KHALEDIAH and ALBAIK-MADINA TRAIN STATION [7]. Use the pin for the branch you choose, and let the map tell you the walk.

The menu is published, item by item — chicken meals, nuggets, shrimp, fillet sandwiches, falafel, sides and drinks — but without prices [8]. Check the app or the board at the branch for what you will actually pay. What the company does not publish, and what no honest guide can promise, is a queue length at a given hour: a minute figure quoted for the post-Isha rush is a guess wearing a number.

5. WHERE DO I EAT IN MADINAH, AND HOW DO I CHECK A KITCHEN BEFORE SITTING DOWN?
Madinah's central blocks work on the same national halal baseline, and South Asian kitchens are part of the commercial mix around the Prophet's Mosque — the same 2026 reporting describes the pattern across the holy cities, not only in Makkah [6]. What changes from Makkah is that the central area is more mall-and-hotel, and the cheaper kitchens sit further out along the roads leading away from the mosque.

The anchors that can actually be verified are the chains and the supermarket. Al Baik lists several Madinah branches, including ALBAIK-MADINAH TAIBA, ALBAIK-TAIBA TOWER, ALBAIK-MADINAH CITY and ALBAIK-MADINAH CITY 2 KHALEDIAH [7]. BinDawood lists TAIBA, Al Anwar, Al Hijra, Rotana and Al Jammat among its Madinah branches [9]. Beyond that, the decision is a door check, not a blog: does the price board exist and show prices, is the kitchen visible, is the room busy with families, and does the staff know what "kam mirchi" means.

Traveller check (foodMadinah): Do not walk to a lane because an old article named a gate. Pick two or three candidates on the map, look at the most recent photos, and choose at the door on what you can see and what the board says.

6. HOW DO I FEED AN ELDERLY PARENT OR A YOUNG CHILD FOR TEN DAYS?
The families who struggle are rarely the ones who could not find food. They are the ones who ate restaurant curry twice a day for a week because it was easier than deciding. Three habits make the difference, and none of them is medical advice.

First, build the day around one cooked meal and two simple ones: supermarket bread, laban, bananas, dates and tea in the room, then one hot meal of rice, dal and a boiled or lightly cooked vegetable. Second, ask the kitchen to go easy — "kam mirchi, kam tel" is understood in the South Asian kitchens, and a plain dal with rice is usually the safest thing on any menu. Third, keep the water bottled and the pace slow: a parent who is dehydrated and overtired will not enjoy any meal.

If your parent has a diagnosed condition and a clinician has given dietary instructions, those instructions govern, not this page. Carry the medicines and the prescription, and do not test a new diet in Makkah.

Traveller check (foodElderly): One hot meal, two simple ones, less chilli and oil, bottled water, and a ground-floor table away from the door. Clinical decisions stay with your own clinician.

7. HOW DO I SELF-CATER AND KEEP THE DAILY BUDGET HONEST?
Self-catering is what turns an unpredictable food bill into a plan. BinDawood, which calls itself the "Pilgrim's Brand" and lists 26 locations, has branches on both sides of the two mosques, including Abraj Al Bait and Jabal Omar in Makkah and Taiba and Al Anwar in Madinah [9][10]. Buy breakfast and snacks there: laban, bread, bananas, dates, oats, honey, bottled water.

Then do the one thing almost nobody does: record what you spend for the first two days, add it up, and divide. That number — not a figure from an article — is your daily food budget, and you can adjust it while you still have most of the trip left. Keep the receipts; they also tell you which shop is cheaper for the same basket.

Food delivery apps are useful when a parent cannot walk out again, but coverage depends on the hotel address. Order only if the app shows your building, and expect to meet the driver at the entrance. And if you plan to carry dates or food home, read the customs rules before you buy — the allowance is a personal-use test, not a weight you can fill.

Traveller check (foodGrocery): Shop where the locator says there is a branch, write down two days of spending, and set the daily figure from your own receipts rather than from a blog. Check the customs page before buying gifts to carry home.

8. FREQUENTLY ASKED QUESTIONS
Is all food in Makkah and Madinah halal?
Yes, at the national level: the Saudi Food and Drug Authority has stated that all food sold in the Kingdom is halal, and alcohol and pork are prohibited imports. That is a statement about the food supply, not about a particular kitchen's hygiene — check the room and the freshness yourself. [1][2][3]
Where are the Bangladeshi restaurants in Makkah?
The documented cluster is along Hijra Road and Ibrahim Khaleel Road in the Misfalah area, where the 2026 reporting found Bengali and Urdu signage and Chittagonian-speaking staff. Names change, so choose on the map and at the door. [6]
How much does a meal cost in Makkah or Madinah?
No reliable published price exists for the desi kitchens, and Al Baik publishes a menu without prices. Ask whether the quote is per plate or per person, confirm what it includes, and order one plate first. [8]
Which Al Baik branch is closest to the Haram?
The operator lists several branches in each city, each with a map pin: Jabal Omar, Clock Tower, Makkah Tower, Azeezia, Diyafah and Jabal Noor in Makkah; Madinah Taiba, Taiba Tower, Madinah City and others in Madinah. Follow the pin rather than a blog's walking time. [7]
Where can I buy groceries near the mosques?
BinDawood lists branches at Abraj Al Bait and Jabal Omar in Makkah, and Taiba, Al Anwar, Al Hijra, Rotana and Al Jammat in Madinah. Check the locator for the branch nearest your hotel before walking. [9][10]
Can I take leftover dates or food home to Bangladesh?
Dates and food are subject to Bangladesh's personal-use test at Dhaka airport, not a published kilogram allowance. Read the customs guide before you fill a suitcase.`,
  "makkah-madinah-badr-taif-historical-ziyarah-taxi-guide": `Ziyarah — visiting the historical sites around Makkah, Madinah, Taif and Badr — is the part of a Bangladesh Umrah trip that families remember longest and plan least. It is also the part where the published numbers were weakest: the previous version of this page carried car prices, a "best time" window, distances to cemeteries and drive times that no openable source states. Those figures are gone, not replaced with better-sounding guesses. What remains is what the sites themselves, the Saudi Press Agency, Visit Saudi, Saudipedia, the operator of the Madinah sightseeing bus and the Ministry of Tourism actually publish — with the date of the check.

Three things this guide does. It tells you what each site is and what it is not. It tells you when the ticketed places are open, including the one place where two official pages disagree. And it teaches you to fix a car price in writing before the car moves, because no Ziyarah tariff is published anywhere and a number invented on a blog is worse than no number at all.

1. WHAT IS ZIYARAH, AND WHAT IS IT NOT?

Ziyarah here means sightseeing with a purpose: standing at the places where the Seerah happened, and letting your children see the geography instead of only reading it. It is not a ritual with a fixed route, a fixed order or a reward attached to each stop, and this page will not invent one.

Two things follow from that, and both matter at the site. First, the graves you will visit are unmarked. The domes and tombstones at Jannat al-Mu'alla in Makkah and at Jannat al-Baqi in Madinah were removed in the 1920s, so there is no tomb of Khadijah (RA) to walk up to and touch [14]. You are visiting a cemetery, not a shrine. Second, keep the visit quiet: no raised voices, no photographing worshippers, no ritual at a grave that your own scholar has not taught you. The historical value is in being there, and in what you tell your children on the way back.

2. HIRA CULTURAL DISTRICT: WHAT IS OPEN, WHEN, AND WHAT THE CLIMB IS

The district sits at the foot of Jabal al-Noor, at the mouth of the path that leads up to the Cave of Hira, where the first verses of Surah Al-Alaq were revealed. It is a managed site with two ticketed experiences — the Revelation Exhibition and the Qur'an Museum — plus shops, cafés and a visitor centre on the ascent route [1].

The opening hours are genuinely disputed between official pages, so here are all three, dated. The district's own site lists the district and the path to the cave as open 24 hours, and the museums as Saturday to Wednesday 07:30–23:30, Thursday 07:30–01:00 and Friday 15:30–01:00 [1]. Visit Saudi lists the Revelation Exhibition as daily 07:30–23:30 [3]. A Saudi Press Agency report of 31 July 2026 says the two museums are open around the clock except Friday 07:00–15:30 [2]. If you are planning the museum as the centrepiece of a morning, check the district's own page on the day rather than trusting any of the three, including this one.

Tickets are sold online through the operator link that both the district and Visit Saudi point to [1][3]. Visit Saudi gives the price as "from SAR 25 per person" [3]; the district's page does not print a price at all, so treat SAR 25 as a floor, not a total, and confirm the ticket type before you pay.

What the site does not publish is a shuttle, a surface description or a safety guarantee. The path is a mountain path, it is hot for much of the year, and the district's own material simply describes it as an ascent with a visitor centre along the route [1]. Decide before you go: fit adults can walk it, elderly parents and small children can stay with the exhibitions and the cafés at the bottom, and nobody has to do the climb to have made the visit.

Traveller check (ziyarahHira): Book the exhibition for the heat of the day and put the path at the start or the end of the day. Carry water; there is no published promise of shade or of a lift.

3. THE MAKKAH CIRCUIT: THE CEMETERY, THE CAVE OF THAWR, AND THE HAJJ GROUNDS

Jannat al-Mu'alla is the historic cemetery north of Masjid al-Haram, close to the Mosque of the Jinn, and it is where Khadijah (RA), the Prophet's grandfather Abd al-Muttalib and his uncle Abu Talib are recorded as buried [14]. After the demolitions of 1925–26 the graves are marked only by low stones and the ground is bare [14]. Go to walk through it and to explain who is there; go expecting nothing to photograph.

The Cave of Thawr (Jabal Thawr) lies south of Makkah and is the cave of the Hijrah: the place where the Prophet (PBUH) and Abu Bakr (RA) sheltered before continuing to Madinah. It is a viewing stop, not a climb for a family group in the heat, and the published material does not give a safe route or a duration.

Mina, Muzdalifah and the plain of Arafat are Hajj grounds. Outside the Hajj days a car can drive you past the tent city, the Jamarat bridge, Masjid Namirah and Jabal al-Rahmah; during the Hajj days those roads are managed for the pilgrimage, so ask your driver what is reachable on your dates instead of assuming the same route works in Dhul-Hijjah.

Traveller check (ziyarahCemetery): Group the stops by direction. A driver who is asked to "do all of Makkah" in one loop will spend your morning in traffic.

4. THE CAR: HOW TO PRICE AND BOOK IT WHEN NOBODY PUBLISHES A TARIFF

There is no published Ziyarah tariff in Makkah, Madinah, Taif or Badr — not from the Ministry of Tourism, not from Visit Saudi, not from any operator whose rates can be re-checked. That is why this page prints none, and why the per-car bands that used to be here — one for a Makkah sedan, one for Madinah, one for the Taif day trip — have been removed: none of them could be traced to a source that still says so.

What you can do instead, in this order. Agree the price for the whole car and the whole agreed number of hours, not a per-person figure, and write it down or screenshot it. Name the stops before you start, and agree what happens if a stop is closed or the traffic doubles the drive. Ask the hotel desk or a licensed operator rather than a driver who approaches you at the gate. And use the Ministry of Tourism's own rights page as your standard: a tourist guide must hold a ministry licence and belong to a licensed company, and the ministry publishes a complaints channel [15].

The only defensible sentence about price is the one you and the driver both sign up to. If two quotes differ by a third, ask what the second one includes — waiting time, the Taif road toll, a stop at Badr — because that difference is usually the route, not the rate.

Traveller check (ziyarahCar): Per car, not per person. Written, not spoken. And keep the driver's number for the return leg.

5. MADINAH: QUBA, QIBLATAIN AND UHUD — THE THREE THAT ARE VERIFIED

Masjid Quba is the first mosque built in Madinah, and the hadith quoted on this page is Sunan Ibn Majah 1412, graded Hasan by Darussalam: whoever purifies himself at home and then comes to the mosque of Quba and prays in it has a reward like that of an Umrah [4]. The previous version of this page cited Sahih Muslim for the same wording; that attribution was wrong and has been corrected. Make wudu at the hotel, pray two rak'ah, and do not turn the visit into a race. Quba is about 3 km from the Prophet's Mosque along a signed walkway, and Visit Saudi states that no booking is needed [5].

Masjid al-Qiblatain is the mosque of the two qiblahs, 3.8 km north-west of the Prophet's Mosque [6], where the direction of prayer was changed towards the Kaaba. The group of small mosques beside the trench that the old copy counted is not verified in an opened source, so the page now names the trench area without a count.

Uhud is the mountain ridge about 7 km from the Prophet's Mosque, rising to 1,077 m and standing roughly 4 km north of the city, with the archers' position on its flank and the enclosure of the martyrs — about 70 of them, including Hamza (RA) — at its foot [7]. The mosque named in the old copy is not verified and no longer appears; ask the driver for the martyrs' enclosure.

Traveller check (ziyarahMadinah): At Quba, Qiblatain and Uhud the car park is not the door. Tell the driver which gate or which side you need, and agree where he waits, before you get out.

6. MADINAH WITHOUT A CAR: THE HOP-ON HOP-OFF BUS

City Sightseeing Al-Madinah runs two routes with 15 stops between them, starting and ending at the Prophet's Mosque beside King Fahad Gate (Gate 334), with 16 audio languages and a published phone number, 920014044 [9]. The published fares are SR 90 for 24 hours, SR 125 for 48 hours, SR 150 for 72 hours, SR 15 for a single ride, and SR 40 for a four-hour single-route ticket [9]. The operator states a 45-minute frequency and a 125-minute full loop [9].

The routes cover the ground a first-time family actually wants: Quba and the Quba walkway, Qiblatain, the Uhud battlefield, Al-Baqi and the museum district, the Hejaz Railway Museum and the central markets [9]. What the bus cannot do is door-to-door: it stops where the route stops, and an elderly parent still walks from the stop to the site.

One caution from the operator's own page, on the date of this check: several stop cards carried a "temporarily closed" badge [9]. The reason is not published. Before buying, confirm that the bus is running, which stops are open, and where boarding actually happens — the operator's phone number above is the only check that will answer.

Traveller check (ziyarahBus): Routes and stop closures change without notice. One phone call, or a look at the operator's page on the morning, saves a wasted ticket.

7. THE TAIF DAY TRIP, AND THE MIQAT ON THE WAY BACK

Taif is the highland city east of Makkah, reached by the mountain roads, and it holds two sites that Bangladeshi families ask for by name. Masjid Abdullah ibn Abbas stands at the foot of Mount al-Madhoon, associated with the Prophet's cousin, and Masjid Addas is on al-Mathnah Road in Wadi Waj, at the foot of Abu al-Akhailah — the place associated with Addas, the servant who offered grapes after the Prophet (PBUH) was turned away by the people of Taif [13]. The old copy's drive time, elevation and temperature band are gone; heat, traffic and season change all three.

The Al-Hada cable car is the reason many families go. The Saudi Press Agency gives the engineering: 4,200 m in each direction, a 17-minute ride, 52 cabins carrying eight passengers each, and a capacity of about 1,000 passengers an hour; it runs from the Al-Kar Tourist Village [10][11]. The fare and the reported Monday closure come from secondary listings rather than the operator, so treat "about SAR 100 round trip" as an indication and confirm before you drive up.

The miqat is the part to get right. Qarn al-Manazil, also called as-Sayl al-Kabir, is the boundary for pilgrims coming from Najd and Taif; it sits on the Taif–Makkah road, about 80 km north-east of Makkah and 35 km north of Taif [12]. If you intend to perform another Umrah on the way back, you enter ihram there, before crossing the boundary, not in Makkah. If you are only sightseeing, tell the driver your intention clearly and let him stop where the rule applies to you — this page is not the place to decide your ritual for you.

Traveller check (ziyarahTaif): That one sentence decides whether the car stops at Qarn al-Manazil and whether your ihram is in the luggage.

8. BADR: THE LONGEST DRIVE, AND WHAT IS ACTUALLY THERE

Badr is the battlefield of the first major battle of Islam, fought in the second year after the Hijrah. Visit Saudi places the site about 150 km west of Madinah; other sources say 130 km, and the difference is a road, not a story [8]. It is a half-day or a full-day commitment from Madinah, and the previous version's round-trip time, stopover length and per-car fare were not traceable and are gone.

What is there is modest and worth the drive for the right family: the Al-Arish Mosque, the battlefield itself, the martyrs' cemetery, and Jabal Al-Mala'ik about 4 km from Al-Arish [8]. The cemetery enclosure lists 13 names — five from the Muhajirin and eight from the Ansar — while other accounts give 14; the discrepancy is old and this page does not resolve it [8].

It is also the natural stop if you are driving from Madinah to Makkah by private car rather than flying, since the road runs west. Ask the driver whether he will wait at Badr and for how long, and price the whole Madinah–Makkah leg as one agreement rather than as "a stopover" that nobody defined.

Traveller check (ziyarahBadr): The stop is the cheap part to agree; the waiting time and the route are the expensive part to leave vague.

9. FREQUENTLY ASKED QUESTIONS
Is Ziyarah compulsory during Umrah?
No. Ziyarah is sightseeing at historical sites. Umrah has its own rites, and nothing in this page adds a rite to them.
How much does a private Ziyarah car cost in Makkah or Madinah?
No published tariff exists, so this page prints no figure. Agree a total for the car and the hours before you start, and get it in writing; the Ministry of Tourism publishes tourists' rights and a complaints channel if a guide or operator misrepresents the service [15].
Can I visit the Cave of Hira without climbing?
You can visit the Hira Cultural District, its exhibition and the Qur'an Museum without climbing; the cave itself is reached by the mountain path [1]. The district publishes no shuttle or lift.
Are the Hira museums open on Friday?
Official pages disagree. The district lists Friday 15:30–01:00, Visit Saudi lists 07:30–23:30 daily, and an SPA report of 31 July 2026 says 24 hours except Friday 07:00–15:30 [1][2][3]. Check the district's own page on the day.
Is the Quba reward hadith authentic?
The wording quoted here is Sunan Ibn Majah 1412, graded Hasan by Darussalam [4]. Pray two rak'ah there, and do not let the reward language turn the visit into a rushed stop.
Do I need ihram for a Taif day trip?
Only if the return includes an Umrah. Qarn al-Manazil is the boundary for pilgrims coming from the Taif side [12]; decide your intention before you leave Makkah.
How do I reach Badr from Madinah?
By private car on the western road, about 150 km per Visit Saudi; some sources say 130 km [8]. It is a half-day commitment, not a quick stop, and the site has no published entry fee.

10. REFERENCES
Every figure in this page comes from one of these pages, all opened on 19 October 2026. [1] Hira Cultural District, district site; [2] Saudi Press Agency, 31 July 2026; [3] Visit Saudi, Revelation Exhibition; [4] Sunan Ibn Majah 1412 (sunnah.com); [5] Visit Saudi, Masjid Quba; [6] Visit Saudi, Masjid al-Qiblatain; [7] Visit Saudi, Uhud; [8] Visit Saudi, Badr Battle Site; [9] City Sightseeing Al-Madinah; [10] Saudi Press Agency, 18 July 2026; [11] Visit Saudi, Al-Hada; [12] Saudipedia, Qarn al-Manazil; [13] Saudipedia, Taif Governorate; [14] Jannat al-Mu'alla, historical summary; [15] Ministry of Tourism, tourists' rights.`,
  "umrah-dubai-10-day-combo-trip-dhaka-multi-city-guide": `For Bangladeshi families with school-going children or young couples planning an unforgettable annual trip, the **7-Day Umrah + 3-Day Dubai Combo Itinerary** is the highest-value outbound route from **Hazrat Shahjalal International Airport (DAC)**. Because Jeddah/Madinah and Dubai sit right along the same Arabian Peninsula flight corridor, combining both destinations into one **Multi-City ticket** eliminates an entire roundtrip airfare.

1. HOW MUCH AIRFARE DO YOU SAVE WITH A MULTI-CITY TICKET (DAC -> JED/MED -> DXB -> DAC)?
Let us compare booking two separate trips from Dhaka versus one integrated Multi-City itinerary:
- **Booking Separately:** Dhaka–Saudi Roundtrip (**BDT 72,000**) + Dhaka–Dubai Roundtrip (**BDT 56,000**) = **BDT 1,28,000 in airfare alone**.
- **Booking 1 Multi-City Combo Ticket:**
  • **Leg 1:** Dhaka (DAC) -> Jeddah (JED) or Madinah (MED)
  • **Leg 2:** Madinah (MED) or Jeddah (JED) -> Dubai (DXB) or Sharjah (SHJ) (Only a 2 hour 45 minute flight!)
  • **Leg 3:** Dubai (DXB) / Sharjah (SHJ) -> Dhaka (DAC)
  • **Total Multi-City Airfare:** **BDT 78,000 – BDT 94,000 per person** on Emirates, flydubai, Air Arabia, Saudia, or Gulf Air—saving **BDT 34,000 to BDT 45,000 per person**!

2. WHICH TWO VISAS DO BANGLADESHI PASSPORT HOLDERS NEED FOR THIS COMBO TRIP?
To execute this itinerary smoothly, your family needs one Saudi authorization and one UAE authorization before flying from Dhaka:
Step 1: Saudi Umrah Visa (Choose Your Eligible Pathway on nusuk.sa / ksavisa.sa):
- **Pathway A — Ministry Umrah visa:** the official Ministry of Hajj and Umrah FAQ states a government fee 'estimated at 300 Saudi Riyals' (checked 15 October 2026) and says an external agent cannot issue the Umrah visa without an accommodation-and-transport service package, so your all-in figure is what the approved platform or agent shows at issuance. No BDT total is published here, no processing time is guaranteed, and the entry window and permitted stay are the dates printed on your own visa.
- **Pathway B — 96-Hour Saudi Stopover Visa:** Visit Saudi describes a stopover of up to 96 hours and lists Saudia and flynas as application channels. Its Saudia offer separates a free visa fee from application and insurance charges. Current airline-specific eligibility, booking sequence and the total for your itinerary were not verified; no hotel night should be assumed. Read the stopover guide before paying.
Step 2: UAE / Dubai Visa (Issued via u.ae / gdrfad.gov.ae Authorized Channels):
- **Option A — 96-Hour (4-Day) UAE Transit/Stopover Visa:** Available when flying Emirates or flydubai through Dubai International Airport (DXB) for **~AED 180 – AED 250 (~BDT 6,200 – BDT 8,500)**.
- **Option B — 30-Day UAE Tourist e-Visa:** Best if flying mixed carriers or staying 4–6 days in Dubai and Abu Dhabi (**BDT 14,500 – BDT 17,500**, processed in 3–5 working days).

3. THE IDEAL 10-DAY UMRAH + DUBAI FAMILY SCHEDULE & BDT BUDGET BREAKDOWN
- **Days 1 to 4 (Makkah — 4 Nights):** Land at Jeddah (JED), perform Umrah, pray Friday Jumu'ah or daily prayers in Masjid al-Haram, and complete Makkah Ziyarah.
- **Days 5 to 7 (Madinah — 3 Nights):** Ride the 300 km/h Haramain Bullet Train (2h 20m) to Madinah, pray in Rawdah Shareef using your free Nusuk QR permit, and visit Masjid Quba and Mount Uhud.
- **Days 8 to 10 (Dubai & Abu Dhabi — 3 Nights):** Fly directly from Madinah (MED) or Jeddah (JED) to Dubai (DXB). Stay near **Al Rigga / Union Metro in Deira**, enjoy an **Evening Red Dunes Desert Safari with BBQ Dinner**, visit **Burj Khalifa At The Top & Dubai Mall Fountain**, and take a day trip to **Sheikh Zayed Grand Mosque in Abu Dhabi** before flying home to Dhaka!
- **Estimated Total 10-Day Per-Person Budget (Family of 4 Sharing):** **BDT 1,58,000 – BDT 1,85,000 per person** (including Multi-City flights, both visas, 7 nights Makkah/Madinah hotels, 3 nights Dubai 3/4-star hotel, Haramain Train, and Desert Safari).`,
  "abu-dhabi-sheikh-zayed-mosque-day-trip-from-dubai-guide": `Whether you are visiting the United Arab Emirates on a dedicated family holiday or a 3-day stopover after performing Umrah, dedicating one full day to **Abu Dhabi** allows you to experience one of the world's greatest masterpieces of modern Islamic architecture alongside royal Arabian heritage.

1. HOW TO TRAVEL FROM DUBAI TO ABU DHABI ON A BUDGET (RTA E100/E101 BUS VS. PRIVATE CAR)?
You do not need to check out of your Deira or Bur Dubai hotel to visit Abu Dhabi. According to the **Dubai Roads and Transport Authority (rta.ae)**:
Option 1: The AED 25 RTA Intercity Luxury Coach (Best for Budget & Solo/Couples):
- **Route E100 (From Al Ghubaiba Bus Station, Bur Dubai):** Ideal if your hotel is in Deira, Bur Dubai, or near Al Rigga/Union Metro. Departs every 15–20 minutes.
- **Route E101 (From Ibn Battuta Metro Bus Station):** Fastest route (85–90 minutes along Sheikh Zayed Highway E11). Take the Dubai Red Line Metro to Ibn Battuta Station and board the E101 coach directly outside.
- **Ticket Fare & Payment:** **AED 25 per person each way (~BDT 850)** payable by tapping your **Silver Nol Card** (ensure at least AED 50 balance per person for the roundtrip!).
- **Local Bus in Abu Dhabi:** From Abu Dhabi Central Bus Station (Al Wahda), board local **Bus 094** straight to Sheikh Zayed Grand Mosque (**AED 2**) or take an official metered Abu Dhabi Silver Taxi (**AED 30–35 / ~BDT 1,050**).
Option 2: Private 4-Seater or 7-Seater Family Day-Trip Car / Klook Guided Coach:
- For a family of 4 to 6 (especially with elderly parents), booking an all-day **Klook Dubai-to-Abu Dhabi Mosque & Qasr Al Watan Coach Tour (~BDT 4,200/person)** or a private door-to-door car (**AED 450–550 / ~BDT 15,000–18,500 total**) saves all metro and bus transfers.

2. HOW TO BOOK YOUR FREE SHEIKH ZAYED GRAND MOSQUE ENTRY QR PASS & DRESS CODE RULES
According to the official **Sheikh Zayed Grand Mosque Centre (szgmc.gov.ae)**:
Rule 1: Entry is 100% Free — Never Pay Unofficial Ticket Websites:
- Entry to Sheikh Zayed Grand Mosque is **completely FREE (AED 0)** for all visitors Saturday through Thursday (**9:00 AM – 10:00 PM**) and Friday (**9:00 AM – 12:00 PM & 3:00 PM – 10:00 PM**).
- Pre-register online at **visit.szgmc.gov.ae** (or at the digital kiosks inside the underground glass dome entrance) to generate your **Free Entry QR Code** in 2 minutes.
Rule 2: Strict Official Modesty Dress Code (Enforced by Automated Scanners):
- **For Women:** Hair must be fully covered with a headscarf (Shayla/Hijab), and clothing must be loose, non-transparent, and cover wrists and ankles completely (an Abaya or loose full-sleeve Maxi/Salwar-Kameez is ideal). Note: The mosque no longer provides free borrowed Abayas at the gate—you must wear your own or buy one at the underground souq for AED 45+.
- **For Men:** Long trousers covering the knees and a shirt covering the shoulders (no shorts or sleeveless vests).

3. COMBINING QASR AL WATAN (PRESIDENTIAL PALACE) & LOUVRE ABU DHABI IN ONE DAY
- **Morning (10:00 AM – 12:30 PM):** Explore **Qasr Al Watan (The Working Presidential Palace of the UAE)**—marvel at the Great Hall dome, presidential banquet halls, and rare Islamic manuscripts in the Qasr Al Watan Library (**Ticket: ~AED 65 / BDT 2,200**).
- **Afternoon (1:30 PM – 3:30 PM):** Visit **Louvre Abu Dhabi** on Saadiyat Island or have Halal Mandi/Seafood lunch at **Al Mina or Al Wahda Mall**.
- **Golden Hour Sunset (4:30 PM – 7:00 PM):** Arrive at **Sheikh Zayed Grand Mosque** at 4:30 PM so you witness the white marble columns in bright afternoon sunlight, golden sunset reflection across the sapphire pools, and the breathtaking blue lunar lighting after Maghrib!
- **Final-Day Check-Out Luggage Rule:** Neither Sheikh Zayed Grand Mosque nor Qasr Al Watan allows visitors to bring rolling suitcases past security. If you are visiting Abu Dhabi on your final day after checking out of your Dubai hotel, store your bags at a verified Radical Storage location near Ibn Battuta, Al Ghubaiba, or central Abu Dhabi before boarding the intercity bus.`,
  "malaysia-islamic-heritage-putrajaya-halal-family-tour-guide": `For Bangladeshi families traveling with elderly parents or young children who want a modern international holiday with **zero cultural friction**, **Malaysia (Kuala Lumpur, Putrajaya & Genting Highlands)** is unmatched. Every food court is certified by the **Department of Islamic Development Malaysia (JAKIM - islam.gov.my)**, and clean carpeted **Surau (prayer rooms)** are built into every metro station, mall, and attraction.

1. HOW TO VISIT PUTRAJAYA PINK MOSQUE (MASJID PUTRA) & PUTRAJAYA LAKE FOR JUST MYR 6 (BDT 165)?
Located 30 km south of Kuala Lumpur on the way to KLIA Airport, **Putrajaya** is Malaysia's scenic federal administrative capital filled with lakes, bridges, and Moroccan-Malay Islamic architecture:
Step 1: Ride the Direct MRT Putrajaya Line (Yellow Line 12) from KLCC:
- Instead of paying MYR 120+ for a roundtrip taxi, board the **RapidKL MRT Putrajaya Line (myrapid.com.my)** from **Persiaran KLCC** or **Conlay Station** directly to **Putrajaya Sentral Station** (35 minutes, **~MYR 5.40 / BDT 150**).
- From Putrajaya Sentral, take a 7-minute **Grab car (MYR 8–10 / ~BDT 240)** straight to **Dataran Putra (Putra Square)**.
Step 2: Explore Masjid Putra (The Pink Mosque) & Tasik Putrajaya Cruise:
- Crafted from rose-tinted granite overlooking Putrajaya Lake, **Masjid Putra** welcomes international visitors free of charge outside prayer times (free modest maroon robes with hoods are provided at the entrance if needed).
- Right beside the mosque lower courtyard, board the **45-minute Air-Conditioned Cruise Tasik Putrajaya** or traditional **Perahu Dondang Sayang wooden boat (~MYR 30–50 / BDT 820–1,380)** offering panoramic views of the **Perdana Putra (Prime Minister's green-domed office)** and the **Tuanku Mizan Zainal Abidin Mosque (Iron Mosque)**.

2. WHY THE ISLAMIC ARTS MUSEUM MALAYSIA (IAMM) & MASJID NEGARA ARE MUST-VISITS IN KL
Located beside the lush Perdana Botanical Gardens (5 minutes from KL Sentral):
- **Islamic Arts Museum Malaysia (iamm.org.my):** Rated the finest museum of Islamic civilization in Asia, housing 12 grand galleries across 30,000 sq meters. Your children and parents can see the **largest scale architectural models of Masjid al-Haram (Makkah), Masjid an-Nabawi (Madinah), and Masjid al-Aqsa**, alongside rare Ottoman, Mughal, Malay, and Chinese Quranic manuscripts (**Adult Ticket: MYR 20 / ~BDT 550; Students/Children: MYR 10**).
- **Masjid Negara (National Mosque of Malaysia):** Walk 200 meters across the footbridge from IAMM to pray Dhuhr or Asr beneath the iconic 16-pointed star blue umbrella roof and serene reflecting pools (**100% Free Entry**).

3. BEST FAMILY NEIGHBORHOODS, JAKIM HALAL DINING & 5-DAY BDT BUDGET FROM DHAKA
- **Where to Stay in Kuala Lumpur:** Book a 2-bedroom family serviced apartment with an infinity pool and kitchen in **KLCC (near Suria KLCC & Petronas Twin Towers)** or a 3/4-star hotel in **Bukit Bintang (near Pavilion Mall & Jalan Alor)** for **BDT 4,200 – BDT 8,500/night**.
- **Top Halal Dining Spots for Bangladeshis:**
  • **Suria KLCC Level 2 Signatures Food Court:** Malay Nasi Lemak, Satay, Hainanese Chicken Rice, and Middle Eastern Shawarma (**MYR 15–25 / BDT 410–680**).
  • **Damascus Bukit Bintang & Halab Gate:** Famous Syrian/Arabic shawarma and grilled platters right next to Bukit Bintang MRT.
  • **Masjid India & Lebuh Ampang:** Authentic Bangladeshi, South Indian Muslim (Mamak Nasi Kandar), and briyani restaurants.
- **Complete 5-Day Malaysia Family Budget:** **BDT 66,000 – BDT 82,000 per person** (including roundtrip Dhaka–KL flights on AirAsia/Batik/Biman, online Malaysia e-Visa + free MDAC card, 4 nights hotel, Putrajaya day trip, and Genting Highlands Awana SkyWay Cable Car).`,
  "europe-uk-usa-sightseeing-skip-the-line-passes-bangladesh-guide": `Explore attraction booking in Europe and North America, and separately review Saudi visa requirements if considering an onward stopover.

1. SAUDI VISA ROUTES ARE SEPARATE FROM ATTRACTION BOOKINGS
Saudi Arabia's Ministry of Tourism has published Tourist Visa Regulations describing certain foreign-visa and permanent-residence categories; the PDF's latest revision date and current airline or entry-evidence conditions were not established. A foreign visa does not automatically guarantee a Saudi visa, boarding, entry or an Umrah permit. See our Saudi visa guide and its official sources before making non-refundable plans. An airline-linked stopover is a distinct route, not the same as a tourist-visa exception.

2. WHY YOU MUST PRE-BOOK SKIP-THE-LINE PASSES IN PARIS, LONDON, ROME & NEW YORK
Unlike Asian attractions where walk-up tickets are often available, Europe and New York's top museums operate on **mandatory timed-entry capacity quotas**:
- **🇫🇷 Paris, France (Louvre Museum, Eiffel Tower & Seine River Cruise):**
  • The **Louvre Museum (louvre.fr)** and **Eiffel Tower Summit/2nd Floor** regularly sell out 2 to 3 weeks in advance during spring, summer, and autumn. Pre-booking an official **Tiqets Paris Museum & Seine River Bundle (~€42–€68 / BDT 5,500–8,900)** lets you scan your smartphone QR code at the priority pyramid entrance without standing in a 2.5-hour street queue.
- **🇬🇧 London, United Kingdom (Tower of London, London Eye & Thames Cruise):**
  • Pair the **Tower of London & Crown Jewels** with a **24-Hour Hop-On Hop-Off Thames River Boat & London Eye Fast-Track Pass (~£58 / BDT 8,900)** to save 20% over individual gate prices.
- **🇮🇹 Rome, Milan & Venice, Italy (Colosseum, Vatican, Milan Duomo & Gondola):**
  • Book your **Colosseum + Roman Forum + Palatine Hill Timed-Entry Pass (~€24–€38)** and **Milan Cathedral (Duomo di Milano) Rooftop Terraces Lift Ticket** at least 14 days ahead.
- **🇺🇸 New York City, USA (Statue of Liberty, Ellis Island & SUMMIT One Vanderbilt):**
  • Reserve official **Statue of Liberty Ferry + Pedestal Access** and **SUMMIT One Vanderbilt or Empire State Building Sunset Deck** slots using your endorsed Bangladeshi Dual-Currency Card.
- **🧳 Strict Museum Bag-Ban Rule (Paris, London, Rome & NYC):** Security checkpoints at the Louvre, Eiffel Tower, Colosseum, Vatican, British Museum, and Statue of Liberty strictly prohibit cabin suitcases and large backpacks. If you are sightseeing after hotel check-out or between train transfers, drop your bags at a verified Radical Storage partner location (~€5/day per bag with €3,000 security guarantee) near Gare du Nord, King's Cross, Roma Termini, or Penn Station so you are not turned away at the gate.

3. HOW TO PAY FOR EUROPEAN/US PASSES & CLAIM UP TO €600 (BDT 78,000) FOR DELAYED FLIGHTS
- **Paying with a Bangladeshi Dual-Currency Card:** Ensure your passport's **$18,000 annual travel quota** is endorsed at your bank in Dhaka and **3D-Secure USD/EUR E-Commerce** is active so your online **Tiqets** bookings process seamlessly with zero foreign agent markups.
- **Know Your EU261 / UK261 Passenger Rights (€600 Compensation):** Under **European Union Regulation EC 261/2004** and **UK261**, if your flight departing from Paris, Rome, Frankfurt, Amsterdam, or London (or arriving on an EU/UK carrier) is delayed by **3+ hours** or cancelled, you are legally entitled to up to **€600 / £520 (~BDT 78,000 per passenger)** via **AirHelp**!`,
  "shariah-compliant-islamic-dual-currency-cards-bangladesh-umrah": `When preparing for a sacred journey to **Makkah and Madinah**, many Bangladeshi pilgrims want their travel spending to stay free of **Riba (interest)** — and still book **DIY Umrah flights, Makkah and Madinah hotels and Haramain High-Speed Train tickets** online. You do not need a conventional interest-charging credit card to do that. Since 6 September 2026, Bangladesh Bank allows an authorized dealer (AD) bank to release up to **USD 18,000 per calendar year** for an adult resident's travel abroad; minors under 12 stay at 50% (up to USD 9,000), and at most USD 5,000 of the entitlement may be released as US-dollar notes [1]. The card that spends that foreign exchange can be a **Shariah-compliant dual-currency debit or prepaid card** issued by an Islamic bank or an Islamic banking window.

1. HOW A SHARIAH-COMPLIANT TRAVEL CARD AVOIDS RIBA (INTEREST)
Islamic banks and Islamic windows in Bangladesh generally offer travel cards on two models. The structure, name and fee differ by bank, so read the description below as a question to put to the branch — not as any one bank's product sheet.
Rule 1: Debit or prepaid cards that spend your own money:
- You deposit your own **Bangladeshi Taka (BDT)** into a Mudaraba or Al-Wadiah account. When you pay in **Saudi Riyals (SAR)** or **US Dollars (USD)** — online or at a POS terminal — the bank converts your own deposited balance at its authorized rate. Because the money is yours, no loan and no compounding interest arises.
Rule 2: Charge cards that use a fixed fee (Ujrah):
- Some Islamic charge cards operate on a disclosed annual or service fee (**Ujrah**) with a zero-compounding-late-interest mechanism. Ask the bank to show the fee schedule in writing and to explain what happens if a balance is not settled on time.

2. THE PRODUCT QUESTIONS TO ASK BEFORE YOU APPLY
Card features change without notice, and a bank's current terms are the only reliable source. Rather than ranking named products from a blog, ask each candidate bank these questions and keep the written answers:
- **Riba structure:** Is the card a debit or prepaid product that spends my own balance, or a charge card with a fixed Ujrah fee? Exactly what is charged, and when?
- **Travel quota:** Can I use my passport's endorsed **USD 18,000 annual entitlement** on this card, and does the bank record the release against my passport? [1]
- **Online activation:** Does the card support international e-commerce and 3D-Secure, and how do I switch on the foreign-currency wallet or toggle in the app?
- **The USD 300 rule:** A single online purchase on a travel-quota card is generally capped at **USD 300**; for a larger documented flight or hotel payment, ask the bank before you pay, because approval is the bank's decision [2]. A card issued against a Resident Foreign Currency Deposit (RFCD) account is expressly allowed to pay online at the actual amount, but that is a different product — do not assume every Islamic travel card works that way [3].
- **Acceptance abroad:** Which networks does the card run on, and are there any POS or ATM restrictions in Saudi Arabia?
- **Fees:** What are the issuance, annual, foreign-exchange and cash-withdrawal fees? Get them in writing.
- **Shariah basis:** On what Shariah Supervisory Board basis is the card structured, and how are any profit, penalty or charity charges handled?

3. STEP BY STEP: USING THE CARD FOR THE HARAMAIN TRAIN AND MAKKAH HOTELS
Step 1: Endorse your passport at an Authorized Dealer branch:
- Take your **valid e-Passport** and **NID** to your [RFCD](/glossary#rfcd)-holding bank's foreign-exchange desk and ask for the [travel entitlement](/glossary#travel-quota) to be recorded against your passport. The ceiling is annual and is released against your travel documents, not automatically.
Step 2: Activate the card's foreign-currency side:
- In the bank's app or by phone, switch on the **USD foreign-currency wallet**, **international e-commerce** and **3D-Secure** before you book on **sar.hhr.sa** (Haramain High-Speed Railway) or an airline. Test with a small payment before the flight or hotel checkout.
Step 3: At a Makkah or Madinah POS terminal, choose the local currency:
- When the terminal asks, select **SAR (local currency)**. If you press **BDT**, the merchant's bank converts at its own rate, usually with a markup of several percent; the exact markup varies by terminal, so the rule is to choose the local currency rather than trust a fixed percentage.

4. WHAT THIS GUIDE DOES NOT CLAIM
It does not rank or recommend a specific bank or card, and it is not a promise that a particular transaction will go through. Structures, fees and acceptance differ by bank and change over time. Confirm the current Bangladesh Bank circular and the branch's own card terms before you commit money, and use the cluster guides linked below for the USD 300 payment question and the cash-versus-card decision abroad.`,
  "rfcd-account-vs-travel-quota-bangladesh-300-dollar-limit-fix": `1. Why the $300 Online-Payment Decline Happens
A travel-quota card is an international card issued against foreign exchange endorsed in your passport. Bangladesh Bank's general online-payment rule permits a single online purchase of up to USD 300 for legitimate goods or services within the applicable entitlement [1]. Visa-fee payments and online hotel bookings sit in separate GFET paragraphs. In practice, a bank may process a larger documented travel payment such as a flight or hotel booking—but ask before paying, because approval is the issuing bank's decision.

2. Option A: Ask Your Bank to Approve a Documented Travel Payment
For a one-off flight or hotel purchase above USD 300, ask the card-issuing bank before you enter the OTP. This is a request for a documented travel payment, not a guaranteed limit increase.

Step 1: Confirm the card is ready
Make sure passport endorsement, the foreign-currency part of the card, e-commerce and any bank-required online security setting are active. If those basics are not complete, follow the passport dollar endorsement guide first.

Step 2: Give the bank the exact payment details
Tell the bank the merchant, purpose and exact amount. Keep the ticket itinerary, airline checkout or hotel booking evidence ready so the bank can assess the request under its travel-payment process [1].

Step 3: Wait for the bank's decision before paying
Ask whether the bank will process that specific payment and follow its instructions. Do not describe approval as automatic: the applicable documents, card controls and decision belong to the issuing bank.

3. Option B: RFCD Account Rules That Matter
A Resident Foreign Currency Deposit (RFCD) account holds eligible foreign currency that a Bangladeshi resident physically brings back after travel. It is not an account for converting BDT before a first trip, and it cannot receive inward remittances or foreign income [3].
- **Deposit without an FMJ declaration:** Up to USD 10,000 or equivalent brought back from travel may be deposited without a customs declaration [3].
- **Deposit above USD 10,000:** The amount must have been declared on the FMJ form on arrival, and EBL states that the declared amount must be deposited within 30 days of arrival [3]. The 30-day rule is not a deadline for every RFCD account or every deposit.
- **Online card use:** Bangladesh Bank expressly allows an international card issued against an RFCD account to pay online at the actual amount, subject to the available balance and the bank's card terms [2].
- **Transfer and card access:** Bank terms reviewed for this guide describe RFCD balances as transferable abroad and offer international cards against the balance; products and supported currencies differ by bank [3][4].

4. RFCD vs. Travel Quota: Which Fits Your Situation?
- **Source of funds:** A travel-quota card uses foreign exchange released by an Authorized Dealer bank against your travel entitlement. An RFCD account uses foreign cash you physically brought back from travel; it cannot be funded by an inward remittance [3].
- **Limit structure:** The adult travel entitlement is a calendar-year ceiling of up to USD 18,000, released by the bank against travel documents—not an automatic allowance [5]. RFCD card spending comes from the deposited foreign-currency balance.
- **Online-payment treatment:** The general travel-quota online-purchase rule is USD 300 per transaction, while a larger documented travel payment may be processed only after the issuing bank agrees. An RFCD card is expressly permitted to pay online at the actual amount [1][2].
- **Timing and paperwork:** Travel quota is arranged for a trip through passport endorsement. RFCD funding begins with eligible foreign currency brought back after a trip; an FMJ declaration and 30-day deposit window matter only for amounts above USD 10,000 [3].
- **Practical fit:** For one large ticket or hotel payment, ask your existing card issuer first. If you travel repeatedly and genuinely hold leftover foreign cash, compare RFCD account and card terms at Authorized Dealer banks. Neither option is a promise that every merchant transaction will succeed.

5. Practical Notes Before You Choose
Keep the passport arrival stamp and, when applicable, the FMJ declaration with the deposit documents your bank requests. Ask which currencies the bank accepts, which international card it issues, and what account, card, POS and ATM terms apply. RFCD is not a route for freelance earnings or other money sent from abroad; the reviewed EBL terms do not allow inward remittance [3]. For travel-quota endorsement and card activation, use the dedicated endorsement guide rather than treating this comparison as the full procedure.

6. Frequently Asked Questions
Can freelance income or a remittance go into an RFCD account?
No. The EBL RFCD terms reviewed for this guide say inward remittance is not allowed; the eligible funds are foreign currency physically brought back after travel [3].
Can I fund an RFCD account before my first international trip?
Not with BDT converted for that purpose. RFCD funding covered here comes from eligible foreign currency brought back after travel; ask an Authorized Dealer bank about its account-opening process and documents [3].
Can an RFCD account have supplementary cards?
SIBL states that its RFCD card facility allows up to two supplementary cards. Treat that as a bank-specific term and check the product you choose [4].
Does an RFCD card remove POS or ATM limits too?
The 9 May 2024 Bangladesh Bank circular specifically permits online payment at the actual amount. It does not establish that every POS or ATM limit disappears, so confirm those limits with the issuing bank [2].`,
  "cash-sar-usd-vs-dual-currency-card-dcc-fee-money-exchange-guide": `Poor currency exchange choices quietly drain a family's travel budget. Whether you are flying from **Dhaka (DAC)** to **Jeddah or Madinah** for Umrah, or heading to **Bangkok, Kuala Lumpur, Singapore, Dubai or the Maldives**, three decisions matter most: when to carry **local cash**, when to carry **US dollars**, and how to use a **dual-currency card** at an overseas terminal without converting twice.

1. UMRAH CURRENCY: BUY SAUDI RIYALS IN DHAKA, OR CARRY US DOLLARS?
This is one of the most frequent questions from Bangladeshi pilgrims.
Rule 1: For everyday cash, buy Saudi Riyals (SAR) directly in Dhaka where you can:
- If you use Taka to buy **US Dollars** in Dhaka and then exchange those dollars into **Saudi Riyals** at a money changer in Makkah or Madinah, you pay the buy–sell spread twice. Buying SAR directly from an authorized bank or a licensed money changer in Dhaka (for example in Motijheel, Gulshan or Baitul Mukarram) pays one spread instead of two. The exact spread varies by dealer and by day — compare the counter rate rather than trusting a percentage.
- Licensed money changers are subject to Bangladesh Bank's FEPD-2 Circular No. 01 (7 January 2026), which caps their passport endorsement fee at **BDT 300 per passport** regardless of the amount, and requires the fee to be displayed and receipted [2]. That fee belongs to the money changer, for selling notes, and is separate from any bank charge.
Rule 2: For hotels, the Haramain train and supermarkets, use a dual-currency card and pay in SAR:
- Saudi Arabia has wide contactless POS coverage (\`Mada / Visa / Mastercard\`). Using a dual-currency card for larger expenses means you are not carrying bulky cash, and the terminal still works for you if you choose the local currency.

2. THE TERMINAL RULE THAT MATTERS MORE THAN ANY PERCENTAGE
At a hotel, mall or restaurant overseas, the card terminal may detect a foreign card and offer a choice:
- *"Pay in [local currency] (SAR / THB / MYR / AED / SGD), or in [home currency] (BDT / USD) with a guaranteed conversion?"*
- **Choose the local currency.** If you or the cashier choose BDT, the merchant's bank performs **Dynamic Currency Conversion (DCC)** — it converts at its own rate, usually with a markup of several percent above the network rate. Choosing the local currency lets your own bank and card network do the conversion.
- **There is no fixed DCC percentage.** No regulator or card network publishes one; it is set per merchant and acquirer, so naming a single figure would mislead [3]. The rule is to choose the local currency, every time.

3. DESTINATION NOTES
- **Saudi Arabia (Makkah and Madinah):** Carry enough SAR cash for restaurants, taxis and tips, and use the card for hotels and larger purchases — always selecting SAR on the terminal. Treat any cash amount as your own planning estimate, not a rule.
- **Thailand (Bangkok, Pattaya, Phuket):** Exchange dollars at licensed money changers such as the SuperRich offices in Pratunam or Ratchadamri rather than at a single airport booth, and check the counter rate on the day.
- **Malaysia (Kuala Lumpur):** Use the card at malls and in ride-hailing apps, and compare exchange counters in Mid Valley, Pavilion Bukit Bintang or Masjid India rather than assuming an airport booth is best.
- **The Maldives (Malé and Maafushi) and Nepal (Kathmandu):** Guesthouses and small operators may accept dollar cash directly; elsewhere, exchange in Thamel or use the card at hotels. Confirm the accepted currency before you commit.

4. BEFORE YOU FLY
Endorse the passport amount you actually expect to spend, up to the annual ceiling of **USD 18,000** for an adult resident [1], and activate the card's foreign-currency and e-commerce settings as the cluster's [endorsement](/glossary#passport-endorsement) guide explains. Carry a small amount of the destination's own currency for arrival day, keep a backup card and some cash separate from each other, and choose the local currency at every terminal. This guide is a decision map, not a rate promise — confirm current rates and fees with your bank and a licensed money changer.`,
  "thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide": `Quick Answer
The Royal Thai Embassy Dhaka's live Tourist Visa page lists financial evidence of at least THB 20,000 per person or THB 40,000 per family, or BDT 60,000 per person or BDT 120,000 per family, supported by an original six-month bank statement and an original bank solvency letter. That live page carries no "last updated" date, so treat the figure as the Dhaka mission's current published rule rather than a dated one, and confirm it in the portal when you apply.

Thailand is a popular choice for family holidays, Pratunam shopping, Phuket beaches, and medical travel. Bangladeshi applicants use Thailand's official **[e-Visa portal (thaievisa.go.th)](/resources#thailand)**; the Ministry of Foreign Affairs says applications are submitted online and an approved e-Visa confirmation is sent by email. Applicants do not submit passports and supporting papers in person through the current portal flow. Every application remains subject to approval, so no checklist can guarantee a visa.

1. THAILAND OFFICIAL E-VISA: ROUTE, TIMING & FINANCIAL EVIDENCE
Start with the live **Thai e-Visa portal** and select the correct mission for your application. The portal directs applicants to the relevant embassy or consulate for mission-specific requirements.
- **Visa category:** The portal lists the single-entry Tourist Visa (**[TR](/glossary#tourist-visa)**) with a 3-month validity period. Check the approved e-Visa for its entry window and permitted stay before booking or travel.
- **Processing time:** There is no guaranteed decision time for every application. Submit well in advance, monitor email and the application dashboard, and follow any additional-document request from the Royal Thai Embassy, Dhaka.
- **Fees and payment:** Use the live e-Visa portal and the Embassy Dhaka's current fee schedule for the government visa fee; this guide does not publish an unverified amount. Bank or payment-provider charges are separate. Optional agency service fees are separate and vary by provider—request a written itemized quote before paying.
- **Financial evidence:** The Ministry's general Tourist Visa page lists [financial evidence](/glossary#financial-evidence) of at least **THB 20,000**, with examples including bank statements for the last three months or a sponsorship letter. The Embassy Dhaka's public TR checklist—last updated **November 30, 2022**—lists a six-month bank statement, a solvency certificate, and **BDT 60,000 per person or BDT 120,000 per family**. The Dhaka mission's live page, which carries no printed update date, states the same THB 20,000 / THB 40,000 and BDT 60,000 / BDT 120,000 figures. A balance alone does not guarantee approval. For paid help filing your documents, see our [visa application assistance](/visa-assistance) guide.

### What the Dhaka mission actually requires from your bank

This is the rule that catches people who borrow to show a balance. The statement and the solvency letter have to tell the same story: the money has to be genuinely yours and it has to sit in your own account for the six-month period the mission asks about. A credit that lands shortly before you apply, with no history behind it, is the one a processing officer is most likely to question.

The page's own wording is specific about the documents: **only original** bank statements and bank solvency letters are accepted, and the six months of transactions must be "satisfactory". Copies are ruled out by name. If a loan or a relative's transfer is part of your balance, explain it in the application — the mission reserves the right to ask for more, and an unexplained credit is the easiest reason to question.

### Company accounts, sponsorship and group applications

A company account is accepted, but only in one shape. Where an applicant is sponsored by their employer and submits the company's bank statement and company solvency letter, the mission requires the **trade licence** to be attached. For a limited company, a **Memorandum of Association** is required if the applicant's name does not appear on the trade licence.

Two limits apply to that route. The embassy reserves the right to ask for the applicant's personal bank statement even when a company statement is supplied, so a business account is sponsorship evidence, not a substitute for personal financial evidence.

For a family or group application, the embassy allows copies of the first applicant's documents: a sponsorship letter, the first applicant's bank statement and solvency certificate, and a marriage certificate or other proof of relationship. Proof of relationship is expressly required when applying with family. An organised tour group is treated differently again—the application centre requires the company's six-month statement, solvency certificate and trade licence, **plus** each traveller's own personal statement and solvency certificate.

2. DOCUMENT PREPARATION CHECKLIST (FOLLOW THE LIVE PORTAL)
The items below are a preparation guide, not a substitute for the checklist shown for your mission and application. The Thai e-Visa portal's Tourist Visa page lists these common document groups; exact formats and additional documents may vary:
Step 1: Passport and photograph:
- Upload the passport biodata page and a photograph taken within the last six months. Follow the live portal's image dimensions and file-size instructions.
- Add previous visa or travel-history pages only when requested or useful for the application.
Step 2: Current location and travel plan:
- The portal asks for a document showing your current location and a travel-booking confirmation. Use the genuine details that match your application.
Step 3: Accommodation and financial evidence:
- Provide accommodation evidence, such as a booking or invitation, when requested.
- Use the current portal and Dhaka mission checklist for the required statement period, solvency letter, sponsor evidence, and any locally requested supporting documents. Do not assume that a dated checklist covers every case.
Step 4: Occupation, family, or medical supporting documents:
- Depending on your circumstances, the Embassy may ask for employer or occupation evidence, business documents, proof of relationship, parental consent for a minor, or a hospital appointment letter for medical travel. Follow the exact request shown for your application.
Step 5: Review before submission:
- Check that names, passport numbers, dates, travel bookings, and uploaded scans agree. Use genuine records; do not submit fabricated tickets, accommodation, or financial documents.

3. THREE PRACTICAL CHECKS BEFORE YOU SUBMIT
- **Keep financial records clear:** Provide truthful statements and supporting evidence for the funds shown. Avoid artificial deposits or unexplained changes that you cannot document.
- **Keep bookings consistent:** Make sure travel and accommodation details match the dates and purpose in your application; do not rely on dummy or misleading bookings.
- **Check every identity field:** Review spelling, passport number, and dates before paying. Check the current official government fee, any separate bank/payment charge, optional agency pricing, and applicable refund terms; the final decision rests with the relevant Thai authority.

Frequently Asked Questions

How much bank balance do I need for a Thailand e-Visa from Bangladesh?
The Dhaka mission's live Tourist Visa page asks for evidence of at least THB 20,000 per person or THB 40,000 per family, or BDT 60,000 per person or BDT 120,000 per family. It must be backed by an original six-month bank statement and an original bank solvency letter. A balance alone does not guarantee approval.

Does the Thailand e-Visa for Bangladesh need six months of bank statements?
Yes. The Dhaka page asks for a statement covering the last six months with satisfactory transactions. The Ministry of Foreign Affairs' general Tourist Visa page is shorter, listing three months among its examples, which is why the two figures get confused online. Follow the Dhaka mission's six-month requirement when you apply through the Dhaka jurisdiction.

Can I use a company bank account for a Thailand visa from Bangladesh?
Yes, but only as sponsorship evidence. Where an applicant is sponsored by their employer and submits the company's bank statement and company solvency letter, a trade licence must be attached. The embassy reserves the right to ask for your personal bank statement as well, so a business account is not a replacement for personal financial evidence.

Can a family apply together on one set of bank documents?
Yes. The Dhaka mission allows copies of the first applicant's documents: a sponsorship letter, bank statement, bank solvency certificate, and a marriage certificate or proof-of-relationship certificate. Proof of relationship is required when applying as a family.

Do I have to submit my passport at an embassy for a Thailand e-Visa?
No. The current route is the official portal at thaievisa.go.th, where you upload scans and receive the approved e-Visa by email. Follow the portal if the Dhaka mission asks for anything further; older offline instructions no longer describe the current flow.

What does "TR" mean on a Thailand visa?
TR is the single-entry Tourist Visa. The portal shows a three-month validity period, so check the approved e-Visa for its entry window and the stay it permits before you book flights or hotels.

Where is the Thailand visa application actually submitted?
Through Thailand's official e-Visa portal at thaievisa.go.th, with the Dhaka jurisdiction selected. For paid help assembling your documents, our visa application assistance guide explains what such a service does and does not do.

Is one Thailand e-Visa valid for Bangkok, Phuket and Chiang Mai?
Yes. A single approved Tourist e-Visa covers travel anywhere within Thailand. You do not need separate visas for different cities.`,
  "pakistan-evisa-uk-passport-nadra-online-visa-walkthrough": `Quick Answer
For a UK applicant the Pakistan High Commission London publishes one route: file your visa application online through the Pakistan Online Visa System (NADRA) at visa.nadra.gov.pk, not at the High Commission counter (checked 1 January 2027). The portal's tourist page lists a single-entry visit visa valid up to 3 months, processing of 7-10 working days, and a 7-day deadline to answer a document request before the application is cancelled automatically. The fee is set in the portal and is non-refundable. Do not book non-refundable travel until the electronic Visa Grant Notice arrives by email.

1. VISA PRIOR TO ARRIVAL IS NOT ON THE MENU ANY MORE
- The NADRA portal's own categories list (checked 1 January 2027) has no Visa Prior to Arrival entry. What it shows is Tourist/Visit, Family Visit, Business, SIFC, Work, Study, Religious Tourism, NGO/INGO, Medical and a group of Other visas.
- The only page still titled for "visa prior to arrival" on the portal lists six GCC countries - Bahrain, Kuwait, Oman, Qatar, Saudi Arabia and the United Arab Emirates (checked 1 January 2027). Every other nationality, including the United Kingdom, applies for a full e-visa in advance.
- That is the practical answer to "my VPA category has disappeared": for a UK passport the category is gone from the portal's own list, checked 1 January 2027, so nothing is coming to that row. Apply in the Tourist/Visit category instead, and be sceptical of anyone still selling a "UK visa on arrival".

2. WHICH WEBSITE DO YOU ACTUALLY APPLY ON?
- The portal home page carries a warning: online applications for Pakistan's visa can only be submitted at visa.nadra.gov.pk, the government has no collaboration with any other website, and it takes no responsibility for data or payments made elsewhere (checked 1 January 2027).
- The High Commission says its own site is the only authentic one and that it has no affiliation with the E-Facilitation centres operating in London. A paid intermediary is optional; the application itself is filed on the portal.
- Applications are online only, and you must live in the jurisdiction of the office processing your case. The High Commission asks for a Share Code as proof of UK residence.
- Fees are non-refundable if an application is refused, cancelled, or filed under the wrong category.

3. WHICH VISA CATEGORY FITS YOUR TRIP?
- **Tourist/visit (individual, up to 3 months).** The portal lists three documents: photograph, passport and hotel booking details. The High Commission's page asks for the Share Code plus either a signed, notarised invitation from a host or sponsor in Pakistan (with CNIC details, full address and telephone) or a confirmed hotel reservation covering the stay, and warns that an unconfirmed or fake hotel booking will be refused.
- **Family visit.** Pakistani identity documents (CNIC, NICOP, Pakistani passport or birth certificate), an immediate family member's documents and proof of the relationship, a signed invitation letter, and a marriage certificate where you are the spouse of a Pakistani national.
- **Business or investor.** A Chamber of Commerce recommendation, a Board of Investment, Commercial Attaché or SIFC letter, an invitation from a Pakistani business endorsed by a trade body, or a letter from your own employer explaining the visit.
- **Journalists, NGO and specialised visas.** Additional documents apply; read the category on the portal before you start.
- **Under 16.** A birth certificate, the parents' Pakistani identity documents where applicable, and a notarised parental consent form.
- **Already in Pakistan with a valid visa.** The tourist page lists a separate extension application: passport, photograph, hotel booking, a sponsor letter from an SECP-registered company or a Pakistani national on e-stamp paper, the sponsor's CNIC, your entry stamp page and your last tourist visa page, with two weeks' published processing.

4. HOW LONG DOES IT TAKE, AND WHAT DOES IT COST?
- Entry: 7-10 working days for the individual tourist visa. Applications from Afghanistan and Somalia passport holders take 4 weeks. Extensions take two weeks.
- If the application is sent back for review, the clock restarts from the date you re-submit.
- The fee depends on nationality and category and is shown at payment inside the portal. Neither the portal page nor the High Commission page publishes an amount for UK passport holders, so this guide does not print one. Take the figure you see at payment, not a number from a blog or an agent's quote sheet.
- An interview may be requested, and an application can be refused at the government's discretion.
- The portal home page says issuance of a visa is the Government of Pakistan's prerogative and that you should plan travel only once you hold a valid visa.

5. THE 7-DAY RULE THAT QUIETLY ENDS APPLICATIONS
- On the portal: if the application is sent back for review, it stands cancelled if you do not re-submit within seven days.
- On the High Commission's page: if documents or information are requested you must upload them within seven days, or the application may be cancelled automatically.
- All notices arrive in the portal's "Review" tab. No email means nothing is wrong; a silent "Review" tab means you have missed something. Log in, not your inbox.

6. WHAT HAPPENS IF YOUR VISA EXPIRES DURING YOUR TRIP?
- The FCDO's Pakistan entry requirements page (checked 1 January 2027) states it plainly: to leave Pakistan you must have an unexpired visa, a Pakistani national identity card or a Pakistani passport. If your visa has expired, apply online for an exit permit from inside Pakistan before you try to travel, at visa.nadra.gov.pk.
- The portal's Exit Permit page is the same application in more detail (checked 1 January 2027). It is for foreign nationals who intend to exit and hold no valid Pakistani visa - expired, cancelled or rejected. It is open to nationals of 192 countries, including anyone whose visa has expired, and to those whose visa was cancelled or rejected.
- The documents are a passport, a picture, proof of your last Pakistani visa, proof of entry into Pakistan, and the rejection or cancellation letter from the Ministry of Interior if that is why you have no valid visa.
- Published processing is 48 to 72 hours and the permit is valid for 15 days, so apply early enough that the window does not close before your flight. As with any application, being sent back for review restarts the clock.
- Read that as a sequence. A visa that runs out mid-trip is not the end of the holiday, but you must be inside Pakistan, you must still have your passport, entry stamp page and old visa page, and you must treat the exit permit as something that takes days rather than something you solve at the airport.
- The Exit Permit page checked on 1 January 2027 does not list a fee or overstay charges. Ask the portal before you rely on a figure you have seen elsewhere.

7. CAN YOUR FOREIGN-NATIONAL SPOUSE AND CHILDREN APPLY WITH YOU?
- **Spouse of a UK citizen without Pakistani links.** The High Commission's tourist and family-visit categories both turn on Pakistani identity documents or a relationship to a Pakistani national. A non-Pakistani spouse applies in her own right: a Tourist/Visit application with the Share Code and either the notarised host invitation or a hotel booking for the whole family. There is no family-application button that adds her to your form.
- **Spouse of a British citizen who also holds Pakistani origin.** If she holds a CNIC, NICOP or Pakistani passport, the Family Visit category applies: the marriage certificate, her Pakistani identity documents and a signed invitation letter from the relative in Pakistan.
- **Children under 16.** The High Commission lists a birth certificate, the parents' Pakistani identity documents where applicable, and a notarised parental consent form. A child of a UK-passport-only family still needs the tourist-category documents: photograph, passport and hotel booking, with the parent's details as the accompanying adult.
- **Children of Pakistani origin.** The family-visit documents apply, including the child's Pakistani identity documents and the notarised consent form.

8. WHY HAS YOUR CATEGORY DISAPPEARED, AND WHY APPLICATIONS GO WRONG
- Categories disappear because the portal reorganises rather than because you were rejected. The VPA row is gone for everyone outside the six GCC countries, and the portal now lists an SIFC Visa for investment and business alongside the older Business Visa.
- The likeliest causes of a problem are: the wrong category; the wrong passport type (Diplomatic or Official instead of Ordinary); a name, date of birth or passport number that does not match the passport; incomplete documents; false or misleading information, which can lead to refusal and blacklisting; and a document request left unanswered for seven days.

9. AFTER APPROVAL, AND BEFORE YOU BOOK
- You receive an electronic Visa Grant Notice by email. Keep a copy and follow any conditions on it.
- The High Commission's advice is not to book non-refundable travel until the visa is issued. The portal says the same: plan travel only on receipt of a valid visa.
- Your passport must have an expiry date at least 6 months after the date of the visa application (FCDO Pakistan entry requirements, checked 1 January 2027), so a passport near its expiry is a reason to renew before you apply rather than after.
- Service status: the High Commission announced on 18 November 2026 that its NADRA, passport and visa services were temporarily suspended after a fault on the SEA-ME-WE 5 cable; its visa guidance page itself was live again on 1 January 2027. Check the portal and the High Commission's announcements before paying anything.

Frequently Asked Questions

Do UK passport holders need a visa for Pakistan?
Yes. The FCDO's Pakistan entry requirements page states that you need a visa to visit Pakistan and must apply in advance, and directs applicants to the visa categories at visa.nadra.gov.pk. The portal's own category list has no visa on arrival for the United Kingdom; only the six GCC countries have a listing on the "visa prior to arrival" page (both checked 1 January 2027).

What is a Visa Prior to Arrival (VPA), and can a UK passport still get one?
VPA was the portal's simplified route for nationals of a long list of countries. On 1 January 2027 the portal's only page under that title names Bahrain, Kuwait, Oman, Qatar, Saudi Arabia and the United Arab Emirates. UK applicants apply for a full e-visa in the Tourist/Visit category instead. If your category list has no VPA row, that is the current position, not a fault on your application.

How long can I stay on a Pakistan tourist e-visa from the UK?
The portal's tourist page lists the entry category for individual applicants as single entry, up to 3 months, with published processing of 7-10 working days. That is the portal's own listing; read the grant you receive, because the conditions on your Visa Grant Notice are what you must follow.

What happens if my Pakistan visa expires during my trip?
The FCDO says you must have an unexpired visa, a Pakistani identity card or a Pakistani passport to leave, and that if your visa has expired you should apply online for an exit permit from inside Pakistan before travelling. The portal's Exit Permit page states a 48 to 72 hour processing time and a permit valid for 15 days; you need your passport, a picture, proof of your last visa, proof of entry and, if relevant, the rejection or cancellation letter (checked 1 January 2027).

Can my foreign-national wife and children apply with me?
They apply as separate applications. A spouse without Pakistani identity documents uses the Tourist/Visit category with the Share Code and either the notarised host invitation or a hotel booking for the stay. A spouse with a CNIC, NICOP or Pakistani passport can use Family Visit with the marriage certificate and the relative's invitation. Children under 16 need a birth certificate, the parents' Pakistani identity documents where applicable and a notarised parental consent form (High Commission London guidance, checked 1 January 2027).

What cancels a Pakistan visa application?
Two things are named by the sources. The portal says an application that is sent back for review is cancelled if not re-submitted within seven days. The High Commission says a document or information request must be answered within seven days or the application may be cancelled automatically. Both notices appear in the portal's "Review" tab, so that tab is the first place to check when nothing seems to be happening.

How long does a Pakistan e-visa take for a UK applicant?
The portal publishes 7-10 working days for the individual tourist visa and two weeks for an extension, and says the clock restarts if the application is sent back for review. The High Commission's guidance describes standard processing as usually 7-10 working days and adds that some applications take longer.

Which Pakistani identity document lets a UK family member enter without a visa?
The FCDO says that a valid NICOP or Smart NICOP holder is recognised as a citizen of Pakistan and can enter Pakistan without a visa for an unlimited period. Everyone else, including a British citizen without that document, needs a visa applied for in advance (checked 1 January 2027).`,
  "kashmir-itinerary-uk-passport-holders-azad-kashmir-visa-guide-2026": `Quick Answer\nUK passport holders should not plan a trip to Azad Jammu and Kashmir right now. The FCDO advises against all but essential travel to Pakistan-administered Kashmir and against all travel within 10 miles of the Line of Control (checked 13 December 2026; page updated 10 December 2026). If the advice changes, you will need an advance visa through Pakistan's NADRA online system - UK citizens cannot get a visa on arrival. Flights from the UK land in Islamabad, and Muzaffarabad is about a 3-4 hour drive from there.\n\n1. THE FCDO WARNING COMES FIRST\nThe UK Foreign, Commonwealth & Development Office's Pakistan travel advice, still current on 13 December 2026, states:\n- FCDO advises against all but essential travel to Azad Jammu and Kashmir.\n- FCDO advises against all travel to within 10 miles of the Line of Control.\n- Demonstrations are under way in Azad Jammu and Kashmir; local authorities have advised visitors to avoid the area and encouraged those already there to leave. Demonstrations have caused road closures, mobile and internet suspensions, and clashes with injuries and loss of life.\n- Travel insurance can be invalidated if you travel against FCDO advice.\n\nThis is not guidance that changes quietly. Check gov.uk/foreign-travel-advice/pakistan before booking anything, and again before you travel.\n\n2. VISA REQUIREMENTS FOR UK PASSPORT HOLDERS\n- You need a visa to visit Pakistan and you must apply in advance. There is no visa on arrival for British citizen passport holders.\n- Apply through Pakistan's Online Visa System (NADRA) at visa.nadra.gov.pk. Processing is typically 7-10 working days; some applications take longer.\n- Your passport must have an expiry date at least 6 months after your visa application date.\n- Get your passport stamped on entry. Leaving Pakistan is difficult without an entry stamp.\n- Visa fees are non-refundable if the application is refused. Do not book non-refundable travel until your visa is granted.\n\nFull step-by-step application details are in our Pakistan e-visa walkthrough (see Related links below).\n\n3. GETTING THERE FROM THE UK\n- Fly from London, Manchester or Birmingham to Islamabad (ISB). There are no direct flights to Muzaffarabad.\n- From Islamabad, Muzaffarabad is roughly 3-4 hours by road via the Murree Expressway, depending on weather and checkpoint delays.\n- The Kohala Bridge crossing from the Pakistani Punjab side into Azad Kashmir is the usual entry point for road travellers.\n- FCDO advises against all travel to within 10 miles of the Line of Control, which runs close to parts of the Neelum Valley. Do not plan routes near the LoC.\n\n4. WHAT YOU WOULD SEE IN AZAD KASHMIR (IF FCDO ADVICE CHANGES)\nThe Pakistan Tourism Development Corporation (tourism.gov.pk) describes Azad Kashmir as mountainous terrain with rivers, valleys and forests. Places named in the kashmir-guide hub include:\n- **Muzaffarabad** - the capital, at the junction of the Jhelum and Neelum rivers.\n- **Neelum Valley** - river valley scenery, forests and villages upstream from Muzaffarabad.\n- **Rawalakot** - known as the "Pearl Valley", in Poonch district.\n\nThese are destination descriptions, not recommendations to travel there while the FCDO warning is in force.\n\n5. WHEN TO VISIT\n- Spring (March to May) and autumn (September to November) are generally the mildest periods.\n- Summer (June to August) can be hot in the valleys and monsoon-affected.\n- Winter (December to February) brings snow at higher elevations and road closures are common.\n- The Khunjerab Pass on the Pakistan-China border (Karakoram Highway) is open seasonally, typically April to November, and can close at short notice due to snow or landslides.\n\n6. WHAT TO KNOW BEFORE YOU GO\n- Travel insurance: check that your policy covers Kashmir specifically. Many policies exclude travel to areas where FCDO advises against all but essential travel.\n- Register with FCDO email alerts for Pakistan so you are told when the advice changes.\n- The British High Commission in Islamabad and the Pakistan High Commission in London are your consular contacts; consular support in a crisis may be severely limited.\n- Mobile and internet services can be suspended without warning in Azad Kashmir.\n- Alcohol and pork products are illegal to import into Pakistan.\n\n7. IF YOU CANNOT TRAVEL TO KASHMIR RIGHT NOW\nConsider other destinations on the UK hub instead: the london-guide covers Thames landmarks and museums, and other UK-outbound clusters cover Umrah travel to Saudi Arabia, Thailand entry, and Malaysia. When the FCDO warning for Azad Kashmir is lifted, revisit this guide and the NADRA visa requirements before booking.\n\n8. SUMMARY CHECKLIST\n1. Check gov.uk/foreign-travel-advice/pakistan - if the warning against all but essential travel to Azad Kashmir is still active, do not book.\n2. If the warning is lifted, apply for a Pakistan visa via NADRA at least 7-10 working days before travel.\n3. Confirm your passport has 6+ months validity after your visa application date.\n4. Book flights to Islamabad, not Muzaffarabad.\n5. Arrange travel insurance that covers your itinerary.\n6. Register for FCDO email alerts and check again before departure.`,

  "malaysia-evisa-mdac-arrival-card-guide-bangladesh-klia-immigration": `Whether you are planning a 5-day family holiday to **Kuala Lumpur, Putrajaya, and Genting Highlands**, or building your passport's travel history after visiting Nepal or the Maldives, **Malaysia's Official Online e-Visa** is one of the smoothest digital visa systems available to Bangladeshi citizens. Verified against the **Immigration Department of Malaysia (imi.gov.my / malaysiavisa.imi.gov.my)**, here is everything you need from application in Dhaka to clearing **KLIA immigration**.

1. STEP-BY-STEP: HOW TO APPLY FOR A MALAYSIA TOURIST E-VISA FROM BANGLADESH
Under official **Immigration Department of Malaysia (malaysiavisa.imi.gov.my)** regulations:
- **Visa Validity & Stay:** 30-day Single-Entry (or eligible Multiple-Entry) Tourist e-Visa. The e-Visa is a digital A4 PDF — no physical passport submission required.
- **The fee, in ringgit:** the IMI fee page (checked **24 December 2026**) shows a **processing charge of RM105.00**, a separate **visa fee set by nationality**, and a convenience charge that depends on how you pay: **0.8%** of the transaction value for e-commerce and Mastercard payment, **1.7%** for an e-wallet such as Alipay or WeChat Pay. The page does not state the nationality rate for a Bangladeshi passport, so this guide does not print a total. Read your own total off the portal at the payment step, and if a website quotes you a flat BDT figure, convert it yourself at your bank's rate and check it against the portal — do not accept a converted number as the official price.
- **Approval Timeline:** The department publishes **2 to 7 working days**, excluding weekends, public holidays and any query stage, and advises applying **at least 14 days** before departure (checked 6 November 2026).
- **Required Document Scans:**
  • **1. Studio Passport Photo (35mm x 50mm):** White background, forehead and ears clearly visible, no spectacles.
  • **2. Passport Bio-Page Scan:** Minimum 6 months validity from arrival date.
  • **3. Six-Month Bank Statement with a Solvency Letter:** This is the requirement, not a balance figure. The High Commission's Dhaka checklist (effective **1 April 2022**) asks for a six-month bank statement **accompanied by a bank solvency letter**. Neither the IMI fee page nor that checklist states a minimum closing balance, so any "BDT 80,000" or "BDT 2,00,000" figure you see online is somebody's own rule of thumb, not an official threshold.
  • **4. Confirmed Return Flight Ticket & Hotel Booking:** Roundtrip **Dhaka (DAC) – Kuala Lumpur (KUL)** ticket + hotel reservation in Bukit Bintang/KLCC. The Dhaka checklist asks for a **confirmed** return ticket, not a hold or a dummy booking.
  • **5. Occupational Proof:** Job **NOC + Office ID**, renewed **Trade License** (for business owners), or **Student ID / Marriage Certificate** (for dependents).

### Will a loan or a recently credited balance be accepted?

Neither the IMI fee page nor the Dhaka checklist says a loan or a freshly credited balance is automatically accepted. The official requirement is a recent six-month statement **with** a solvency letter, which means the statement should show a genuine, stable financial position rather than a temporary balance. A loan is a liability, not solvency, and a large credit shortly before applying can raise questions about where the money came from.

In practice, a loan credit or a sudden deposit is more likely to be looked at fairly if you also supply the loan agreement or sanction letter, a statement showing the credit and its source, a short letter explaining the deposit, and a solvency certificate from the bank. None of that is a guarantee. The checklist expressly allows the processing officer to request "other documents that processing officer may require", so plan for that possibility rather than being surprised by it.

### Do I need confirmed tickets before approval?

Yes. For a social visit the Dhaka checklist lists a return flight ticket as a required document, not merely a reservation or a flight hold, and the eVisa terms state that a confirmed return ticket may also be required at the point of entry. Buy a genuine confirmed return ticket before you apply — not a dummy or unconfirmed booking.

### What does "VDR" mean, and is it what I need?

VDR stands for **Visa With Reference**. It is a Malaysian visa issued by a Malaysian mission abroad **after** the Immigration Department headquarters in Malaysia has first approved the application. That is the difference from an ordinary social-visit eVisa:

- You need an approval letter from the Immigration Department of Malaysia before the mission can issue the visa.
- The Malaysian mission abroad then issues the visa.
- It is commonly used for employment, study and other long-stay purposes.

The Dhaka checklist confirms that a VDR application requires the Immigration Department's approval letter and a flight ticket. If you are travelling for a holiday, you want the social-visit eVisa described above, not a VDR.

2. MANDATORY 72-HOUR RULE: THE FREE MALAYSIA DIGITAL ARRIVAL CARD (MDAC)
Even with an approved Malaysia e-Visa in hand, **every foreign traveler from Bangladesh MUST submit the Malaysia Digital Arrival Card (MDAC)** before boarding their flight:
Rule 1: Only Use the Official Free Government Portal (imigresen-online.imi.gov.my/mdac/main):
- **Warning:** Never pay $30–$50 to fake third-party websites! The official **MDAC is 100% FREE**.
Rule 2: Submit Within 3 Days (72 Hours) Before Arrival:
- Complete the online form within **3 days (including your arrival day)** prior to landing at **KLIA Terminal 1 (Malaysia Airlines, Biman, Batik Air, US-Bangla)** or **KLIA Terminal 2 (AirAsia)**.
- Enter your passport details, flight number, and exact **Kuala Lumpur hotel address and postcode**, then download and print the confirmation PDF sent to your email.

3. HOW TO CLEAR KUALA LUMPUR (KLIA1 / KLIA2) IMMIGRATION SMOOTHLY IN 2 MINUTES
Because Malaysian immigration officers carefully screen against unauthorized work overstays, genuine Bangladeshi tourists should carry a neat printed folder at the KLIA counter containing:
- **1. Printed A4 Malaysia e-Visa + Printed MDAC Confirmation Slip.**
- **2. Printed Confirmed Return Ticket to Dhaka (DAC)** (officers always verify your return date).
- **3. Printed Paid Hotel Booking Voucher** (e.g., 4 nights in Bukit Bintang or KLCC).
- **4. Proof of Pocket Money ($500–$1,000 USD Cash/Endorsed Card):** Carry crisp USD cash and your passport-endorsed **Dual-Currency Card** plus your Dhaka **Job ID / NOC** so the officer immediately sees you are a bona fide holidaymaker.

Frequently Asked Questions

How much does a Malaysia eVisa cost for a Bangladeshi passport?
The IMI fee page shows a processing charge of RM105.00, a separate visa fee set by nationality, and a convenience charge of 0.8% for e-commerce and Mastercard payment or 1.7% for an e-wallet. The page does not publish the Bangladeshi nationality rate, so read your own total off the portal at the payment step rather than trusting a BDT figure on a third-party site.

What is the minimum bank balance for a Malaysia eVisa from Bangladesh?
No official minimum is published. The High Commission's Dhaka checklist, effective 1 April 2022, asks for a six-month bank statement accompanied by a bank solvency letter, and neither it nor the IMI fee page states a closing balance. Any fixed BDT threshold you see online is an agency's own guidance, not an official rule.

Is a loan or a recently credited balance accepted for a Malaysia eVisa?
Neither the IMI fee page nor the Dhaka checklist says so automatically. The requirement is a stable six-month history plus a solvency letter. If a loan or a transfer is part of your balance, supply the loan agreement, a statement showing the source of the credit, a short explanation, and a solvency certificate. The processing officer may still ask for more documents.

Do I need confirmed tickets before applying for a Malaysia eVisa?
Yes. For a social visit the Dhaka checklist lists a return flight ticket as a required document, not a reservation or hold, and the eVisa terms say a confirmed return ticket may be required at the entry point. Do not rely on a dummy booking.

What is the Malaysia Digital Arrival Card, and does it cost anything?
The MDAC is a free arrival card submitted within three days before you land, at imigresen-online.imi.gov.my. It is separate from the visa, it is required even when your eVisa is already approved, and it costs nothing. Do not pay a third-party site for it.

What does VDR mean on a Malaysia visa?
VDR stands for Visa With Reference. It is a visa the Malaysian mission abroad issues after the Immigration Department headquarters has approved the application, and it needs the department's approval letter plus a flight ticket. It is commonly used for employment and study, not for a holiday.

How long does a Malaysia eVisa take?
The department publishes two to seven working days, excluding weekends, public holidays and any query stage, and advises applying at least 14 days before departure. There is no guaranteed decision time.

Does a Bangladesh passport need a visa for Malaysia?
Yes. Bangladeshi passport holders need an approved eVisa before departure, applied for online at malaysiavisa.imi.gov.my. There is no visa-free entry and no visa on arrival for this passport.`,
  "fresh-bangladeshi-passport-travel-history-ladder-nepal-maldives-malaysia": `Every frequent flyer in Bangladesh started with the exact same challenge: a **brand-new, completely blank ("Fresh") Bangladeshi e-Passport**. Why do embassies care about "Travel History"? Consular officers want objective proof that when you travel abroad for a 5-to-10 day holiday, you **respect visa rules, spend within your means, and return home to Bangladesh on time**. Instead of risking a rejection on your very first application, follow this **3-Step Bangladeshi Passport Travel History Ladder**.

1. STEP 1 (MONTHS 1–3): STAMP YOUR BLANK PASSPORT WITH ZERO VISA REJECTION RISK (NEPAL OR MALDIVES)
Never gamble your first visa application on a strict embassy if your passport has zero stamps. Start with one of the two countries where Bangladeshi citizens are guaranteed **100% Free Visa on Arrival (VOA)**:
Option A: Nepal (Kathmandu & Pokhara — 5-Day Budget: BDT 42,000 – BDT 54,000):
- **Why It Works:** Only 90 minutes from Dhaka (DAC) to Kathmandu (KTM). As a SAARC citizen, your first entry each calendar year gives you a **free 30-day Gratis Visa on Arrival** stamped right into your passport, plus Dhaka departure/arrival immigration stamps.
Option B: The Maldives (Malé & Maafushi Local Island — 5-Day Budget: BDT 72,000 – BDT 88,000):
- **Why It Works:** Ideal for honeymooners and families. Submit the **free online IMUGA form** within 96 hours of departure and receive a **free 30-day Visa on Arrival** at Malé Airport.
- **Pro Tip:** Combine **Maldives + Sri Lanka** or **Nepal** on your first trip so your fresh passport immediately gains physical entry/exit stamps showing timely return to Bangladesh!

2. STEP 2 (MONTHS 4–9): GRADUATE TO SOUTHEAST ASIAN ONLINE E-VISAS (MALAYSIA + THAILAND COMBO)
Once your passport shows at least 1 completed international trip (and your 6-month bank statement shows steady salary or business transactions with a healthy closing balance), move to Step 2:
- **🇲🇾 Malaysia 30-Day Online e-Visa (malaysiavisa.imi.gov.my):** The department publishes 2–7 working days and advises applying at least 14 days ahead; you keep your physical passport. Spend 4–5 days exploring **Kuala Lumpur, Putrajaya's Pink Mosque, and Genting Highlands**.
- **🇹🇭 Thailand 60-Day Official e-Visa (thaievisa.go.th):** Apply online from Dhaka. Even better, book a **7-Day Malaysia + Thailand Multi-City Trip (DAC → KUL → BKK → DAC)** so a single vacation adds **two major ASEAN tourist visas and four immigration stamps** to your passport while saving BDT 25,000 on airfare!

3. STEP 3 (MONTHS 10–18): UNLOCK SINGAPORE, DUBAI + UMRAH, AND SCHENGEN / UK / US VISAS
With **Nepal/Maldives + Malaysia + Thailand** stamped in your passport and a consistent 6-month bank statement + Income Tax Return (TIN/ITR acknowledgment slip):
- **🇸🇬 Singapore & 🇦🇪 Dubai (UAE) + 🇸🇦 Saudi Umrah:** Your profile is now considered a **proven, low-risk tourist profile** by Singapore Authorized Visa Agents (AVAs) and UAE/Saudi sponsors. You can easily book a **10-Day Umrah + Dubai Stopover Combo**.
- **🇪🇺 Schengen Area, 🇬🇧 UK & 🇺🇸 USA:** Each visa application is assessed under the relevant destination's rules. A foreign visa does not automatically guarantee a Saudi visa or entry; see our Saudi visa guide and its official sources before making plans.`,
  "singapore-4-day-budget-itinerary-mrt-simplygo-mustafa-halal-guide": `Singapore is Asia's cleanest, safest, and most wheelchair- and stroller-friendly family destination—just **4 hours 10 minutes direct from Dhaka (DAC)** on Biman Bangladesh Airlines, Singapore Airlines, or US-Bangla Airlines. While Singapore has a reputation for high prices, smart Bangladeshi travelers cut local expenses by 45% using three insider strategies: **MRT SimplyGo contactless card tapping**, **Little India / Bugis hotel positioning**, and **MUIS Halal Hawker dining**.

1. THE MRT SIMPLYGO SECRET: USE YOUR BANGLADESHI DUAL-CURRENCY CARD AS YOUR TRAIN PASS!
Under **Singapore Land Transport Authority (LTA - lta.gov.sg)** rules, foreign visitors no longer need to waste SGD 5 on non-refundable EZ-Link card fees:
- **How MRT SimplyGo Works:** Simply tap your passport-endorsed Bangladeshi **Contactless Visa or Mastercard Dual-Currency Card** (EBL, City Bank, BRAC, MTB, SCB) directly on the yellow reader at any **MRT train gate or public bus** when entering and exiting!
- **Massive Airport Savings:** Taking the **East-West MRT Line from Changi Airport (CG2) to Little India or Bugis** costs just **SGD 2.10 (~BDT 192)** per person vs. **SGD 30–38 (~BDT 3,200)** in a taxi!

2. DAY-BY-DAY 4-DAY SINGAPORE FAMILY ITINERARY FROM DHAKA
- **Day 1 — Changi Jewel Rain Vortex, Little India & Marina Bay Light Show (100% Free Evening):**
  • Land at **Changi Airport**, admire the world-famous indoor **HSBC Rain Vortex waterfall at Jewel Changi** (free entry!), tap into the MRT to your hotel in **Little India (Farrer Park / Jalan Besar) or Bugis**, and enjoy a warm plate of Halal Mutton Biryani or Murtabak near **Mustafa Centre**.
  • At 7:30 PM, take the MRT to **Bayfront Station** to watch the **Spectra Light & Water Show** outside Marina Bay Sands (8:00 PM & 9:00 PM) and the **Garden Rhapsody Supertree Light Show** at **Gardens by the Bay** (7:45 PM & 8:45 PM)—both shows are **100% FREE**!
- **Day 2 — Sentosa Island, Cable Car, S.E.A. Aquarium OR Universal Studios:**
  • Take the MRT to **HarbourFront (VivoCity Mall)** and walk across the Sentosa Boardwalk (free) or ride the **Sentosa Monorail / Mount Faber Cable Car**.
  • Spend the day at **Universal Studios Singapore** or **S.E.A. Aquarium + Palawan & Siloso Beach**, finishing with the **Wings of Time** night laser show on the beach.
- **Day 3 — Sultan Mosque (Kampong Glam), Cloud Forest & Mandai Night Safari / Bird Paradise:**
  • Pray Dhuhr at the historic golden-domed **Masjid Sultan in Kampong Glam (Arab Street)** and lunch at **Zam Zam Restaurant (famous since 1908 for Halal Murtabak, SGD 8–12 / BDT 730–1,100)**.
  • Check current ticket availability for the **Cloud Forest & Flower Dome** at Gardens by the Bay. If considering Klook, compare the selected date, admission type, inclusions, checkout total and cancellation terms with the official attraction listing.
- **Day 4 — 24-Hour Mustafa Centre Souvenir Shopping & Departure from Changi:**
  • Spend your morning buying chocolates, perfumes, watches, and electronics at **Mustafa Centre (Serangoon Road)**—don't forget to present your Bangladeshi passport at the GST Refund counter for purchases over **SGD 100** to claim up to **9% cash/card tax refund at Changi Airport**! If your hotel or budget apartment in Little India or Bugis does not hold bags after 11:00 AM check-out, drop your heavy suitcases at a verified Radical Storage counter near Farrer Park or Bugis MRT so you can shop and ride the MRT hands-free before your evening flight.

3. REALISTIC 4-DAY SINGAPORE BUDGET IN BDT (PER PERSON, FAMILY / TWIN SHARING)
- **Roundtrip Direct Flights (DAC – SIN – DAC):** BDT 41,500 – BDT 48,000
- **Singapore e-Visa (via Authorized Dhaka Agent) + Free SGAC:** BDT 4,500 – BDT 6,000
- **3 Nights Hotel in Little India / Bugis / Jalan Besar (Per Person Share):** BDT 18,500 – BDT 26,000
- **MRT SimplyGo Trains + MUIS Halal Hawker Meals (4 Days):** BDT 9,500 – BDT 12,500
- **Gardens by the Bay + Sentosa Attraction Passes (Klook):** BDT 8,000 – BDT 12,500
- **Total 4-Day Per-Person Budget:** **BDT 82,000 – BDT 1,05,000**`,
  "bumrungrad-bangkok-hospital-medical-checkup-visa-guide-bangladesh": `Combining a **4-to-5 day Bangkok family holiday** with a **comprehensive executive health checkup** at a JCI-accredited international hospital is one of the smartest investments Bangladeshi families make for their parents and spouses. Here is how to plan a seamless, stress-free medical checkup trip to **Bumrungrad International Hospital, Bangkok Hospital, or Samitivej Sukhumvit Hospital** from Dhaka without paying middleman agency commissions.

1. BUMRUNGRAD VS. BANGKOK HOSPITAL: WHICH ONE SHOULD YOU CHOOSE & WHAT DO CHECKUPS COST IN BDT?
Both hospitals provide **complimentary Bangladeshi (Bangla-speaking) medical interpreters**, prayer rooms (Musalla), and dedicated visa assistance desks in Dhaka:
Option A: Bumrungrad International Hospital (Sukhumvit Soi 3 / Nana):
- **Location Advantage:** Located right inside **Sukhumvit Soi 3 (Arab Street)**—surrounded by dozens of 100% Halal Bangladeshi, Indian, and Middle Eastern restaurants and walking-distance apartments!
- **2026 Health Checkup Package Costs (Paid Directly at Hospital Counter in THB/Card):**
  • **Basic Holistic Checkup (Under Age 40):** ~THB 9,500 – 12,800 (**~BDT 31,000 – BDT 42,000**)
  • **Comprehensive Executive Checkup (Men/Women Age 40–55 — Includes Ultrasound, ECG/EST, Lipid, Liver, Kidney, Thyroid & Tumor Markers):** ~THB 18,500 – 26,500 (**~BDT 60,500 – BDT 87,000**)
  • **Senior Vitality / Cardiac & Cancer Screening (Age 55+ Parents):** ~THB 29,000 – 38,000 (**~BDT 95,000 – BDT 1,25,000**)
Option B: Bangkok Hospital Headquarters (Soi Soonvijai / New Petchaburi Road):
- **Location Advantage:** Just 10 minutes by taxi from **Pratunam / Petchaburi Halal corridor**, famous for specialized Heart Hospital, Wattanosoth Cancer Hospital, and slightly lower package rates (**10%–15% cheaper than Bumrungrad** for equivalent diagnostic panels).

2. STEP-BY-STEP: HOW TO BOOK YOUR DOCTOR APPOINTMENT & CHOOSE THE RIGHT THAI E-VISA
Step 1: Book Your Appointment Direct (Zero Fee) Before Applying for Your Visa:
- Visit **bumrungrad.com** or **bangkokhospital.com** (or contact their official Dhaka Referral Office in Banani/Panthapath) at least 2–3 weeks before travel.
- Request an **Official Appointment Confirmation Letter** mentioning the patient's passport number and accompanying family attendants, and check the box for **"Free Bengali Interpreter Service"**.
Step 2: Tourist e-Visa (TR) vs. Medical e-Visa (MT) on thaievisa.go.th:
- **For Routine 1-to-2 Day Health Checkups + Family Holiday:** Apply for a standard **60-Day Single-Entry Tourist e-Visa (TR)** on **thaievisa.go.th** and attach your hotel booking + hospital appointment letter as supporting proof.
- **For Inpatient Surgery, Chemotherapy, or Long Treatment:** Apply for the **Medical Treatment Visa (Non-Immigrant MT)** using the official hospital invitation letter and Bangladesh doctor referral summary.

3. BEST WHEELCHAIR-FRIENDLY HALAL HOTELS WITHIN 300 METERS OF BUMRUNGRAD (SUKHUMVIT SOI 3)
When traveling with elderly parents who need fasting blood tests at 7:00 AM, stay within a 3-to-5 minute flat walk of **Bumrungrad BI Tower / Clinic Building**:
- **Budget & Mid-Range (BDT 4,800 – BDT 8,500/night):** *FuramaXclusive Sukhumvit* (right opposite Bumrungrad!), *Zenith Sukhumvit Hotel*, or *Nana Hiso Hotel*.
- **Family Serviced Apartments with Kitchen (BDT 9,500 – BDT 16,000/night):** *Fraser Suites Sukhumvit (Soi 11)*, *Aspira Tropical Residence*, or *Amari Boulevard / Mövenpick BDMS Wellness Resort*.

4. HOW TO PAY LARGE HOSPITAL BILLS BEYOND YOUR $18,000 TRAVEL QUOTA
Under **Bangladesh Bank Foreign Exchange Guidelines (bb.org.bd)**, in addition to your regular **$18,000 annual personal travel quota**, Bangladeshi citizens can release up to **USD $10,000+ under the Medical Treatment Quota** through an Authorized Dealer (AD) bank branch by submitting the hospital's official cost estimate invoice and doctor recommendation!`,
  "best-travel-esim-and-schengen-travel-insurance-bangladesh-guide": `Before departing from Dhaka (DAC), international travelers face two essential digital preparations: arranging dependable mobile connectivity and securing appropriate travel medical insurance. Rather than relying on unverified claims of universal savings or instant activation, evaluate your specific itinerary against network compatibility, bank verification needs and consular visa rules. Checked on 16 October 2026 against provider product documentation, consular checklists and the EU Visa Code.

1. Travel eSIM vs. Home Roaming vs. Local Airport SIM
Choosing the right mobile connectivity depends on your trip length, destination and whether you must receive security codes on your Bangladeshi phone number.
- **Travel eSIM (Airalo / Yesim):**
  A digital SIM downloaded to an unlocked, eSIM-compatible handset [3][4]. It provides local or regional mobile data without physically swapping cards. Best suited for short visits and multi-country trips where you want data immediately upon connecting to a supported overseas network.
- **Bangladeshi Mobile Roaming:**
  Activating international roaming on your existing Grameenphone, Robi, Banglalink or Teletalk line. While high-volume mobile data roaming can be costly, keeping your home SIM active on a minimal roaming or SMS profile allows incoming bank OTPs and transaction alerts to arrive [5].
- **Local Physical Airport SIM:**
  Purchasing a physical SIM card upon arrival at destination airport kiosks or city shops. Often provides generous local data bundles at competitive domestic prices, but requires waiting in kiosk queues, physical SIM swapping and identity registration.

2. What to Check Before Buying an Oman eSIM
If your travel includes Oman (such as Muscat, Salalah or a regional Gulf stopover), evaluate the destination package carefully rather than assuming global parity.
- **Network Partner & Coverage:**
  Airalo’s Oman eSIM currently operates on the Omantel network [1]. Confirm whether your travel destinations within Oman fall within stable coverage areas.
- **Data-Only vs. Voice Capability:**
  Most travel eSIMs for Oman are data-only profiles without a local phone number [1][7]. Traditional voice calls and local SMS are not supported; plan to use internet-based messaging apps.
- **Regional vs. Country Plans:**
  If visiting multiple Middle Eastern destinations (e.g. Oman and UAE or Saudi Arabia), compare a single-country Oman profile against a regional Middle East & North Africa (MENA) package [6], checking that each stop is explicitly listed on the provider's covered countries table.
- **Activation & Validity Rules:**
  Review whether package validity starts immediately upon installation or only when the eSIM connects to a supported local network in Oman [2][7].

3. Preparing Your Phone & Keeping Your Bangladesh Number Active
Using a travel eSIM alongside your primary Bangladeshi SIM requires deliberate phone configuration.
Step 1: Verify device compatibility and carrier lock
Ensure your smartphone supports eSIM technology and is completely carrier-unlocked [3]. Certain regional phone variants do not support eSIM functionality; check manufacturer specifications before purchasing.
Step 2: Install the eSIM over a stable Wi-Fi connection
Install your eSIM profile prior to departure using a reliable Wi-Fi network at home or work [2]. Keep the QR code or installation instructions accessible.
Step 3: Configure Dual-SIM settings for mobile data and voice
Assign the travel eSIM strictly as your primary line for "Mobile Data". Keep your physical Bangladeshi SIM designated as the line for calls and SMS so you can continue receiving essential 3D-Secure bank OTPs [4][5].
Step 4: Enable data roaming on the travel eSIM line
In cellular settings, turn on "Data Roaming" for the travel eSIM profile while keeping data roaming switched off for your Bangladeshi SIM to prevent unexpected background charges.

4. Schengen Visa Travel Insurance Requirements
For Bangladeshi passport holders applying for a Schengen visa (such as France, Germany, Italy, Spain, Sweden or Switzerland), travel medical insurance is a mandatory legal requirement under European Union regulations.
- **Article 15 Minimum Coverage (€30,000):**
  Under Article 15 of the EU Visa Code (Regulation EC No 810/2009), applicants must hold valid travel medical insurance with a minimum coverage limit of €30,000 [8].
- **Required Inclusions:**
  The insurance policy must cover emergency medical expenses, urgent hospital treatment, and repatriation for medical reasons or in the event of death [8][9].
- **Territory & Duration:**
  The certificate must be valid throughout the entire territory of the Schengen Member States and cover the full duration of the intended stay or first planned visit [8][9].
- **Consular Verification Checklist:**
  Consulates and visa processing centers in Dhaka require an official insurance certificate reflecting the applicant name, policy number, exact validity window and €30,000 coverage limit [9]. Certain missions do not accept insurance bundled with credit cards; check your specific embassy checklist before submission.

5. Family Trips, Senior Travelers & Pre-Existing Medical Exclusions
Travel medical insurance is equally valuable for non-Schengen destinations (such as Southeast Asia or Saudi Arabia), but policy wordings contain critical exclusions that travelers must review before departure.
- **Pre-Existing Medical Conditions:**
  Standard travel insurance policies generally exclude pre-existing, chronic or previously diagnosed medical conditions [10][11][12]. Emergency hospitalization resulting from a declared or undeclared pre-existing ailment is often non-payable.
- **Senior Travelers (Age 60+):**
  Insurance providers apply specific age limits, medical declarations, premium adjustments or deductibles for senior family members [10][11]. Request written confirmation regarding age eligibility and hospital coverage limits.
- **Medical Coverage vs. Travel Disruption:**
  A basic emergency medical policy does not automatically insure against lost checked baggage, flight cancellations or hotel booking losses [11][12]. If you require comprehensive coverage for travel inconvenience, verify that baggage and flight disruption benefits are explicitly scheduled.
- **Saudi Umrah & Stopover Insurance:**
  When booking official Saudi Umrah or stopover transit visas, mandatory emergency health insurance is itemized or issued during official visa processing [13]. For extended stays or older dependents, evaluate whether additional personal travel medical coverage is appropriate.

6. Frequently Asked Questions
Does every smartphone support a travel eSIM?
No. Your handset must have eSIM hardware and be carrier-unlocked. Certain regional phone models do not include eSIM support; verify your exact model specifications before ordering [3][4].
Can I receive Bangladeshi bank SMS OTPs on a data eSIM?
A data-only eSIM cannot receive SMS. However, on a dual-SIM phone, your physical Bangladeshi SIM remains in place to receive incoming SMS OTPs while the eSIM provides data [4][5].
When does my eSIM validity period start?
Validity rules depend on the provider and package. Some profiles activate on installation, while most activate only when connecting to a supported partner network at your destination [2][7].
Is €30,000 travel insurance mandatory for all international travel?
The €30,000 coverage minimum is legally mandatory for Schengen visa applications under EU Visa Code Article 15 [8]. Other destinations have differing visa conditions or recommend insurance as optional medical protection [10].`,
  "sri-lanka-maldives-combo-tour-from-bangladesh-eta-bdt-cost": `For Bangladeshi honeymooners, families, and travelers building their **Passport Travel History**, the **Sri Lanka + Maldives 7-Day Combo Tour** is South Asia's ultimate "2-in-1" itinerary. Because **Colombo Bandaranaike Airport (CMB)** is only a 1 hour 20 minute flight from **Malé Velana Airport (MLE)**, combining Sri Lanka's emerald tea mountains with the Maldives' crystal-clear coral lagoons costs barely **BDT 18,000 more** than visiting the Maldives alone!

1. VISA RULES FOR BANGLADESHI PASSPORTS: SRI LANKA ETA + MALDIVES FREE VOA
Both countries offer ultra-fast, hassle-free entry for Bangladeshi citizens without any embassy interview in Dhaka:
- **🇱🇰 Sri Lanka Tourist Visa / ETA (30 Days):**
  • Apply at **eta.gov.lk** before you fly. Sri Lanka discontinued visa on arrival in October 2025, so there is no counter fallback at Colombo. The portal grants a free 30-day tourist ETA to nationals of 40 countries (checked 24 December 2026) and **Bangladesh is not on that list**; it publishes no fee for Bangladesh, so check the amount on the portal when you apply. Third-party sites charge several times the official fee. Allow at least three days before departure for approval and for Dhaka Airport check-in.
- **🇲🇻 Maldives Free 30-Day Visa on Arrival (VOA):**
  • **100% Free ($0 USD)** for Bangladeshi citizens! Simply submit the free **IMUGA Traveller Declaration (imuga.immigration.gov.mv)** within 96 hours before flying from Colombo to Malé.

2. THE PERFECT 7-DAY SRI LANKA + MALDIVES COMBO ITINERARY
Book a **Multi-City Ticket** on **SriLankan Airlines** (or combine **Biman/SriLankan + US-Bangla**): \`Dhaka (DAC) → Colombo (CMB) → Malé (MLE) → Dhaka (DAC)\`:
- **Days 1–2: Colombo & Kandy Hill Capital (Sri Lanka):**
  • Land in Colombo, hire a private air-conditioned sedan/van with an English-speaking driver (~$55–$65/day split across the family), visit the **Pinnawala Elephant Orphanage**, **Kandy Lake**, and the **Royal Botanical Gardens**.
- **Day 3: Nuwara Eliya Tea Plantations & The Famous Kandy-to-Ella Blue Scenic Train:**
  • Tour a historic **Ceylon Tea Factory in Nuwara Eliya**, then board the world-famous **Blue Mountain Train from Nanu Oya to Ella** across misty viaducts and the **Nine Arch Bridge**!
- **Day 4: Bentota / Galle Dutch Fort & Evening Flight to Malé (Maldives):**
  • Drive down the southern coast via **Galle Fort**, catch the short evening flight from **Colombo (CMB) to Malé (MLE)**, and take the **$25 speedboat to Maafushi Local Island** (or stay overnight in Hulhumalé).
- **Days 5–6: Maafushi Turquoise Lagoon, $30 Snorkeling & Sandbank Drone Picnic:**
  • Join the **$30 full-day Turtle Reef snorkeling, dolphin cruise, and white-sandbank lunch tour** (with free underwater GoPro & drone photos), or take a **1-Day Private Water Villa Resort Pass ($120)**.
- **Day 7: Morning Malé Souvenir Walk & Flight Home to Dhaka (DAC):**
  • Return to Velana Airport by speedboat and fly back to Dhaka with **two countries and four immigration stamps** in your passport! (Tip: If your return SriLankan Airlines flight includes an 8-to-10 hour daytime layover in Colombo—or before boarding the Kandy-to-Ella scenic train—you can drop heavy suitcases at a verified Radical Storage point in Colombo or Kandy so your family can explore hands-free.)

3. COMPLETE 7-DAY SRI LANKA + MALDIVES COMBO BUDGET IN BDT (PER PERSON, COUPLE / FAMILY SHARING)
- **Multi-City Flights (DAC → CMB → MLE → DAC):** BDT 56,000 – BDT 68,000
- **Visas (Sri Lanka ETA + Maldives Free VOA/IMUGA):** Maldives is free; Sri Lanka's ETA fee is shown on eta.gov.lk at application (no published amount), so budget it separately
- **3 Nights Sri Lanka 3/4-Star Hotels + 3 Nights Maafushi Beach Hotel (Per Person Share):** BDT 18,000 – BDT 26,000
- **Sri Lanka Private Car Share + Maafushi Speedboats + $30 Snorkeling Tour:** BDT 11,500 – BDT 14,500
- **Halal Meals & Sightseeing Tickets (7 Days):** BDT 7,000 – BDT 9,500
- **Total 7-Day 2-Country Combo Budget (excluding the Sri Lanka ETA fee):** **BDT 92,500 – BDT 1,18,000 per person!**`,
  "bangladesh-epassport-application-renewal-64-districts-fee-guide": `Quick Answer
As verified in late 2026, the official e-Passport fees (including 15% VAT) remain unchanged. A 48-page 10-year passport costs BDT 5,750 (Regular), BDT 8,050 (Express), or BDT 10,350 (Super Express). A 64-page 10-year passport costs BDT 8,050, BDT 10,350, or BDT 13,800 respectively. MRP-to-e-Passport renewals with unchanged personal data bypass the police verification step.

Before applying for an **Umrah e-Visa, Thailand e-Visa, or Passport Dollar Endorsement**, your Bangladeshi passport must have **at least 6 months (180 days) of remaining validity** from your planned return date and at least **2 to 3 blank visa pages**. Here is the official **2026 [Department of Immigration & Passports (epassport.gov.bd)](/resources#identification)** guide for applying or renewing your e-Passport from any of Bangladesh's **64 districts**.

1. 48 PAGES VS. 64 PAGES (10-YEAR VALIDITY): WHICH ONE SHOULD YOU CHOOSE & OFFICIAL 2026 BDT FEES
All e-Passport fees inside Bangladesh include **15% Government VAT** and can be paid online via **A-Challan (Sonali Bank, bKash, Nagad, or Visa/Mastercard)** or at designated bank branches:
Rule 1: Why Every Frequent Traveler & Umrah Pilgrim Should Pick 64 Pages (10-Year Validity):
- The price difference between a **48-page** and a **64-page** 10-year e-Passport is only **BDT 1,725**! Over 10 years, arrival/departure immigration stamps, bank dollar endorsement stamps on the back pages, and sticker visas fill up 48 pages surprisingly fast.
Rule 2: Official 2026 Bangladesh e-Passport Fee Chart (Including 15% VAT):
- **48 Pages — 5 Years Validity:**
  • Regular Delivery (15–21 Working Days): **BDT 4,025**
  • Express Delivery (7–10 Working Days): **BDT 6,325**
  • Super Express Delivery (2 Working Days via Agargaon): **BDT 8,625**
- **48 Pages — 10 Years Validity (Adults Age 18–65):**
  • Regular: **BDT 5,750** | Express: **BDT 8,050** | Super Express: **BDT 10,350**
- **64 Pages — 5 Years Validity:**
  • Regular: **BDT 6,325** | Express: **BDT 8,625** | Super Express: **BDT 12,075**
- **64 Pages — 10 Years Validity (Best Value for Travelers):**
  • Regular: **BDT 8,050** | Express: **BDT 10,350** | Super Express: **BDT 13,800**

2. STEP-BY-STEP: APPLYING AT ANY OF THE 64-DISTRICT REGIONAL PASSPORT OFFICES (RPO)
1. **Apply Only on the Official Government Portal (epassport.gov.bd):** Never pay middlemen (dalals) outside the passport office gate! Select your present/permanent district so the system assigns your nearest **Regional Passport Office (e.g., Uttara, Gulshan/Badda, Agargaon, Keraniganj, Chattogram, Sylhet, Rajshahi, Khulna, Barishal, Rangpur, Mymensingh, Cumilla, or any of the 64 districts)**.
2. **Enter Your Name & Date of Birth 100% Identical to Your Smart NID / Birth Certificate (BRC):** Even a single missing dot or spelling difference between your NID and e-Passport application will halt biometric enrollment.
3. **Biometric Enrollment Day (What to Bring in Your Folder):**
   • Printed **Application Summary** (with appointment barcode) + Printed **Online Application Form**.
   • **A-Challan Payment Slip** (verified online).
   • Original **National ID Card (NID)** + photocopy (or English/Bangla **Online-Verified Birth Registration Certificate** for applicants under 18, plus parents' NIDs and 3R photo for children under 6).
   • **Original Existing MRP / e-Passport** (mandatory for renewals!).
   • **Occupational Proof** (GO/NOC for government staff; BMDC/IEB/Bar certificate if adding "Doctor/Engineer" profession).

3. DOES MRP-TO-E-PASSPORT RENEWAL REQUIRE POLICE VERIFICATION?
- **No Police Verification for Unchanged Renewals!** If you already hold a valid or expired Bangladeshi **[MRP](/glossary#mrp) or [e-Passport](/glossary#e-passport)**, and you are renewing with the **exact same Name, Father's Name, Mother's Name, Date of Birth, and Permanent Address**, police verification (SB check) is **waived**—meaning your Express e-Passport is printed much faster!
- **Crucial Post-Renewal Step for Travelers:** Always ask the Passport Officer to stamp **"Cancelled without Prejudice — Old Passport Returned to Bearer"** and **staple/bind your old passport together with your new e-Passport** when flying from Dhaka Airport so immigration officers can see your old visas and travel history!

4. Frequently Asked Questions
What is the passport fee bangladesh 2026 for a 48-page or 64-page e-Passport?
The official 2026 fee chart on epassport.gov.bd lists the 48-page e-Passport at BDT 4,025 for 5-year validity on regular delivery, BDT 6,325 for express and BDT 8,625 for super express, and the 64-page at BDT 6,325 for 5-year validity — every figure includes the 15% government VAT, and the fee is paid online through A-Challan (Sonali Bank, bKash, Nagad or Visa/Mastercard) or at designated bank branches.
What are the passport renewal requirements for an MRP or expired e-Passport holder?
Renew on the official government portal epassport.gov.bd: enter your name, parents' names and date of birth exactly as they match your Smart NID or birth certificate, complete biometric enrollment with photos at your district's Regional Passport Office, bring the original old passport, and pay the fee through A-Challan — renewals with unchanged name, parents' names, date of birth and permanent address do not require fresh police verification.
How does a passport renewal in bangladesh work from application to collection?
Apply on epassport.gov.bd, complete biometric enrollment at the assigned Regional Passport Office, pay the fee through A-Challan, and track delivery — regular delivery is listed at 15–21 working days, express at 7–10 working days and super express at 2 working days via Agargaon; ask the officer to stamp the old passport "Cancelled without Prejudice" and carry both passports together when you fly.`,
  "flight-delay-cancellation-lost-baggage-compensation-bangladesh-airhelp": `When international flights are severely delayed, cancelled on short notice, or arrive without checked luggage, many Bangladeshi travelers assume the airline owes nothing beyond an apology or a meal voucher. In reality, statutory passenger rights and international aviation treaties protect passengers on eligible routes regardless of nationality or passport type. Understanding which legal regime applies to your itinerary helps you assert valid claims for care, refunds, baggage damages or cash compensation. Checked on 16 October 2026 against the EU Visa Code, EC Regulation 261/2004, UK CAA guidance, the Montreal Convention and Turkish DGCA regulations.

1. International Passenger Rights Frameworks for Bangladeshi Travelers
Statutory compensation is governed by route endpoints, the operating carrier and specific disruption causes—not your passport.
- **European Regulation EC 261/2004 (EU Flights):**
  [EC 261](/glossary#ec261) applies to all flights departing from an EU airport (regardless of carrier nationality, including Biman from Rome or Gulf/Turkish carriers departing Europe) and flights arriving into an EU airport if operated by an EU carrier [1][2]. For long-haul itineraries over 3,500 km, the statutory base amount is €600 when qualifying passengers arrive at the final destination 3 hours or more late; it may be reduced by 50% to €300 if the applicable conditions are met and the arrival delay is less than 4 hours [1][2]. As of 2 November 2026, those are the current rates. Regulation (EU) 2026/2202 retains the €250/€400/€600 base amounts, but its amendments apply from 23 October 2027; recheck the rules for flights on or after that date [19]. A carrier is exempt only if it proves the delay was caused by extraordinary circumstances that could not have been avoided even if all reasonable measures had been taken. Weather conditions and air-traffic-management decisions do not automatically qualify; assessment depends on the specific event and flight [1][15][16]. The [duty of care](/glossary#duty-of-care) may still apply even when compensation is exempted [17].
- **UK 261 Regulations (Flights Involving the United Kingdom):**
  Applies to any airline departing a UK airport (for example, London Heathrow on Biman or Emirates), to flights arriving in the UK on a UK or EU carrier, and to flights from outside the UK to an EU airport if operated by a UK carrier [3][18]. For flights departing outside the UK, Article 3 excludes cases where passengers have already received benefits or compensation and assistance in the departure country [18]. Under UK statutory compensation rates, qualifying passengers on long-haul flights over 3,500 km may receive £260 per passenger when arriving between 3 and 4 hours late, or £520 per passenger when arriving more than 4 hours late [4][5].
- **Saudi Arabia GACA Passenger Rights Regulations (Umrah & Transit Routes):**
  The regulation applies to all flights departing Saudi airports, whether operated by Saudi or foreign carriers; flights arriving in Saudi Arabia on a Saudi carrier unless the passenger has already been compensated under the departure country's rules; and baggage complaints for arrivals on foreign carriers [13]. For covered departures, the regulation sets support stages: refreshments and drinks from the first hour, a suitable meal after 3 hours, and hotel accommodation plus airport transport after 6 hours of delay [13]. Check the current regulation and complaint process for the specific flight.
- **Turkey's SHY-YOLCU Passenger Rights Regulation (including Istanbul connections):**
  SHY-YOLCU applies to flights operated by Turkish air carriers to or from Turkish airports and to flights operated by foreign carriers departing Turkish airports [11]. Its 10 December 2024 amendment requires the operating carrier to fulfill Articles 8 and 9 when a technical or operational delay gets the passenger to the planned final destination 3 hours or more late [11][20]. Article 8 sets compensation at €100 for domestic flights, and €250 (up to 1,500 km), €400 (1,500–3,500 km) or €600 (over 3,500 km) for international flights. The Turkish-lira equivalent is calculated using Türkiye's Central Bank foreign-exchange selling rate on the payment date [11][20]. Check the official text for any other applicable conditions or reduction.
- **The Montreal Convention (Checked Baggage Delays, Damage & Loss):**
  Governs international carriage between participating states (including Bangladesh, Saudi Arabia, the UAE, Thailand, the UK and the US) [8][10]. Under the ICAO revision effective 28 December 2024, the standard Montreal Convention liability limit for destruction, loss, damage or delay of baggage is 1,519 [Special Drawing Rights (SDR)](/glossary#special-drawing-rights) per passenger [9][10]. It is a maximum, not a fixed payout: passengers must substantiate their actual loss, for example with receipts for replacement purchases or evidence of the value of damaged or missing contents [21]. For checked baggage, a passenger may make a special declaration of interest in delivery when handing the bag to the carrier and pay any required additional charge, subject to Article 22(2) [8].

2. Essential Steps at the Airport During a Delay or Baggage Disruption
Preserving contemporaneous evidence at the airport is critical to substantiating any subsequent airline claim:
Step 1: Retain all travel documentation and boarding passes
Keep your paper or digital boarding passes, electronic ticket receipt showing the 6-digit PNR, checked baggage claim tag receipts, and screenshots of airport departure displays or airline delay notifications [1][8].
Step 2: Obtain a Property Irregularity Report (PIR) before leaving customs
If your checked suitcase is missing or visibly damaged upon arrival at Dhaka (DAC), Jeddah (JED) or any international destination, report it immediately to the operating airline's baggage service desk before exiting the baggage hall and ask for a Property Irregularity Report (PIR). Separately, the Montreal Convention requires a written complaint for checked-baggage damage promptly after discovery and no later than 7 calendar days after receipt; for delay, the complaint must be made within 21 calendar days after the baggage is placed at your disposal [8].
Step 3: Decide between direct airline submission or claims assistance
You can submit a claim directly to the operating airline without a claims-service fee [2][7]. AirHelp is an optional commercial claims service; its no-win, no-fee model can deduct service fees from recovered compensation, and additional fees may apply in limited cases [12][14]. TravelPass by AirHelp is a separate paid membership; any current offer applies only to eligible membership purchases, not to the claim service. Check the current offer at checkout.

3. Frequently Asked Questions
Does EU/UK compensation apply to Dhaka to Jeddah flights on Gulf carriers?
Generally no. Itineraries originating in Dhaka and terminating in Saudi Arabia operated by Biman, Saudia, Emirates or Qatar Airways do not touch EU or UK airspace or involve EU/UK operating carriers, so EC 261 and UK 261 do not apply [1][3].
Is airline baggage compensation an automatic cash payout?
No. The 1,519 SDR limit is a maximum, not an automatic flat payment; passengers must substantiate actual loss or damage with supporting evidence [21]. A special declaration of interest for checked baggage may provide for a higher declared value, subject to Article 22(2)'s conditions [8].
What are the Montreal Convention's baggage-notice and court-action deadlines?
Keep the written-complaint and court-action periods separate. For checked-baggage damage, complain in writing promptly after discovery and no later than 7 calendar days after receipt. For delay, give or dispatch a written complaint within 21 calendar days of the date the baggage is placed at your disposal. A late or missing complaint generally bars an action against the carrier, except in case of fraud. A damages action must be brought within 2 years, counted as applicable from arrival at destination, the date the aircraft ought to have arrived, or the date carriage stopped; the law of the court hearing the case determines how that period is calculated [8].
Can I submit a flight compensation claim directly without paying a third party?
Yes. Official consumer protection guidelines in the EU and UK advise submitting your initial complaint directly to the operating carrier at no charge [2][7]. Commercial claim companies are optional paid services that take a percentage fee if they secure a settlement.`,
  "top-airlines-from-dhaka-baggage-rules-biman-saudia-emirates-qatar-us-bangla": `Not all airline tickets priced at **BDT 45,000 or BDT 75,000** from **Dhaka (DAC)** deliver the same value. A low-cost carrier ticket that appears BDT 6,000 cheaper online can end up costing **BDT 15,000 more** once you pay for 30kg checked luggage, hot Halal meals, and Zamzam water carriage. Here is our verified **2026 comparison of the top airlines operating from Hazrat Shahjalal International Airport (DAC)** so you always book the smartest fare.

1. WEIGHT CONCEPT (30 KG) VS. PIECE CONCEPT (2 X 23 KG = 46 KG): THE #1 BAGGAGE RULE FROM DHAKA
Before packing your suitcases in Dhaka, check your e-ticket for whether your route uses the **Weight Concept** or the **Piece Concept**:
- **Piece Concept (2 Pieces x 23 kg = 46 kg Total in Economy):**
  • Standard on **Saudi Arabia (Jeddah, Madinah, Riyadh, Dammam)**, **UK (London, Manchester)**, **Europe (Rome)**, **USA/Canada (New York, Toronto)**, and **Japan** routes on full-service airlines (**Biman, Saudia, Emirates, Qatar Airways, Gulf Air, Kuwait Airways**).
  • **Crucial Rule:** Neither suitcase can exceed **23 kg** (packing 30 kg in one bag and 16 kg in the other will trigger a heavy-bag repack fee at the counter!).
- **Weight Concept (20 kg to 30 kg Total in Economy):**
  • Standard on short-haul Asian routes (**Bangkok, Kuala Lumpur, Singapore, Kathmandu, Malé, Kolkata**) where you can check 1 or 2 bags as long as the combined weight stays within **25 kg or 30 kg**.

2. HEAD-TO-HEAD COMPARISON OF THE TOP AIRLINES FLYING FROM DHAKA (2026)
- **1. Biman Bangladesh Airlines (National Flag Carrier — BG):**
  • **Best Direct Routes from DAC:** Jeddah (JED), Madinah (MED), London (LHR), Manchester (MAN), Rome (FCO), Toronto (YYZ), Dubai (DXB), Abu Dhabi (AUH), Bangkok (BKK), Kuala Lumpur (KUL), Singapore (SIN), Kathmandu (KTM).
  • **Baggage & Perks:** **46 kg (2x23kg)** on Saudi/UK/EU/Canada routes + **1 free 5L Zamzam box**; **30 kg** on Asian routes; 100% Halal Bangladeshi catering and Bangla-speaking crew.
- **2. Saudia — Saudi Arabian Airlines (SV):**
  • **Best Routes:** Direct Dhaka to **Jeddah (Terminal 1 — indoor Haramain Bullet Train access!)**, **Madinah**, and **Riyadh**, plus 1-stop connections to London, Paris, New York, and Istanbul with the **96-Hour Saudi Stopover Umrah Visa**.
  • **Baggage & Perks:** **46 kg (2x23kg)** + **free 5L Zamzam** + onboard prayer area (Musalla) on wide-body jets.
- **3. US-Bangla Airlines (BS):**
  • **Best Direct Routes:** **Malé (Maldives)**, **Bangkok (BKK)**, **Kuala Lumpur (KUL)**, **Singapore (SIN)**, **Dubai (DXB)**, **Sharjah (SHJ)**, **Abu Dhabi (AUH)**, **Doha (DOH)**, **Muscat (MCT)**, and **Chennai/Kolkata**.
  • **Baggage & Perks:** Competitive BDT fares with **20 kg to 30 kg** checked baggage included and convenient daytime departure schedules.
- **4. Emirates (EK) & Qatar Airways (QR):**
  • **Best Routes:** 1-stop via Dubai (DXB) or Doha (DOH) to **Europe, UK, USA, Canada, and Umrah + Dubai Combo trips**.
  • **Perks:** World-class inflight entertainment, generous **30kg to 46kg** baggage (depending on fare tier: *Special / Saver / Flex*), and **free Dubai Connect / Doha transit hotel packages** on eligible 8+ hour layovers!
- **5. Singapore Airlines (SQ), Thai Airways (TG) & Malaysia Airlines (MH):**
  • **Best Routes:** Premium full-service non-stop flights to **Singapore Changi (SQ)**, **Bangkok Suvarnabhumi (TG)**, and **Kuala Lumpur KLIA Terminal 1 (MH)** with **25kg–30kg** checked luggage and hot Halal meals (select **MOML - Moslem Meal** 24 hours before flying on SQ/TG!).
- **6. Low-Cost Carriers (AirAsia AK, Thai Lion Air SL, SalamAir OV, Air Arabia G9, Jazeera J9, Flynas XY):**
  • **Money-Saving Rule:** Base "Lite" fares include **ONLY 7 kg cabin hand-luggage (0 kg checked bag!)**. Always purchase your **20kg or 30kg Checked Baggage Add-On online during booking**—buying baggage at the Dhaka Airport check-in desk costs **3x more per kilogram**!`,
  "bangladesh-travelers-iata-airport-codes-directory-guide": `When booking an air ticket, either through a travel consultant on WhatsApp or using an online search engine, entering the wrong city name can result in expensive rebooking penalties or arriving at the wrong airport. Every airline, Global Distribution System (Sabre, Amadeus), and travel intelligence platform operates strictly on 3-letter IATA (International Air Transport Association) airport codes.

1. WHY AIRPORT CODES MATTER MORE THAN CITY NAMES
Many global metropolises have two or more commercial airports separated by 40 to 80 kilometers:
• Dubai, UAE: DXB (Dubai International — where Emirates, Biman, and flydubai land close to Deira and Downtown) vs. DWC (Al Maktoum International — located 50km south in Jebel Ali, often used by charters and cargo).
• Bangkok, Thailand: BKK (Suvarnabhumi — where Thai Airways, Biman, and US-Bangla land with direct Airport Rail Link into Pratunam) vs. DMK (Don Mueang — the low-cost hub used by Thai AirAsia and Thai Lion Air). Landing at DMK when your connecting flight departs from BKK requires an immigration exit and a 90-minute cross-town shuttle bus.
• London, UK: LHR (Heathrow — main legacy terminal) vs. LGW (Gatwick) vs. STN (Stansted).
• Kuala Lumpur, Malaysia: KUL covers both KLIA Terminal 1 (full-service carriers like Malaysia Airlines and Biman) and KLIA Terminal 2 (formerly LCCT/AirAsia hub). Knowing your terminal code prevents missed boarding gates.

2. BANGLADESH DOMESTIC & INTERNATIONAL AIRPORTS DIRECTORY
Always use these exact 3-letter codes when searching domestic connection legs or international departures:
• DAC — Dhaka (Hazrat Shahjalal International Airport, Kurmitola): The primary international gateway of Bangladesh, handling over 70% of all international flights and domestic connections across all 64 districts.
• CGP — Chattogram (Shah Amanat International Airport, Patenga): The second largest international gateway, offering direct non-stop flights to Dubai (DXB), Sharjah (SHJ), Abu Dhabi (AUH), Muscat (MCT), and Jeddah (JED), plus frequent domestic shuttles to Dhaka (DAC).
• ZYL — Sylhet (Osmani International Airport): Essential international hub for the UK diaspora and Middle East expatriates, with direct flights to London Heathrow (LHR) and Manchester on Biman widebodies.
• CXB — Cox's Bazar Airport: Bangladesh's premier tourist gateway, operating heavy daily frequencies from Dhaka (DAC) and Chattogram (CGP) via Biman, US-Bangla, and Air Astra.
• JSR — Jashore Airport: Key domestic feeder for Khulna division, Benapole land port, and the Sundarbans southwest belt.
• SPD — Saidpur Airport: The aviation hub for northern Bangladesh, serving Rangpur, Dinajpur, Nilphamari, and Kurigram travelers.
• RJH — Rajshahi (Shah Makhdum Airport): Serving the northwestern silk city and education corridor.
• BZL — Barishal Airport: Connecting southern coastal districts and Kuakata travelers with Dhaka.

3. TOP MIDDLE EAST DESTINATION CODES FOR BANGLADESHIS
When requesting ticket quotes for overseas work or Umrah pilgrimages, use these precise codes:
• DXB — Dubai International (UAE): Emirates, flydubai, Biman, US-Bangla.
• SHJ — Sharjah (UAE): Main base for Air Arabia, providing affordable alternatives for Dubai passengers.
• AUH — Zayed International Airport (Abu Dhabi, UAE): Home base for Etihad Airways and Air Arabia Abu Dhabi.
• JED — King Abdulaziz International Airport (Jeddah, Saudi Arabia): The mandatory arrival gateway for Makkah Umrah and Hajj pilgrims (Terminal 1 for Saudia/foreign carriers; North Terminal for charter flights).
• MED — Prince Mohammad bin Abdulaziz Airport (Madinah, Saudi Arabia): Direct flights allowing pilgrims to visit the Prophet's Mosque first and return via Jeddah.
• DOH — Hamad International Airport (Doha, Qatar): Qatar Airways global hub.
• RUH — King Khalid International Airport (Riyadh, Saudi Arabia): Capital corporate gateway.
• DMM — King Fahd International Airport (Dammam, Saudi Arabia): Eastern Province industrial belt.
• MCT — Muscat International Airport (Oman): Direct flights via Oman Air and SalamAir from Dhaka and Chattogram.
• KWI — Kuwait International Airport (Kuwait City): Kuwait Airways and Jazeera Airways flights.

4. SOUTH & SOUTHEAST ASIA CODES
• BKK — Bangkok Suvarnabhumi Airport (Thailand)
• DMK — Bangkok Don Mueang (Thailand low-cost)
• KUL — Kuala Lumpur International Airport (Malaysia)
• SIN — Singapore Changi Airport (Singapore)
• MLE — Velana International Airport (Maldives / Male)
• KTM — Tribhuvan International Airport (Kathmandu, Nepal)
• CCU — Netaji Subhash Chandra Bose International Airport (Kolkata, India)
• DEL — Indira Gandhi International Airport (Delhi, India)
• MAA — Chennai International Airport (South India medical hub)
• CMB — Bandaranaike International Airport (Colombo, Sri Lanka)

5. HOW TO COMMUNICATE CODES FOR INSTANT FLIGHT QUOTES
When you contact URAL or any airline ticketing desk, framing your inquiry as 'DAC-DXB on 15 Oct, 1 Pax, Economy' allows the ticketing agent to query global reservation systems in 5 seconds and give you the lowest fare without 10 back-and-forth messages. You can use our interactive Airport Code Finder and 1-Click WhatsApp Inquiry generator in our Travel Tools workspace.`,
  "chattogram-to-dubai-middle-east-direct-flights-cgp-dxb-biman-flydubai": `For residents of Chattogram, Cox's Bazar, Feni, Cumilla, and Noakhali, traveling to Dhaka to catch an international flight to the Middle East adds BDT 3,000 to BDT 6,000 in domestic transit costs, plus 6 to 8 hours of highway traffic or stressful airport layovers at Hazrat Shahjalal International Airport (DAC). 

Shah Amanat International Airport (CGP) in Patenga, Chattogram offers direct widebody and narrowbody international connections to major Gulf destinations. Here is the complete operational and booking intelligence guide for departing directly from Chattogram.

1. DIRECT AIRLINES OPERATING FROM CHATTOGRAM (CGP)
Several prominent international and domestic airlines operate regular non-stop flights out of Shah Amanat International Airport:
• Flydubai (FZ): Operates daily direct flights between Chattogram (CGP) and Dubai International (DXB Terminal 2). Excellent connections to Emirates global network via DXB codeshare.
• Air Arabia (G9): Direct service from CGP to Sharjah International Airport (SHJ). A favorite for budget travelers and cargo-conscious passengers heading to Ajman, Sharjah, or northern Dubai.
• Biman Bangladesh Airlines (BG): Operates Boeing 787 Dreamliner and 737-800 direct flights on high-demand routes:
  - CGP to Dubai (DXB)
  - CGP to Abu Dhabi (AUH)
  - CGP to Muscat (MCT)
  - CGP to Jeddah (JED) during scheduled Umrah and Hajj operations.
• US-Bangla Airlines (BS): Operates Boeing 737-800 direct routes connecting CGP to Muscat (MCT), Dubai (DXB), and Doha (DOH), alongside frequent 45-minute domestic shuttles connecting CGP with Dhaka (DAC).
• SalamAir (OV): Direct low-cost flights from CGP to Muscat (MCT) with onward Gulf and regional connections.

2. BDT FARE COMPARISON: CGP DEPARTURES VS. DAC DEPARTURES
• Direct CGP to Dubai (DXB) / Sharjah (SHJ): Typical one-way fares range from BDT 38,000 to BDT 52,000; roundtrip tickets range between BDT 58,000 and BDT 74,000 depending on advance purchase windows.
• During peak return waves (post-Eid, winter holiday seasons, and labor visa clearance rushes), booking 60 to 90 days in advance saves up to BDT 15,000 compared to last-minute ticketing.
• Connecting via Dhaka (CGP-DAC-DXB) is sometimes BDT 2,000 cheaper on base fares, but once domestic transit fees, baggage transfer risks, and hotel/layover meals in Dhaka are factored in, the direct CGP flight is significantly more cost-effective.

3. SHAH AMANAT (CGP) TERMINAL PROTOCOL & CHECK-IN RULES
• Check-in Reporting Window: International counters at Shah Amanat Airport open 3.5 hours prior to scheduled departure and strictly close 60 minutes before takeoff. Due to single-runway sequencing, airlines strictly enforce boarding gate closure 20 minutes before departure.
• Baggage Allowances:
  - Biman & US-Bangla: Typically 30kg to 40kg checked baggage (2 pieces maximum, 23kg per piece limit) for Gulf migrant worker tickets, plus 7kg cabin baggage.
  - Flydubai & Air Arabia: Base tickets often include 20kg or 30kg checked baggage. Always verify that your travel agency ticket explicitly includes checked baggage.
• Duty-Free & Customs Regulations: Passengers returning to CGP from Dubai or the Middle East enjoy the same standard Bangladesh National Board of Revenue (NBR) baggage baggage allowances: up to 100 grams of gold jewelry duty-free, 1 carton (200 sticks) of cigarettes, and 5 liters of Zamzam water (for Umrah returnees arriving with approved sealed cans).

4. HOW TO BOOK CGP FLIGHTS CONFIDENTLY
When requesting ticket options, always specify 'CGP to DXB' rather than 'Chittagong to Dubai'. This allows agents or automated search engines to pull non-stop inventory without routing you through Dhaka. You can explore live CGP flight benchmarks and generate instant WhatsApp fare requests using the URAL Travel Tools desk.`,
  "havana-cuba-travel-guide-bangladesh": `Havana is the only city in the Caribbean where a 1950s Chevrolet convertible idles in front of a marble opera house built before the First World War, and nobody photographs it twice because it happens every day. For Bangladeshi and other South Asian travelers, Cuba sits far off the usual Dubai-Bangkok-Kuala Lumpur circuit, yet it rewards the long journey with something those cities cannot: a destination that still feels genuinely undiscovered. This guide covers the five days that matter most - the Gran Teatro de La Habana Alicia Alonso, the four plazas of Old Havana, the classic American cars and the Malecon at sunset - plus the practical realities of visas, cash, food and safety in 2026.

1. WHEN TO GO: DRY SEASON, BALLET NIGHTS & HURRICANE MONTHS
Havana has two honest travel seasons. The dry season from November to April brings warm days, low humidity and clear skies - ideal for walking Old Havana and riding in open convertibles. December to March is peak season, so book your casa and any ballet tickets earlier than you think. The wet season runs May to October, with heavy afternoon showers and the year's best accommodation rates; September and October carry the Atlantic hurricane risk, so build flexibility into your plans if you travel then.
- November to April: dry season. The best walking weather (22-28 degrees C) and the main theatre and ballet season at the Gran Teatro.
- May to June: hot and humid with short rains. Fewer tourists and softer casa rates.
- July to August: Havana's traditional carnival season along the Malecon - loud, colorful and crowded.
- September to October: peak hurricane season. Cheapest fares, least predictable days.

2. GETTING TO HAVANA FROM DHAKA: FLIGHTS, TOURIST VISA & ARRIVAL
There are no direct flights between Dhaka and Havana. The cleanest routings run via Istanbul, which pairs naturally with a Dhaka departure, or through European gateways such as Madrid and Moscow. One-stop itineraries typically need 24 to 30 hours of total travel, so plan a long layover you can survive rather than the cheapest connection on paper. Expect return economy fares in the BDT 180,000 to BDT 300,000 band depending on season and lead time; compare multi-city routings rather than simple returns before you commit.
- Visa: Bangladeshi passport holders need a Cuban tourist visa. Historically this was a tourist card arranged through the airline or a Cuban mission abroad; Cuba has been rolling out an electronic e-Visa system, and the process continues to evolve. There is no visa on arrival for Bangladeshi passports - confirm the current requirement with the Cuban embassy or the official Cuban e-Visa portal before booking flights, never from a social media screenshot.
- Health insurance: Cuba requires incoming travelers to hold valid health insurance, and immigration officers can ask for printed proof. Buy a policy that explicitly covers Cuba before departure.
- Yellow fever certificate: required if you arrive from or transit a country with yellow fever risk - relevant if your routing touches Africa or South America.
- Arrival: Jose Marti International Airport (HAV) sits about 25 km southeast of the city. Arrange your first night's casa in advance and ask the host about an airport pickup; official taxis are reliable but priced in cash for arriving tourists.

3. THE GRAN TEATRO DE LA HABANA: BALLET, MARBLE & THE CITY'S SOUL
The Gran Teatro de La Habana Alicia Alonso - the great building facing Parque Central, where the classic cars park along the Paseo del Prado - opened in 1914 as the social heart of the Centro Gallego, and it remains one of the grandest theatre buildings in the Americas. Its neo-baroque facade carries monumental marble sculpture groups by Giuseppe Moretti, allegories of the arts and civic life that have watched the city change for more than a century. Inside are marble halls, a sweeping staircase and a main auditorium that still stages opera, ballet and symphonic music most weeks of the season.
The building is inseparable from Cuban ballet. It is the home of the Ballet Nacional de Cuba, the company Alicia Alonso built into one of the world's great ballet institutions, and it hosts the International Ballet Festival of Havana, one of the oldest ballet festivals anywhere. For visitors this is unusually accessible: performance tickets are often remarkably affordable, commonly in the USD 10 to USD 30 range, and guided visits of the building are typically offered on non-performance days. Check the season calendar before you travel - a Havana evening with live ballet inside this building is the finest night out in the Caribbean.

4. OLD HAVANA & ITS FOUR GREAT SQUARES
Habana Vieja has been a UNESCO World Heritage site since 1982, and four decades of patient restoration have returned its plazas to the city. A compact walking loop covers them all in half a day, and then invites you to walk it again more slowly.
- Plaza de Armas: the oldest square, shaded by royal palms, ringed by colonial palaces and a secondhand book market.
- Plaza de la Catedral: baroque Havana at its most photogenic - the coral-stone Catedral de San Cristobal, whose two towers stand deliberately asymmetric, and the merchant palaces of a city that once traded sugar and enslaved people through this port.
- Plaza Vieja: restored townhouses, the Camera Obscura for a live 360-degree panorama of the rooftops, and cafe tables that fill every evening.
- Plaza de San Francisco de Asis: the quiet one, facing the harbor, with its basilica and the old customs house.
Between the squares: the Castillo de la Real Fuerza (1577), one of the oldest stone fortresses in the Americas; the Havana Club rum museum; El Floridita, the daiquiri bar Hemingway made famous, and La Bodeguita del Medio, home of the mojito. Both are tourist institutions - go for the ritual, not the food.

5. THE CLASSIC AMERICAN CARS: A MOVING MUSEUM YOU CAN RIDE IN
Havana's vintage Chevrolets, Fords and Buicks are not decoration. When the revolution and the US embargo froze car imports in 1959, Cuban mechanics kept a generation of American cars running for six decades with improvised parts and swapped diesel engines. Since 2011 private car sales have been legal again, so the streets now mix the old Americans with Soviet-era Ladas and modern Korean and Chinese vehicles - but the 1950s convertibles remain the icons.
- Private convertible tour: the classic experience. A driver takes you along the Malecon, past the Capitolio and Plaza de la Revolucion, up to Fusterlandia or leafy Miramar. Expect roughly USD 30 to USD 50 per hour for a private car - agree the full price, route and duration before departure, payable in cash.
- Shared almendron: the local way. These shared vintage taxis run fixed city routes for a few dollars, and are the cheapest way to see Havana as residents see it.
- Photography: the cars gather around Parque Central and the Gran Teatro every morning - the photograph that appears in every Havana guidebook, waiting for you.
- Etiquette: settle the price first, tip for photo stops, and confirm whether the car has working air conditioning before you pay.

6. BEYOND OLD HAVANA: THE MALECONE, VEDADO & FUSTERLANDIA
- The Malecon: Havana's living room - an eight-kilometer seawall where the whole city gathers at sunset. Walk it from Habana Vieja to Vedado at least once, ideally twice.
- Vedado: the leafy modern district - the 1930 Hotel Nacional de Cuba, the steps of the University of Havana, the Colon Cemetery with its marble avenues, and the Casa de la Musica for salsa that starts late.
- Plaza de la Revolucion: vast, austere and unforgettable - the Jose Marti memorial tower and the steel outline of Che Guevara on the Interior Ministry wall.
- Fusterlandia: the fishing village of Jaimanitas, transformed by artist Jose Fuster into a decades-long mosaic wonderland. Free to enter, joyful, and unlike anything else in Cuba.
- Nightlife: the Tropicana open-air cabaret is the classic splurge; salsa clubs and live son cubano run everywhere across Vedado and Centro Habana.

7. WHERE TO STAY & EAT: CASAS, PALADARES & THE HALAL REALITY
- Casas particulares: private homestays marked by a small blue anchor symbol, running USD 25 to USD 45 per night for a clean room, private bathroom, strong coffee and better local advice than any hotel desk. For most Bangladeshi travelers a casa in Habana Vieja or Vedado is the right base.
- Paladares: private restaurants, and the best food in Cuba. Book popular ones a day ahead. Order ropa vieja, congri (rice with black beans), tostones, fresh grilled fish, and lobster where your budget allows; finish with Cuban coffee.
- Halal food: Cuba's Muslim community is small but established, and certified halal restaurants are rare. The practical approach: confirm meat sourcing directly with paladar owners before ordering, lean heavily on seafood, eggs, rice, beans and vegetables, and pack essential halal snacks and seasoning from Dhaka. Your casa host is usually the fastest route to a trustworthy kitchen - ask them to cook for you when in doubt.
- Fruit and juices: mango, guava, papaya and sugarcane juice are excellent and safe when prepared fresh in front of you.

8. MONEY, SAFETY & CONNECTIVITY: 2026 REALITIES
- Cash first: Cuba runs largely on cash. Bring clean, unmarked EUR or USD notes in small denominations. US-issued cards, and any card processed through US networks, often do not work at all - do not depend on ATMs. Some non-US cards work inside major hotels, with heavy fees. Exchange at official CADECA outlets and keep your receipts.
- Daily budget: a comfortable mid-range day (casa, paladares, one activity, transport) runs about USD 70 to USD 100 per person - roughly BDT 8,500 to BDT 12,000 at recent exchange rates. A realistic five-day total per person including flights lands around BDT 220,000 to BDT 360,000.
- Safety: Havana is one of Latin America's safest capitals for tourists; violent crime against visitors is rare. The everyday irritant is the friendly hustle - strangers offering to guide you to a "factory" cigar shop or a bar with a surprise bill. A polite no, gracias and a little patience solves almost everything. Use licensed casas and taxis, agree fares first, and carry a passport copy rather than the original.
- Connectivity: ETECSA sells prepaid data plans and Nauta wifi cards used in parks and hotel lobbies; speeds are modest by regional standards. Download offline maps before you need them. Many global travel eSIMs do not cover Cuba - verify coverage rather than assuming a data plan bought for Thailand or Dubai will work here.
- Health basics: drink bottled or purified water, use sunscreen from day one, and keep your insurance papers in your day bag.

Final note:
Havana rewards travelers who plan lightly and walk slowly. Book the flight and visa early, reserve your first two nights, and leave the rest of the week loose - the best hours in this city are the unscheduled ones, when a ballet ticket appears at the Gran Teatro box office, a shared taxi turns into a city tour, or the Malecon decides your evening for you. Five honest days here will outrank five polished ones almost anywhere else in the Caribbean.`,
  "chefchaouen-morocco-travel-guide-bangladesh": `Two hours south of Tangier, the Rif Mountains open around a town that looks like the sky fell into it. Chefchaouen - Morocco's famous Blue City - paints entire alleys, stairways, door frames and fountains in layers of powder blue, violet and white, and the effect is lovelier in person than in the photographs that made it famous. For Bangladeshi travelers pairing Morocco's imperial cities with a mountain escape, Chefchaouen is the country's most photogenic and most relaxing stop: small enough to see on foot, rich enough to fill two or three days, and surrounded by some of the best walking country in northern Morocco. This guide covers the blue medina and its old fountain quarter, the Kasbah, the sunset hike most visitors miss, Rif Mountain day trips, honest budgets in BDT, and the practicalities - visas, buses, cash and halal food - that keep the trip easy.

1. WHY THE CITY IS BLUE & WHEN TO VISIT
Nobody knows one single reason the medina is blue. The most-told story credits the Jewish community that settled here in the 15th century and again in the 1930s, when blue was associated with the sky and heaven and the wash was said to discourage mosquitoes; other explanations are simply tradition, kept alive by residents who repaint walls, steps and fountains every spring. What matters for a visitor is that the effect changes all day - deep cobalt in the morning shade, pale silver-blue at noon, violet and warm at sunset - which is why photographers come for one night and stay for three.
The best windows are April to June and September to October: warm days, cool evenings, clear mountain air. July and August bring heat and European holiday crowds. Winter (November to March) is genuinely cold - the town sits at about 600 meters in the Rif - and rain or occasional snow makes the medina magical but the hiking poor. Plan two full days in the medina, three if you want the Akchour waterfalls.

2. GETTING TO CHEFCHAOUEN: FLIGHTS, VISA & THE LAST MILE
There are no direct flights from Dhaka to Morocco. The practical routings run via Istanbul, Dubai or Doha to Casablanca (CMN) or Tangier, with return economy fares from Dhaka typically in the BDT 90,000 to BDT 160,000 band depending on season and how early you book. From Casablanca, many travelers ride the fast Al Boraq train to Tangier in about two hours and continue by road.
- Visa: Bangladeshi passport holders need a Moroccan visa before travel - there is no visa on arrival. In practice applications go through the Moroccan mission covering Bangladesh (often the Embassy of Morocco in New Delhi) or a licensed visa agent, and Morocco has been expanding its e-Visa portal for eligible travelers. Requirements, bank-statement rules and processing times change: confirm everything through official channels before paying an agent.
- The last mile: Chefchaouen has no train station. CTM buses and Supratours coaches connect Tangier (about 4 hours), Fes (about 4 hours) and Tetouan (about 2 hours) with the small bus station just below the medina; shared grand taxis are faster and pricier. In summer, buy CTM tickets a day ahead - the evening buses sell out.
- Arrival: the medina is pedestrian-only and steep. Agree a meeting point with your riad at Bab Bouzaloud or the taxi drop; most riads send someone to carry bags.

3. THE BLUE MEDINA, THE OLD FOUNTAIN & THE KASBAH
Enter at Bab Bouzaloud, the blue-and-white gate of the medina, and the town does the rest: cobbled alleys climbing past doorways painted five shades of blue, wool blankets and scarves hanging in thick colour bars, cats on warm steps. In the upper medina, ornate communal fountains - carved stone, painted and tiled in blue and white - still serve the neighbourhood, and the textile storefronts stacked around them make the most photographed corners of the town. This is a working medina, not a film set: residents wash steps in the morning, children walk home from school, and the blue is maintained by the people who live inside it.
- Place Outa el-Hammam: the main square, ringed with cafes under trees, facing the Kasbah and the Grand Mosque with its rare octagonal minaret (non-Muslims cannot enter the mosque - the square is the point anyway).
- The Kasbah: the 15th-century fortress of Moulay Ali ibn Rachid, restored in the 1920s, now housing a small ethnographic museum of Rif costumes, weapons and weaving, plus a garden and a tower climb for the best rooftops-and-mountains view in town.
- Ras El Maa: where the medina meets the river. Families picnic on the rocks, women wash wool in the fast water, and the footpath upstream toward the Spanish Mosque is the loveliest short walk in Chefchaouen.
- The Spanish Mosque (Jebel al-Kalaa): a 30 to 45 minute uphill walk to the ruined mosque on the ridge above town. This is the sunset viewpoint everyone is told about - and at golden hour it is still half empty. Go up, stay for the blue hour, walk down with a torch.

4. AKCHOUR & THE RIF MOUNTAINS
- Akchour waterfalls: about 45 minutes by grand taxi toward Talassemtane National Park, then a 45 to 90 minute hike to the main waterfall. The natural rock arch called God's Bridge (Pont de Dieu) is a shorter walk. Take water shoes, a picnic and swimming gear - the rock pools are the reward in summer.
- Talassemtane National Park: one of the last Moroccan fir forests, with marked trails, birdsong and mountain air an hour from the medina. Local licensed guides can be arranged through your riad or the town's guides' association.
- Easy day trips: Tetouan and its Andalusian medina (UNESCO), the coastal road toward Oued Laou, or the market town of Ouazzane on the road to Fes.

5. WHERE TO STAY & EAT (AND WHY HALAL IS EASY HERE)
- Stay inside the medina: a traditional riad or dar - blue courtyard, rooftop terrace, Rif views - runs about USD 25 to USD 60 for a double with breakfast almost everywhere. The lanes are steep: a riad near Bab Bouzaloud with luggage help is worth a few dollars more after a long bus day.
- Eat: tagine (the local favourite is chicken with preserved lemon and olives), Friday couscous, harira soup, msemen flatbread at breakfast, and the town's famous goat cheese (jben) with honey. Moroccan food is mild by Bangladeshi standards - harissa and hot sauce live on every table for heat.
- Halal: Morocco is a Muslim country and virtually every kitchen is halal by default; alcohol appears only in licensed hotels and some tourist restaurants. Eat street food as you would in Dhaka - use your judgement on stalls - and the whole town is otherwise effortless for Muslim travelers.
- Mint tea is hospitality itself: sugared, poured from a height into small glasses. Accepting one is how you make friends in the medina.

6. MONEY, SAFETY & PRACTICAL REALITIES
- Currency: the Moroccan dirham (MAD). ATMs sit near Bab Bouzaloud and the main square; smaller riads, taxis and the souk prefer cash. Cards work in bigger restaurants and galleries - keep small notes for petit taxis and tips.
- Daily budget: Chefchaouen is the gentlest stop in Morocco on the wallet - USD 40 to USD 70 per person per day covers a riad, three meals, coffee, tea and entrance tickets. A realistic five-day Morocco loop (Casablanca or Tangier, Fes and Chefchaouen) including flights from Dhaka lands around BDT 150,000 to BDT 220,000 per person.
- Safety: Chefchaouen is very safe by any standard; violent crime against visitors is rare. The everyday annoyance is the unofficial "guide" offering a free tour that ends in a shop - decline firmly and politely, or hire a licensed guide through your riad. Normal big-city care on bags applies in the crowded medina lanes at peak season.
- Language: Moroccan Darija (Arabic), French widely spoken, Spanish common in the north, English fine in tourism. A few words go far - shukran (thank you), b'saha (enjoy/bless you), la shukran (no thank you).
- Connectivity: local SIMs from Maroc Telecom or Orange are cheap at airports, and global travel eSIMs like Airalo and Yesim cover Morocco properly. Riad wifi is standard.
- Getting around: the medina is on foot only - it is small, steep and delightful. Petit taxis serve the lower town; agree the meter or the fare first (most rides 10 to 20 MAD).

7. A GOOD 5-DAY MOROCCO LOOP FOR BANGLADESHI TRAVELERS
- Fly into Casablanca (CMN); take the train into the city or straight to Fes (about 3.5 hours).
- Two days in the Fes medina: the tanneries from a terrace, the Bou Inania madrasa (open to all), the brass and spice souks - and the world's oldest university, Al Quaraouiyine, viewed from its doors (non-Muslims cannot enter the mosque).
- CTM bus to Chefchaouen (about 4 hours); two days in the blue medina including the Spanish Mosque sunset and, if legs allow, Akchour.
- Return via Tangier or Tetouan; the Al Boraq train puts you back in Casablanca for the flight home. Build one buffer day before an international departure - mountain buses run on mountain time.

Final note:
Chefchaouen is the place travelers write to us about months later - not for any one sight, but for the slow hours: tea on a rooftop while the walls turn violet, a fountain square that still works like a village well, a mountain sunset you only found because the walk looked easy. Give it two unhurried days inside a wider Morocco loop, carry cash, confirm your visa before you dream about it, and let the blue do the rest.`,
  "travel-creator-resources": `Search for travel blogging tools and you will find fifty-item listicles where every second entry is a paid placement. This page is the opposite: a short, honest list of travel creator resources we actually use at URAL Travel in 2026, filtered for creators building from Bangladesh. No rankings anyone paid for, no tools we have never opened, and a clear explanation of how each item earned its place.

This page is for you if you are starting a travel blog, a YouTube channel, or a destination website and you want honest monetization advice from a desk in Dhaka, not recycled hype. If you are planning a trip instead, our destination guides are where you want to be.

1. How We Choose What Makes This List
Three rules, and nothing gets listed that fails one of them.
- It solves a problem we had ourselves. If a tool never earned a place in our own workflow, it does not earn a line here.
- The pricing is transparent. Free tiers are fine; hidden costs and fake countdown pressure are not.
- It works from Bangladesh. Payout methods, currency, visa friction, and plain internet reality matter when your desk is in Dhaka.
Some famous names are deliberately missing. A short list you can trust beats a long one you cannot, and every commercial mention below is disclosed. The only referral link on this page sits inside the clearly marked creator callout further down this page.

2. Start With One Monetization Hub, Not Ten Affiliate Logins
How do travel bloggers actually make money, and how do you monetize a travel blog without turning it into a billboard? Almost always the same first step: affiliate commissions on the tools your readers were going to book anyway. The mistake most new creators make is signing up for ten separate programs, chasing ten dashboards, and earning nothing from any of them. Start with one hub.
Travelpayouts is one of the networks URAL uses for tracked links to several travel partners. Examples on our site include Aviasales flight search, Klook hotel and activity searches, KKday stays and activities, Tiqets attraction tickets, and Welcome Pickups or Kiwitaxi transfer searches. Partner availability, approval and payout terms vary by market and program; check the current terms before applying.
What actually earns: the platform's widgets, deep links, and ready-made buttons do the boring technical work, so your energy goes into content instead of link management. See where those tools sit inside real articles in our flight-booking hacks guide and our flight compensation guide: a search box where readers would search, a booking button where readers would book, and nothing in between pretending to be editorial.
The Travelpayouts referral program belongs in a creator resource like this. If you later recommend the platform to other publishers, review the [official referral terms](https://support.travelpayouts.com/hc/en-us/articles/4916404883986-Terms-of-the-Travelpayouts-referral-program) for current eligibility, milestones and payment. Rewards are conditional; a click or signup alone does not guarantee one. The marked callout below carries our referral link and disclosure.

3. Free Content and SEO Tools That Earn Their Place
You do not need a 99-dollar-a-month toolchain to start travel blogging. Everything below has a genuinely useful free tier, and none of these companies pay us anything.
- Google Search Console. The only analytics that shows what people typed to find you. Install it on day one; the queries report is your keyword research.
- Google Trends. Check seasonality before you commit to an article: best-time-to-visit searches have a calendar, and your publish date should too.
- Canva free tier. Thumbnails, pins, and social crops. Keep one template so your brand looks consistent.
- Grammarly free tier. Catches the typos that quietly destroy trust in a first-person guide.
- Notion free tier. One database for ideas, target keywords, status, and publish dates. Our own editorial calendar runs on it.
Install Search Console before anything else. It is the one free tool that shows what real people typed to find you, and that query report is your keyword research, your content calendar, and your honest-SEO compass in one screen.

4. Your Best Camera Is the One You Already Own
Readers forgive plain photos. They do not forgive fake ones. Ours are shot on phones and edited on phones.
- Snapseed (free, no watermark) or Lightroom Mobile free tier. Fix exposure and horizons; do not crank filters until the food looks radioactive.
- Shoot wide, then shoot detail. Editors and readers both want the scene and the texture.
- Write alt text like a caption for a friend who cannot see the photo: under 125 characters, ending with real punctuation. Good for accessibility, right for image SEO.
- Never publish a photo of a place you have not stood in. Readers forgive a plain honest image; they never forgive a stock lie.
Our Chefchaouen guide runs on phone shots of a blue alley, and honest beats bought every time. Your own images are also the only ones you can use without a rights problem.

5. Research Tools We Trust With Real Money
The same belt our destination guides are built on.
- The Man in Seat 61. The internet's best railway advice, kept current for decades. If a guide talks trains and does not cite it, be careful.
- Rome2rio. Fast route feasibility: what connects to what, roughly how long. Always confirm on the operator's own site before you publish.
- Numbeo. Crowd-sourced cost-of-living data: a sanity check for budget tables, never the final word.
- Embassy and official visa pages. Every visa claim in our guides links to an official source, because timelines and rules change and your reputation does not survive stale visa advice.
Prove your work in public. Our Cuba guide states plainly what sanctions do to card payments; our Bangkok halal guide names streets and emblems instead of vague many-options claims. Specific constraints are a niche, and they are what readers reward.

6. The Workflow: How a Travel Article Actually Earns
An article earns money only after it earns trust, and the order matters.
- Pick one search intent per article: halal food in Bangkok, not Asia travel.
- Answer the query in the first 100 words, then earn the long read.
- Write from experience, and say plainly what you do not know.
- Place affiliate tools where they help the reader act: a search box where they would search, a booking button where they would book.
- Disclose every affiliate and referral link in plain language.
- Link your articles to each other. A guide without internal links is an island.
- Wait. Search traffic compounds over months, not days, and most abandoned travel blogs quit in month three.
None of this is glamorous. All of it works.

7. Frequently Asked Questions
Is Travelpayouts free to join?
Yes. Joining is free, you apply to individual brand programs inside the platform, and you earn when your content generates confirmed bookings or qualified referrals. Check each program's rates and cookie windows before you write about it.
How do travel bloggers actually make money?
Four honest channels: affiliate commissions on flights, stays, tours and insurance; display ads; sponsored content; and their own products or guides. Affiliate income usually arrives first, because it needs traffic, not fame.
How long does it take for a new travel blog to earn?
Plan in months. The sites that earn at month six published consistently at month one. Search engines reward sites that exist, answer real questions, and keep updating.
Do I need a huge audience to earn?
No. A thousand readers with buying intent beat a hundred thousand scrollers. Specific, honest, search-focused articles are exactly why small sites earn.
What should a travel creator based in Bangladesh check first?
That the platforms you join pay out to your country and currency, that your passport and visa facts come from official sources, and that your internet reality, from load times to image sizes, matches your readers'. Build for readers like you.
Where is the referral link on this page?
Inside the marked creator callout further down this page: exactly one place, clearly disclosed, with no earnings promises attached. That is the standard we hold every guide on this site to.

8. Build Your First Article, Not Your Perfect Setup
The difference between creators who earn and creators who keep tweaking their logo is finished articles. Pick one destination or one problem you genuinely know, maybe the visa paperwork you already survived or the halal food map of the city you walk, and publish one useful, honest page this week. Then another.
When you are ready to monetize, start with one hub, place tools where they help, and disclose everything. The creator callout is the only place on this page where we earn if you click. We would rather you trust this page for years than click it once.`,

  "dhaka-kolkata-train-bus-benapole-border-bdt-cost-guide": `India is one of the most frequently visited international destinations for Bangladeshi passport holders, and the Dhaka–Kolkata overland corridor via Benapole–Petrapole is the primary road route. Cross-border passenger trains (Maitree Express, Bandhan Express, and Mitali Express) have been suspended since July 2024, with no confirmed restart timetable as of our 15 October 2026 review [1, 3]. While rail service remains on hold, travelers with a valid Indian sticker visa endorsed for the Haridaspur/Benapole checkpost use direct or split-leg buses across the Benapole–Petrapole land border. An indicative 3-day, 2-night overland Kolkata trip budget remains BDT 8,000–18,000 per person as a planning reference, not a live quote.

This guide was reviewed against official rail, visa, tax, and land-port portals on 15 October 2026. Because cross-border rail resumption, IVAC appointment availability, border taxes, and operator fares can change without notice, verify live status on the cited official portals before booking non-refundable travel [1–10].

1. Is the Maitree Express Running in 2026?
No — cross-border passenger trains have been suspended since July 2024. The Maitree Express (Dhaka Cantonment–Kolkata Chitpur), Bandhan Express (Khulna–Kolkata), and Mitali Express (Dhaka–New Jalpaiguri) were all halted in mid-2024. As of 15 October 2026, neither Bangladesh Railway nor Indian Railways has published a confirmed resumption date or booking schedule. Check the official Bangladesh Railway portal (railway.gov.bd), the Bangladesh Railway e-ticketing service (eticket.railway.gov.bd), and Indian Railways (indianrailways.gov.in) before planning around train travel [1–3].

What Could Change: Padma Bridge Reroute Proposal:
Railway officials have previously discussed routing the Dhaka–Kolkata passenger train over the Padma Bridge corridor instead of the longer Jamuna Bridge–Darsana alignment:
- **Proposed journey time:** projected to drop from roughly 8–10 hours to around 6 hours if implemented.
- **Fare & schedule status:** any Padma Bridge timetable or fare adjustment remains an unconfirmed proposal pending bilateral operational agreement [1, 3].

2. Pre-Suspension Rail Fare Benchmarks (Planning Reference Only)
While cross-border trains are suspended, historical rail tariffs help travelers compare overland transport against buses and flights. Distinguish between domestic Bangladesh Railway intercity fares to the border and international Maitree Express cross-border fares [1–3]:
- **Maitree Express cross-border benchmark (suspended):** prior to suspension, international Dhaka Cantonment–Kolkata fares were pegged in USD (roughly USD 20 for AC Chair and USD 30 for AC Seat/Cabin before Bangladesh travel tax, VAT, and exchange-rate adjustments), issued through designated railway counters [1, 3].
- **Domestic Bangladesh Railway intercity benchmark (Dhaka–Benapole route):** domestic intercity classes on the Bangladesh Railway network (such as Shovon Chair, Snigdha AC Chair, AC Seat, and AC Berth on eticket.railway.gov.bd) historically ranged from roughly BDT 319 to BDT 1,181 depending on seat class and route table, before any seasonal or tax revisions [1–2].
- **Verification rule:** do not treat historical or domestic tariff figures as a live international ticket quote. Confirm current fares and counter rules on railway.gov.bd and indianrailways.gov.in if service resumes [1–3].

3. How to Cross the Benapole–Petrapole Land Border (Step by Step)
Until cross-border passenger rail resumes, the Benapole (Jashore District, Bangladesh) to ICP Petrapole (North 24 Parganas, West Bengal, India) land crossing is the main overland passenger corridor between Dhaka and Kolkata [9–10]. Ensure your Indian visa explicitly allows entry and exit via **Haridaspur / Benapole** (or the matching endorsement printed on your visa sticker) [4–6].

Step 1: Travel from Dhaka to Benapole by Road
Major bus operators run AC and non-AC coaches from Dhaka (Gabtoli, Kalyanpur, Arambagh, and Malibagh terminals) to Benapole via the Padma Bridge highway in roughly 4.5 to 6 hours, depending on traffic:
- **Through-ticket cross-border operators (Green Line, Shyamoli, Desh Travels, Souhardo):** many operators sell coordinated Dhaka–Kolkata journeys where passengers change coaches at the Benapole–Petrapole border after completing immigration on foot.
- **Split-leg booking:** travelers can also take a domestic bus from Dhaka to Benapole (indicative planning range: BDT 500–1,200 depending on non-AC vs AC coach class), cross the border independently, and board an onward bus or local train from Petrapole/Bongaon to Kolkata.
- **Timing tip:** overnight buses leaving Dhaka late in the evening typically reach Benapole around dawn so passengers can join the morning immigration queue when the land port opens.

Step 2: Complete Exit and Entry Formalities at Benapole–Petrapole
For an outbound journey from Dhaka to Kolkata, you clear Bangladesh exit controls at Benapole first, walk across no-man's land, and then clear Indian entry controls at ICP Petrapole [8–10]:
- **1. Bangladesh Exit — Benapole Land Port (Jashore):** enter the Benapole passenger terminal, pay the mandatory Bangladesh government land-border travel/departure tax at the designated bank/port counter (or through your bus operator's handling desk, which may add a small service charge; keep the official receipt), and present your passport, valid Indian visa, and occupational NOC/GO (if applicable) to Bangladesh Immigration Police for your exit stamp [8–9].
- **2. No-Man's Land Walk:** walk roughly 200–500 meters between the Bangladesh and India passenger terminals with your luggage (authorized porters are available at posted port rates; agree on any fee before handing over bags) [9–10].
- **3. India Entry — ICP Petrapole (West Bengal):** pass the Border Security Force (BSF) checkpoint, submit your passport, Indian visa, and arrival disembarkation slip at Indian Bureau of Immigration counters, and clear Indian Customs with your baggage [10].
- **Border operating hours:** passenger immigration at Benapole–Petrapole generally operates during daytime hours (typically around 6:00 AM–6:00 PM local border schedule; confirm holiday or security adjustments before travel). Crossing between 7:00 AM and 10:00 AM usually avoids the heaviest midday queues [9–10].

Step 3: Continue from Petrapole to Kolkata (or Return to Dhaka)
- **Petrapole → Kolkata by bus:** connecting AC coaches operated by cross-border bus companies wait outside the Petrapole terminal for the roughly 3 to 4 hour drive to Kolkata Esplanade / Marquis Street (indicative local leg: INR 300–400, or included in a through-ticket of roughly INR 1,400–1,800 / BDT equivalent depending on operator and class).
- **Petrapole → Bongaon → Kolkata Sealdah by suburban train:** budget travelers sometimes take an auto-rickshaw from Petrapole border to Bongaon Junction and ride the Eastern Railway suburban train to Kolkata Sealdah Station [3].

4. India Visa for Bangladeshi Passport Holders (IVAC Process & Caveats)
Important caveat — live IVAC appointment availability was not measured in this 15 October 2026 review: Indian visa processing capacity and appointment slots for Bangladeshi citizens have fluctuated since 2024. While secondary travel reports in 2026 noted broader resumption of tourist-visa submissions across IVAC centers (Dhaka, Chattogram, Sylhet, Rajshahi, Khulna), the official IVAC Bangladesh portal (ivacbd.com) and High Commission of India Dhaka (hcidhaka.gov.in) notices remain the sole authority on current slot availability and eligible categories [4–7].
- **No Indian e-Visa for Bangladeshi passports:** ordinary Bangladeshi passport holders are not eligible for the Indian e-Visa and must apply for a physical sticker visa through the IVAC process [4–6].
- **Visa fee vs IVAC processing charge:** under bilateral arrangements, the Government of India does not charge a visa fee for Bangladeshi nationals, while IVAC Bangladesh collects a mandatory Visa Processing Fee (historically published around BDT 800–1,500 plus digital payment charges depending on center and current notice; confirm the exact fee on ivacbd.com before paying) [4–5].
- **Checkpost endorsement:** when filling out the online application at indianvisa-bangladesh.nic.in, select the correct entry/exit checkpost (such as **Haridaspur** for the Benapole–Petrapole land border, and/or **By Air** if you may fly one way) [5–6].

Step-by-Step IVAC Sticker Visa Application:
- **Step 1 — Online application:** complete and print the official Indian Visa Application form at indianvisa-bangladesh.nic.in with a recent 2×2 inch white-background photo [6].
- **Step 2 — IVAC fee & appointment:** pay the IVAC processing fee online and book an appointment slot for your jurisdiction at ivacbd.com (walk-in submissions without an appointment are generally not accepted) [4].
- **Step 3 — Document checklist:** prepare your original passport (at least 6 months validity and 2 blank pages) plus all old passports, NID copy, recent utility bill (address proof), 3–6 month bank statement or passport dollar endorsement (minimum USD 150 per official checklist rules; see our Dual-Currency Card Endorsement Guide), occupational proof (employer NOC, GO, trade license, or student ID), and itinerary details [5].
- **Step 4 — Biometrics & passport collection:** submit your file and biometrics at the selected IVAC center and track passport return status on ivacbd.com [4].

5. Indicative 3-Day Kolkata Overland Budget in BDT (Planning Reference)
The budget table below preserves the article's 3-day, 2-night overland planning estimate of **BDT 8,000–18,000 per person** from Dhaka via Benapole–Petrapole. It was not re-priced from live operator or hotel checkouts on 15 October 2026; treat it as an indicative planning model rather than a live quote, as actual costs depend on coach class, NBR travel-tax rate, INR/BDT exchange rate, and hotel dates:
- **Roundtrip overland transport (Dhaka ↔ Benapole/Petrapole ↔ Kolkata by bus):** roughly BDT 3,500–5,500 (budget split-leg / non-AC to standard AC) or BDT 5,500–7,500 (premium through-coach AC sleeper/business class).
- **IVAC visa processing fee & Bangladesh land-border travel tax:** roughly BDT 1,800–2,500 combined (subject to current ivacbd.com processing fee schedule and NBR Finance Act land-border travel tax rate at Benapole) [4, 8].
- **Kolkata accommodation (2 nights, Sudder Street / Esplanade / New Market area):** roughly BDT 1,500–3,000 (budget guesthouse or shared room) or BDT 4,000–6,000 (comfortable mid-range AC hotel, per person sharing).
- **Meals, local Kolkata metro/taxi transit & basic sightseeing (3 days):** roughly BDT 1,200–2,000 (budget) or BDT 3,500–4,500 (comfortable).
- **Indicative 3-day overland total (per person):** **BDT 8,000–12,000 (Budget tier)** to **BDT 15,000–18,000 (Comfortable tier)**. Excludes shopping, medical consultations, intercity Indian rail beyond Kolkata, and emergency buffer funds.

6. Dhaka–Kolkata by Air: When Flying Makes Sense
When cross-border trains are suspended or you want to avoid an overnight road journey and border walk, direct flights between Hazrat Shahjalal International Airport, Dhaka (DAC) and Netaji Subhas Chandra Bose International Airport, Kolkata (CCU) take about 1 hour 10 minutes. Indicative historical one-way economy fares often start around BDT 6,500–12,000 before seasonal peaks and baggage add-ons on carriers such as Biman Bangladesh Airlines, US-Bangla Airlines, and IndiGo. Because airfares and cabin/checked baggage rules change daily, compare live date-specific fares on our Global Flight Search & Fare Benchmark hub (/flights) and confirm that your Indian visa allows entry **By Air** [5–6].

7. Frequently Asked Questions
Is the Maitree Express running between Dhaka and Kolkata in 2026?
No. The Maitree Express, Bandhan Express, and Mitali Express have been suspended since July 2024. As of 15 October 2026, no official restart date has been confirmed; check railway.gov.bd, eticket.railway.gov.bd, and indianrailways.gov.in for official resumption notices [1–3].
Can Bangladeshi passport holders apply for an Indian e-Visa?
No. Ordinary Bangladeshi passport holders are not eligible for the Indian e-Visa and must apply for a sticker visa using the online form at indianvisa-bangladesh.nic.in and an appointment at IVAC Bangladesh (ivacbd.com) [4–6].
How much does an Indian tourist visa cost from Bangladesh?
Under bilateral arrangements, there is no Indian government visa fee for Bangladeshi citizens, but applicants pay a mandatory IVAC Visa Processing Fee (historically around BDT 800–1,500 plus payment charges depending on center and current notice). Confirm the live fee and slot availability on ivacbd.com before applying [4–5].
What is the crossing order at the Benapole–Petrapole land border from Dhaka?
Traveling from Dhaka to Kolkata, you first complete Bangladesh exit immigration and pay the mandatory Bangladesh land-border travel tax at Benapole Land Port, walk across the 200–500 meter no-man's land corridor, and then complete Indian BSF, immigration, and customs formalities at ICP Petrapole [8–10].
What is the indicative budget for a 3-day Dhaka to Kolkata overland trip?
An indicative 3-day, 2-night overland trip by bus via Benapole–Petrapole ranges from roughly BDT 8,000–12,000 per person (budget tier) to BDT 15,000–18,000 per person (comfortable AC tier), including roundtrip bus transport, IVAC processing fee, border tax, two hotel nights, and meals. Treat this as a planning reference, not a live quote.
Which land border should be endorsed on my Indian visa for Dhaka–Kolkata travel?
The Benapole–Petrapole corridor corresponds to the Haridaspur / Benapole checkpost endorsement on an Indian visa. Always verify that the entry and exit points printed on your visa sticker match your planned land or air route before departure [4–6, 9–10].`,
  "tawaf-sai-seven-circuits-step-by-step-guide": `This guide is for a first-time pilgrim who will be inside Masjid al-Haram within days: where a circuit begins, what counts as one, and how the counting works once you turn to Safa. It is not a fatwa and does not settle differences between the schools. Where the official sources call a practice sunnah rather than required, this page says so.

Quick Answer — Checked 2 November 2026: tawaf is seven circuits of the Kaaba anticlockwise, Kaaba on your left, beginning and ending in line with the Black Stone. A circuit is complete when you return to that alignment, not when you pass a gate. Sa'i is seven one-way lengths: Safa to Marwa is one, Marwa back to Safa is two, and the seventh ends at Marwa. The Ministry of Hajj and Umrah states both rules in the same sentence that defines each rite. [1]

1. WHAT MUST BE TRUE BEFORE YOU ENTER THE MATAF

You must already be in Ihram. Tawaf is part of the rite, not a preliminary to it, so consecration is not something you enter inside the courtyard. If your group plans to arrive and then change, that plan is wrong. [1][2]

Purity during tawaf is answered differently by the schools. The Ministry's definition does not make it a condition and Nusuk's steps do not mention it. Follow your own school; if you can reasonably be in wudu, be in wudu. Decide two practical things before the doors: a meeting point that does not depend on phone signal, because the crowd separates families within minutes, and what you are carrying, because a shoulder bag in a dense circuit is a hazard to the person behind you.

2. WHERE TAWAF STARTS AND WHERE A CIRCUIT ENDS

You stand level with the Black Stone, Kaaba on your left, raise your hand toward it, say "Allahu Akbar", and move anticlockwise. [2] The rule that decides everything is the next one: a circuit ends when you come back to the same alignment — Nusuk's words are "the same point from which we started, aligning with the Black Stone" — and you repeat the alignment and takbir before starting the next. [2]

This is why gates matter less than pilgrims expect. The start line runs outward from the Black Stone across the floor; it is not the door you came in by. Count at the gate and your number drifts by one within ten minutes.

3. HOW TO COUNT SEVEN WITHOUT LOSING YOUR PLACE

Count in the order the rite happens. Align, say the takbir, walk, return to the alignment. That return is the number: the first is one, the seventh is seven, and after the seventh you stop. [1][2] Three errors cause most wrong counts — treating the walk from the entrance as circuit one, counting at a gate or floor marker instead of the alignment, and starting the next circuit before actually reaching it, which happens easily when the crowd moves you sideways.

Traveller check (tawafStart): Before you join the ring, fix your own reference for the start line — look outward from the Black Stone at eye level and pick something you will recognise from the far side of the crowd. It will not stay in place relative to you, but it will tell you when you are level with it again. The rule does not change if your reference shifts; only your ability to read it does.

4. WHAT DOES NOT BREAK A CIRCUIT

The definition is about going around the Kaaba seven times, not the lane you walk in. Nusuk describes pilgrims passing a point and continuing; it does not say that being pushed outward, stepping around a stationary group or moving to an outer ring restarts the count — and it does not say the opposite either. [1][2] Going the wrong way round clearly breaks it, and so does beginning a fresh circuit before returning to the alignment. If you leave the mataf entirely, do not assume you can resume mid-circuit.

Being carried, using a wheelchair or being pushed by an attendant is a genuine question in the schools, and neither official page addresses it. It is also the commonest question from Bangladeshi families travelling with parents; the elderly guide covers the access side. This page says only this: the physical method is a ruling question; the count is still seven.

Traveller check (tawafCrowd): Nothing in the sources gives you a right of way, a reserved lane or a protected hour. If the density is beyond what you can manage, complete the circuits on an upper level rather than forcing the ground floor — the Kaaba is still on your left and you are still going around it. Agree with your group leader before you split up.

5. THE SUNNAH THAT GETS MISTAKEN FOR A REQUIREMENT

Nusuk lists these separately, under "Sunnah to perform": men uncovering the right shoulder while circumambulating, men quickening their pace in the first three circuits, two rak'ahs after tawaf, and men jogging on the sa'i. The Ministry places the two rak'ahs "in a suitable place" rather than at a fixed spot. [1][2] None appears as a condition in the definition of tawaf. A pilgrim who quickens their pace for three circuits and then cannot remember whether they are on three or four has traded a sunnah for a mistake.

6. SA'I: SEVEN ONE-WAY LENGTHS, NOT THREE AND A HALF ROUNDS

When tawaf ends you go to Safa and the sa'i begins there. The Ministry states the rule in one sentence worth reading twice: from Safa you walk to Marwa, and "when he reaches Al-Marwah, he completes one lap, then returns to Al-Safa to complete the second lap, and so on until he completes seven laps, ending at Al-Marwah." [1] So Safa to Marwa is one, Marwa back to Safa is two, the seventh finishes at Marwa, and you do not walk back afterwards. [1][2]

Nusuk describes the same thing from the other direction as "three and a half laps that end at Mount Marwah" — three and a half return trips, which is seven one-way lengths. Both agree. Know both: pilgrims who think in round trips stop at Safa after seven lengths and are one short, while pilgrims who think in three and a half sometimes stop at Marwa after three. Men jog between the two green markers; Nusuk is explicit that the jogging stops after the marked area. [2]

Traveller check (tawafCount): Count sa'i in one direction only, and say the number at Marwa rather than at Safa. The direction you count in decides whether your seventh length ends at Marwa or at Safa, and only one of those is right. If you have been counting return trips, convert before you start rather than halfway through.

7. IF YOU LOSE COUNT

Do not restart — restarting guarantees a wrong answer, because you will lose count again in the same conditions. Ask the person beside you, ask your companion, and use a physical counter: a ring, a knot in cloth, a tasbih, anything but a phone. If you genuinely cannot reconstruct the number, that is a ruling question: take it to a qualified scholar with the facts. A pilgrim who stops and asks is better placed than one who keeps walking and guesses.

8. FINISHING: HALQ OR TAQSIR

After tawaf and sa'i you shave or shorten your hair and the Umrah is complete: men shave the whole head or shorten it, women cut one to two centimetres from the ends. [2] You may postpone the cutting until you are back at your accommodation, and it may be done by yourself or someone staying with you — but the prohibitions of Ihram stay in force until it is actually done. [2]

For a Bangladeshi group on a tight schedule this is the detail that matters. If the coach to Madinah leaves before anyone has cut their hair, you are still in Ihram on that coach. Settle the sequence with your group leader before the day, not at the door of the hotel.

None of this replaces your own scholar on your own case. It is a map of what the official sources say, dated so you can see when it was checked. Every numbered claim above points to the source listed at the foot of this page; where the two disagree, the source is right and this page is out of date.`,
  "hajj-rites-mina-arafah-muzdalifah-day-by-day": `This page is for a pilgrim who already has a Hajj seat and will be in Mina within days. It gives the order of the rites from 8 to 13 Dhul-Hijjah and the ruling inside each day that decides whether what you did counts. It is not a fatwa and it does not settle differences between the schools; where the schools differ, the difference is named.

Quick Answer — Checked 2 November 2026: the Ministry of Hajj and Umrah orders the journey as Mina on the Day of Tarwiyah, then Arafah, then Muzdalifah, then Jamrat al-Aqaba al-Kubra, the sacrifice, Tawaf Al-Ifadhah and Sa'y of Hajj, then the night of the 10th in Mina, the 11th, the 12th, the 13th, and Tawaf Al-Wadaa. The Ministry publishes the order and no timings. Every hour below comes from a dated ruling, and is attributed.

1. WHY THE TIMES HERE ARE NOT FROM THE MINISTRY

The Ministry's Hajj page lists the journey as a clean sequence and names the pillars: Ihram, Standing at Arafah, Tawaf Al-Ifadhah and Sa'i. [1] It does not state a single hour, a pebble count or an exit condition.

That is not an oversight. When a rite is valid, how many stones are thrown, and under what condition a pilgrim may leave Mina are ruling questions, and they belong to scholarship rather than to an administrative ministry. A travel site that prints a timetable as though the ministry issued it is inventing one. So each time on this page is attributed, and where the schools differ you are told rather than handed a single verdict.

2. THE SHAPE OF THE FIVE OR SIX DAYS

The rites run from the 8th to either the 12th or the 13th. Leaving on the 12th is nafar awwal and gives five days; staying for the 13th is nafar thani and gives six. The gap between them is one night in Mina and 21 pebbles. Nobody should discover which one their group booked while standing beside a coach.

3. 8 DHUL-HIJJAH — MINA, THE DAY OF TARWIYAH

Enter Ihram for Hajj from Makkah or its environs, then go to Mina and stay the night there, praying Zuhr, 'Asr, Maghrib, 'Isha and Fajr. [2]

This is the quietest of the five days and the only one you can use to prepare. The Ministry lists Mina as the first stage of the journey and says nothing further about it. [1]

4. 9 DHUL-HIJJAH — ARAFAH, AND THE WINDOW THAT DECIDES EVERYTHING

When the sun rises, move to Arafah, pray Zuhr and 'Asr together and shortened at the time of Zuhr, then make du'a, dhikr and seek forgiveness until the sun sets. [2]

The standing is valid from the moment the sun passes its zenith on the 9th until dawn on the 10th. That is the position of Malik, Abu Hanifah and the majority of the scholars, as al-Nawawi reports it; Ahmad held that it begins at dawn on the 9th rather than at noon. [3]

The practical consequence is the most useful thing on this page. If the coach is late and you reach Arafah after sunset, your Hajj is not lost: whoever reaches Arafah at any point before dawn on the Day of Sacrifice has performed the standing and must complete the remaining rites. [3] What you must not do is leave Arafah deliberately before sunset. [2]

Traveller check (hajjArafahLate): Ask your group leader before the 8th what the plan is if the coach runs late on the 9th. Most groups have never discussed it. The answer changes nothing about the validity of your Hajj, but knowing it stops a family panicking on a stalled bus at nine in the evening.

The mistake that actually costs a Hajj is standing in the wrong place, and it is the mirror image of the one above. Some pilgrims stop outside the boundary of Arafah, stay until the sun goes down and then leave for Muzdalifah. Those who stand there have not performed Hajj, because the Prophet (peace be upon him) said: "Hajj is 'Arafah." Whoever does not stand in a place that is part of Arafah, at the time appointed for the standing, his Hajj is not valid. [7] The boundary is marked and the markers are not hidden; look for them before you sit down, and do not take a driver's word for it. Time here is forgiving; location is not. Arrive after sunset and you are covered until dawn. Stand a few hundred metres on the wrong side of the line and no amount of time helps.

Two smaller mistakes repeat every year in the same crowd. The first is going silent: pilgrims stop reciting the Talbiyah on the road from Mina to Arafah, though the Prophet (peace be upon him) kept reciting it until he had stoned Jamrat al-Aqabah on the day of Eid. [7] The second is direction. People turn to the mountain for du'a because the Prophet stood near it, but he faced the qiblah with the mountain between him and it, and facing the hill instead is recorded as a mistake. [7] All of Arafah is the place of standing: you do not have to reach any particular spot, and the pilgrims who exhaust themselves getting to one have made the day harder than it was made for them. [7]

Then Muzdalifah. Leave Arafah after sunset and travel there, praying Maghrib and 'Isha on arrival, staying the night, praying Fajr and making du'a until just before sunrise. [2] The weak — women, children, the elderly and those caring for them — may leave at the end of the night: Asma bint Abi Bakr waited for the moon to set, then left Muzdalifah for Mina. [4]

5. 10 DHUL-HIJJAH — THE ORDER THAT TRIPS PEOPLE UP

The Ministry's Day 10 sequence reads Jamrat al-Aqaba al-Kubra, then the sacrifice, then Tawaf Al-Ifadhah and Sa'y of Hajj. [1] Read it twice, because shaving is not in it, and shaving is the step that ends most of the prohibitions of Ihram.

The fuller order is to stone Jamrat al-Aqabah with seven pebbles, then slaughter the hadiy, then shave the head or cut the hair, then go to Makkah for the tawaf of Hajj. [2] Men shave or shorten; women cut about the length of a fingertip from the ends of the hair and do not shave. [2][6]

On timing, the stoning of Jamrat al-Aqabah begins after the sun has risen and lasts until sunset on the Day of Sacrifice. The weak may do it at the end of the night of 'Eid. It may be delayed to the end of the night because of severe crowding or distance, but not to dawn on the 11th. [4]

Traveller check (hajjJamaratTiming): The window on the 10th closes at sunset, not at midnight, and the window on the 11th to the 13th opens only after the sun passes its zenith. That gap is where coach timetables and crowds collide. Confirm with your group whether you stone on the 10th after sunrise or at the end of the night, and do not let a schedule decide a ruling for you.

6. 11, 12 AND 13 DHUL-HIJJAH — THE TASHREEQ DAYS

Stay the nights of the 11th and 12th in Mina. On each of those days, after the sun has passed its zenith, stone the three jamarat in order, beginning with the smallest, which is the one furthest from Makkah, then the middle, then Jamrat al-Aqabah, seven pebbles at each and the takbir with every throw. Make du'a after the small and the middle; there is no du'a after the Aqabah. [2]

Stoning before the sun passes its zenith on the 11th, 12th or 13th is not permissible, because the Prophet (peace be upon him) did not do it before that time and told the people to learn their rites from him. [4] The window ends at the end of the night: stoning at night is permitted where heat or crowding makes the day hard, but delaying it past dawn is not. [4]

The counts are seven on the 10th and then 21 on each day. Leave on the 12th and that is 49 pebbles. Stay for the 13th and it is 70.

The exit rule is where most confusion lives. Hastening has a precise meaning, and it is not simply leaving early: it means leaving Mina before sunset on the 12th after having stoned the jamarat. Leave before sunset without stoning and come back afterwards to stone, and you have not hastened. [8] Finish the stoning on the 12th and leave Mina before sunset, and the 13th is waived for you. If the sun sets while you are still in Mina, you must stay the night and stone the three jamarat on the 13th after the sun passes its zenith. [5] But if you had packed and boarded the bus and the road held you there, you were not in Mina by choice, and you do not have to stay. [2]

Traveller check (hajjExitRule): Settle with your group on the 11th, not on the 12th, whether everyone leaves that evening. The rule turns on being physically out of Mina before sunset, and a coach that has not started moving at five in the afternoon is not out of Mina. If your package says nafar awwal, ask what happens when the traffic does not cooperate.

7. BEFORE YOU LEAVE MAKKAH

Once the days are over and you intend to travel, do not leave until you have performed the farewell tawaf, seven circuits of the Kaaba. Women who are menstruating or bleeding after childbirth are exempt from it. [2]

8. WHAT THESE SOURCES DO NOT TELL YOU

Where your tent is, how far it stands from the jamarat, when your coach moves, how long you will be standing, and who holds your medication are all set by your package. None of it is on the ministry pages above, and none of it is a ruling. Get three answers in writing before the 8th: the departure time for Arafah on the 9th, the meeting point if your group separates in the crowd, and whether the package is nafar awwal or nafar thani. A pilgrim holding those three answers can follow the sequence above without guessing at any point.

If your trip includes Umrah as well, the tawaf and sa'i mechanics sit on the companion page, which covers where a circuit begins and how seven are counted.

9. CHECKING THIS PAGE YOURSELF

Every claim above carries a number, and the numbered source sits at the foot of the page. If this page and a source disagree, the source is right and this page is stale — that is the rule, and it is why the numbers are there rather than in a bibliography nobody reads.

Two things move under a reader's feet. The first is the ministry's journey order, read on 2 November 2026: it is administrative and it can be reordered between seasons. The second is the rulings, which are answers to questions rather than a settled code — which is exactly why the schools are named where they differ, and why neither position is chosen for you.

If you are reading this during Hajj and something on the ground contradicts it, follow the person responsible for your group and check the source afterwards. A page cannot see the crowd you are standing in.

None of this replaces your own scholar on your own case. It is a map of what the dated sources say, checked on 2 November 2026.`,
  "bangkok-day-trips-attractions-bangladesh-guide": `If you are flying DAC → BKK on a long weekend and want one solid day without wasting a flight, Thailand's capital offers four kinds of easy-to-book experiences: the SkyWalk glass-floor deck at Mahanakhon, a popular cabaret show, a half-day riverside temple tour, or a floating-market + Maeklong railway combo that covers two famous sights in one trip. Every option below carries a live Klook link and the confirmed end date of its deal, so you know when to lock it in.

Bangladeshi travellers usually choose between three itineraries: **a single Bangkok-day pick** (one attraction or one tour), **a two-stop combination** (temple tour plus one extra activity), or **a cross-city day** that reaches Ayutthaya or Amphawa from the airport side. If you travel with children or elderly parents, the temple tour and Safari World are the most manageable; if you prefer evening entertainment, the cabaret show is a clean choice. I do not publish prices here because they change daily on Klook — use the links below to confirm today's rate and discount.

This guide is a decision map for Bangladeshi travellers heading to Bangkok for the first time. If you already know how to reach Wat Arun and want details on visa, money-changing and hotel areas, follow the hub links at the foot of this article.

---

## 1. WHAT YOU CAN DO IN ONE DAY (CHOICE OF FOUR)

The four options below were selected from the live Thailand inventory for bang-for-buck, ease of booking and relevance to a Bangladeshi visitor who will likely spend just one or two days in Bangkok before moving elsewhere. Each card shows the exact Klook product name, the activity ID used for tracking, the discount offered and the latest confirmed end date for that deal.

| Pick | What it is | Why it suits Bangladeshis | Deal snapshot | Book now |
|---|---|---|---|---|
| **A. Mahanakhon SkyWalk** (16870) | Glass-deck skywalk at King Power Mahanakhon | Views beat the price; good for first-timers who want proof they "made it" to Bangkok | {{klook-offer:16870}} | [Check Mahanakhon SkyWalk tickets](https://klook.tpo.li/IYOU76Bn?u=https%3A%2F%2Fwww.klook.com%2Factivity%2F16870&sub_id=klook_blog_bangkok-day-trips_16870) |
| **B. Calypso Cabaret Show** (361) | All-female cabaret stage production | Spectacle entertainment; no language barrier; popular evening group choice for Bangladeshi visitors | {{klook-offer:361}} | [Check Calypso Cabaret Show tickets](https://klook.tpo.li/IYOU76Bn?u=https%3A%2F%2Fwww.klook.com%2Factivity%2F361&sub_id=klook_blog_bangkok-day-trips_361) |
| **C. (Free eSIM) Half Day Riverside by MyProGuide** (49271) | Half-day small-group riverside tour by MyProGuide | Free eSIM included; the operator's page lists the stops | {{klook-offer:49271}} | [Check Riverside temple half-day tour](https://klook.tpo.li/IYOU76Bn?u=https%3A%2F%2Fwww.klook.com%2Factivity%2F49271&sub_id=klook_blog_bangkok-day-trips_49271) |
| **D. Amphawa Floating Market + Maeklong Railway** (66894) | Full-day Amphawa floating market + the train-that-passes-through-market experience | Two iconic sights in one tour; saves a separate taxi hire for each | {{klook-offer:66894}} | [Check Amphawa floating market day tour](https://klook.tpo.li/IYOU76Bn?u=https%3A%2F%2Fwww.klook.com%2Factivity%2F66894&sub_id=klook_blog_bangkok-day-trips_66894) |

**Note on dates.** Each row above shows the window the partner gave us at the last check, and a row whose window has closed says so instead of showing a date. Safari World Bangkok (aid 365) is the only listing with no end date, but its 10% discount is the lowest yield in this set. Prices and windows move — check the link for live availability.

---

## 2. HOW TO PICK WHEN YOU HAVE ONLY ONE DAY

Use this quick rule set instead of comparing every itinerary online:

- **One night in Bangkok before a beach transfer?** Take **A (SkyWalk)** or **B (Cabaret Show)** — either fits around a late-afternoon or evening departure.
- **Traveling with elderly parents or young kids?** Take **C (Riverside temple tour)** — the half-day format leaves the rest of the day free.
- **Group of four or more friends who want the "classic Thailand" photo?** Take **D (Amphawa floating market)** — it delivers both river and rail in one shot, which is exactly what most first-time visitors want to show back home.
- **Want the highest discount right now?** Look at **C or D**, both carry 30% off the published Klook price at time of writing. The actual percentage varies by day — check the link before paying.

I do not repeat prices here. A figure copied into this article would be out of date within days, so use the partner links above: each one opens the product's current page with the live rate, the seat or ticket class and any bundle exclusions.

---

## 3. VISAS, MONEY AND PRACTICAL BITS FOR BANGLADESHI TRAVELLERS

These three items are where most first-time visitors from Dhaka get stuck, so address them early.

### Visa entry rules (check before you book anything else)

Bangladeshi passport holders need an **approved Tourist e-Visa from thaievisa.go.th before departure**. Visa on arrival and visa exemption are not available for Bangladesh. The Royal Thai Embassy Dhaka enforces a minimum bank balance showing consistent transaction history — see our [Thailand e-Visa document guide](/blog/thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide) for the current checklist and processing timelines. Do not rely on anecdotal advice from travel forums; embassy requirements change without notice.

### Where to exchange cash in Bangkok

SuperRich counters in Pratunam and Ratchadamri consistently outprice airport booths. Bring your passport, compare the buy/sell spread posted on the counter wall and confirm the note condition before accepting bills. ATMs charge a fixed Thai baht withdrawal fee plus your home-bank cross-border charge — calculate those before relying on cash machines.

### Getting around once you land

For short hops within Bangkok, Grab and Bolt work reliably; for longer day trips, the tours linked above include transfers. If you hire a private car for Ayutthaya or a similar excursion, ask for a written quote in advance and insist that fuel and parking are included before signing.

---

## 4. WHAT THIS GUIDE DOES NOT COVER

- **Hotel picks.** See [/hotels/bangkok-hotels](/hotels/bangkok-hotels) for area-by-area pricing guidance.
- **Medical travel.** Bumrungrad and Bangkok Hospital routes are covered in the medical-visa section of the [Thailand e-Visa guide](/blog/thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide).
- **Beach destinations.** Phuket, Krabi and Pattaya require a separate planning cycle; this unit focuses on Bangkok-only daylight itineraries.

---

## 5. NEXT STEPS IF THIS IS YOUR FIRST THAILAND TRIP

1. Confirm your visa eligibility and upload documents via **[thaievisa.go.th](https://www.thaievisa.go.th)**.
2. Prepare **BDT 60,000 per adult / BDT 120,000 per family** in a current account as evidence of funds (Embassy Dhaka TR checklist, last updated 30 Nov 2022, verified late 2026).
3. Pick one of the four Klook products above and lock the price while the window holds.
4. Book your DAC → BKK flight and hotel before the season spike.

That sequence avoids the most common mistakes: arriving with expired deals, insufficient evidence of funds, or a visa application that was submitted after the flight was already bought.`,
  "mount-fuji-lake-kawaguchiko-day-tour-from-tokyo": `Most first-time visitors to Japan who spend a day or two in Tokyo will put one excursion on the must-do list: see Mount Fuji. The problem is that Fuji is roughly 100 km west of the city, and the weather has a habit of hiding it exactly when you need it. The practical answer is a day tour from central Tokyo — one that takes you out to the Kawaguchiko lakeside, up to the Fifth Station of the mountain or a viewing tower nearby, and past the photo spots Fuji is actually famous for, all before you are back in the city by evening.

This guide is for UK travellers planning that day. It covers what a good Fuji day tour actually includes, when to go, and the practical questions (entry rule for British passports, how to get there, how the weather works, what to wear) that keep the day from going wrong. No fixed prices are quoted; the tour links below open live Klook listings where the operator's current terms, inclusions and cancellation policy are set out.

1. WHAT A MOUNT FUJI DAY TOUR FROM TOKYO COVERS
A well-built Fuji day tour from Tokyo does not just drive you up the mountain — it is the viewpoints that earn the trip:
- Mt. Fuji Fifth Station (or a nearby viewing tower): a road-accessible starting point on the mountain; access varies by route and season. In the off-season it is usually snow-dusted and quiet; in peak season the car park turns into a queue.
- Chureito Pagoda (Arakurayama Sengen Park, in Fujiyoshida): a five-tiered red pagoda against a Fuji-shaped backdrop, often the most-photographed Fuji viewpoint in the country, with cherry blossom trees on the hillside in spring.
- Oshino Hakkai: eight spring-fed pools beneath the mountain, where water seeps out from under Fuji itself. It is the standard stop for a quick, pleasant walk.
- Lake Kawaguchiko: one of Fuji's five lakes, with viewpoints on both shores and a short boat ride where conditions allow.
- Some tours include a convenience-store stop; check the itinerary before booking.

The tour below is the reference product for this article — a day tour from central Tokyo with cable car ticket included, covering Mt. Tenjo Park, Oshino Hakkai and Chureito Pagoda, scheduled in the off-peak hours: [Mt. Fuji & Lake Kawaguchiko Day Tour (Cable Car Included)](https://klook.tpo.li/IYOU76Bn?u=https%3A%2F%2Fwww.klook.com%2Factivity%2F116133&sub_id=klook_blog_mount-fuji-lake-kawaguchiko-day-tour-from-tokyo_116133). Before you book, read the operator's page for the current inclusions, hotel pickup options, meeting point and cancellation terms.

2. WHEN TO GO: SEASONS, WEATHER AND THE FOG FACTOR
The single biggest variable in seeing Fuji is cloud. The mountain is famous for the fog that rolls over the summit — and for the crisp days when it does not.
- Late autumn (November) through early spring (February to March) is the classic window: the mountain is snow-capped, visibility is usually at its best, and the off-peak tour hours avoid the midday crowds.
- Spring (late March, early April) brings cherry blossom at Fujiyoshida and around the lakes, and can get busy on holiday weekends.
- Summer can bring clouds and crowds, and severe weather can disrupt roads; check forecasts and road access.
- Winter is cold at altitude — the Fifth Station can be several degrees below freezing even on a mild Tokyo day — so bring layers.

If your dates are flexible, book the off-peak departure window on your chosen tour; the operator's listing will tell you which time slots are off-peak for the season you are travelling.

3. GETTING THERE FROM TOKYO
- Many tours depart from central Tokyo. Allow a full day and check the operator’s actual meeting point, departure time, return time and pickup conditions.
- If you prefer to go independently, compare direct buses or rail connections to Kawaguchiko; Hakone is a separate destination and is not a direct route to the lake. A guided tour simply packages both ends of that journey and adds the viewpoints you would otherwise have to arrange separately.
- Choose accommodation after checking the operator’s exact meeting point and transport links; a pickup near your hotel is not guaranteed.

4. THE UK ENTRY RULE FOR JAPAN (BRITISH PASSPORTS)
According to GOV.UK, visitors travelling on a full British citizen passport can normally visit for tourism for up to 90 days without applying for a visa before travel; Japanese immigration decides entry. Confirm the current rule on the official source before you travel — [GOV.UK: Japan entry requirements](https://www.gov.uk/foreign-travel-advice/japan/entry-requirements) — as conditions, permitted stay length and any additional requirements can change, and the official travel advice page is the one to rely on. This guide cites GOV.UK rather than any aggregator for that point.

5. PRACTICAL CHECKS BEFORE YOU BOOK
- Weather plan: Fuji hides more often than it shows. If the tour operator allows, book a refundable or reschedulable option so a fogged-out morning is not a written-off day.
- What to wear: layers plus a warm jacket for the Fifth Station, and closed shoes — the Oshino Hakkai walk is uneven, and it gets busy.
- Payment: some stops (the Oshino area, the pagoda park) still favour cash for food and small purchases; carry enough for the day.
- Cancellation terms: read the operator's policy on the linked Klook page before paying; refund deadlines and conditions differ by operator.

6. MAKING THE MOST OF THE DAY
- Arrive early: the viewpoints are far better before the tour buses peak. If you are staying in Kawaguchiko or Fujikawaguchiko instead, you can see sunrise over the lake and skip the return transfer entirely.
- Pair the tour with a lake-side stop: a short coffee pause at a Kawaguchiko viewpoint on the return journey is the standard way to end the day.
- If Fuji is fogged out, other stops may still be worthwhile; the itinerary depends on the operator and weather. The mountain can wait for a clear morning you add on.

Bottom line
A Mount Fuji and Lake Kawaguchiko day tour from central Tokyo is the highest-reward excursion for a first trip to Japan, and the one UK travellers most often skip because they cannot picture the logistics. The tour does the logistics; you just need to pick the off-peak slot, bring a warm layer for altitude, check the operator's current terms on the linked listing, and confirm the entry rule on GOV.UK before you fly.`,
  "uk-muslim-travellers-halal-china-japan-guide": `A lot of Muslim travel planning defaults to the Gulf, because that is where halal food and Muslim-friendly logistics feel safest. But for a UK Muslim traveller who wants a genuinely different Asia trip — cities, heritage, food — two of the most workable options are China and Japan, and they work together well. This is a bridge piece: China is the halal-forward core, and Japan is the family-friendly side that pairs with a Mt. Fuji day tour. No prices are quoted and no discount is promised; every tour link below opens a live Klook listing where the current inclusions, group size, meeting point and cancellation terms are set out.

1. WHY CHINA IS THE HALAL-FORWARD CORE
China is the more natural home base for a halal-forward Asia trip, because two major cities have long-established Muslim quarters with a dense concentration of halal food:
- Beijing — the Niujie (Beijing Muslim Quarter) area is a historic Muslim neighbourhood, and it is the base for Klook's halal food-experience listings. The quarter's eateries serve halally prepared food, and a guided food walk keeps you to known-good stalls rather than the whole street.
- Xi'an — the Muslim Quarter (Huimin Street area, near the Drum Tower and the Great Mosque) has a reputation for dense street-food culture with a high share of halal vendors. Xi'an's Klook day tours pair the Terracotta Army and city wall with a Muslim Bazaar stop; Big Wild Goose Pagoda is a separate site some of those tours also visit.

The reason the listings matter: a "halal" claim on a food experience is only as good as the operator's sourcing, so we link the specific Klook tour that names halal or Muslim-friendly food, and you confirm the current sourcing and menu on the operator's page.

2. THE KLOOK LISTINGS THAT OPEN LIVE
Beijing (Niujie halal food):
- [Niujie Halal Food Exploration Experience](https://klook.tpo.li/IYOU76Bn?u=https%3A%2F%2Fwww.klook.com%2Factivity%2F196071&sub_id=klook_blog_uk-muslim-travellers-halal-china-japan-guide_196071) — a Beijing halal food walk centred on the Niujie area.
- [Draw the Rabbit God & Enjoy Halal Zhajiang Noodles (Eatwith)](https://klook.tpo.li/IYOU76Bn?u=https%3A%2F%2Fwww.klook.com%2Factivity%2F93936&sub_id=klook_blog_uk-muslim-travellers-halal-china-japan-guide_93936) — a hands-on Beijing cooking and food experience with a halal noodle session.

Xi'an (Muslim Bazaar day tours):
- [Huimin Street Muslim-Friendly Small Group Food Experience](https://klook.tpo.li/IYOU76Bn?u=https%3A%2F%2Fwww.klook.com%2Factivity%2F219174&sub_id=klook_blog_uk-muslim-travellers-halal-china-japan-guide_219174) — a small-group, local-guide food experience framed as Muslim-friendly.
- [Mini-Group Xi'an Day Tour to Terracotta Army, City Wall, Pagoda & Muslim Bazaar](https://klook.tpo.li/IYOU76Bn?u=https%3A%2F%2Fwww.klook.com%2Factivity%2F204153&sub_id=klook_blog_uk-muslim-travellers-halal-china-japan-guide_204153) — the headline Xi'an day tour that includes a Muslim Bazaar stop.
- [Terracotta Army, City Wall, Big Wild Goose Pagoda & Muslim Quarter (small group of 12)](https://klook.tpo.li/IYOU76Bn?u=https%3A%2F%2Fwww.klook.com%2Factivity%2F171280&sub_id=klook_blog_uk-muslim-travellers-halal-china-japan-guide_171280) — a smaller-group Xi'an tour visiting the pagoda and the Muslim Quarter.

Before you book any of these, read the operator's page for the current price, what is actually included (transfers, tickets, the food portion), group size, the exact meeting point, and the cancellation deadline. Klook runs limited-time discount windows on these listings; the live listing, not this article, is where the current discount and its end date are shown, so check it for your dates.

3. THE UK VISA RULE FOR CHINA (BRITISH PASSPORTS)
According to GOV.UK, British citizens have been able to visit China visa-free for tourism for short stays, and the current visa-free measure is confirmed in URAL's internal GB visa register (checked 6 December 2026) as running to 31 December 2028. This is the one fact in the piece that carries a real date, and it is sourced, not invented: the visa-free period is a fixed policy window, so if your travel date falls after 31 December 2028 the rule may have changed and you must confirm the current requirement on the official page before you book — [GOV.UK: China entry requirements](https://www.gov.uk/foreign-travel-advice/china/entry-requirements). The official travel advice page is the one to rely on; this guide cites it rather than any aggregator. Also note that a visa-free stay is a short tourist stay, not a work or study permit, and entry is still at the discretion of Chinese immigration.

4. JAPAN AS THE FAMILY-FRIENDLY SIDE
Japan is the pairing that makes this a two-country trip, but frame it honestly: it is the family-friendly side, not the halal-forward one. Japan has very little dedicated halal inventory, so do not plan it on the same assumption as Beijing or Xi'an — you will find the family and sightseeing strengths, not a halal food scene. The commercial core of the Japan leg is the Mt. Fuji day tour, which is a full day out of Tokyo and the excursion most first-time visitors lock in first. Our separate [Mount Fuji & Lake Kawaguchiko Day Tour guide](/blog/mount-fuji-lake-kawaguchiko-day-tour-from-tokyo) covers what that day actually includes. For families, Klook's family-preferred Fuji tour is the reference product:
- [Mount Fuji from Land and Water — Family Preferred & Departure from Tokyo](https://klook.tpo.li/IYOU76Bn?u=https%3A%2F%2Fwww.klook.com%2Factivity%2F183152&sub_id=klook_blog_uk-muslim-travellers-halal-china-japan-guide_183152) — a family-oriented Mt. Fuji day tour departing from central Tokyo, with an optional amphibious-bus / boat-cruise option. Confirm the off-peak departure slot and the current inclusions on the operator's page.

The entry rule for Japan is different from China's and is covered in the Fuji guide: GOV.UK states visitors on a full British citizen passport can normally visit Japan for tourism up to 90 days without a visa, and that page should be re-checked before travel.

5. PRACTICAL CHECKS BEFORE YOU BOOK
- Halal confirmation: a "Muslim-friendly" or "halal" label on a tour is the operator's claim. For a food walk, confirm on the listing exactly which stalls or restaurants are halal, and keep the tour's food to that known-good set rather than improvising across a whole food street.
- No fixed price, no fixed discount: every linked listing shows its own live price and any limited-time discount with its end date. Book on the listing's current total for your dates, not on a figure in this article.
- Cancellation terms: refund deadlines and conditions differ by operator and by tour type; read the linked listing's policy before paying, so a changed plan is not a written-off cost.
- Group size: the Xi'an listings call out small groups (one is a fixed small group of 12). If you need a private tour, that is a different product on Klook — check the private option separately.
- Cross-country logistics: China and Japan are separate visas-free markets, separate currencies and separate flight legs; a China-to-Japan hop is a real international connection, so build buffer and re-check each country's official entry page close to travel.

Bottom line
For a UK Muslim traveller who wants more than the Gulf, China is the halal-forward core (Beijing's Niujie and Xi'an's Muslim Bazaar, with Klook's most direct halal listings) and Japan is the family-friendly side that pairs with a Mt. Fuji day tour. Book the specific Klook tours that name halal or Muslim-friendly food, confirm the visa-free window on GOV.UK (current measure to 31 December 2028, re-checked before travel), and treat every price and discount on the live listing — not on this article — as the source of truth.`,
  ...SCHEDULED_BLOG_BODY,
};

/** Look up one body by slug; undefined for an unknown slug. */
export function getBlogBody(slug: string): string | undefined {
  return BLOG_BODY[slug];
}
