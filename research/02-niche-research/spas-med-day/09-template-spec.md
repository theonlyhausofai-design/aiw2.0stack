# Module 2D, Phase 5a: Template Design Spec

Niche: Spas (med + day), slug `spas-med-day`
Winner: ELLEMES Medical Spa (score 95), as-is
Generated: 2026-12-18

## The one job

Make a nervous first-timer book a low-pressure consult with a named
provider. She is on her phone, researching injectables or laser or a
facial, deciding whether to trust one spa with her face and her money.
Every section either builds that trust or lowers the friction to booking.
Nothing else earns a place on the page.

## Design DNA (from ELLEMES, true capture values)

### Color

| Token | Hex | Use |
|---|---|---|
| ink / primary | #2D2E32 | Body text, dark sections, card backgrounds, button border |
| accent | #D5B5A6 | Rose/blush. Primary buttons, highlights, links |
| accent_light | #FFD9C7 | Hover, soft fills |
| accent_dark | #AA9084 | Button hover, borders on accent |
| secondary | #A0BFDC | Soft blue. Sparing: tags, small highlights, trust ticks |
| background | #FFFFFF | Page background |
| surface | #FAF6F3 | Warm cream for alternating sections |
| neutral | #B8ADA3 | Muted text, icons |
| neutral_dim | #6E645C | Secondary text |
| silver | #E7DED7 | Borders, dividers |

Theme: light only. Warm, calm, premium. Do not introduce cool slate
greys; keep neutrals warm (greige/cream family).

Contrast: body text is ink #2D2E32 on white or cream, which passes AA.
Never set body text in accent rose or neutral on white. Accent rose is a
surface/fill color; when text sits on rose, it is ink, not white (ELLEMES
button is rose fill + charcoal text).

### Typography

Reference site uses "Editors" (custom display serif) + Helvetica. Those
are not on Google Fonts. Buildable substitutes, chosen to preserve the
high-contrast editorial-serif + neutral-grotesk pairing:

- Heading: **Fraunces** (high-contrast modern serif, premium, warm)
- Body: **Inter** (neutral grotesk)

Scale (desktop, from ELLEMES): h1 ~72px, h2 ~60px, h3 ~30px, body ~17px
(bump the captured 12px body up to a readable 16-17px). Headings in
Fraunces 400-600, generous line-height on display, letter-spacing near 0.
Body Inter 400-500.

### Shape + components

- Buttons: 9px radius (ELLEMES). Primary = rose fill, ink text, 1px ink
  border, no shadow. Secondary = transparent, ink text, 1px ink border.
- Cards: 12px radius. Dark feature cards = ink #2D2E32 bg, white text.
  Light cards = white or cream, 1px silver border, soft shadow.
- Motion: restrained preset (stagger 90ms, duration 600ms). Calm fades
  and short rises on scroll. Honor `prefers-reduced-motion`.
- Shape motif: rounded (soft corners, pill-free except small tags).

## Layout principles

- Mobile-first. Nervous researchers are on phones. Every section reflows
  to a single column; the primary CTA is always reachable.
- A sticky mobile CTA bar ("Book a free consult" + tap-to-call) is pinned
  to the bottom of the viewport on small screens.
- Generous whitespace; one idea per section. No wall of services.
- Alternate white and cream (#FAF6F3) backgrounds to separate sections
  without hard lines.
- Images are large and calm (space, provider, results), never stocky or
  busy. Real-photo manifest lives in the niche playbook.

## Trust stack (in priority order, from research)

1. Named provider with credentials (the strongest cross-niche finding:
   customers buy the named individual). Face, name, title, licence.
2. Real patient before/after results.
3. Review rating + count, verbatim testimonials.
4. "What to expect" on the first visit (removes fear of the unknown).
5. Financing surfaced early (removes price fear).
6. Clear, named cancellation/arrival policy (signals a real, run business).

## Copy voice

Calm, direct, warm, plain. No hype, no clinical coldness. Speak to the
person, not the procedure. No em-dashes. No emojis. No AI-vocab blocklist
terms. Locked copy and segment vocabulary live in the niche playbook; a
component must read copy from brand-dna, never hardcode client words.

## Day-spa flex

The merged niche includes day/relaxation spas (The Salt Center pattern).
The same components serve both: for a day spa, the playbook swaps the
voice toward relief and escape, treatments become float/massage/salt, and
"provider" becomes "your therapist". The structure (consult/booking-first,
trust-led) holds. The template ships med-spa defaults; the playbook
carries the day-spa variant vocabulary.

## Accessibility + compliance

- WCAG AA contrast on all text.
- Before/after images carry a disclaimer ("Individual results vary").
- No medical claims or guaranteed-outcome language in template copy.
- Keyboard-reachable nav, booking form, and sticky CTA.
- Alt text on every image slot.
