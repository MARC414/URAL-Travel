/**
 * Structural assertions for the committed Klook partner data.
 *
 *     npm run verify:klook
 *
 * `python scripts/klook/parse-workbook.py` derives `src/data/klook/*` from two partner
 * spreadsheets that are never committed. This script is the other half of that contract: it
 * proves the committed artefact is well formed, that the modules agree with the registry, and
 * that nothing has quietly started rendering a partner URL without affiliate tracking.
 *
 * It reads the TypeScript modules by importing them, not by pattern-matching the text, so a
 * shape change in `types.ts` breaks this script instead of silently passing.
 *
 * WHAT THIS CANNOT PROVE
 * ----------------------
 * - That the discount is real. Only the partner can confirm that.
 * - That an AID still resolves to a bookable product on klook.com.
 * - That a Bengali or English sentence built from this data is accurate.
 * Those are editorial and partner-side checks. This script is the structural floor, not the
 * ceiling.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

import {
  KLOOK_CAMPAIGN_CENSUS,
  KLOOK_DATA_CHECKED_ON,
  KLOOK_DESTINATIONS,
  KLOOK_PROMO_CODE_CENSUS,
} from "../src/data/klook/registry";
import { KLOOK_PROMO_CODES, KLOOK_PROMO_CODES_CLEARED } from "../src/data/klook/promo-codes";
import {
  isOpenToMarket,
  type KlookHotel,
  type KlookMarketRule,
  type KlookOffer,
} from "../src/data/klook/types";

const ROOT = process.cwd();
const KLOOK_DIR = join(ROOT, "src", "data", "klook");
const INVENTORY_DIR = join(KLOOK_DIR, "inventory");

/** How stale the snapshot may get before it must be regenerated. See the register's re-check. */
const MAX_SNAPSHOT_AGE_DAYS = 60;

/** A runaway pack guard, not a budget. Japan is the largest module at ~420 KB. */
const MAX_MODULE_BYTES = 600 * 1024;

const OFFER_KINDS = new Set(["attraction", "tour", "transport", "transfer", "convenience"]);
const CAMPAIGNS = new Set([
  "year-end-attractions",
  "year-end-tours",
  "year-end-transport",
  "year-end-transfers",
  "year-end-convenience",
  "bfcm",
  "winter-ski",
  "eleven-eleven",
]);
const SIGNALS = new Set(["", "hot-selling", "high-growth", "great-prices"]);
const HOTEL_SOURCES = new Set(["curated-picks", "hotel-deals", "year-end-deals"]);

const failures: string[] = [];
const notes: string[] = [];

let checks = 0;

function check(name: string, body: () => void): void {
  checks++;
  try {
    body();
  } catch (error) {
    failures.push(`${name}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

function fail(message: string): never {
  throw new Error(message);
}

function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function isWindowValue(value: string): boolean {
  return value === "ongoing" || isIsoDate(value);
}

function constName(destination: string): string {
  return destination.toUpperCase().replace(/-/g, "_");
}

// ---------------------------------------------------------------------------------------------
// Load the registry and every inventory module.
// ---------------------------------------------------------------------------------------------

interface DestinationInventory {
  id: string;
  offers: readonly KlookOffer[];
  hotels: readonly KlookHotel[];
  bytes: number;
}

const inventories: DestinationInventory[] = [];

for (const record of KLOOK_DESTINATIONS) {
  const name = constName(record.id);
  const modulePath = join(INVENTORY_DIR, `${record.id}.ts`);
  const module = (await import(`../src/data/klook/inventory/${record.id}.ts`)) as Record<string, unknown>;
  const offers = module[`${name}_OFFERS`] as readonly KlookOffer[] | undefined;
  const hotels = module[`${name}_HOTELS`] as readonly KlookHotel[] | undefined;

  check(`${record.id}: module exports ${name}_OFFERS and ${name}_HOTELS`, () => {
    if (!Array.isArray(offers)) fail(`missing or non-array export ${name}_OFFERS`);
    if (!Array.isArray(hotels)) fail(`missing or non-array export ${name}_HOTELS`);
  });

  inventories.push({
    id: record.id,
    offers: offers ?? [],
    hotels: hotels ?? [],
    bytes: readFileSync(modulePath).byteLength,
  });
}

const allOffers = inventories.flatMap((entry) => entry.offers.map((offer) => ({ ...offer, __dest: entry.id })));
const allHotels = inventories.flatMap((entry) => entry.hotels.map((hotel) => ({ ...hotel, __dest: entry.id })));

// ---------------------------------------------------------------------------------------------
// 1. Snapshot age.
// ---------------------------------------------------------------------------------------------

check("snapshot date is a real ISO date", () => {
  if (!isIsoDate(KLOOK_DATA_CHECKED_ON)) fail(`KLOOK_DATA_CHECKED_ON is not ISO: ${KLOOK_DATA_CHECKED_ON}`);
});

check(`snapshot is no more than ${MAX_SNAPSHOT_AGE_DAYS} days old`, () => {
  const checked = new Date(`${KLOOK_DATA_CHECKED_ON}T00:00:00Z`).getTime();
  const today = new Date();
  const ageDays = Math.floor((today.getTime() - checked) / 86_400_000);
  if (ageDays > MAX_SNAPSHOT_AGE_DAYS) {
    fail(
      `snapshot is ${ageDays} days old. Re-run "python scripts/klook/parse-workbook.py" against a ` +
        `current partner pack, review the diff, and update CHECKED_ON. Do not edit a date by hand.`,
    );
  }
  notes.push(`snapshot age: ${ageDays} day(s)`);
});

// ---------------------------------------------------------------------------------------------
// 2. types.ts union must match the registry.
// ---------------------------------------------------------------------------------------------

check("KlookDestinationId union matches the registry", () => {
  const source = readFileSync(join(KLOOK_DIR, "types.ts"), "utf8");
  const match = /export type KlookDestinationId =([\s\S]*?);/.exec(source);
  if (!match) fail("could not find the KlookDestinationId union in types.ts");
  const declared = [...match[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]).sort();
  const registered = KLOOK_DESTINATIONS.map((record) => String(record.id)).sort();
  if (declared.join(",") !== registered.join(",")) {
    const missing = registered.filter((id) => !declared.includes(id));
    const extra = declared.filter((id) => !registered.includes(id));
    fail(`registry only: [${missing.join(", ")}]; types.ts only: [${extra.join(", ")}]`);
  }
});

// ---------------------------------------------------------------------------------------------
// 3. No orphan or missing inventory modules on disk.
// ---------------------------------------------------------------------------------------------

check("inventory directory holds exactly one module per registered destination", () => {
  const onDisk = readdirSync(INVENTORY_DIR)
    .filter((file) => file.endsWith(".ts"))
    .map((file) => file.replace(/\.ts$/, ""))
    .sort();
  const registered = KLOOK_DESTINATIONS.map((record) => String(record.id)).sort();
  if (onDisk.join(",") !== registered.join(",")) {
    const missing = registered.filter((id) => !onDisk.includes(id));
    const orphan = onDisk.filter((id) => !registered.includes(id));
    fail(`missing module: [${missing.join(", ")}]; orphan module: [${orphan.join(", ")}]`);
  }
});

// ---------------------------------------------------------------------------------------------
// 4. Offer invariants.
// ---------------------------------------------------------------------------------------------

check("every offer is internally consistent", () => {
  const problems: string[] = [];
  for (const offer of allOffers) {
    const where = `${offer.__dest}/${offer.aid}`;
    if (!/^\d+$/.test(offer.aid)) problems.push(`${where}: aid is not a bare digit string`);
    if (!offer.name.trim()) problems.push(`${where}: empty name`);
    if (/[\u0000-\u001f]/.test(offer.name)) problems.push(`${where}: control character in name`);
    if (offer.destination !== offer.__dest) problems.push(`${where}: destination "${offer.destination}" in module "${offer.__dest}"`);
    if (!OFFER_KINDS.has(offer.kind)) problems.push(`${where}: unknown kind "${offer.kind}"`);
    if (!CAMPAIGNS.has(offer.campaign)) problems.push(`${where}: unknown campaign "${offer.campaign}"`);
    if (!offer.discount.trim()) problems.push(`${where}: empty discount`);
    if (!isWindowValue(offer.startsOn)) problems.push(`${where}: startsOn "${offer.startsOn}" is not ISO or "ongoing"`);
    if (!isWindowValue(offer.endsOn)) problems.push(`${where}: endsOn "${offer.endsOn}" is not ISO or "ongoing"`);
    if (isIsoDate(offer.startsOn) && isIsoDate(offer.endsOn) && offer.endsOn < offer.startsOn) {
      problems.push(`${where}: endsOn ${offer.endsOn} is before startsOn ${offer.startsOn}`);
    }
    if (isIsoDate(offer.endsOn) && offer.endsOn < KLOOK_DATA_CHECKED_ON) {
      problems.push(`${where}: endsOn ${offer.endsOn} was already past on the snapshot date ${KLOOK_DATA_CHECKED_ON}`);
    }
    if (offer.url !== `https://www.klook.com/activity/${offer.aid}`) {
      problems.push(`${where}: url "${offer.url}" is not the canonical activity path`);
    }
    if (offer.discountPercent !== null) {
      const parsed = /^(\d+(?:\.\d+)?)%\s*OFF$/i.exec(offer.discount);
      if (!parsed) problems.push(`${where}: discountPercent set but discount "${offer.discount}" is not exactly "N% OFF"`);
      else if (Number(parsed[1]) !== offer.discountPercent) {
        problems.push(`${where}: discountPercent ${offer.discountPercent} disagrees with discount "${offer.discount}"`);
      }
    }
    if (!Number.isInteger(offer.placementCount) || offer.placementCount < 1) {
      problems.push(`${where}: placementCount ${offer.placementCount} is not a positive integer`);
    }
    if (offer.otherCampaigns.includes(offer.campaign)) {
      problems.push(`${where}: campaign "${offer.campaign}" listed in its own otherCampaigns`);
    }
    for (const other of offer.otherCampaigns) {
      if (!CAMPAIGNS.has(other)) problems.push(`${where}: otherCampaigns holds unknown "${other}"`);
    }
  }
  if (problems.length) fail(`${problems.length} problem(s)\n    ${problems.slice(0, 15).join("\n    ")}`);
});

check("every market rule is well formed", () => {
  const problems: string[] = [];
  const inspect = (rule: KlookMarketRule, where: string) => {
    if (rule.type === "all") return;
    if (rule.type !== "exclude" && rule.type !== "only") {
      problems.push(`${where}: unknown market rule type "${(rule as { type: string }).type}"`);
      return;
    }
    if (!Array.isArray(rule.codes) || rule.codes.length === 0) {
      problems.push(`${where}: ${rule.type} rule with no country codes`);
      return;
    }
    for (const code of rule.codes) {
      if (!/^[A-Z]{2}$/.test(code)) problems.push(`${where}: country code "${code}" is not two uppercase letters`);
    }
  };
  for (const offer of allOffers) inspect(offer.marketRule, `offer ${offer.__dest}/${offer.aid}`);
  for (const hotel of allHotels) inspect(hotel.marketRule, `hotel ${hotel.__dest}/${hotel.hotelId}`);
  if (problems.length) fail(`${problems.length} problem(s)\n    ${problems.slice(0, 15).join("\n    ")}`);
});

check("no activity id appears twice", () => {
  const seen = new Map<string, string>();
  const problems: string[] = [];
  for (const offer of allOffers) {
    const existing = seen.get(offer.aid);
    if (existing) problems.push(`AID ${offer.aid} appears in both "${existing}" and "${offer.__dest}"`);
    else seen.set(offer.aid, offer.__dest);
  }
  if (problems.length) fail(`${problems.length} duplicate(s)\n    ${problems.slice(0, 15).join("\n    ")}`);
});

// ---------------------------------------------------------------------------------------------
// 5. Hotel invariants.
// ---------------------------------------------------------------------------------------------

check("every hotel record is internally consistent", () => {
  const problems: string[] = [];
  for (const hotel of allHotels) {
    const where = `${hotel.__dest}/${hotel.hotelId}`;
    if (!/^\d+$/.test(hotel.hotelId)) problems.push(`${where}: hotelId is not a bare digit string`);
    if (!hotel.name.trim()) problems.push(`${where}: empty name`);
    if (hotel.destination !== hotel.__dest) problems.push(`${where}: destination "${hotel.destination}" in module "${hotel.__dest}"`);
    if (!SIGNALS.has(hotel.signal)) problems.push(`${where}: unknown signal "${hotel.signal}"`);
    if (!HOTEL_SOURCES.has(hotel.source)) problems.push(`${where}: unknown source "${hotel.source}"`);
    if (hotel.url !== `https://www.klook.com/hotels/detail/${hotel.hotelId}`) {
      problems.push(`${where}: url "${hotel.url}" is not the canonical property path`);
    }
    if (hotel.stayStart !== "" && hotel.stayStart !== "now" && !isIsoDate(hotel.stayStart)) {
      problems.push(`${where}: stayStart "${hotel.stayStart}" is not ISO, "now" or empty`);
    }
    if (hotel.stayEnd !== "" && !isIsoDate(hotel.stayEnd)) {
      problems.push(`${where}: stayEnd "${hotel.stayEnd}" is not ISO or empty`);
    }
    if (isIsoDate(hotel.stayStart) && isIsoDate(hotel.stayEnd) && hotel.stayEnd < hotel.stayStart) {
      problems.push(`${where}: stayEnd ${hotel.stayEnd} is before stayStart ${hotel.stayStart}`);
    }
    if (hotel.minStayNights !== null && (!Number.isInteger(hotel.minStayNights) || hotel.minStayNights < 1)) {
      problems.push(`${where}: minStayNights ${hotel.minStayNights} is not a positive integer or null`);
    }
    // A curated pick carries no promotion; a deal record with no promotion states no offer at all.
    if (hotel.source !== "curated-picks" && !hotel.promotion.trim()) {
      problems.push(`${where}: ${hotel.source} record has an empty promotion`);
    }
  }
  if (problems.length) fail(`${problems.length} problem(s)\n    ${problems.slice(0, 15).join("\n    ")}`);
});

check("no hotel id appears twice", () => {
  const seen = new Map<string, string>();
  const problems: string[] = [];
  for (const hotel of allHotels) {
    const existing = seen.get(hotel.hotelId);
    if (existing) problems.push(`hotel ${hotel.hotelId} appears in both "${existing}" and "${hotel.__dest}"`);
    else seen.set(hotel.hotelId, hotel.__dest);
  }
  if (problems.length) fail(`${problems.length} duplicate(s)\n    ${problems.slice(0, 15).join("\n    ")}`);
});

// ---------------------------------------------------------------------------------------------
// 6. Registry counts must describe the modules they point at.
// ---------------------------------------------------------------------------------------------

check("registry counts match the inventory modules", () => {
  const problems: string[] = [];
  for (const record of KLOOK_DESTINATIONS) {
    const inventory = inventories.find((entry) => entry.id === record.id);
    if (!inventory) {
      problems.push(`${record.id}: registered but not loaded`);
      continue;
    }
    const count = (kind: string) => inventory.offers.filter((offer) => offer.kind === kind).length;
    const expected = {
      offerCount: inventory.offers.length,
      hotelCount: inventory.hotels.length,
      attractionCount: count("attraction"),
      tourCount: count("tour"),
      transferCount: count("transfer"),
      otherOfferCount: count("transport") + count("convenience"),
      curatedHotelCount: inventory.hotels.filter((hotel) => hotel.source === "curated-picks").length,
      dealHotelCount: inventory.hotels.filter((hotel) => hotel.source !== "curated-picks").length,
    };
    for (const [field, value] of Object.entries(expected)) {
      if ((record as unknown as Record<string, number>)[field] !== value) {
        problems.push(`${record.id}.${field}: registry says ${(record as unknown as Record<string, number>)[field]}, module holds ${value}`);
      }
    }
    const dated = inventory.offers.map((offer) => offer.endsOn).filter((value) => value !== "ongoing");
    const latest = dated.length ? dated.sort().at(-1) ?? null : null;
    if (record.latestDealEnd !== latest) {
      problems.push(`${record.id}.latestDealEnd: registry says ${record.latestDealEnd}, module holds ${latest}`);
    }
    if (inventory.offers.length === 0 && inventory.hotels.length === 0) {
      problems.push(`${record.id}: registered with no inventory at all`);
    }
  }
  if (problems.length) fail(`${problems.length} problem(s)\n    ${problems.slice(0, 15).join("\n    ")}`);
});

check("registry offer and hotel totals match the modules", () => {
  const registryOffers = KLOOK_DESTINATIONS.reduce((sum, record) => sum + record.offerCount, 0);
  const registryHotels = KLOOK_DESTINATIONS.reduce((sum, record) => sum + record.hotelCount, 0);
  if (registryOffers !== allOffers.length) fail(`registry sums to ${registryOffers} offers, modules hold ${allOffers.length}`);
  if (registryHotels !== allHotels.length) fail(`registry sums to ${registryHotels} hotels, modules hold ${allHotels.length}`);
});

// ---------------------------------------------------------------------------------------------
// 7. Module size guard.
// ---------------------------------------------------------------------------------------------

check(`no inventory module exceeds ${Math.round(MAX_MODULE_BYTES / 1024)} KB`, () => {
  const oversized = inventories.filter((entry) => entry.bytes > MAX_MODULE_BYTES);
  if (oversized.length) {
    fail(
      oversized
        .map((entry) => `${entry.id} is ${Math.round(entry.bytes / 1024)} KB`)
        .join("; ") + ". Split the destination or trim the pack before this ships to a page bundle.",
    );
  }
  const largest = [...inventories].sort((a, b) => b.bytes - a.bytes)[0];
  notes.push(`largest module: ${largest.id} at ${Math.round(largest.bytes / 1024)} KB`);
});

// ---------------------------------------------------------------------------------------------
// 8. Census consistency.
// ---------------------------------------------------------------------------------------------

check("campaign census is coherent", () => {
  if (KLOOK_CAMPAIGN_CENSUS.length === 0) fail("KLOOK_CAMPAIGN_CENSUS is empty");
  for (const row of KLOOK_CAMPAIGN_CENSUS) {
    const accounted = row.live + row.expired + row.noEndDate + row.noName;
    if (accounted > row.rows) {
      fail(`${row.id}: live ${row.live} + expired ${row.expired} + noEndDate ${row.noEndDate} + noName ${row.noName} exceeds rows ${row.rows}`);
    }
  }
  const live = KLOOK_CAMPAIGN_CENSUS.reduce((sum, row) => sum + row.live, 0);
  if (live === 0) fail("no campaign reported a live row");
  notes.push(`census live rows: ${live}`);
});

check("promo-code census matches the promo-code module", () => {
  if (KLOOK_PROMO_CODES.length !== KLOOK_PROMO_CODE_CENSUS.codes) {
    fail(`census says ${KLOOK_PROMO_CODE_CENSUS.codes} codes, module holds ${KLOOK_PROMO_CODES.length}`);
  }
  for (const code of KLOOK_PROMO_CODES) {
    if (!code.code.trim()) fail("a promo code entry has an empty code");
    for (const aid of code.aids) {
      if (!/^\d+$/.test(aid)) fail(`${code.code}: aid "${aid}" is not a bare digit string`);
    }
    if (!isWindowValue(code.startsOn) || !isWindowValue(code.endsOn)) {
      fail(`${code.code}: window "${code.startsOn}" -> "${code.endsOn}" is not ISO or "ongoing"`);
    }
  }
});

// ---------------------------------------------------------------------------------------------
// 9. Promo codes must stay unrendered until permission is confirmed.
// ---------------------------------------------------------------------------------------------

function listSourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === "dist") continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listSourceFiles(full));
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const sourceFiles = listSourceFiles(join(ROOT, "src"));

check("uncleared promo codes are imported by nothing outside src/data/klook", () => {
  if (KLOOK_PROMO_CODES_CLEARED) {
    notes.push("promo codes marked cleared by the owner");
    return;
  }
  const offenders = sourceFiles
    .filter((file) => !file.startsWith(KLOOK_DIR))
    .filter((file) => /klook\/promo-codes/.test(readFileSync(file, "utf8")))
    .map((file) => relative(ROOT, file));
  if (offenders.length) {
    fail(
      `KLOOK_PROMO_CODES_CLEARED is false but these files import the codes: ${offenders.join(", ")}. ` +
        `Get written partner permission, then set the flag in the same change.`,
    );
  }
});

// ---------------------------------------------------------------------------------------------
// 10. A page that renders partner inventory must go through the affiliate wrapper.
// ---------------------------------------------------------------------------------------------

check("inventory consumers also import buildKlookDeepLink", () => {
  const consumers = sourceFiles
    .filter((file) => !file.startsWith(KLOOK_DIR))
    .filter((file) => /klook\/inventory\//.test(readFileSync(file, "utf8")));
  const offenders = consumers
    .filter((file) => !/buildKlookDeepLink/.test(readFileSync(file, "utf8")))
    .map((file) => relative(ROOT, file));
  if (offenders.length) {
    fail(
      `these files read partner inventory but never call buildKlookDeepLink, so a raw klook.com ` +
        `URL could reach the page and earn nothing: ${offenders.join(", ")}`,
    );
  }
});

/**
 * The only modules allowed to spell a partner URL. They exist to build the wrapped target that
 * `buildKlookDeepLink` hands to Travelpayouts; every other file must go through them.
 */
const PARTNER_URL_BUILDERS = new Set([
  join(ROOT, "src", "components", "AffiliatePartners.tsx"),
  join(ROOT, "src", "components", "KlookHotelOffers.tsx"),
]);

check("no component hard-codes a klook.com activity or property URL", () => {
  const offenders = sourceFiles
    .filter((file) => !file.startsWith(KLOOK_DIR) && !PARTNER_URL_BUILDERS.has(file))
    .filter((file) => /["'`]https:\/\/www\.klook\.com\/(activity|hotels\/detail)\//.test(readFileSync(file, "utf8")))
    .map((file) => relative(ROOT, file));
  if (offenders.length) {
    fail(
      `a raw partner URL is hard-coded here; it bypasses the registry and the affiliate wrapper: ${offenders.join(", ")}`,
    );
  }
});

// ---------------------------------------------------------------------------------------------
// 11. Reporting. Bangladesh eligibility is measured, not assumed.
// ---------------------------------------------------------------------------------------------

const bdExcludedOffers = allOffers.filter((offer) => !isOpenToMarket(offer.marketRule, "BD"));
const bdExcludedHotels = allHotels.filter((hotel) => !isOpenToMarket(hotel.marketRule, "BD"));
notes.push(`offers not open to a Bangladesh reader: ${bdExcludedOffers.length} of ${allOffers.length}`);
notes.push(`hotels not open to a Bangladesh reader: ${bdExcludedHotels.length} of ${allHotels.length}`);
notes.push(`offers: ${allOffers.length}; hotels: ${allHotels.length}; destinations: ${KLOOK_DESTINATIONS.length}`);
notes.push(`promo codes: ${KLOOK_PROMO_CODES.length} (cleared: ${KLOOK_PROMO_CODES_CLEARED})`);

if (failures.length > 0) {
  console.error(`\n[verify:klook] ${failures.length} of ${checks} checks FAILED:`);
  for (const line of failures) console.error(`  - ${line}`);
  process.exit(1);
}

console.log(`[verify:klook] ${checks} checks passed.`);
for (const note of notes) console.log(`  · ${note}`);
console.log(
  "  This proves structure, not accuracy: the discount, the product and the bookability still need partner confirmation.",
);
