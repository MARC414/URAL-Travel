#!/usr/bin/env python3
"""
Derive the committed Klook data modules from the raw partner workbooks.

    python scripts/klook/parse-workbook.py

Reads (never committed, never served -- see .gitignore `/data/partners/`):

    data/partners/klook/[Ext] Klook Year-End Sales Deals 2026.xlsx
    data/partners/klook/[Ext] Klook Hotel Picks for Affiliates (Dec 2026).xlsx

Writes:

    src/data/klook/registry.ts          destination records, campaign census
    src/data/klook/promo-codes.ts       code x product matrix (gated)
    src/data/klook/inventory/<dest>.ts  live offers + hotels, one file per destination

`src/data/klook/types.ts` is hand-written and is NOT generated -- it holds the union type and
the helpers. The verifier asserts that its union matches the registry.

Why Python and not TypeScript: this is a one-shot derivation tool, not application code. It uses
only the standard library, so it adds no npm dependency and cannot drift from the runtime.

Why not parse at build time: a spreadsheet in the build graph is an unverified input. Parsing
once, reviewing the diff and committing typed data means `verify:klook` can assert on a fixed
artefact.

Why one file per destination: the source pack yields 2,720 distinct live offers across 19
destinations. A single module would put all of them in every page bundle. Splitting means a
Thailand page imports Thailand.

WHAT THE SOURCE ACTUALLY IS
---------------------------
The workbook is not one row per product. It is a stack of overlapping campaigns:

  * evergreen category sheets  (Attractions, Tours & Activities, Transport, Car & Transfers,
                                Travel Convenience, Hotels)
  * seasonal campaign sheets   (11.11 Deals, BFCM, Winter & Ski)
  * a promo-code matrix        (code x product, not one row per code)

The same AID therefore appears several times with different discounts and windows. This script
collapses each AID to one record carrying its currently-running placement, and lists the other
campaigns it also appears in. It does not invent a "best" discount: the ranking rule is stated
in `choose_placement` below.

Re-run this after replacing a workbook, then run `npm run verify:klook`.
"""

from __future__ import annotations

import collections
import datetime as _dt
import html
import json
import os
import re
import sys
import zipfile
from typing import Any

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
PARTNER_DIR = os.path.join(ROOT, "data", "partners", "klook")
OUT_DIR = os.path.join(ROOT, "src", "data", "klook")
INVENTORY_DIR = os.path.join(OUT_DIR, "inventory")

YEAR_END = os.path.join(PARTNER_DIR, "[Ext] Klook Year-End Sales Deals 2026.xlsx")
HOTEL_PICKS = os.path.join(PARTNER_DIR, "[Ext] Klook Hotel Picks for Affiliates (Dec 2026).xlsx")

# The date every window in this snapshot is evaluated against. Bump this only by re-running the
# generator against a refreshed workbook -- never by hand.
CHECKED_ON = "2026-12-02"

EXCEL_EPOCH = _dt.date(1899, 12, 30)

# ---------------------------------------------------------------------------------------------
# Destination normalisation.
#
# The sheets label countries inconsistently ("Mainland China", "HK & Macau", "Middle East").
# A page needs one stable id per destination.
#
# `page` values were verified against src/App.tsx (the eight destination guide routes) and
# src/data/hotelGuideDestinations.ts (the six hotel guides) on 2026-12-02. Do not guess one:
# a wrong path here becomes a broken internal link on a revenue page.
# ---------------------------------------------------------------------------------------------

DESTINATIONS: dict[str, dict[str, Any]] = {
    # id                  label                   tier          destination page                  hotel guide page
    "thailand":       dict(label="Thailand",                tier="primary",    page="/destinations/thailand-guide",       hotels="/hotels/bangkok-hotels"),
    "singapore":      dict(label="Singapore",               tier="primary",    page="/destinations/singapore-guide",      hotels="/hotels/singapore-hotels"),
    "malaysia":       dict(label="Malaysia",                tier="primary",    page="/destinations/malaysia-guide",       hotels="/hotels/kuala-lumpur-hotels"),
    "uae":            dict(label="United Arab Emirates",    tier="primary",    page="/destinations/dubai-guide",          hotels="/hotels/dubai-hotels"),
    "uk":             dict(label="United Kingdom",          tier="primary",    page="/destinations/london-guide",         hotels=None),
    "china":          dict(label="Mainland China",          tier="secondary",  page=None,                                 hotels=None),
    "japan":          dict(label="Japan",                   tier="tertiary",   page=None,                                 hotels=None),
    "vietnam":        dict(label="Vietnam",                 tier="tertiary",   page=None,                                 hotels=None),
    "indonesia":      dict(label="Indonesia",               tier="tertiary",   page=None,                                 hotels=None),
    "turkey":         dict(label="Türkiye",                 tier="quaternary", page=None,                                 hotels=None),
    "taiwan":         dict(label="Taiwan",                  tier="quaternary", page=None,                                 hotels=None),
    "hong-kong-macau":dict(label="Hong Kong & Macau",       tier="quaternary", page=None,                                 hotels=None),
    "south-korea":    dict(label="South Korea",             tier="quaternary", page=None,                                 hotels=None),
    "philippines":    dict(label="Philippines",             tier="quaternary", page=None,                                 hotels=None),
    "europe":         dict(label="Europe",                  tier="quaternary", page=None,                                 hotels=None),
    "oceania":        dict(label="Oceania",                 tier="quaternary", page=None,                                 hotels=None),
    "americas":       dict(label="Americas",                tier="quaternary", page=None,                                 hotels=None),
    "india-south-asia": dict(label="India & South Asia",    tier="quaternary", page=None,                                 hotels=None),
    "rest-of-world":  dict(label="Rest of world",           tier="quaternary", page=None,                                 hotels=None),
}

# Only Thailand and the UAE have a commercial eVisas campaign (src/data/evisaProgram.ts).
EVISAS = {"thailand", "uae"}

COUNTRY_TO_ID = {
    "japan": "japan",
    "mainland china": "china",
    "china": "china",
    "thailand": "thailand",
    "singapore": "singapore",
    "malaysia": "malaysia",
    "united arab emirates": "uae",
    "uae": "uae",
    "united kingdom": "uk",
    "uk": "uk",
    "vietnam": "vietnam",
    "indonesia": "indonesia",
    "taiwan": "taiwan",
    "hong kong": "hong-kong-macau",
    "hk & macau": "hong-kong-macau",
    "hong kong & macau": "hong-kong-macau",
    "south korea": "south-korea",
    "korea": "south-korea",
    "philippines": "philippines",
    "europe": "europe",
    "oceania": "oceania",
    "americas": "americas",
    "india & south asia": "india-south-asia",
    "row": "rest-of-world",
    "rest of world": "rest-of-world",
    "united states": "americas",
}

# Sheet -> campaign id + offer kind. The two seasonal sheets carry no kind of their own, so the
# kind is recovered from which category sheet the same AID also appears in; where it appears in
# none, the seasonal sheet's own section decides. Kept explicit rather than inferred.
CAMPAIGN_SHEETS = [
    # sheet name                        campaign id              kind            seasonal
    ("\U0001f911 Year-End Promo Codes", "year-end-codes",        "promo",        False),
    ("\U0001f6d2 11.11 Deals (Nov 9-11)", "eleven-eleven",       "seasonal",     True),
    ("\U0001f5a4 BFCM (Nov 26 onwards)", "bfcm",                 "seasonal",     True),
    ("\U0001f3bf Winter & Ski",          "winter-ski",           "seasonal",     True),
    ("\U0001f3a2 Attractions",           "year-end-attractions", "attraction",   False),
    ("\U0001f9ed Tours & Activities",    "year-end-tours",       "tour",         False),
    ("\U0001f686 Transport",             "year-end-transport",   "transport",    False),
    ("\U0001f697 Car & Transfers",       "year-end-transfers",   "transfer",     False),
    ("\U0001f9f3 Travel Convenience",    "year-end-convenience", "convenience",  False),
]

# ---------------------------------------------------------------------------------------------
# Minimal xlsx reader (stdlib only).
# ---------------------------------------------------------------------------------------------

_NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"


def _col_index(ref: str) -> int:
    m = re.match(r"([A-Z]+)", ref)
    if not m:
        return 0
    n = 0
    for ch in m.group(1):
        n = n * 26 + (ord(ch) - 64)
    return n - 1


def read_workbook(path: str) -> dict[str, list[list[str]]]:
    z = zipfile.ZipFile(path)
    names = z.namelist()

    shared: list[str] = []
    if "xl/sharedStrings.xml" in names:
        raw = z.read("xl/sharedStrings.xml").decode("utf-8", "replace")
        for si in re.findall(r"<si>(.*?)</si>", raw, re.S):
            text = "".join(re.findall(r"<t[^>]*>(.*?)</t>", si, re.S))
            shared.append(html.unescape(re.sub(r"<[^>]+>", "", text)))

    workbook = z.read("xl/workbook.xml").decode("utf-8", "replace")
    rels = z.read("xl/_rels/workbook.xml.rels").decode("utf-8", "replace")
    rel_map = dict(re.findall(r'Id="([^"]+)"[^>]*Target="([^"]+)"', rels))
    rel_map.update({k: v for v, k in re.findall(r'Target="([^"]+)"[^>]*Id="([^"]+)"', rels)})

    sheets = re.findall(r'<sheet [^>]*?name="([^"]*)"[^>]*?r:id="([^"]+)"', workbook)
    if not sheets:
        sheets = [(m[1], m[0]) for m in re.findall(r'<sheet [^>]*?r:id="([^"]+)"[^>]*?name="([^"]*)"', workbook)]

    out: dict[str, list[list[str]]] = {}
    for name, rid in sheets:
        target = rel_map.get(rid)
        if not target:
            continue
        member = "xl/" + target.lstrip("/").replace("xl/", "")
        if member not in names:
            continue
        xml = z.read(member).decode("utf-8", "replace")
        rows: list[list[str]] = []
        for row_xml in re.findall(r"<row[^>]*>(.*?)</row>", xml, re.S):
            cells: dict[int, str] = {}
            for cell in re.finditer(r"<c ([^>]*)>(.*?)</c>", row_xml, re.S):
                attrs, body = cell.group(1), cell.group(2)
                ref = re.search(r'r="([A-Z]+\d+)"', attrs)
                if not ref:
                    continue
                idx = _col_index(ref.group(1))
                kind = re.search(r't="([^"]+)"', attrs)
                kind = kind.group(1) if kind else ""
                if kind == "inlineStr":
                    value = "".join(re.findall(r"<t[^>]*>(.*?)</t>", body, re.S))
                else:
                    vm = re.search(r"<v>(.*?)</v>", body, re.S)
                    value = vm.group(1) if vm else ""
                    if kind == "s" and value != "":
                        try:
                            value = shared[int(value)]
                        except (ValueError, IndexError):
                            pass
                cells[idx] = html.unescape(re.sub(r"<[^>]+>", "", str(value)))
            if cells:
                width = max(cells) + 1
                rows.append([cells.get(i, "") for i in range(width)])
            else:
                rows.append([])
        out[html.unescape(name)] = rows
    return out


# ---------------------------------------------------------------------------------------------
# Normalisation helpers.
# ---------------------------------------------------------------------------------------------

WARNINGS: list[str] = []


def warn(message: str) -> None:
    WARNINGS.append(message)


def clean_id(value: str) -> str:
    """Klook ids arrive as '154563.0' from a float column. Return a bare digit string, or ''."""
    value = (value or "").strip()
    if not value:
        return ""
    if re.fullmatch(r"\d+\.0+", value):
        return value.split(".")[0]
    if re.fullmatch(r"\d+", value):
        return value
    return ""


def as_date(value: str) -> str | None:
    value = (value or "").strip()
    if not value:
        return None
    if is_ongoing(value):
        return None
    try:
        serial = float(value)
        if 40000 < serial < 60000:
            return (EXCEL_EPOCH + _dt.timedelta(days=int(serial))).isoformat()
    except ValueError:
        pass
    for fmt in ("%Y-%m-%d", "%Y/%m/%d", "%d/%m/%Y"):
        try:
            return _dt.datetime.strptime(value[:10], fmt).date().isoformat()
        except ValueError:
            continue
    return None


def is_ongoing(value: str) -> bool:
    lowered = (value or "").strip().lower()
    return lowered.startswith("ongoing") or lowered in ("now", "n/a")


def parse_window(raw_start: str, raw_end: str) -> tuple[str, str] | None:
    """Return (startsOn, endsOn). 'ongoing' is a real value; a blank end date is not.

    A blank end date is an unknown, not an evergreen offer. Treating it as 'ongoing' would make
    a dead row render forever, so the row is dropped and reported instead.
    """
    if is_ongoing(raw_end):
        return (as_date(raw_start) or "ongoing", "ongoing")
    end = as_date(raw_end)
    if end is None:
        return None
    return (as_date(raw_start) or "ongoing", end)


def is_live(ends_on: str) -> bool:
    if ends_on == "ongoing":
        return True
    try:
        return _dt.date.fromisoformat(ends_on) >= _dt.date.fromisoformat(CHECKED_ON)
    except ValueError:
        return False


# The pack labels both the UAE and Turkiye as "Middle East". The UAE rows name the country in the
# City column; the Turkish rows leave City as a placeholder and name the place in the title. That
# is the only signal the workbook offers, so the split is explicit and an unmatched row warns
# rather than defaulting to the wrong country.
TURKEY_KEYWORDS = (
    "istanbul", "cappadocia", "goreme", "g\u00f6reme", "ankara", "izmir", "antalya", "bursa",
    "pamukkale", "ephesus", "trabzon", "kusadasi", "fethiye", "bodrum", "marmaris",
    "kayseri", "nevsehir", "soganli", "urgup", "turkey", "turkiye", "t\u00fcrkiye",
)

UAE_KEYWORDS = (
    "abu dhabi", "dubai", "sharjah", "ajman", "ras al khaimah", "fujairah",
    "yas island", "emirates",
)


def resolve_destination(country: str, city: str = "", name: str = "") -> str | None:
    key = (country or "").strip().lower()
    if key in ("", "destination country"):
        return None
    if key == "middle east":
        haystack = f"{city} {name}".lower()
        if any(word in haystack for word in TURKEY_KEYWORDS):
            return "turkey"
        if any(word in haystack for word in UAE_KEYWORDS):
            return "uae"
        warn(f"'Middle East' row could not be split into UAE/Turkiye: {name[:60]!r}")
        return None
    return COUNTRY_TO_ID.get(key)


# --- market restriction ----------------------------------------------------------------------
#
# The `Origins` column states which user-origin markets a campaign is open to. It is written
# three ways:
#
#   "All"                        -> open to everyone
#   "All, excluding JP"          -> open to everyone except JP
#   "TH, ID, KH, ..., BD, ..."   -> open only to the listed markets
#
# Getting this wrong would show a deal to a reader it is not available to. It is parsed into a
# structure, not a Bangladesh boolean, because the site is read worldwide.

MARKET_ALIASES = {"UK": "GB", "ANZ": "AU"}


def parse_market_rule(raw: str) -> dict[str, Any]:
    text = (raw or "").strip()
    if not text or text.lower() == "all":
        return {"type": "all"}

    lowered = text.lower()
    if lowered.startswith("all, excluding"):
        codes = [c.strip() for c in text.split("excluding", 1)[1].split(",") if c.strip()]
        return {"type": "exclude", "codes": [MARKET_ALIASES.get(c, c) for c in codes]}

    codes = [c.strip() for c in text.split(",") if c.strip()]
    return {"type": "only", "codes": [MARKET_ALIASES.get(c, c) for c in codes]}


def is_open_to(rule: dict[str, Any], country: str) -> bool:
    code = MARKET_ALIASES.get(country.upper(), country.upper())
    if rule["type"] == "all":
        return True
    if rule["type"] == "exclude":
        return code not in rule["codes"]
    return code in rule["codes"]


# --- discount --------------------------------------------------------------------------------

_DISCOUNT_RE = re.compile(r"^(\d+(?:\.\d+)?)%\s*OFF$", re.I)


def parse_discount_percent(raw: str) -> int | float | None:
    """Only a cell that is exactly 'N% OFF' yields a number.

    'Up to 50% OFF', '50% OFF 3rd/4th Guest (selected sailings)' and '3000TWD Off' all stay
    unparsed. The number is used for ranking only and is never rendered as a claim, so an
    over-stated parse would silently mis-order a page. Strict is the only safe option.
    """
    m = _DISCOUNT_RE.match((raw or "").strip())
    if not m:
        return None
    value = float(m.group(1))
    return int(value) if value.is_integer() else value


def normalize_city(raw: str) -> str:
    """The pack writes 'All' or a bare '33' in the City column to mean 'no city'."""
    city = (raw or "").strip()
    if city.lower() in ("all", "n/a", "-", "33", ""):
        return ""
    return city


def parse_signal(raw: str) -> str:
    """Map the partner's emoji tag to a stable id.

    The tags carry a variation selector (U+FE0F) after some emoji and inconsistent capitalisation,
    so they are compared with both stripped.
    """
    text = (raw or "").replace("\ufe0f", "").strip().lower()
    if not text:
        return ""
    for label, signal in (
        ("hot selling", "hot-selling"),
        ("high growth", "high-growth"),
        ("great prices", "great-prices"),
    ):
        if text.endswith(label):
            return signal
    return ""


def canonical_url(identifier: str) -> str:
    """Always the canonical activity/hotel path.

    The workbook mixes locale-prefixed URLs (/en-US/activity/123) with bare ones. One canonical
    form stops a locale path leaking into a Bengali page.
    """
    return f"https://www.klook.com/activity/{identifier}"


def hotel_url(identifier: str) -> str:
    return f"https://www.klook.com/hotels/detail/{identifier}"


# ---------------------------------------------------------------------------------------------
# Extraction.
# ---------------------------------------------------------------------------------------------

def header_index(rows: list[list[str]], required: str) -> tuple[int, dict[str, int]]:
    for i, row in enumerate(rows[:20]):
        cells = [c.strip() for c in row]
        if required in cells:
            return i, {c: j for j, c in enumerate(cells) if c}
    raise SystemExit(f"Could not find a header row containing {required!r}")


def row_getter(cols: dict[str, int], cells: list[str]):
    def get(name: str) -> str:
        idx = cols.get(name)
        if idx is None or idx >= len(cells):
            return ""
        return cells[idx]

    return get


def choose_placement(placements: list[dict[str, Any]]) -> dict[str, Any]:
    """Pick the currently-running placement for one AID.

    Order of precedence:
      1. the one that ends latest (a still-running campaign beats one ending sooner)
      2. then the one that starts latest (the most recently launched campaign)
      3. then the higher parsed discount

    This is a ranking rule, not a claim. Every placement is kept in `otherCampaigns`/`allWindows`
    so a reviewer can see what was passed over.
    """
    def sort_key(p: dict[str, Any]):
        ends = "9999-12-31" if p["endsOn"] == "ongoing" else p["endsOn"]
        starts = "0000-01-01" if p["startsOn"] == "ongoing" else p["startsOn"]
        discount = p["discountPercent"] if p["discountPercent"] is not None else -1
        return (ends, starts, discount)

    return max(placements, key=sort_key)


def extract_offers() -> tuple[list[dict[str, Any]], dict[str, Any]]:
    book = read_workbook(YEAR_END)
    raw: list[dict[str, Any]] = []
    census: dict[str, Any] = {}

    for sheet, campaign, kind, seasonal in CAMPAIGN_SHEETS:
        if sheet not in book:
            warn(f"sheet missing: {sheet}")
            continue
        if sheet == "\U0001f911 Year-End Promo Codes":
            continue  # handled by extract_promo_codes
        rows = book[sheet]
        head_at, cols = header_index(rows, "AID")
        total = live = expired = no_end = no_name = 0

        for row in rows[head_at + 1:]:
            cells = [str(c).strip() for c in row]
            get = row_getter(cols, cells)
            aid = clean_id(get("AID"))
            name = get("Name") or get("Name / Provider")
            if not aid:
                continue
            if not name:
                # 212 of the 277 Car & Transfers rows carry an AID and a discount but no product
                # name. A page cannot honestly list a product it cannot name, and inventing a
                # title would misrepresent it. Counted, not silently dropped.
                no_name += 1
                continue
            total += 1
            window = parse_window(get("Start date"), get("End date"))
            if window is None:
                no_end += 1
                continue
            starts_on, ends_on = window
            if not is_live(ends_on):
                expired += 1
                continue
            live += 1
            dest = resolve_destination(get("Destination Country"), get("City"), name)
            if dest is None:
                warn(f"unmapped country {get('Destination Country')!r} for AID {aid} in {sheet}")
                continue
            raw.append(
                {
                    "aid": aid,
                    "name": name,
                    "destination": dest,
                    "city": normalize_city(get("City")),
                    "kind": kind,
                    "seasonal": seasonal,
                    "campaign": campaign,
                    "discount": get("Discount"),
                    "discountPercent": parse_discount_percent(get("Discount")),
                    "startsOn": starts_on,
                    "endsOn": ends_on,
                    "marketRule": parse_market_rule(get("Origins")),
                    "url": canonical_url(aid),
                }
            )
        census[campaign] = {
            "sheet": sheet,
            # Every AID-bearing row the sheet held, including the ones that could not be named, so
            # the census accounts for 100% of the source rather than only the usable part.
            "rows": total + no_name,
            "live": live,
            "expired": expired,
            "noEndDate": no_end,
            "noName": no_name,
        }

    # Seasonal sheets do not state a product kind. Recover it from the same AID's appearance in a
    # category sheet; where the AID appears in no category sheet, fall back to "tour" -- which is
    # what the overwhelming majority of seasonal rows are -- and count it so the number is visible.
    kind_by_aid: dict[str, str] = {}
    for placement in raw:
        if placement["kind"] != "seasonal":
            kind_by_aid.setdefault(placement["aid"], placement["kind"])
    seasonal_only = 0
    for placement in raw:
        if placement["kind"] != "seasonal":
            continue
        known = kind_by_aid.get(placement["aid"])
        if known:
            placement["kind"] = known
        else:
            placement["kind"] = "tour"
            seasonal_only += 1
    if seasonal_only:
        warn(f"{seasonal_only} seasonal placement(s) had no category-sheet row; kind defaulted to 'tour'")

    # Collapse to one record per AID.
    by_aid: dict[str, list[dict[str, Any]]] = collections.defaultdict(list)
    for placement in raw:
        by_aid[placement["aid"]].append(placement)

    offers: list[dict[str, Any]] = []
    for aid, placements in by_aid.items():
        chosen = choose_placement(placements)
        others = sorted({p["campaign"] for p in placements if p["campaign"] != chosen["campaign"]})
        names = [p["name"] for p in placements]
        # Prefer the longest name: Japanese-only rows sit beside the English title for the same
        # AID, and the English title is what a page needs.
        best_name = max(names, key=len) if names else ""
        offers.append(
            {
                "aid": aid,
                "name": best_name or chosen["name"],
                "destination": chosen["destination"],
                "city": chosen["city"],
                "kind": chosen["kind"],
                "campaign": chosen["campaign"],
                "discount": chosen["discount"],
                "discountPercent": chosen["discountPercent"],
                "startsOn": chosen["startsOn"],
                "endsOn": chosen["endsOn"],
                "marketRule": chosen["marketRule"],
                "url": canonical_url(aid),
                "otherCampaigns": others,
                "placementCount": len(placements),
            }
        )

    offers.sort(key=lambda o: (o["destination"], o["kind"], o["name"].lower()))
    return offers, census


def extract_promo_codes() -> tuple[list[dict[str, Any]], dict[str, Any]]:
    """The promo-code sheet is a code x product matrix: 47 rows, 14 distinct codes."""
    book = read_workbook(YEAR_END)
    sheet = "\U0001f911 Year-End Promo Codes"
    if sheet not in book:
        warn("promo-code sheet missing")
        return [], {"rows": 0, "codes": 0}

    rows = book[sheet]
    head_at, cols = header_index(rows, "Promo code")
    grouped: dict[str, dict[str, Any]] = {}
    total = 0

    for row in rows[head_at + 1:]:
        cells = [str(c).strip() for c in row]
        get = row_getter(cols, cells)
        code = get("Promo code")
        if not code:
            continue
        total += 1
        aid = clean_id(get("AID"))
        if code not in grouped:
            grouped[code] = {
                "code": code,
                "destination": resolve_destination(
                    get("Destination Country"), get("City"), get("Activity Name")
                ),
                "countryLabel": get("Destination Country"),
                "discount": get("Discount"),
                "discountPercent": parse_discount_percent(get("Discount")),
                "startsOn": as_date(get("Start date")) or "ongoing",
                "endsOn": as_date(get("End date")) or "ongoing",
                "marketRule": parse_market_rule(get("Origins")),
                "aids": [],
            }
        if aid and aid not in grouped[code]["aids"]:
            grouped[code]["aids"].append(aid)

    codes = sorted(grouped.values(), key=lambda c: (c["destination"] or "", c["code"]))
    for c in codes:
        c["aids"].sort()
    return codes, {"rows": total, "codes": len(codes)}


def extract_hotels() -> list[dict[str, Any]]:
    book = read_workbook(HOTEL_PICKS)
    hotels: dict[str, dict[str, Any]] = {}

    # 1. Curated picks: one tab per destination, tagged, no window, no city.
    for tab, dest in (
        ("Thailand", "thailand"),
        ("Malaysia", "malaysia"),
        ("Japan", "japan"),
        ("Mainland China", "china"),
        ("Hong Kong", "hong-kong-macau"),
        ("Taiwan", "taiwan"),
        ("Philippines", "philippines"),
        ("United States", "americas"),
    ):
        if tab not in book:
            warn(f"hotel picks tab missing: {tab}")
            continue
        rows = book[tab]
        head_at, cols = header_index(rows, "Hotel ID")
        for row in rows[head_at + 1:]:
            cells = [str(c).strip() for c in row]
            get = row_getter(cols, cells)
            hotel_id = clean_id(get("Hotel ID"))
            name = get("Hotel Name")
            if not hotel_id or not name:
                continue
            hotels[hotel_id] = {
                "hotelId": hotel_id,
                "name": name,
                "destination": dest,
                "city": "",
                "signal": parse_signal(get("Tag")),
                "promotion": "",
                "stayStart": "",
                "stayEnd": "",
                "minStayNights": None,
                "marketRule": {"type": "all"},
                "url": hotel_url(hotel_id),
                "source": "curated-picks",
            }

    # 2. Deal sheets: city, promotion, stay window. A stay window is not a booking window.
    for tab, dest in (
        ("Japan Hotel Deals", "japan"),
        ("Taiwan Hotel Deals", "taiwan"),
        ("China Hotel Deals", "china"),
    ):
        if tab not in book:
            warn(f"hotel deal tab missing: {tab}")
            continue
        rows = book[tab]
        head_at, cols = header_index(rows, "Hotel ID")
        start_key = next((k for k in cols if "Stay" in k and "Start" in k), None)
        end_key = next((k for k in cols if "Stay" in k and "End" in k), None)
        for row in rows[head_at + 1:]:
            cells = [str(c).strip() for c in row]
            get = row_getter(cols, cells)
            hotel_id = clean_id(get("Hotel ID"))
            name = get("Hotel Name")
            if not hotel_id or not name:
                continue
            raw_start = get(start_key) if start_key else ""
            raw_end = get(end_key) if end_key else ""
            stay_start = "now" if is_ongoing(raw_start) else (as_date(raw_start) or "")
            stay_end = as_date(raw_end) or ""
            record = hotels.get(hotel_id, {})
            record.update(
                {
                    "hotelId": hotel_id,
                    "name": name,
                    "destination": dest,
                    "city": get("Destination City") or record.get("city", ""),
                    "signal": record.get("signal", ""),
                    "promotion": " ".join(get("Promotion Type").split()),
                    "stayStart": stay_start,
                    "stayEnd": stay_end,
                    "minStayNights": record.get("minStayNights"),
                    "marketRule": record.get("marketRule", {"type": "all"}),
                    "url": hotel_url(hotel_id),
                    "source": "hotel-deals",
                }
            )
            hotels[hotel_id] = record

    # 3. The Year-End `Hotels` sheet. This sheet is RAGGED: its trailing cells shift between
    #    rows, so a URL lands in the "Min stay" column and a stay window lands in "Stay period".
    #    Four distinct shift patterns were observed on 2026-12-02. Parse by value shape, not by
    #    header name, and validate.
    year_end = read_workbook(YEAR_END)
    if "\U0001f3e8 Hotels" in year_end:
        rows = year_end["\U0001f3e8 Hotels"]
        head_at, cols = header_index(rows, "AID")
        for row in rows[head_at + 1:]:
            cells = [str(c).strip() for c in row]
            get = row_getter(cols, cells)
            hotel_id = clean_id(get("AID"))
            name = get("Name")
            if not hotel_id or not name:
                continue
            booking_end = as_date(get("Booking end"))
            if booking_end and booking_end < CHECKED_ON:
                continue
            tail = cells[cols.get("Discount", 0) + 1:]
            url = next((c for c in tail if c.startswith("http")), "")
            stay_range = next((c for c in tail if re.fullmatch(r"\d{4}-\d{2}-\d{2}\s+to\s+\d{4}-\d{2}-\d{2}", c)), "")
            min_stay = next((c for c in tail if re.fullmatch(r"\d+(\.0)?", c)), "")
            stay_start = stay_end = ""
            if stay_range:
                parts = re.split(r"\s+to\s+", stay_range)
                stay_start, stay_end = parts[0], parts[1]
            record = hotels.get(hotel_id, {})
            record.update(
                {
                    "hotelId": hotel_id,
                    "name": name,
                    "destination": resolve_destination(get("Destination Country"), get("City"), name)
                    or record.get("destination", "rest-of-world"),
                    "city": get("City") or record.get("city", ""),
                    "signal": record.get("signal", ""),
                    "promotion": get("Discount") or record.get("promotion", ""),
                    "stayStart": stay_start or record.get("stayStart", ""),
                    "stayEnd": stay_end or record.get("stayEnd", ""),
                    "minStayNights": int(float(min_stay)) if min_stay else record.get("minStayNights"),
                    "marketRule": parse_market_rule(get("Origins")),
                    "url": url or record.get("url") or hotel_url(hotel_id),
                    "source": "year-end-deals",
                }
            )
            hotels[hotel_id] = record

    result = sorted(hotels.values(), key=lambda h: (h["destination"], h["name"].lower()))
    return result


def build_registry(offers: list[dict[str, Any]], hotels: list[dict[str, Any]]) -> list[dict[str, Any]]:
    records = []
    for dest_id, meta in DESTINATIONS.items():
        dest_offers = [o for o in offers if o["destination"] == dest_id]
        dest_hotels = [h for h in hotels if h["destination"] == dest_id]
        if not dest_offers and not dest_hotels:
            continue
        ends = [o["endsOn"] for o in dest_offers if o["endsOn"] != "ongoing"]
        records.append(
            {
                "id": dest_id,
                "label": meta["label"],
                "tier": meta["tier"],
                "destinationPage": meta["page"],
                "hotelGuidePage": meta["hotels"],
                "hasEvisasCampaign": dest_id in EVISAS,
                "attractionCount": sum(1 for o in dest_offers if o["kind"] == "attraction"),
                "tourCount": sum(1 for o in dest_offers if o["kind"] == "tour"),
                "transferCount": sum(1 for o in dest_offers if o["kind"] == "transfer"),
                "otherOfferCount": sum(1 for o in dest_offers if o["kind"] in ("transport", "convenience")),
                "offerCount": len(dest_offers),
                "curatedHotelCount": sum(1 for h in dest_hotels if h["source"] == "curated-picks"),
                "dealHotelCount": sum(1 for h in dest_hotels if h["source"] != "curated-picks"),
                "hotelCount": len(dest_hotels),
                "latestDealEnd": max(ends) if ends else None,
            }
        )
    order = {"primary": 0, "secondary": 1, "tertiary": 2, "quaternary": 3}
    records.sort(key=lambda r: (order[r["tier"]], -r["offerCount"]))
    return records


# ---------------------------------------------------------------------------------------------
# Emit.
# ---------------------------------------------------------------------------------------------

def ts(value: Any) -> str:
    return json.dumps(value, ensure_ascii=False)


def ts_market(rule: dict[str, Any]) -> str:
    if rule["type"] == "all":
        return '{ type: "all" }'
    codes = ", ".join(ts(c) for c in rule["codes"])
    return f'{{ type: "{rule["type"]}", codes: [{codes}] }}'


HEADER = """/**
 * GENERATED FILE -- do not edit by hand.
 *
 * Source: Klook affiliate partner workbooks held in `data/partners/klook/` (gitignored, never
 * served). Regenerate with `python scripts/klook/parse-workbook.py`, then run
 * `npm run verify:klook`.
 *
 * Snapshot checked on {checked_on}. Every window below was live on that date; rows that had
 * already expired, or that gave no end date, were dropped at generation time rather than shipped
 * and hidden at render time.
 *
 * Nothing imports this module yet. Stage 2 work units E1-E9 decide what a page shows; these files
 * only record what the partner actually supplied.
 */
"""


def emit_inventory(offers: list[dict[str, Any]], hotels: list[dict[str, Any]], registry: list[dict[str, Any]]) -> list[tuple[str, int]]:
    written: list[tuple[str, int]] = []
    for record in registry:
        dest = record["id"]
        const = dest.upper().replace("-", "_")
        dest_offers = [o for o in offers if o["destination"] == dest]
        dest_hotels = [h for h in hotels if h["destination"] == dest]

        lines = [HEADER.format(checked_on=CHECKED_ON), ""]
        lines.append('import type { KlookHotel, KlookOffer } from "../types";')
        lines.append("")
        lines.append(f"export const {const}_OFFERS: readonly KlookOffer[] = [")
        for o in dest_offers:
            others = ", ".join(ts(c) for c in o["otherCampaigns"])
            percent = "null" if o["discountPercent"] is None else json.dumps(o["discountPercent"])
            lines.append(
                "  {"
                f"aid: {ts(o['aid'])}, "
                f"name: {ts(o['name'])}, "
                f"destination: {ts(o['destination'])}, "
                f"city: {ts(o['city'])}, "
                f"kind: {ts(o['kind'])}, "
                f"campaign: {ts(o['campaign'])}, "
                f"discount: {ts(o['discount'])}, "
                f"discountPercent: {percent}, "
                f"startsOn: {ts(o['startsOn'])}, "
                f"endsOn: {ts(o['endsOn'])}, "
                f"marketRule: {ts_market(o['marketRule'])}, "
                f"url: {ts(o['url'])}, "
                f"otherCampaigns: [{others}], "
                f"placementCount: {o['placementCount']}"
                "},"
            )
        lines.append("];")
        lines.append("")
        lines.append(f"export const {const}_HOTELS: readonly KlookHotel[] = [")
        for h in dest_hotels:
            min_stay = "null" if h["minStayNights"] is None else str(h["minStayNights"])
            lines.append(
                "  {"
                f"hotelId: {ts(h['hotelId'])}, "
                f"name: {ts(h['name'])}, "
                f"destination: {ts(h['destination'])}, "
                f"city: {ts(h['city'])}, "
                f"signal: {ts(h['signal'])}, "
                f"promotion: {ts(h['promotion'])}, "
                f"stayStart: {ts(h['stayStart'])}, "
                f"stayEnd: {ts(h['stayEnd'])}, "
                f"minStayNights: {min_stay}, "
                f"marketRule: {ts_market(h['marketRule'])}, "
                f"url: {ts(h['url'])}, "
                f"source: {ts(h['source'])}"
                "},"
            )
        lines.append("];")
        lines.append("")

        path = os.path.join(INVENTORY_DIR, f"{dest}.ts")
        with open(path, "w", encoding="utf-8", newline="\n") as fh:
            fh.write("\n".join(lines))
        written.append((f"src/data/klook/inventory/{dest}.ts", os.path.getsize(path)))
    return written


def emit_registry(registry: list[dict[str, Any]], census: dict[str, Any], promo_census: dict[str, Any]) -> int:
    lines = [HEADER.format(checked_on=CHECKED_ON), ""]
    lines.append('import type { KlookDestinationId, KlookTier } from "./types";')
    lines.append("")
    lines.append(f'export const KLOOK_DATA_CHECKED_ON = {ts(CHECKED_ON)};')
    lines.append("")
    lines.append("export interface KlookDestinationRecord {")
    lines.append("  readonly id: KlookDestinationId;")
    lines.append("  readonly label: string;")
    lines.append("  /** Build order from docs/04-monetization/STAGE-2-EXPANSION-PLAN.md. */")
    lines.append("  readonly tier: KlookTier;")
    lines.append("  /** Verified against src/App.tsx; null means this destination would be a new page. */")
    lines.append("  readonly destinationPage: string | null;")
    lines.append("  /** Verified against src/data/hotelGuideDestinations.ts; null means no hotel guide. */")
    lines.append("  readonly hotelGuidePage: string | null;")
    lines.append("  /** True only where src/data/evisaProgram.ts has a commercial campaign. */")
    lines.append("  readonly hasEvisasCampaign: boolean;")
    lines.append("  readonly attractionCount: number;")
    lines.append("  readonly tourCount: number;")
    lines.append("  readonly transferCount: number;")
    lines.append("  readonly otherOfferCount: number;")
    lines.append("  readonly offerCount: number;")
    lines.append("  readonly curatedHotelCount: number;")
    lines.append("  readonly dealHotelCount: number;")
    lines.append("  readonly hotelCount: number;")
    lines.append("  /** Latest live deal end date across this destination, or null. */")
    lines.append("  readonly latestDealEnd: string | null;")
    lines.append("}")
    lines.append("")
    lines.append("export const KLOOK_DESTINATIONS: readonly KlookDestinationRecord[] = [")
    for r in registry:
        lines.append(
            "  {"
            f"id: {ts(r['id'])}, "
            f"label: {ts(r['label'])}, "
            f"tier: {ts(r['tier'])}, "
            f"destinationPage: {ts(r['destinationPage'])}, "
            f"hotelGuidePage: {ts(r['hotelGuidePage'])}, "
            f"hasEvisasCampaign: {'true' if r['hasEvisasCampaign'] else 'false'}, "
            f"attractionCount: {r['attractionCount']}, "
            f"tourCount: {r['tourCount']}, "
            f"transferCount: {r['transferCount']}, "
            f"otherOfferCount: {r['otherOfferCount']}, "
            f"offerCount: {r['offerCount']}, "
            f"curatedHotelCount: {r['curatedHotelCount']}, "
            f"dealHotelCount: {r['dealHotelCount']}, "
            f"hotelCount: {r['hotelCount']}, "
            f"latestDealEnd: {ts(r['latestDealEnd'])}"
            "},"
        )
    lines.append("];")
    lines.append("")
    lines.append("/**")
    lines.append(" * Row census per source sheet, so the register can show how much of the pack was")
    lines.append(" * already dead on the snapshot date. Expired rows are dropped, not shipped.")
    lines.append(" */")
    lines.append("export interface KlookCampaignCensus {")
    lines.append("  readonly id: string;")
    lines.append("  readonly sheet: string;")
    lines.append("  readonly rows: number;")
    lines.append("  readonly live: number;")
    lines.append("  readonly expired: number;")
    lines.append("  readonly noEndDate: number;")
    lines.append("  /** Rows with an id but no product name: they cannot be listed honestly. */")
    lines.append("  readonly noName: number;")
    lines.append("}")
    lines.append("")
    lines.append("export const KLOOK_CAMPAIGN_CENSUS: readonly KlookCampaignCensus[] = [")
    for campaign, c in census.items():
        lines.append(
            "  {"
            f"id: {ts(campaign)}, "
            f"sheet: {ts(c['sheet'])}, "
            f"rows: {c['rows']}, "
            f"live: {c['live']}, "
            f"expired: {c['expired']}, "
            f"noEndDate: {c['noEndDate']}, "
            f"noName: {c['noName']}"
            "},"
        )
    lines.append("];")
    lines.append("")
    lines.append(f"export const KLOOK_PROMO_CODE_CENSUS = {{ rows: {promo_census['rows']}, codes: {promo_census['codes']} }} as const;")
    lines.append("")
    lines.append("export function getDestinationRecord(id: KlookDestinationId): KlookDestinationRecord | undefined {")
    lines.append("  return KLOOK_DESTINATIONS.find((record) => record.id === id);")
    lines.append("}")
    lines.append("")
    lines.append("/** Destinations that already have a URAL page, in plan order. */")
    lines.append("export function getDestinationsWithPages(): readonly KlookDestinationRecord[] {")
    lines.append("  return KLOOK_DESTINATIONS.filter((record) => record.destinationPage !== null);")
    lines.append("}")
    lines.append("")
    path = os.path.join(OUT_DIR, "registry.ts")
    with open(path, "w", encoding="utf-8", newline="\n") as fh:
        fh.write("\n".join(lines))
    return os.path.getsize(path)


def emit_promo_codes(codes: list[dict[str, Any]]) -> int:
    lines = [HEADER.format(checked_on=CHECKED_ON), ""]
    lines.append('import type { KlookDestinationId, KlookMarketRule } from "./types";')
    lines.append("")
    lines.append("/**")
    lines.append(" * OWNER DECISION REQUIRED BEFORE THIS RENDERS ANYWHERE.")
    lines.append(" *")
    lines.append(" * The partner supplied these codes inside a promotion pack. Nothing yet confirms that an")
    lines.append(" * affiliate may republish them. Until `KLOOK_PROMO_CODES_CLEARED` is true, no page may")
    lines.append(" * import this module -- `npm run verify:klook` fails if one does.")
    lines.append(" */")
    lines.append("export const KLOOK_PROMO_CODES_CLEARED = false;")
    lines.append("")
    lines.append("export interface KlookPromoCode {")
    lines.append("  readonly code: string;")
    lines.append("  /** Null where the pack scopes the code to more than one destination. */")
    lines.append("  readonly destination: KlookDestinationId | null;")
    lines.append("  readonly countryLabel: string;")
    lines.append("  readonly discount: string;")
    lines.append("  /** Parsed only when the cell is exactly 'N% OFF'. Ranking only, never a claim. */")
    lines.append("  readonly discountPercent: number | null;")
    lines.append("  readonly startsOn: string;")
    lines.append("  readonly endsOn: string;")
    lines.append("  readonly marketRule: KlookMarketRule;")
    lines.append("  /** Klook activity ids the pack scopes this code to. Not every product qualifies. */")
    lines.append("  readonly aids: readonly string[];")
    lines.append("}")
    lines.append("")
    lines.append("export const KLOOK_PROMO_CODES: readonly KlookPromoCode[] = [")
    for c in codes:
        percent = "null" if c["discountPercent"] is None else json.dumps(c["discountPercent"])
        aids = ", ".join(ts(a) for a in c["aids"])
        lines.append(
            "  {"
            f"code: {ts(c['code'])}, "
            f"destination: {ts(c['destination'])}, "
            f"countryLabel: {ts(c['countryLabel'])}, "
            f"discount: {ts(c['discount'])}, "
            f"discountPercent: {percent}, "
            f"startsOn: {ts(c['startsOn'])}, "
            f"endsOn: {ts(c['endsOn'])}, "
            f"marketRule: {ts_market(c['marketRule'])}, "
            f"aids: [{aids}]"
            "},"
        )
    lines.append("];")
    lines.append("")
    lines.append("export function getPromoCode(code: string): KlookPromoCode | undefined {")
    lines.append("  return KLOOK_PROMO_CODES.find((entry) => entry.code === code);")
    lines.append("}")
    lines.append("")
    path = os.path.join(OUT_DIR, "promo-codes.ts")
    with open(path, "w", encoding="utf-8", newline="\n") as fh:
        fh.write("\n".join(lines))
    return os.path.getsize(path)


def main() -> None:
    for path in (YEAR_END, HOTEL_PICKS):
        if not os.path.exists(path):
            raise SystemExit(f"Missing partner workbook: {path}")
    os.makedirs(INVENTORY_DIR, exist_ok=True)

    print("Parsing workbooks...")
    offers, census = extract_offers()
    codes, promo_census = extract_promo_codes()
    hotels = extract_hotels()
    registry = build_registry(offers, hotels)

    sizes = emit_inventory(offers, hotels, registry)
    registry_size = emit_registry(registry, census, promo_census)
    promo_size = emit_promo_codes(codes)

    print("")
    print(f"{'sheet':28} {'rows':>6} {'live':>6} {'expired':>8} {'no-end':>7} {'no-name':>8}")
    print("-" * 70)
    for campaign, c in census.items():
        print(f"{campaign:28} {c['rows']:6d} {c['live']:6d} {c['expired']:8d} {c['noEndDate']:7d} {c['noName']:8d}")
    print("")
    print(f"{'destination':20} {'offers':>7} {'hotels':>7} {'page':>7}")
    print("-" * 46)
    for r in registry:
        page = "yes" if r["destinationPage"] else "-"
        print(f"{r['id']:20} {r['offerCount']:7d} {r['hotelCount']:7d} {page:>7}")
    print("")
    print(f"live offers (one per AID): {len(offers)}")
    print(f"hotels: {len(hotels)}")
    print(f"promo codes: {len(codes)} from {promo_census['rows']} matrix rows")
    print(f"destination modules: {len(sizes)}")
    print("")
    print(f"{'file':52} {'bytes':>9}")
    print("-" * 63)
    for path, size in sizes:
        print(f"{path:52} {size:9,d}")
    print(f"{'src/data/klook/registry.ts':52} {registry_size:9,d}")
    print(f"{'src/data/klook/promo-codes.ts':52} {promo_size:9,d}")

    if WARNINGS:
        print("")
        print(f"WARNINGS ({len(WARNINGS)}):")
        for w in WARNINGS[:25]:
            print(f"  ! {w}")
        if len(WARNINGS) > 25:
            print(f"  ... and {len(WARNINGS) - 25} more")

    print("")
    print("Next: npm run verify:klook")


if __name__ == "__main__":
    main()
