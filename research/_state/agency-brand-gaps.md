# Agency Brand, Rebuild Gaps

The agency profile `website-factory/clients/_agency/agency-brand.json` was
lost in a container reset (it is gitignored). Claude rebuilt a draft on
2026-12-18 from `research/01-student-profile.md` and the niche decision.

- Working file (gitignored, used by the proposal builder):
  `website-factory/clients/_agency/agency-brand.json`
- Durable copy (committed, so it survives resets):
  `research/_state/agency-brand.draft.json`

Everything that could be reconstructed honestly is already filled: agency
name (The Website Dept), founder (Juanika Freeman), positioning, the Jobs
Booked System, the 3-day timeline, the consult-first winning formula, and
pricing ($3,000 setup, $497/mo).

The 32 fields below are left as `__REQUIRED__` sentinels on purpose. They
are real proof, real numbers, private assets, or commitments. Claude will
not invent any of them. Fill them in the gitignored working file before
building a client proposal. The proposal builder
(`build-proposal.py --validate-agency`) will fail until they are filled.

## 1. Agency identity and brand
- `AGENCY_DOMAIN`, your agency website domain.
- `PALETTE_PRIMARY_HEX`, `PALETTE_PRIMARY_DEEP_HEX`, `PALETTE_ACCENT_HEX`,
  your agency brand colors (these are YOUR brand, not the niche template).

## 2. Reviews (real only, never invented)
- `REVIEWER_1_NAME` / `REVIEW_1_TEXT`
- `REVIEWER_2_NAME` / `REVIEW_2_TEXT`
- `REVIEWER_3_NAME` / `REVIEW_3_TEXT`
- Drop matching avatars in `assets/review-avatars/1.webp` etc.

## 3. Client builds (your real clients, need details)
- The Well VB: `WELLVB_LIVE_URL`, `WELLVB_OWNER_NAME`, `WELLVB_OWNER_QUOTE`
- Sylvia Mollie: `SYLVIAMOLLIE_LIVE_URL`, `SYLVIAMOLLIE_OWNER_NAME`,
  `SYLVIAMOLLIE_OWNER_QUOTE`
- Drop screenshots in `assets/client-builds/1.webp`, `2.webp`.

## 4. Proof and case study
- `PROOF_STAT`, `PROOF_STAT_SUBTITLE`, `PROOF_INTRO_PARAGRAPH`,
  `PROOF_VIDEO_TITLE`, `PROOF_VIDEO_THUMBNAIL_URL`
- `CASE_STUDY_1_OWNER`
- Drop `assets/proof-video.mp4` and `assets/case-studies/1.mp4`.

## 5. Offer economics (your value-stack numbers)
- `STACKED_VALUE_TOTAL`
- `VALUE_STACK_LINE_1_MSRP` through `VALUE_STACK_LINE_5_MSRP`
  (the "value" anchor prices for each included item)

## 6. Guarantee (your real commitment)
- `GUARANTEE_HEADLINE`, `GUARANTEE_DETAILS_HTML`
- Drop `assets/guarantee-seal.png`.

## 7. Ops
- `YOUR_SOP_PASSWORD`, keep this ONLY in the gitignored working file,
  never in the committed draft.
- `BLUEPRINT_DOC_TITLE`

## Assets to drop into `clients/_agency/assets/`
- `founder-portrait.jpg` (square, 800x800+)
- `agency-logo.svg`
- `guarantee-seal.png`
- `review-avatars/`, `client-builds/`, `case-studies/`, `proof-video.mp4`
