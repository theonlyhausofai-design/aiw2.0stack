# Module 2D, Phase 5a: Wireframe

Niche: Spas (med + day), slug `spas-med-day`. Winner: ELLEMES, as-is.

Notation: each homepage section lists its slug, layout variant,
composition notes (fold, columns, image, CTA, mobile reflow), the
brand-dna paths it reads, and an SSIM region weight + threshold for the
design-fidelity gate (Stage 10.4a).

---

## Homepage (`/`)

### nav  (Nav)
- Variant: sticky top bar, transparent over hero then solid on scroll.
- Composition: logo left; links center (Treatments, Results, About,
  Membership); phone + "Book a free consult" button right. Mobile: logo
  left, hamburger right; drawer holds links + full-width Book button.
- Reads: `business.name`, `business.logo`, `business.phone`, `pages[]`,
  `copy.nav.ctaLabel`.
- SSIM weight 0.6, threshold 0.80.

### hero  (Hero)
- Variant: split, text left / image right (mobile: image under text).
- Composition: above fold. H1 (Fraunces) + one-line subhead + two CTAs
  (primary rose "Book a free consult", secondary outline "See
  treatments"). Right: large calm image (provider or space). A thin trust
  line sits directly under the CTAs (rating, years, licensed).
- Reads: `copy.hero.headline`, `copy.hero.subhead`, `copy.hero.ctaPrimary`,
  `copy.hero.ctaSecondary`, `media.hero`, `trust.ratingValue`,
  `trust.ratingCount`.
- SSIM weight 1.0, threshold 0.82.

### trust-strip  (TrustStrip)
- Variant: full-bleed horizontal strip on cream.
- Composition: 3-5 ticks in a row (star rating + count, years in
  business, board-certified/licensed, financing available). Mobile: 2x2
  grid, no scroll.
- Reads: `trust.items[]`, `trust.ratingValue`, `trust.ratingCount`.
- SSIM weight 0.5, threshold 0.80.

### treatments-grid  (TreatmentsGrid)
- Variant: 4-card category grid (Injectables, Lasers & Lights,
  Microneedling, Facials & Peels), image-topped cards.
- Composition: section heading + lead; 4 cards (desktop 4-col, tablet
  2-col, mobile 1-col). Each card: image, name, one line, "Learn / book".
- Reads: `copy.treatments.heading`, `services[]` (name, blurb, image,
  href).
- SSIM weight 0.7, threshold 0.80.

### honesty-promise-band  (HonestyPromiseBand)
- Variant: centered band on ink #2D2E32, white text.
- Composition: short promise that the first step is a no-pressure consult
  and a personalized plan, not a hard sell. One CTA.
- Reads: `copy.promise.heading`, `copy.promise.body`, `copy.promise.cta`.
- SSIM weight 0.5, threshold 0.80.

### before-after-gallery  (BeforeAfterGallery)
- Variant: slider/paired image cards, 2-3 across.
- Composition: heading "Real patients. Real results." + paired
  before/after images with a treatment label. Disclaimer line under.
  Mobile: swipeable 1-up.
- Reads: `copy.results.heading`, `results[]` (before, after, label),
  `copy.results.disclaimer`.
- SSIM weight 0.7, threshold 0.78.

### provider-grid  (ProviderGrid)
- Variant: team card grid, 3-4 across.
- Composition: heading "Meet our team" + cards (photo, name, title +
  credentials, one line). Mobile: 1-col. This is the core trust block.
- Reads: `copy.team.heading`, `team[]` (photo, name, title, credentials,
  bio).
- SSIM weight 0.8, threshold 0.80.

### featured-provider  (FeaturedProvider)
- Variant: split, large portrait left / bio + CTA right.
- Composition: one named provider featured ("Meet {name}"), a few lines,
  and a "Book with {name}" CTA. Mobile: portrait on top.
- Reads: `team[0]` or `featuredProvider`, `copy.featured.body`.
- SSIM weight 0.6, threshold 0.80.

### what-to-expect  (WhatToExpect)
- Variant: 3-4 step horizontal timeline.
- Composition: heading "Your first visit, made simple" + numbered steps
  (book consult, meet your provider, get a plan, start when ready).
  Mobile: vertical stepper.
- Reads: `copy.firstVisit.heading`, `copy.firstVisit.steps[]`.
- SSIM weight 0.5, threshold 0.80.

### reviews-wall  (ReviewsWall)
- Variant: masonry/3-col testimonial cards.
- Composition: heading + verbatim reviews (quote, name, star row).
  Mobile: 1-col, show 3, "read more".
- Reads: `copy.reviews.heading`, `reviews[]` (quote, author, stars).
- SSIM weight 0.6, threshold 0.78.

### financing-band  (FinancingBand)
- Variant: centered band on cream.
- Composition: "Book now, pay over time" + financing partner logos
  (CareCredit/PatientFi slots) + CTA. Mobile: stacked.
- Reads: `copy.financing.heading`, `copy.financing.body`,
  `financing.partners[]`.
- SSIM weight 0.4, threshold 0.80.

### membership-giftcards  (MembershipGiftCards)
- Variant: two cards side by side (Membership, Gift cards).
- Composition: each card: heading, 3-bullet value, CTA. Mobile: stacked.
- Reads: `copy.membership`, `copy.giftcards`, `membership.tiers[]`.
- SSIM weight 0.4, threshold 0.80.

### consult-booking  (ConsultBooking)
- Variant: split, form left / reassurance right (or embed slot).
- Composition: heading "Book a free consult"; short form (name, phone,
  email, treatment interest, preferred time) OR a booking-embed slot
  (Boulevard/Squarespace). Right: 3 reassurance ticks + "what happens
  next". Anchor `#book`. Mobile: reassurance under form.
- Reads: `copy.book.heading`, `booking.embedUrl` or form config,
  `copy.book.reassurance[]`.
- SSIM weight 0.7, threshold 0.80.

### location  (Location)
- Variant: split, details left / map right.
- Composition: address, hours, phone, parking + arrival note. Map embed
  slot. Mobile: map under details.
- Reads: `business.address`, `business.hours`, `business.phone`,
  `copy.location.arrival`, `location.mapEmbed`.
- SSIM weight 0.4, threshold 0.80.

### footer  (Footer)
- Variant: 3-4 column footer on ink #2D2E32.
- Composition: logo + blurb, quick links, hours/contact, socials. Legal
  row: Privacy, Terms, Accessibility, copyright. A short policy notice
  (cancellation) sits above the legal row.
- Reads: `business.*`, `pages[]`, `social[]`, `copy.footer.policyNotice`.
- SSIM weight 0.3, threshold 0.80.

### StickyMobileCTA  (global, mobile only)
- Fixed bottom bar: "Book a free consult" (rose) + tap-to-call icon.
  Hidden on desktop. Appears after the hero scrolls out of view.
- Reads: `business.phone`, `copy.hero.ctaPrimary`.

---

## Secondary pages (reuse homepage section components)

Each page opens with `PageHero` (compact heading + sub + breadcrumb) then
reuses the relevant section components, always closing with
`ConsultBooking` then `Footer`. Section lists are in `09-sitemap.json`.

- `/treatments`: PageHero, TreatmentsGrid, HonestyPromiseBand,
  WhatToExpect, ConsultBooking, Footer.
- `/results`: PageHero, BeforeAfterGallery, ReviewsWall, ConsultBooking,
  Footer.
- `/about`: PageHero, HonestyPromiseBand, ProviderGrid, FeaturedProvider,
  ReviewsWall, ConsultBooking, Footer.
- `/membership`: PageHero, MembershipGiftCards, FinancingBand, Faq,
  ConsultBooking, Footer.
- `/contact`: PageHero, ConsultBooking, WhatToExpect, Location, Footer.
- `/privacy`, `/terms`: Nav, LegalBody, Footer.

## PageHero  (PageHero)
- Variant: compact centered banner on cream, 1/3 viewport.
- Composition: breadcrumb, H1, one-line sub. No image required.
- Reads: `page.title`, `page.sub`.
