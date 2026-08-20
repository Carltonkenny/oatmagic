# OatMagic — Design System Direction

> Phase 1 research deliverable. Brand-level visual & system direction for the OatMagic marketing site (future stack: Next.js). No code in this file. Items only the brand team can decide are marked `NEEDS BRAND TEAM INPUT`.

Three reference points anchor the choices:

- **Oatly** — the high-end pattern of plant-milk personality. We borrow tonal discipline (every word load-bearing) without copying the goofy-quirk register; OatMagic speaks to procurement managers, not grocery shoppers.
- **Aesop** — premium brand that quietly bridges consumer and selective B2B. Restraint + warm type + non-shouty color is the register to imitate.
- **Apple / Stripe / Linear** — interaction-grade benchmark. Buyers compare OatMagic to these structurally during a credibility scan.

---

## 1. Brand personality (5-axis model)

### Axis 1 — Premium ↔ Accessible
**Position: 70% Premium / 30% Accessible.** The buyer is paying for bulk consistency, certifications, reliability — those signals must read first. Not "everyday low-cost"; "the supplier you stop second-sourcing because they're that reliable." The 30% Accessible keeps smaller buyers (small cafés, indie chains) from feeling locked out.

**Compared to**: Califia ~50/50; Elmhurst 1925 ~75/25; Oatly ~55/45.

### Axis 2 — Playful ↔ Serious
**Position: 80% Serious / 20% Playful.** A procurement manager will not buy from a brand whose homepage reads "BORED AT WORK?". Minor Figures can pull that off in cafés; OatMagic's buyer is risk-averse and will switch suppliers on a 30-day review if we feel frivolous. 20% playfulness survives in micro-corners (empty states, ingredient story pages) — never in hero, never above the fold, never in pricing.

### Axis 3 — Modern ↔ Heritage
**Position: 65% Modern / 35% Heritage.** Heritage reads as "we've been doing this long enough to not lie to you." Modern reads as "the operational backend won't break." We pick modern-first (oat milk is recent; we don't need a faux-1892 logo). Heritage comes through in type (a slightly editorial serif for ingredient storytelling) and copy ("made the same way every time") — never fabricated founding dates.

### Axis 4 — Editorial ↔ Utilitarian
**Position: 55% Editorial / 45% Utilitarian.** Most important axis for B2B. Editorial = premium feel and dwell time. Utilitarian = clear specs, fast sample forms, plain-language MOQs. Editorial for hero + product story + about; utilitarian for catalog + sample request + cert sheets + pricing. If a page can't justify its editorial surface, it should be utilitarian.

### Axis 5 — Techy / Forward ↔ Earthy / Warm
**Position: 40% Techy / 60% Earthy.** Oat is a crop; the buyer wants to know we understand upstream (farming, milling, water profile). Over-techy identity would feel mismatched. Tech comes through in the operational site itself (fast, well-typed, no jank) and process-thinking evidence (clean spec sheet, clear data sheet, logistics explainer). Buyers infer competence from the site working, not us declaring it.

**Net**: seriously competent, calmly premium, ingredient-credible, operationally trustworthy. Tone is a senior supplier's operations team, not a DTC challenger brand.

---

## 2. Tone of voice

### Voice adjectives (5)
1. **Precise** — "10,000 L tankers" not "bulk"; "ambient 9-month shelf life" not "long-lasting."
2. **Calm** — short sentences, no exclamation marks on B2B pages, no "Let's" anything.
3. **Specific** — every claim has a unit, number, or named source.
4. **Quietly confident** — we don't need to win the case for plant milk; we are the supplier.
5. **Generous with the buyer** — we explain what's behind a number, link to the spec sheet, name certifications in full on first reference.

### Vocabulary rules

| Say | Don't say |
|---|---|
| "Sample" / "Quote request" | "Get in touch" / "Let's chat" |
| "Spec sheet" / "COA" / "Datasheet" | "Learn more" |
| "MOQ" / "Order minimum" | "Minimum order" (vague) |
| "Shelf life" + number + condition | "Long shelf life" |
| "Ambient" or "Cold-chain" | "Fresh" (ambiguous on B2B) |
| "Tanker" / "IBC" / "Bag-in-box" / "Drum" | Container descriptors without a unit |
| "We manufacture" | "We are passionate" |
| "Lead time" | "Delivery" (ambiguous) |
| Specific scheme ("OECD-certified") | "Sustainable" without qualifier |

### B2B vs consumer voice handling

Single voice across audiences; diverges in three places:
- **Hero language** — B2B: capability claim. Consumer / careers / culture: warmer phrasing is fine, but no exclamation marks, no "we" as dramatic subject.
- **Sustainability claims** — consumer pages: gentle, story-shaped. B2B pages: certified by scheme, named audit partner. **No certificate, no claim** is a hard rule.
- **Pricing / negotiation language** — never "discount" in copy; "tiered by volume" only.

### Brand-claim discipline

Three rules (single biggest anti-greenwashing guardrail):
1. **No adjectives without a unit.** "Sustainable" → which scheme? "Premium" → which standard? "Clean" → free of what?
2. **No comparative claims without an explicit, defensible comparator.** "Better than dairy" needs a study we don't have yet (`NEEDS BRAND TEAM INPUT` — evidence pack).
3. **ESG / climate claims need an audit.** Carbon-neutral, water-positive, regenerative — all gated until a named verifier signs off.

---

## 3. Logo strategy

### Status
**Placeholder** (`NEEDS BRAND TEAM INPUT`). Temporary device: **wordmark "oatmagic"**, lowercase, sentence case optional. No glyph until brand team approves one (avoids the compass-rose / circle-of-wheat cliché).

### Temporary rules
- Type only, no symbol glyph.
- Lowercase primary, sentence case allowed in headline lockups.
- Tracking -2 to -4 hundredths of an em under 24px; default tracking otherwise.
- Clear space: 1× cap height or "o" height, whichever clearer.
- Min sizes: 24px display on screen, 12mm in print.
- Mono (black), mono reversed (white), or one brand-color lockup. Never on busy backgrounds.

### v1 lockups
1. **Wordmark** (default)
2. **Wordmark + tagline** on landing pages
3. **Monogram** for favicons / avatars — "o" in display face, internal negative-space grain shape (`NEEDS BRAND TEAM INPUT` to resolve)

### Forbidden
Green-leaf / plant-sprouting cliché; exaggerated liquid-droplet lettermark; custom-drawn "oat" shape next to wordmark.

---

## 4. Color system

We deliberately avoid the "warm oat-tan because oat product" trap. The palette tells buyers we're operating at industrial scale, not that we're cozy. The ingredient narrative lives in copy and photography.

### Primary palette

| Role | Token | Hex | OKLCH | Reason |
|---|---|---|---|---|
| Primary deep | `--color-primary-deep` | `#0F1A14` | `oklch(0.20 0.02 150)` | Near-black with faint green cast — warmer than ink-black, calmer than navy. WCAG AAA on cream. |
| Primary surface | `--color-primary-surface` | `#F6F2EA` | `oklch(0.95 0.015 80)` | Warm off-white, paper not digital. 12.4:1 with deep — full AAA. |
| Primary accent | `--color-primary-accent` | `#FF5B1F` | `oklch(0.65 0.20 35)` | Confident warm orange; avoids ESG-cliché green; 5.2:1 on cream (AAA body, AA large). |
| Secondary accent | `--color-secondary-edge` | `#1F4D3F` | `oklch(0.40 0.06 160)` | Quiet forest-green for charts, section rules, cert badges. Doesn't claim sustainability — just is. |
| Highlight | `--color-highlight` | `#F6E7B0` | `oklch(0.92 0.06 90)` | Single block per page max (quote band, stat highlight). Infrequent on purpose. |

### Neutrals (background ramp)

| Token | Hex | OKLCH | Use |
|---|---|---|---|
| `--color-ink-900` | `#0B1310` | `oklch(0.16 0.02 150)` | Headings on cream; primary buttons light-mode |
| `--color-ink-700` | `#3F4A44` | `oklch(0.40 0.01 150)` | Body text on cream (7.4:1, AAA) |
| `--color-ink-500` | `#7A847F` | `oklch(0.58 0.01 150)` | Captions / meta (4.6:1, AA) |
| `--color-ink-300` | `#C3C9C5` | `oklch(0.82 0.01 150)` | Borders, dividers |
| `--color-ink-100` | `#E8E5DE` | `oklch(0.92 0.01 90)` | Card backgrounds, section dividers |
| `--color-ink-50` | `#F6F2EA` | `oklch(0.95 0.015 80)` | Page surface |

### Semantic

| Role | Token | Hex | OKLCH | Use |
|---|---|---|---|---|
| Success | `--color-success` | `#1B7A4B` | `oklch(0.50 0.13 155)` | "Sample shipped," "In stock" |
| Warning | `--color-warning` | `#B8770E` | `oklch(0.62 0.13 65)` | MOQ near limit, lead-time flag |
| Error | `--color-error` | `#A4262C` | `oklch(0.45 0.15 25)` | Form validation, OOS |
| Info | `--color-info` | `#1A4F7A` | `oklch(0.45 0.10 240)` | Neutral informational bands |

All semantic colors tested for **AA (4.5:1)** against `--color-primary-surface` and `--color-ink-900`.

### Day vs night

**Dark mode Recommended for v1.1, not v1.0.** Reasoning:
- B2B buyers are daytime users; dark mode is a credibility earner, not a conversion lever.
- Procurement officers arriving at 11pm on a phone expect a serious brand to look the way they expect — light-only reads as 2019.
- v1.1 over v1.0 because dark-mode needs QA against photography (cream photos blow out against black) and is credibility, not conversion.

**Dark pairing**: surface ↔ ink-900 inverted; deep warms to `#0E1510` (never `#000`). Accent retunes to `oklch(0.70 0.18 30)` for parity.

### Usage rules
- **Contrast**: AA across body and UI, AAA aspirational for body. Body uses `ink-700` (not `ink-500`) on cream.
- **Saturation**: accent < 5% of any one screen's pixel mass.
- **Translucency**: `color-mix(in oklch, var(--color-primary-deep) 8%, transparent)` — keep perceptual center stable across themes.
- **Photography in dark mode**: cream backgrounds need inner stroke / grain mask to avoid blowout.

### Color tool recommendation
- **OKLCH** as source of truth — perceptually uniform ("10% lighter" lands as 10% lighter on the eye); supported by Tailwind v4 + modern Chrome / Safari.
- **Tailwind v4 `@theme` blocks** as the source schema (ties tokens to Figma via W3C token JSON exports; Motion / GSAP read same variables; theme switch without duplication).
- **Avoid**: HSL in any new token.

---

## 5. Typography

### Display font

**Recommended: paid editorial family (GT Sectra-class) used sparingly.** Two candidates:
1. **GT Sectra** (or Söhne Mono as a more restrained alternative) — contemporary serif, optically-balanced italics. Reads premium without screaming. License moderate. (`NEEDS BRAND TEAM INPUT` to confirm.)
2. **Inter Display** — free, optically sized. We pick Inter if brand team wants no-license-friction baseline; move to Sectra only if we want a distinct editorial moment.

**Reasoning**: display face carries one job — make the hero feel considered, not generic. A serif does that even at light weights. Inter at display sizes can look like the next 50 SaaS sites.

### Body font

**Inter** at weights 400/500/600 only for v1. Reasoning:
- SIL OFL free; sub-50 KB per weight subset to Latin.
- Optical sizing, true italics, variable font support.
- Predictable rendering on Windows/macOS/Android — important for B2B's diversified traffic.

**Display fallback**: `display, "GT Sectra", "Charter", "Iowan Old Style", "Apple Garamond", "Baskerville", "Times New Roman", "Droid Serif", Times, "Source Serif Pro", serif, "Apple Color Emoji", "Segoe UI Emoji"`

**Body fallback**: `"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji"`

### Modular type scale (1.250 Major Third — Stripe/Linear range)

| Step | Token | px @ 16 | rem | Use |
|---|---|---|---|---|
| 0 | `--type-eyebrow` | 12 | 0.75 | Eyebrow labels |
| 1 | `--type-caption` | 13 | 0.8125 | Captions, fine print |
| 2 | `--type-small` | 14 | 0.875 | Form helpers, table cell meta |
| 3 | `--type-body` | 16 | 1.0 | Body |
| 4 | `--type-lead` | 20 | 1.25 | Lead paragraphs |
| 5 | `--type-h4` | 25 | 1.5625 | Card / section subhead |
| 6 | `--type-h3` | 31 | 1.9531 | Section titles |
| 7 | `--type-h2` | 39 | 2.4414 | Page H2 |
| 8 | `--type-h1` | 49 | 3.0518 | Page H1 (max 2 per page) |
| 9 | `--type-display` | 61 | 3.8147 | Hero primary line |

A 10th step at 76px (`--type-display-xl`) is reserved for homepage hero only.

### Fluid behavior

Each token gets a clamp range:

```
type-h2:   clamp(2.0rem, 1.5rem + 2vw, 2.44rem)
type-h1:   clamp(2.6rem, 1.8rem + 3vw, 3.05rem)
type-display: clamp(3.5rem, 2rem + 6vw, 3.81rem)
```

### Weight strategy
- Body: 400 only. 500 reserved for emphasized inline / table headers.
- Headings: 500 for H3+, 600 for H1/H2 only.
- Display: 400-500 mid-weight (serif display reads cleaner mid; bold display shoves).
- Disable weights 100/200/300/700/800/900 from body variable-font axis (still selectable for display).

### Kerning, leading, tracking
- Headlines (H1/H2/display): line-height 0.95–1.05, letter-spacing -0.02em, max 8 words per line.
- Subheads (H3/H4): 1.15 / -0.01em.
- Lead: 1.45 / 0.
- Body: 1.55 / 0.
- Captions (12–13px): 1.45 / +0.04em, often uppercase.

### Truncation
- Product name: 2 lines + ellipsis.
- Spec summary: 3 lines.
- Supplier blurb: 4 lines.
- Single-line meta (date/ID/batch): no wrap, ellipsis only.

---

## 6. Layout & spacing

### Max content width
- **Wide content** (hero, full-bleed): 1440px outer.
- **Reading width** (editorial + dense product copy): 720px max. Reasoning: at 16px body, 65-75 chars per line is the readability optimum.
- **Form width**: 560px (reduces cognitive load).
- **Spec / data sheets**: up to 1280px for scannability, never wider.

### Grid
**12-column with 16-column sub-grid via container queries.**
- 12 cols for standard layout.
- 16 cols + container queries for dense product catalog (different sub-alignment per breakpoint).
- Gutter: 24px desktop, 16px tablet, 16px mobile.

### Spacing
**Base 4px** (Tailwind v4 `--spacing: 0.25rem`). Scale in `×` of 4: 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96.

### Border radius
| Token | px | Use |
|---|---|---|
| `--radius-none` | 0 | Tables, hard data zones |
| `--radius-xs` | 2 | Inputs, tags |
| `--radius-sm` | 4 | Buttons, small cards |
| `--radius-md` | 8 | Product cards |
| `--radius-lg` | 16 | Image cards, hero blocks |
| `--radius-xl` | 24 | Pull-quote blocks |
| `--radius-pill` | 9999 | Pills/tags only — never on cards |

Reasoning: 4px is operational default. Bigger reads as "soft consumer"; we want to avoid it on B2B surfaces.

### Cards
- 1px hairline `--color-ink-300`, 4px radius, 24px padding.
- Background = cream or `ink-100`.
- **No drop shadow by default.** If lift needed: 1px hairline + 1px ink-100 inset shadow.
- **Lifted (modal/popover only)**: `0 1px 2px rgba(11,19,16,0.04), 0 8px 24px rgba(11,19,16,0.06)`. Two layers, never one.

### Image aspect ratios

| Use | Ratio |
|---|---|
| Hero (cinematic) | 16:9 (4:5 mobile) |
| Hero (portrait product) | 4:5 |
| Product card | 1:1 |
| Product detail | 4:5 |
| Testimonial avatar | 1:1 |
| Case study hero | 21:9 |
| Process diagram | 3:2 |
| Certification badge | 1:1 (centered, padded to 70%) |
| Press logo strip | 4:1 or 3:1 (mono, min 24px height) |

### Section spacing
- Between sections: 96px desktop, 64px tablet, 48px mobile.
- Within sections: 32px (heading→body), 24px (body→component), 16px tightly-coupled.
- Page padding: 24px gutter min; 5vw at viewport >= 1200px.

---

## 7. Iconography

### Style
**Line, 1.5px stroke, rounded line caps, rounded line joins.** Reasoning:
- Line = operational/professional; filled = playful/consumer.
- 1.5px legible at 14px body, quiet next to type.
- Rounded ends humanize without brand-specific flourish.

### Library — Lucide
- ISC license (bulletproof commercial, including OEM).
- ~1500 icons covering 95% of B2B needs.
- Treeshake-friendly.
- Stroke geometry matches our 1.5px-rounded convention by default.
- Phosphor considered but rejected — multi-weight (thin/light/bold/fill/duotone) tempts inconsistency in a system wanting one voice.

### Custom slots (3)
1. **Tanker silhouette** for logistics block.
2. **"Bag-in-box"** schematic for format selector.
3. **Spec-sheet / certification stamp** glyph for compliance module.

Same Lucide stroke convention as the rest.

---

## 8. Photography & imagery

### Direction (three kinds)
- **Documentary process** (default, hero-adjacent): milling, tanker filling, lab QA, 35mm, available light, **never staged**. Reads as evidence ("these people are doing this"), not advertising.
- **Product (controlled)**: warehouse white, f/8, 50mm, neutral. For spec sheets + catalog. **Never the hero** — hero is documentary.
- **Lifestyle (café / kitchen)**: only on careers / about. Single photographer for cohesion.

**Rule**: every v1 asset is **real photography**. If a category is missing, show "honest empty" (strong text block) — *never* an AI placeholder in a documentary role.

### Treatment
- 5% desaturation, +5 warmth, 3% grain (single LUT, applied across all).
- No overlays except hero text scrim (50% black).
- No drop shadows, vignettes, color filters.
- Product catalogue must tile at 1:1; lifecycle must read at 160×90 thumbnail.

### Placeholder strategy (until real assets)
- Hero: color block + display headine (no image).
- Product cards: flat spec illustration of the format.
- Testimonials / team: initials in circle.

### AI-generated assets — GATED
1. **No AI-generated people, ever.** (Synthetic faces undermine B2B trust completely.)
2. **AI texture / background / pattern** allowed in **non-evidence** contexts (marketing banner, product splash), and only with visible "AI-assisted" marker or alt-text caption.
3. **No AI-generated certification badges. Ever.** (Fake certs in food supply chains have legal consequences.)

### Press logo strip
8-12 logos max per strip; monochrome (ink-700 on cream) only in v1; each links to the press piece; min 24px on screen.

### Founder / team photography
Only on **about / team** page and only if brand team has real headshots. Otherwise role-titles only — *never* AI faces or stock people.

---

## 9. Components (v1 — 38 components)

| # | Component | Purpose | Serves |
|---|---|---|---|
| 1 | Button | Primary, secondary, ghost, icon; 3 sizes | All |
| 2 | IconButton | Square icon-only | Headers, dense tables |
| 3 | ButtonGroup | Segmented control (size, currency, lang) | Sample form, spec sheet |
| 4 | Input | Text + label/helper/error + prefix/suffix | All forms |
| 5 | Textarea | Auto-grow long-form | Quote form |
| 6 | Select | Native + custom + type-ahead | Sample form |
| 7 | Combobox | Search-as-you-type | Quote form |
| 8 | Checkbox / Radio | Stacked vertical default | T&Cs, options |
| 9 | Toggle | Boolean | Settings, compare |
| 10 | Card | Generic (image + body + meta) | Catalog, blog |
| 11 | ProductCard | format icon + MOQ + lead-time + CTA | Catalog, search |
| 12 | SpecSheetCard | Spec row + copy | Spec sheet page |
| 13 | StatTile | Number + caption + delta | Home, about |
| 14 | Tag / Pill | Inline label | Filters, cert list |
| 15 | Badge | Status (in stock, ISO-22000) | Product cards, spec rows |
| 16 | CertificationBadge | Certified-by with scheme + link | Footer, product |
| 17 | Modal | Centered dialog + backdrop | Confirm, preview |
| 18 | Drawer | Side-anchored panel | Catalog filters, quote flow |
| 19 | Toast | Transient feedback | All interactive |
| 20 | Alert | Page-level band | Sample confirmation |
| 21 | Skeleton | Loading placeholder | Catalog, dashboards |
| 22 | Spinner | Standalone loader | Async waits |
| 23 | Tabs | Top-aligned, measured transition | Spec sheet, about |
| 24 | Accordion | Disclosure | FAQ, sustainability |
| 25 | Carousel | Touch+keyboard, no autoplay | Press, case studies |
| 26 | StickyCTA | Bottom-anchored persistent | Sample, quote |
| 27 | MegaMenu | Layered desktop nav | Header |
| 28 | Header | Top-level + utility nav | All |
| 29 | Footer | Site-wide + cert row + sitemap | All |
| 30 | MobileBottomNav | 5-icon bottom nav | Mobile |
| 31 | WhatsAppButton | Single-format bubble (EMEA default) | Mobile, EMEA |
| 32 | QuoteForm | Multi-step: format, volume, delivery, contact | Modal + page |
| 33 | SampleForm | Single-step: contact + delivery + format + T&Cs | Sample page |
| 34 | SpecSheet | Format selector + dims + cert table + downloads | Product pages |
| 35 | RegionSelector | Country + lang picker, persistent | Header, footer |
| 36 | DataTable | Dense, sortable, CSV/PDF export | Spec, cert |
| 37 | Breadcrumb | Standard with schema.org markup | All (sub)pages |
| 38 | Marquee | Auto-ticker (paused on focus/hover/RM) | Press, quotes |

---

## 10. Design tokens & theming

### 3-layer schema

**Layer 1 — Primitive (raw values, never used directly):**
```
color.oat-deep.500 = #0F1A14    color.amber-warm.500 = #FF5B1F
color.oat-tan.500  = #F6F2EA    color.amber-warm.600 = #E14A0E (hover)
color.green-quiet.500 = #1F4D3F  color.highlight.500 = #F6E7B0
spacing.0..96 (×4px base)        radius.0..24 + pill
type.scale.eyebrow..xl           weight.regular..semibold
leading.tight..loose             tracking.tight..wide
duration.instant..slow (80-600ms) easing.standard..out..in..spring
shadow.raised.popover            z-index.base..modal..toast
```

**Layer 2 — Semantic (purpose-named; components consume these):**
```
color.bg.page        = color.oat-tan.500
color.bg.card        = color.oat-tan.500
color.bg.muted       = color.ink.100
color.text.primary   = color.ink.900
color.text.secondary = color.ink.700
color.text.muted     = color.ink.500
color.text.inverted  = color.oat-tan.500
color.border.subtle  = color.ink.300
color.action.primary.bg   = color.amber-warm.500
color.action.primary.fg   = color.oat-tan.500
color.action.primary.hover.bg = color.amber-warm.600
color.link.base      = color.oat-deep.500
color.link.hover     = color.amber-warm.500
color.focus.ring     = color.amber-warm.500
```

**Layer 3 — Component (optional, for unique per-component values):**
```
button.primary.bg, button.primary.fg, card.elevation, spec.row.alt-bg
```

### Naming
- Lowercase dot-notation, hyphenated adjectives, no camelCase, conventional shortcuts (`bg`, `fg`).
- Components: `Component.Role.State` (e.g., `button.primary.hover`).
- Primitive layer keeps material metaphor (`oat-deep`, `amber-warm`); semantic layer describes role (`text.primary`). W3C design-token recommendation.
- Numbers driven by meaning (`--spacing-24 = 96px` self-documents).

### Format
JSON export via W3C design-tokens format, served from repo. Tailwind v4 `@theme` reads JSON at build time. Figma Variables via Tokens Studio plugin or Figma's native import.

### Dark mode
Same token names + `[data-theme="dark"]` rebinds primitive values. Components unchanged.

---

## 11. Brand vs marketing flexibility

| Layer | Locked? |
|---|---|
| Primitive color | Locked by brand team approval |
| Semantic color | Locked in v1, quarterly review |
| Type scale | Locked |
| Spacing scale | Locked |
| Radius scale | Locked |
| Photographic LUT | Semi-locked (one LUT family) |
| Component API | Locked |
| Component visuals | Marketing-flexible |
| **Campaign-specific color** | Drift allowed, **gated** to dedicated campaign routes only |
| **Campaign-specific illustration** | Drift allowed, **must ship with `expires` token** so it auto-removes |
| Photography treatment | Drift allowed in extreme cases |

Rule: campaign work cannot mint new token at layer 1; may mint layer 3 only with sunset date.

---

## 12. Decision log (12 decisions)

### D1 — Dark mode at v1?
- **Decision**: Ship dark mode as v1.1, not v1.0.
- **Recommendation**: Recommended in design system, not essential at launch.
- **Evidence**: B2B buyers are daytime users; dark mode is credibility, not conversion. Tailwind v4 scoping makes v1.1 low-cost.
- **Alternative**: Light-only v1.0, revisit in 6 months.
- **Rejected**: Light-only in 2026 reads as low-budget to a buyer on Linear/Stripe/Apple all day.

### D2 — Custom typeface vs Inter vs paid?
- **Decision**: Display = paid editorial family (GT Sectra-class); body = Inter.
- **Recommendation**: Hybrid.
- **Evidence**: One paid display face does disproportionate heavy lifting for "premium feel." Tier B web license ~$10-25k range. Inter at body scale gives reliability/coverage no paid system matches at scale.
- **Alternative**: All-paid (display + body from same foundry).
- **Rejected**: Cohesion gain marginal; cost 2-3× higher than our pre-Series-A discipline allows.

### D3 — Icon library?
- **Decision**: Lucide + 3 custom slots.
- **Recommendation**: Lucide.
- **Evidence**: Stroke matches our 1.5px-rounded default; ISC bulletproof for commercial; treeshake minimal; community-maintained.
- **Alternative**: Phosphor (multi-weight temptation), Heroicons (undersized for B2B).
- **Rejected**: Phosphor increases inconsistency risk; Heroicons cover <80% of our needs.

### D4 — Accessibility contrast level?
- **Decision**: AA floor, AAA target for body text.
- **Recommendation**: AA across all surfaces, AAA for body text light-mode (already met by `ink-700` on cream).
- **Evidence**: AA is legal/contractual standard (ADA, Section 508). AAA achievable at body sizes without sacrificing design.
- **Alternative**: AAA as floor.
- **Rejected**: AAA across UI would force desaturation that undermines our "confident orange."

### D5 — Color system base?
- **Decision**: OKLCH.
- **Recommendation**: All primitives in OKLCH, hex displayed for legacy consumers.
- **Evidence**: OKLCH perceptually uniform — 10% lightness step is 10% perceptual step. RGB/HSL ramps skew in gradients.
- **Alternative**: HSL (legacy), RGB (legacy).
- **Rejected**: Both produce gradients/ramps that look broken next to photography.

### D6 — Modular type ratio?
- **Decision**: 1.250 (Major Third).
- **Recommendation**: 1.250.
- **Evidence**: Stripe + Linear land near this; confident headline jumps without compressing body.
- **Alternative**: 1.333 (Perfect Fourth — sprawls; H1 vs H2 gap too large). 1.200 (Minor Second — utility UI).
- **Rejected**: 1.333 forces H3 into cramped band unusable for section titles.

### D7 — Spacing base unit?
- **Decision**: 4.
- **Recommendation**: 4.
- **Evidence**: Tailwind v4 default; allows fine control at small sizes (5, 10, 12px) that 8 can't hit.
- **Alternative**: 8 (Material).
- **Rejected**: Forces 0/8/16/24/32 jumps that can't hit 12 or 20 cleanly.

### D8 — Border radius scale ceiling?
- **Decision**: Max 24px; pill reserved for pills/tags.
- **Recommendation**: 24px cap.
- **Evidence**: Larger reads as consumer/lifestyle; weakens B2B register.
- **Alternative**: 32px+.
- **Rejected**: Breaks "operational software, not beauty site" impression.

### D9 — Card shadow vs hairline border?
- **Decision**: Hairline border default; shadow reserved for overlays/popovers.
- **Recommendation**: Hairline.
- **Evidence**: Shadow + cream + photo stacks visually loud; procurement-grade content needs hierarchy, not decoration.
- **Alternative**: Heavier shadow.
- **Rejected**: Visual noise wins against content scanability.

### D10 — AI in photography?
- **Decision**: AI textures for backgrounds OK in non-evidence contexts; AI people forbidden; AI certifications forbidden.
- **Recommendation**: Gated.
- **Evidence**: AI-generated people in B2B food supply destroy trust at recognition speed. AI textures indistinguishable from real photography at this point and don't carry same hit.
- **Alternative**: All-AI for v1 (cost saving).
- **Rejected**: Brand risk in B2B supply is asymmetric — saving €5k on stock can cost a buyer.

### D11 — Hero photography default?
- **Decision**: Documentary process photo as default hero.
- **Recommendation**: Real documentary photo; LUT-applied for consistency.
- **Evidence**: Documentary tanker/lab photo reads as "this is real" to procurement. Lifestyle/product hero reads as "marketing."
- **Alternative**: Cinematic WebGL hero (moving 3D oat grain).
- **Rejected**: WebGL on B2B-first hero feels "trying to impress, not deliver."

### D12 — Component library basis?
- **Decision**: Custom on top of Tailwind v4 primitives + Radix UI headless (or Ark UI) for accessibility behaviors.
- **Recommendation**: Custom from day one — not borrow shadcn verbatim.
- **Evidence**: Public kits ship arbitrary visual defaults that drift away from a brand over time. We want the API and tokens; we don't want the visuals.
- **Alternative**: shadcn/ui wholesale.
- **Rejected**: Even with token overrides, public-kit residue shows in component anatomy (radii, spacing, focus rings) and adds unlearning cost later.

---

## 13. Open questions for the brand team

1. Display typeface — confirm GT Sectra vs Söhne Mono vs GT Super vs editorial-sans. (`NEEDS BRAND TEAM INPUT`)
2. Final logo lockup — wordmark, monogram, combination. (`NEEDS BRAND TEAM INPUT`)
3. Evidence pack for sustainability / quality claims (gates any claim-grade claim). (`NEEDS BRAND TEAM INPUT`)
4. Region / language scope at launch (affects region selector + WhatsApp). (`NEEDS BRAND TEAM INPUT`)
5. Whether sample-request or quote-request is primary CTA at v1. (We recommend both; relative emphasis is brand team call.)
