# STAGE-2-EXPANSION-PLAN v1 — Bangladesh-audience order

**HISTORICAL RECORD — DO NOT TREAT AS CURRENT STATE OR INSTRUCTIONS.**

The file in this directory is the Stage 2 expansion plan **as originally written on 2 December
2026**, ordered for a Bangladeshi-passport reader (Thailand first, China second, Japan last).

It was superseded the same day, before any unit was executed, when the owner decided that **new
content would be written for a UK reader, in English only**. The current plan is
[`docs/04-monetization/STAGE-2-EXPANSION-PLAN.md`](../../04-monetization/STAGE-2-EXPANSION-PLAN.md).

## What v1 got right, and was carried forward

- The inventory census, the commission asymmetry (8% hotels vs 12% tours), the "one record per
  product, not per row" rule, the ~34%-expired warning, and the E0 data spine.
- The requirement that every link resolve through `buildKlookDeepLink` and carry a per-placement
  `sub_id`.
- The rule that no promo code is published without written clearance.

## Why it was replaced

Ordering was justified by a **Bangladeshi passport**: Japan and China were deferred because the
visa was hard and slow. A British passport has no visa requirement for either (China's waiver runs
to 31 December 2028), so the constraint that produced the v1 order no longer applied.

## What v2 corrected

1. The `sid=uk` eVisas campaign is **inbound** — it sells a UK visa to people entering Britain, and
   therefore earns nothing from a British reader. v1 counted it as a UK-audience asset.
2. The Bengali argument for UK articles is about **build gates and cost**, not hreflang; English
   blog pages already declare plain `en` with `en_US`, so the locale tags were never the issue.

Neither correction invalidates v1's numbers. Both change what v2 is allowed to claim.

Do not execute any task in the archived v1 file.
