# Module 2B, Deep Niche Research

Status: **complete (run 2026-12-16).** All sub-task files below are filled from live data for all three finalists.

Engine note: this run used the **Firecrawl MCP research server as a drop-in for Apify**, because `api.apify.com` is blocked by the cloud container's network policy and the Apify token in `.env.local` did not survive a container move. Firecrawl is an OAuth MCP connector, so it needed no credentials file. Sources per niche: Firecrawl web search (pricing, competing agencies, copy), Firecrawl Maps `businesses/search` (GBP landscape, best-of-niche targets, feature ids), Firecrawl Maps `businesses/reviews` (verbatim customer voice), and `firecrawl_scrape` (one top-site teardown per niche). Every file cites its sources. Run log: `logs/firecrawl-runs.jsonl` (no Apify actors ran, so `logs/apify-runs.jsonl` was not written).

Widened sample (added 2026-12-18): each niche's `02-customer-voice.md` now carries a second review anchor in the northern suburbs, so the voice no longer rests on a single Atlanta business. Spas added a true day spa (Woodhouse Spa, Alpharetta) to cover the "day" side of the merged niche alongside the med-spa anchor. Dental added a dedicated same-day full-arch center (Nuvia, Marietta) alongside the general-restorative anchor. HVAC added a second large metro player (Cool Air Mechanical, Marietta). Two anchors and 20 reviews per niche now. The strongest cross-niche finding from the wider sample: customers in all four anchor types buy the named individual (therapist, injector, dentist, technician) and the honest, budget-aware, explained-in-person recommendation, not the brand. That instruction (named, photographed people on every niche site) is the highest-confidence design directive in the research set.

## Finalist niches and slugs

| Priority | Niche | Slug |
|---|---|---|
| 1 | Spas (med spa + day spa) | `spas-med-day` |
| 2 | Dental / implant practices | `dental-implants` |
| 3 | Home services / HVAC | `hvac` |

## Per-niche files (sub-tasks 1 to 7 + synthesis)

- `01-agencies.md` — existing niche-serving agencies
- `02-customer-voice.md` — end-customer verbatim voice
- `03-copy-patterns.md` — winning copy and ad hooks
- `04-cro-patterns.md` — conversion structure and CRO mechanics
- `05-trust-signals.md` — trust stack for this niche
- `06-seo-landscape.md` — keywords and GBP landscape
- `07-money-math.md` — realistic ROI math
- `synthesis.md` — the one-page decision summary
- `raw/` — Apify JSON dumps land here

Sub-task 8 (starter design template) runs only after `/pick-niche`, for the chosen niche only, via `/build-niche-template`.

## How to run

In a session with Apify network access:
1. `/setup` (restore `.env.local`)
2. `/research` (fills every stub from real scraped data, logs each actor to `logs/apify-runs.jsonl`)
3. `/pick-niche`
