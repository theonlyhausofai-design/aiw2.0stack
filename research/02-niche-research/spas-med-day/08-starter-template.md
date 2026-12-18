# Spas (med + day): Starter Template Brief (Sub-task 8)

Generated: 2026-12-18, at niche lock. This is the design brief the website factory builds the `spas-med-day` template from. It turns the research into a concrete, buildable spec. It is not the final scaffold; Module 2D (`/build-niche-template`) captures live best-of-niche sites and generates the actual components from this brief.

Source research: this niche's `02-customer-voice.md`, `03-copy-patterns.md`, `04-cro-patterns.md`, `05-trust-signals.md`, `06-seo-landscape.md`, plus the ELLEMES Medical Spa teardown.

## The one job of this template

Make a nervous researcher feel safe enough to book a low-pressure consult with a named provider. Consult-first, not buy-first. Every layout and copy decision serves that.

## Who it is for

The end customer is a woman researching, not ready to buy on arrival, afraid of looking fake or being upsold, who chooses a person, not a clinic. The merged niche also serves day-spa buyers (massage, facials, couples, gifting), who buy an escape and an occasion rather than a medical result. The template carries both modes.

## Page map

1. Home (the whole pitch in one scroll)
2. Services (med-spa treatments and day-spa services, split clearly)
3. Providers / Our Team (named, photographed, credentialed)
4. Results / Before and After gallery (filterable by concern, compliance-gated)
5. About (story, medical oversight, the honesty promise)
6. Reviews (pulled from Google, high count shown)
7. Contact / Book (consult form plus text, map, hours, policies stated warmly)
8. Optional: Memberships / Packages, Gift Cards (day-spa revenue)

## Home page, section by section (the five moves baked in)

1. Hero. Soft outcome-led headline and place, one calm CTA ("Book a consult"), not "Buy now." Warm, premium imagery of the space and a real provider, not stock. Sticky click-to-call and book button on mobile.
2. Trust strip directly under the hero. Google rating and review count, years in practice, medical oversight, memberships (AmSpa and similar). The review count is a hero proof element here, not a footer afterthought.
3. The honesty promise, stated plainly. "We will never recommend a treatment you do not need." This is the single highest-leverage line in the niche. Give it its own band.
4. Named providers with faces and credentials. Trust attaches to a person, confirmed across the whole research set. Photo, name, title, one line of warmth each, link to book with that provider.
5. Outcome-led services preview. Lead with the result and the concern it solves, not the product name. Med-spa and day-spa paths visually distinct.
6. Real before-and-after gallery, filterable by concern, with the required "individual results vary" and consent handling.
7. Reviews block pulled from Google, showing volume and recency.
8. The space. Photography of the relaxation and treatment rooms. For the day-spa side this is a buying signal, not decoration.
9. Low-friction booking close. Online plus text, financing visible, policies stated warmly (arrival, cancellation), map and hours.

## Components the factory should scaffold

- StickyMobileCTA (call + book, always visible on mobile)
- TrustStrip (rating, review count, years, oversight badges)
- HonestyPromiseBand
- ProviderCard and ProviderGrid (photo, name, credentials, book link)
- ServiceCard with med-spa vs day-spa variant styling
- BeforeAfterGallery (concern filter, consent and disclaimer baked in)
- ReviewsWall (Google source, count-forward)
- ConsultBookingForm (low-friction, text option, no long intake)
- SpaceGallery (room photography)
- GiftCard / Membership module (day-spa revenue, optional per client)
- PolicyNotice (warm arrival and cancellation copy)

## Design direction

- Calm, clean, premium. Generous whitespace, soft neutrals with one warm accent, real photography over illustration. The research repeatedly ties "clean, calm, high-end" to the buying decision.
- Mobile-first. The buyer finds these on Google on a phone; the phone layout is the primary layout.
- Warm, not clinical. Soft language and imagery. A hypey or hard-sell site backfires in this niche.
- Accessibility and readability for a broad adult audience.

## Trust stack to bake in (non-negotiable)

- Google rating and review count, prominent and real.
- Named, credentialed providers with medical oversight shown.
- Before-and-after proof with consent and "individual results vary."
- The honesty / anti-upsell promise.
- A review-generation workflow is part of the offer, not the template alone. The template should include the display surface (ReviewsWall) and the client playbook should include the review ask. Review volume is the moat (top spas 400 to 765 reviews).

## Compliance to bake in

- Medical and advertising claims: no guarantees of results, truthful treatment descriptions.
- Before-and-after rules: consent on file, "individual results vary," no misleading edits.
- Older and broad-audience usability: legible type, clear contrast, simple navigation.

## What this template deliberately does not do

- It does not lead with price or push an instant purchase.
- It does not bury providers below services. People come first.
- It does not rely on stock imagery or clinical, cold styling.

## Handoff

This brief feeds `/build-niche-template` (Module 2D), which will capture 2 to 3 live top-of-niche spa sites, score them, pick a visual winner, and scaffold the Vite + React template under `website-factory/templates/spas-med-day/` against this spec.
