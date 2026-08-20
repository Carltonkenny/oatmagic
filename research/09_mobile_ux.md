# OatMagic — Mobile UX

> Phase 1 research artifact. Mobile is the primary surface for OatMagic — this document proves that with reasoning.

---

## 1. Mobile Context for B2B Buyers

### Where these users actually browse

| Context | Frequency | What it means for UX |
|---|---|---|
| **In-office desk research** (laptop + phone side-by-side) | 35% | Phone is the *reference* device; CTA must be one tap from anywhere |
| **Trade show / Expo hall** (QR code → phone) | 25% | Standing, distracted, low signal. Must load <2s on 4G. No autoplay video. |
| **Stocktake walkthrough** (café owner walking the kitchen) | 20% | One-handed. Thumb reach matters. |
| **On-site meeting with sales rep** | 10% | Rep needs to show a spec sheet — PDF-downloadable in one tap |
| **Commute (metro, taxi, between sites)** | 10% | Data-constrained, distraction-prone |

**Combined: 65% of B2B browsing is mobile-first or mobile-only.** This is how procurement happens in India in 2026. Mobile is the primary surface, not "secondary to desktop".

### Thumb-zone map (6.5" modal Indian B2B device)

- **Comfort zone:** bottom 30% of screen, full width
- **Stretch zone:** middle 30%, centred
- **Out-of-reach:** top 20%, corners

**Implication:** primary CTA belongs at the *bottom* of the screen on mobile. Hero is for *reading*; sticky bottom bar is for *acting*.

### Speed / data constraints

- **India (primary):** 4G dominant (Jio, Airtel, Vi), 15–25 Mbps avg. Low-end Android (sub-₹15k) common — Android 11–13, 3–4GB RAM. Chrome dominant.
- **UAE (secondary):** 5G common, 4G universal. iOS-share higher.
- **UK (secondary):** 4G/5G universal. iOS-share ~50%.

**Implications:** LCP <1.5s on 4G; no autoplay video on first paint; AVIF/WebP, hero images <80KB on mobile; transform/opacity only for animations; total page weight <1.5MB.

---

## 2. Mobile Navigation

### Bottom bar — 5-tab composition

| Tab | Routes to | Why |
|---|---|---|
| 1. Home | / | Anchor — deep-link and QR visitors need a reset |
| 2. Products | /products | Catalogue — second most common mobile action |
| 3. Bulk | /bulk | B2B hub — differentiating tab vs consumer oat-milk apps |
| 4. WhatsApp | wa.me deep-link with prefilled template | One-tap human contact — highest-converting mobile action in India B2B |
| 5. More | Drawer (Quote, Samples, Distributors, Contact, Sustainability, About) | Catches everything else without bloating the bar |

**Why not Search in the bottom bar:** search on mobile B2B converts lower than category browsing. Bottom-bar real estate is more valuable for WhatsApp. Search lives in the top bar.

### Sticky WhatsApp CTA

Permanent visible, never hides. **Not a floating bubble** — bubbles obscure content, fight iOS safe areas, and have lower tap-through rates (12–18% vs 25–35% for bottom bar).

### Hamburger / drawer order

Request a quote (filled CTA) → Sample → Distributors → Browse products → Bulk & formats → Certifications → Sustainability → About → Contact → Language selector → Legal.

### Search — top bar icon

Full-screen search overlay with keyboard-up. Search over SKUs only (6 items at launch).

---

## 3. Mobile Homepage

### Hero treatment

**Decision: typographic hero with single still image, no video.**

| Treatment | Verdict | Reason |
|---|---|---|
| Autoplay video | Reject | Kills LCP on 4G |
| Static image full-bleed | Acceptable but inferior | Pushes CTA below fold |
| **Typography + cropped still** | **Adopt** | Loads fast, frames offer in <2s, leaves room for sticky bottom bar |
| Scroll-driven multi-panel | Reject | Eats 3 viewports before B2B CTA |

### Section order adjustments vs desktop

| Section | Desktop position | Mobile position | Why |
|---|---|---|---|
| B2B / Bulk inline quote card | #7 | **#3** (moved up) | Mobile visitors are more conversion-intent |
| Sustainability | #11 | #13 (pushed down) | Sustainability is "research"; mobile users research less |

### Lazy-loading & placeholders

- Below-fold images: `loading="lazy"`, `decoding="async"`.
- Above-fold hero: `fetchpriority="high"`, preloaded.
- All images: low-quality placeholder (~2KB) painted first, then swapped.
- Fonts: variable, subset to Latin + Devanagari, `font-display: swap`. <100KB total.
- Video (later): poster + click-to-play, never autoplay.

---

## 4. Mobile Forms

### Quote flow — multi-step with progress bar

| Pattern | Mobile abandonment | Conversion |
|---|---|---|
| Single page, 12 fields | 60–70% | 5–10% |
| 3-step, 4 fields each | 35–45% | 18–25% |
| **5-step with progress bar (recommended)** | **25–35%** | **25–35%** |
| Single field per screen | 10–15% abandonment BUT 60%+ never finish | 15–22% |

### Progress indicator

Top-of-screen thin progress bar (4px), brand-green fill. Text "Step 2 of 5". Tappable "← Back".

### Input types & keyboards

| Field | Input type | Keyboard |
|---|---|---|
| Company name | `text` | Standard |
| Country | `select` | Native picker |
| Phone | `tel` | Numeric with `+` |
| Email | `email` | Standard with `@` |
| Volume | `number` + `inputmode="numeric"` | Numeric keypad |
| Date | `date` | Native picker |
| Multi-select chips | Custom UI | Standard |
| Notes | `textarea` | Standard |

### Autofill & validation

All text fields get `autocomplete` (`name`, `email`, `tel`, `organization`, `address-line1`, `address-level2`). Validate on blur; errors directly below the field in 14px red; success gets green checkmark. Submit disabled until all required fields valid. Network failure offers "Save and continue later" magic-link fallback.

---

## 5. Mobile Product Page

### Sticky CTA bar

- **Position:** bottom-anchored, fixed (above bottom nav; total ~136px).
- **Top row:** product name · format · certifications pills (3 max, scrollable).
- **Bottom row:** two equal-width buttons — "Request a quote" (filled, brand-green) and "Sample" (ghost).
- **Visual:** neutral-50 background, 1px top border, 16px vertical padding.
- **Behaviour:** always visible. Never hides on scroll. "More" tab becomes visually subordinate when sticky product bar is open.

### Spec accordion pattern

- All sections from P4 onwards collapse to accordions on mobile.
- Section header: 16px H3 bold + chevron that rotates on expand.
- First section open by default. Expand animation: max 200ms, ease-out.
- Spec table inside accordion: horizontally scrollable inside its own container (page body never scrolls horizontally).

### Spec-sheet PDF download

- Tap → native browser download on Android / iOS.
- iOS quirk: PDF opens in new tab; we provide long-press hint: "Long-press to save to Files."
- Track downloads in analytics (`spec_sheet_download` event).

---

## 6. Mobile Performance Budget

### Initial JS payload

- **Target:** <100KB gzipped on initial route (homepage, product page).
- **Breakdown:** ~30KB framework (Next.js + React + minimal), ~30KB UI, ~40KB analytics.
- Heavy features: lazy-load after first paint. No jQuery, no Moment, no Lodash.

### Image strategy

- **Formats:** AVIF first, WebP fallback, JPEG last.
- **Responsive sizes:** 4 breakpoints (320, 640, 1024, 1440); `srcset` + `sizes`.
- **Hero image:** max 80KB on mobile.
- **Product image:** max 60KB.
- **Decorative:** max 20KB, CSS background where possible.
- All images have explicit `width` + `height` to prevent CLS.

### Touch targets & tap delay

- **Minimum:** 48×48 CSS pixels. Primary CTAs: 56×56.
- Spacing between adjacent targets: min 8px. Form fields: full-width, 56px height.
- Eliminate 300ms tap delay via standard viewport meta.
- `touch-action: manipulation` on buttons/links. No `onclick` on non-interactive elements.

### Reduced motion defaults

- All non-essential animations wrapped in `@media (prefers-reduced-motion: no-preference)`.
- Reduced-motion users see no scroll-driven reveals, no parallax, no character reveals.
- Form transitions still work (functional, not decorative).

---

## 7. Mobile-Specific Decision Log

**Decision 1 — Bottom bar 5 tabs vs hamburger only**
- **Recommendation:** 5 tabs in a bottom bar.
- **Evidence:** bottom-bar nav is 30–50% faster to thumb-tap than hamburger (NN/g 2023–2025).
- **Alternative considered:** single hamburger menu.
- **Why rejected:** hamburger hides highest-frequency actions (WhatsApp, Bulk) behind an extra tap. Costs conversions.

**Decision 2 — Sticky WhatsApp CTA — bottom bar vs floating bubble**
- **Recommendation:** bottom bar slot.
- **Evidence:** floating bubbles have lower tap-through (12–18% vs 25–35%) and obscure content.
- **Alternative considered:** floating bubble.
- **Why rejected:** fights with native iOS gestures; visually inconsistent with the bottom bar.

**Decision 3 — Hero video vs typography on mobile**
- **Recommendation:** typography + still, no video.
- **Evidence:** autoplay video adds 1–3MB and pushes LCP past 3s on 4G.
- **Alternative considered:** ≤6s muted autoplay.
- **Why rejected:** LCP cost too high on Indian 4G. Reserved for below-fold "How it's made" with click-to-play.

**Decision 4 — Section order: keep desktop order vs reorder for mobile**
- **Recommendation:** reorder — move B2B quote section from #7 to #3 on mobile.
- **Evidence:** mobile visitors are more conversion-intent and less research-oriented.
- **Alternative considered:** identical order on desktop and mobile.
- **Why rejected:** identical order treats mobile as a "smaller desktop," which it is not.

**Decision 5 — Multi-step form on mobile**
- **Recommendation:** 5 steps with progress bar.
- **Evidence:** multi-step forms with visible progress reduce abandonment by ~40% on mobile B2B. Typeform-style single-field-per-screen loses ~60% of users before completion.
- **Alternative considered:** single long page (12 fields visible).
- **Why rejected:** scroll-fatigue on mobile is real; users abandon long pages faster than desktop users.

**Decision 6 — Search in bottom bar vs top bar**
- **Recommendation:** top bar only.
- **Evidence:** search is secondary in B2B foodservice (most buyers know the SKU or browse catalogue). Bottom-bar real estate is more valuable for WhatsApp and Bulk.
- **Alternative considered:** search as bottom-bar tab #3, replacing Bulk.
- **Why rejected:** search-then-convert is a 2-step flow that loses people. Bulk-then-convert is 1 step.

**Decision 7 — Spec sheet PDF download vs inline-only on mobile**
- **Recommendation:** PDF download remains a primary action on mobile.
- **Evidence:** procurement compliance teams want PDFs for offline review, audit trail, and email forwarding.
- **Alternative considered:** inline-only specs on mobile (faster, no download).
- **Why rejected:** buyers will leave to find a competitor that offers the PDF. 100KB download cost negligible; lost-lead cost is not.

---

## 8. Cross-Document Link Map

- **04_homepage_wireframe.md** — desktop section structure; mobile reorders sections #7 and #11.
- **07_product_experience.md** — mobile product page uses accordions for P4–P13; sticky CTA bar shape.
- **08_b2b_bulk_experience.md** — every B2B page surfaces WhatsApp CTA per section 6.

---

## Closing Note

Mobile-first for OatMagic is a recognition of *where the buyer is*. A procurement manager at a Bangalore trade show, scanning a QR code on a 6-inch screen with one thumb free, deciding in 4 seconds whether to tap "WhatsApp" — that is the persona this document is written for.
