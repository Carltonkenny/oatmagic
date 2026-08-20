# OatMagic — Product Experience

> Phase 1 research artifact. Product-page structure for a bulk oat-milk brand serving two contradictory users in one document.

---

## The Narrative Problem

| User | Reading mode | Wants first | Wants last |
|---|---|---|---|
| Procurement / QA | Top-to-bottom scan, exits on missing spec | Format, MOQ, certs, lead time, downloadable spec | Brand story, applications |
| Chef / brand-curious | Skims, scrolls, lingers on hero | Visual identity, sensory promise, story | Spec sheet |

**Resolution — two-track layout:**
- **Primary track (left rail, top of fold):** identity, format, MOQ, certs, sticky sample/quote CTA — for procurement.
- **Secondary track (below fold):** applications, tasting notes, process performance, sustainability, story — for chef.
- **One conversion surface:** sticky CTA bar at bottom of page (desktop + mobile) carries both tracks' intent.

---

## Section-by-Section Product Page

**P1 — Hero.** H1 product name (56–72px), format pill ("6×1L UHT case · MOQ 60 cases"), tagline ≤18 words, 4 cert badges, "Request a quote", "Request a sample", "Download spec sheet (PDF)". 60/40 desktop (left type, right product still). **Rationale:** procurement wants format + MOQ + certs first; if not visible in first 800px, the page fails them. Canonical 2026 B2B split.

**P2 — Pack Sizes / SKUs / MOQ.** SKU table — 6×1L case, 12×1L case, 20L BIB, 200L drum, 1000L IBC. Columns: SKU code · pack format · units/case · MOQ · lead time. MOQ column highlighted. Per-row "Add to enquiry →" prefills quote. **Rationale:** transparent MOQ signals "we know what we're doing" and filters wrong-fit enquirers.

**P3 — Applications.** 4–6 tiles — café, bakery, smoothie chain, cloud kitchen, R&D / co-manufacturing, private label. 16:9 photo + outcome line. **Rationale:** brand-curious user needs to *see themselves* using the product. Never blocks the spec track.

**P4 — Specifications Table (downloadable).** Fat %, protein %, carbs, sugar, fibre, Brix, calories/100ml, pH, viscosity, allergens, vegan/kosher/halal status, packaging, shelf life, storage temp. Sticky first column, 14px tabular nums. "Download full spec sheet (PDF)" + per-row glossary tooltips. **Rationale:** the spec PDF is the single most-downloaded B2B asset on any ingredient site. Compliance teams want it offline.

**P5 — Ingredients & Nutritional Panel.** Ingredient list (water, oats 14%, rapeseed oil, salt, calcium, vitamins), nutritional panel per 100ml + serving, allergen statement, fortification. "Compare to dairy milk" toggle. **Rationale:** mandatory regulatory transparency (FSSAI, EU 1169/2011). Ingredients are the bridge between procurement (compliance) and chef (clean label).

**P6 — Barista / Process Performance.** Steam (65°C without splitting), foam stability (≥4 min), mouthfeel (vs whole milk blind test), extraction (9 bar). "Talk to our barista specialist on WhatsApp →". **Rationale:** café buyers — the highest-LTV HoReCa segment — decide on sensory outcomes, not spec numbers.

**P7 — Taste Profile.** Tasting wheel (sweetness, creaminess, cereal note, bitterness, aftertaste), flavour paragraph, 2–3 serving suggestions (oat flat white, oat chai, oat horchata). Circular radar chart, single serif paragraph. **Rationale:** sensory description is the difference between commodity oat milk and a brand the chef remembers.

**P8 — Certifications.** FSSC 22000, ISO 22000, FSSAI, BRC, Halal, Kosher, Vegan Society, USDA Organic (where held). Each: cert number, body, valid-until. Click to download certificate PDF. **Rationale:** badges without cert numbers are decoration; with numbers, they're evidence.

**P9 — Storage & Shelf Life.** Ambient UHT (e.g., 9 months unopened), chilled fresh (21 days), storage temp, opened handling, transport. 2-column ambient vs chilled. **Rationale:** distributor logistics teams need this on a single page.

**P10 — Logistics.** Case dimensions, weight, units/pallet, pallet weight, lead time per region (IN: 5–7d, UAE: 14, UK: 21 — *placeholder*), incoterms. **Rationale:** logistics surprises kill margins. Transparent case weights let buyers model landed cost.

**P11 — Sustainability of This Product.** Carbon footprint per litre (kg CO₂e), packaging recyclability per format, locally-sourced %, water-use per litre. 4 stat tiles with display-type numbers. **Rationale:** modern procurement includes ESG scoring at *SKU* level. SKU-level data is rare and therefore differentiating.

**P12 — Trust / Proof.** 2–3 testimonials, customer logos (greyscale), "Where it's served" map or logo grid (simple SVG, not interactive globe). **Rationale:** buyer scanning for "who else uses this format" needs the answer immediately.

**P13 — Product FAQ.** 6–10 accordion items — espresso compatibility, vegan certification scope, country-of-origin, MOQ flexibility, private-label MOQ, custom formulation lead time, recall policy. **Rationale:** every product-specific FAQ not answered is a sales call that has to happen.

**P14 — Sticky CTA Bar.** Product name · format · 4 cert badges · "Request a quote" filled · "Request a sample" ghost. 64px desktop top-anchored, 72px mobile bottom-anchored. **Rationale:** safety-net for buyers who read the spec table and want to convert without scrolling back to the hero.

---

## Product Taxonomy & Filters

### SKU Count at Launch — 6 SKUs

| Format family | Formulations | SKUs |
|---|---|---|
| 6×1L UHT case (consumer-style) | Barista, Standard | 2 |
| 12×1L UHT case (mid-volume) | Barista, Standard | 2 |
| 20L bag-in-box (HoReCa) | Barista only | 1 |
| 200L drum (institutional) | Standard only | 1 |

**Why 6:** the largest number a buyer can hold in working memory on a single product page. Eight fragments attention; below five the catalogue feels thin.

### Taxonomy Axes

- **Format:** UHT / Fresh / BIB / Drum / IBC
- **Function:** Barista / Standard / Organic / Fortified
- **Volume:** Case / Pallet / Truckload
- **Application:** Café / Bakery / Smoothie / Cloud kitchen / R&D / Private label (cross-cut filter, not a separate SKU)

### Default Sort & Filter

- **Default sort:** "Featured" (manual merchandising order).
- **Filter logic:** checkboxes per axis, multi-select. Active filters as removable chips. URL reflects filter state.
- **Empty state:** 3 suggested adjacent SKUs + "Reset filters" button.

### Variant / Compare Interaction

**NO full compare table for v1.** Compare is a consumer pattern. B2B buyers compare by downloading spec sheets and opening them side-by-side in Excel. The PDF *is* the compare artefact.

---

## Sections We Reject for the Product Page

- 3D bottle rotators
- Auto-rotating product gallery
- Customer review stars (testimonial cards instead)
- "You may also like" (algorithmic recs are noise on a 6-SKU catalogue)
- Stock-availability indicator (B2B is quote-driven)
- Wishlist / save for later ("Request a sample" is the actual save-intent)
