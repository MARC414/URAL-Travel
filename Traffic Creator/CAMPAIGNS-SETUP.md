Traffic Creator campaigns — set up 2026-12-13, both created via API.
STATUS 2026-12-13: both STARTED (active). Umrah delivers from 08:00-22:00 London time;
the GSC one searches once a day and only charges when Google shows /uk for a keyword.
To stop either: pause_campaign <id> (or the dashboard's Pause button).

GOAL CHANGE (2026-12-13, owner): URAL is now INTERNATIONAL, UK-first, earning via
Travelpayouts (flights/hotels) + eVisas.com (visa help). Bangladesh is NOT an earning
market anymore. Both campaigns re-targeted UK-only; keywords moved off the old
Bangladesh Umrah/Hajj framing onto the new UK-cluster content + travel/visa topics.

CAMPAIGN 1: "Umrah hub - TC economy test"  (id 1aae1976...8e5)  [REVISED 2026-12-13]
- Entry: /umrah, 100 visits/day x 15 DAYS = 1,500 credits (was 30d/3,000)
- Geo: GB 100% (was GB 50 / BD 50), 08:00-22:00 Europe/London, realistic day curve
- Source: Referral from klook.com; follow-ups: /tools, /visa/saudi-arabia-visa,
  /flights, /costs, exit /contact
- UTMs: tc/visit/umrah-hub  -> GA4
- Leaves ~4,500 economy credits free for the next international test
  (e.g. /flights + a route page to feed Travelpayouts, or a new UK-cluster post)

CAMPAIGN 2: "UK cluster - free GSC clicks"  (id 32fad003...dab)  [KEYWORDS REVISED 2026-12-13]
- 1 Google search/day on /uk, UK only, no end date (runs until the 50 clicks are used)
- Current keywords + weights:
    kashmir tour from uk            30
    pakistan e visa for uk citizens 30
    shenzhen to zhuhai itinerary     20
    uk to saudi flights              20
  (these match the live UK-cluster pages + the two earning lines: eVisas + Travelpayouts)
- After the click: read /uk, open one inner page, end on /contact
- UTMs: tc/gsc/uk-cluster
- Swap keywords as new international pages publish (update_campaign, gscKeywords)

CAMPAIGN 1: "Umrah hub - TC economy test"  (id 1aae1976...8e5)
- Entry: /umrah, 100 visits/day, 30 days = 3,000 of the 6,000 economy credits
- Geo: GB 50% / BD 50%, 08:00-22:00 Europe/London, realistic day curve
- Source: Referral from klook.com (matches the site's Klook handoffs)
- Follow-up pages: /tools, /visa/saudi-arabia-visa, /flights, /costs, exit /contact
- UTMs: source=tc / medium=visit / campaign=umrah-hub  -> find it in GA4 as tc/visit
- Leaves 3,000 economy credits free for the next test (flights routes, or a new blog post)

CAMPAIGN 2: "UK cluster - free GSC clicks"  (id 32fad003...dab)
- 1 Google search/day on /uk for: umrah from uk / kashmir tour from uk /
  pakistan e visa uk / shenzhen zhuhai itinerary, UK only
- No end date: runs until the 50 free SEO clicks are used (~50 days)
- After the click: read /uk, open one inner page, end on /contact
- UTMs: source=tc / medium=gsc / campaign=uk-cluster
- HONEST CAVEAT: a click only happens when Google actually shows /uk for that
  keyword. Freshly published UK-cluster pages may not rank yet, so this one
  may stay quiet for weeks. It charges nothing when it does not click.
- If GSC shows better keywords, update the list with update_campaign
  (settings_version from get_campaign, or just create a second one and delete this).

MEASUREMENT (in GA4, property G-2EWKHC1KE1):
- Report filtered to utm_source = "tc" -> compare engagement, scroll, tool
  usage and session length against the site's normal traffic.
- In Traffic Creator: get_campaign_analytics for the full dashboard numbers.

VERDICT TEST after 2-4 weeks: if tc traffic engages like real visitors
(tool clicks, multi-page sessions), the paid tiers may be worth it.
If it bounces instantly, stop and do not pay.

NOTES:
- Economy tier is legacy (no longer sold); what we have is a one-time signup
  bonus. Daily bonus streaks are paid-subscriber only.
- Enable 2FA on the Traffic Creator account: this API key has full control.
- Profile company name is "Urat Travel" (typo, cosmetic).
