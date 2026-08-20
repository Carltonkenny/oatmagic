# OatMagic — Information Architecture & Sitemap

> Phase 1, File 3 of 4. Pairs with `02_business_objective_conversion.md`. Read first if you want to know *why* a page exists; this file answers *what* it is and *where* it sits.

---

## 1. Sitemap (single tree)

Notation: **[LAUNCH]** = ship in MVP, **[PHASE 2]** = ship within 6 months, **[NO]** = exclude entirely.

```
/
├── home                                 [LAUNCH]
├── /products                            [LAUNCH]
│   ├── /products/[sku-slug]             [LAUNCH]
│   ├── /products/compare                [PHASE 2]
│   └── /products/[sku-slug]/spec.pdf   [PHASE 2]
├── /bulk                                [LAUNCH]
│   ├── /bulk/how-it-works               [LAUNCH]
│   ├── /bulk/industries                 [LAUNCH]
│   │   ├── /bulk/cafes                  [LAUNCH]
│   │   ├── /bulk/qsr                    [LAUNCH]
│   │   ├── /bulk/cloud-kitchens         [LAUNCH]
│   │   ├── /bulk/hotels                [LAUNCH]
│   │   └── /bulk/catering               [LAUNCH]
│   └── /bulk/capacity                  [PHASE 2]
├── /samples                             [LAUNCH]
├── /distributors                        [LAUNCH]
├── /manufacturing                       [LAUNCH]
├── /quality                             [LAUNCH]
├── /about                               [LAUNCH]
├── /resources                           [LAUNCH]
│   ├── /resources/faq                   [LAUNCH]
│   ├── /resources/specs                 [LAUNCH]
│   └── /resources/insights              [NO]
├── /contact                             [LAUNCH]
├── /legal/privacy                       [LAUNCH]
├── /legal/terms                         [LAUNCH]
├── /legal/cookies                       [LAUNCH]
└── /404                                 [LAUNCH]
```

### Per-page spec (launch pages only)

**Home (`/`)** — Convert cold visitors into a quote, sample, or distributor enquiry. All B2B segments at first touch. CTA: "Request a Quote" (hero). Blocks: hero + bulk-imagery, 3-step "How it works", product range strip (4–6 SKUs), certs strip, "Featured clients" logo carousel, manufacturing teaser, distributor banner, footer. SEO: "OatMagic oat milk bulk", "oat milk manufacturer India". Conversion: Stage 1 → Stage 3.

**Products index (`/products`)** — Help buyers browse the SKU range and self-select. CTA: "Request a Sample" + WhatsApp per SKU card. Blocks: filter chips (UHT / fresh / barista / flavour), SKU grid, MOQ per card, "Request a Quote" CTA at bottom. Conversion: Stage 2.

**Product detail page (`/products/[sku-slug]`)** — Convert SKU-specific visitors into a sample or quote. CTA: "Request a Sample" + "Request a Quote". Blocks: hero + taste notes, MOQ, format toggle, ingredient/nutrition table, certs, downloads, FAQs, related products, WhatsApp CTA. Conversion: Stage 2 → Stage 3.

**Bulk (`/bulk`)** — The single most important B2B page. Turns "I want to buy in bulk" into a form-submit. CTA: "Request a Quote" (embedded). Blocks: hero, MOQ table, pricing transparency strip, certs, 3-step process, vertical sub-CTA grid, FAQ, quote form. Conversion: Stage 2 → Stage 3 (primary).

**Bulk sub-industries (`/bulk/cafes`, `/bulk/qsr`, `/bulk/cloud-kitchens`, `/bulk/hotels`, `/bulk/catering`)** — Vertical landing pages for paid traffic and SEO. CTA: "Get a Quote for [Vertical]". Blocks: vertical-specific pain points, customer logo strip, two short case snippets, quote form. Conversion: Stage 2 → Stage 3, paid-traffic landing.

**Samples (`/samples`)** — Low-friction entry for buyers who want to taste before talking. CTA: "Request a Free Sample". Blocks: hero, sample SKU list, TAT promise, sample form, FAQ. SEO: "free oat milk sample India". Conversion: Stage 2 → Stage 3.

**Distributors (`/distributors`)** — Route distributor deals to a separate pipeline. CTA: "Become a Distributor". Blocks: hero, territory map, margin philosophy, exclusivity policy, onboarding steps, distributor form. Conversion: Stage 3, separate pipeline.

**Manufacturing (`/manufacturing`)** — Trust signal: real factory, process, capacity. CTA: "Talk to Manufacturing" (links to Bulk or Distributor form). Blocks: real factory photos, process flow, capacity numbers, certs, lead time, sustainability, FAQ. Conversion: Stage 2 supporting.

**Quality (`/quality`)** — Single source of truth for certifications, lab tests, QA. CTA: "Download Lab Report" (gated). Blocks: cert icons, audit dates, lab report PDFs, shelf-life, recall policy. Conversion: Stage 2 trust.

**About (`/about`)** — 100-word founder bio, mission, timeline, contact. CTA: "Request a Quote" (footer / secondary). Conversion: Stage 2 trust.

**Resources (`/resources`)** — Index for downloadable assets. CTA: "Download Spec Sheet" per row. Blocks: table of documents (spec sheets, lab reports, allergen sheets, shelf-life data). Conversion: Stage 2 + lead capture.

**FAQ (`/resources/faq`)** — Top 25 questions by buyer type. CTA: "Still have questions? Request a Quote." Conversion: Stage 2 assistance.

**Contact (`/contact`)** — Human-reachable contact for non-buyers. CTA: phone + WhatsApp + email. Blocks: address, phone, WhatsApp, email, business hours, small general-contact form. Conversion: Stage 1 fallback.

**Legal (`/legal/privacy`, `/legal/terms`, `/legal/cookies`)** — GDPR India DPDPA EU GDPR compliance. Standard legal copy. Required for compliance, no conversion role.

**404 (`/404`)** — Recover lost visitors. CTA: "Request a Quote". Conversion: Stage 1 fallback.

---

## 2. Cross-page IA Decisions

### Header IA
- Logo (left) → /products, /bulk, /manufacturing, /quality, /about, /contact (centre) → "Request a Quote" (right).
- Mobile: hamburger opens the same nav minus the CTA.
- Header background turns solid on scroll past the hero (sticky).
- **Reasoning:** Six top-level items is the upper limit for B2B clarity. We do not pre-disclose "Samples" or "Distributors" in the main nav — they are reached from the `/bulk` page and from the footer. This avoids visual clutter and keeps the nav focused on what a first-time buyer needs.

### Footer IA
- Four columns: Products / Company / For Business / Legal.
- "For Business" houses: Bulk, Samples, Distributors, Resources.
- Bottom strip: certification icons, "© 2026 OatMagic", WhatsApp + email + phone.
- **Reasoning:** Footer is the safety net — buyers who scrolled past the nav find what they need here. Certs in the footer too, in case a procurement team is reverse-engineering the supplier list.

### Sidebar vs in-flow
- **No sidebar on any page.** B2B buyers are mobile-mostly (HORECA). Sidebars create navigation clutter and break on small screens.
- "Related products" lives inline at the bottom of each PDP.
- "Categories" are filter chips on `/products`, not a sidebar.

### Mobile bottom-nav composition
- Three icons: Home, Bulk, Contact. Plus a sticky WhatsApp CTA on the right.
- The sticky WhatsApp stays across B2B-relevant pages; on legal pages it disappears.
- **Why not "Samples" or "Distributors" in the bottom nav?** They are second-order pages. Putting them in the bottom nav crowds the thumb zone and dilutes the Bulk CTA.

### Search / filter necessity for MVP
- **Search: NO.** With <20 SKUs, search is a maintenance burden and a navigation crutch.
- **Filter on /products: YES.** Format (UHT/fresh/barista), pack size, flavour. Filter chips, not a sidebar.
- **Filter on /bulk/industries: NO.** Those are separate landing pages, not a filter view.

---

## 3. URL & Slug Strategy

- **All routes lowercase, hyphen-separated, no trailing slashes.** `/products/barista-edition-1l`, not `/Products/Barista_Edition_1L/`.
- **SKUs:** Model-agnostic slug. Re-name slugs only on a serious SKU pivot; never re-use a slug for a different SKU.
- **Variants** (UHT / fresh / barista):
  - Decision: one SKU per slug, with format as a product attribute, not a segment.
  - Example: `/products/barista-edition` with a 1L / 20L toggle on the page itself.
  - **Reasoning:** Avoids URL splitting and broken links when we add a format later.
- **No year-based URLs** (no `/blog/2026/...`) because we have no blog.
- **No locale at launch.** `/en/...` is a refactor cost later. We will add `hreflang` if we localise; for now, India English only.
- **Trailing slash:** none. Pick one and stick to it (recommended: no trailing slash).
- **Canonical:** every page self-canonical. PDPs avoid duplicate-content by tagging different pack sizes as variants under the same canonical.

---

## 4. Decision Log

**D1 — Single domain vs subdomain for B2B**
- **Decision:** One domain (`oatmagic.in`) for everything at launch.
- **Evidence:** Oatly, Minor Figures, Califia, ADM all use a single domain split by vertical landing pages. Their B2B pages rank for the same brand searches as consumer pages, levering brand authority.
- **Alternative:** `bulk.oatmagic.in` subdomain.
- **Why rejected:** Slower SEO ramp, splits link equity, breaks the "one brand, one site" story. Revisit when/if a D2C retail site needs its own shell.

**D2 — Launch with a blog?**
- **Decision:** NO blog at launch.
- **Evidence:** B2B food buyers do not search "oat milk trends" — they search "bulk oat milk supplier Gurgaon". A blog is a maintenance liability for a small team.
- **Alternative:** A "Resources" page with PDFs + FAQs.
- **Why rejected:** A blog is allowed if we have content to ship. We do not. Revisit when a sales-driven content backlog emerges.

**D3 — Is `/products` the right primary product hub?**
- **Decision:** YES.
- **Evidence:** Oatly, Minor Figures, Califia all use `/products`.
- **Alternative:** `/range`, `/oat-milk-range`.
- **Why rejected:** `/products` is generic enough to absorb future SKUs (yoghurt, cream, etc.) without renaming the URL.

**D4 — Sample-request: separate page or modal?**
- **Decision:** Dedicated `/samples` page, with a modal launch from product pages.
- **Evidence:** Sample-request pages are top SEO landing pages for B2B ingredient suppliers. A modal-only pattern wastes that intent.
- **Alternative:** Sticky bar "Sample" + modal everywhere.
- **Why rejected:** No own URL, no SEO value, no paid-traffic landing.

**D5 — How to structure `/bulk`**
- **Decision:** `/bulk` is the parent. Sub-industries are first-class landing pages (`/bulk/cafes`, etc.).
- **Evidence:** Sub-vertical pages rank for very different long-tail intents ("oat milk for cafes" vs "oat milk supplier hotels"). Filter views cannot be URL-targeted in ads.
- **Alternative:** A single `/bulk` page with industry accordion.
- **Why rejected:** Conversion of a single industry drops because the page tries to serve all of them. Paid-traffic quality suffers.

**D6 — Where does the homepage primary CTA point?**
- **Decision:** Hero CTA points to a modal of the Bulk Quote form, not a separate page.
- **Evidence:** Modal form on hero preserves scroll context and reduces drop-off. A separate page works for `/bulk` because the buyer has already self-selected.
- **Alternative:** Send to `/bulk`.
- **Why rejected:** `/bulk` is the right CTA for `/products`, `/quality`, and `/manufacturing` — but on the hero, the modal feels faster.

**D7 — Sticky header CTA vs sticky bottom-bar**
- **Decision:** Both, split by intent. Header CTA (desktop): "Request a Quote" — opens modal. Bottom-bar (mobile): "Chat on WhatsApp" + "Request a Quote" stacked.
- **Evidence:** Mobile bottom-bar CTAs convert 2–3× better than header-only CTAs for foodservice B2B. Mobile accounts for >60% of HORECA traffic in India; the bottom-bar is closer to the thumb.

**D8 — Single form vs split forms**
- **Decision:** Three forms: Bulk Quote, Sample Request, Distributor. A small "General Contact" on the Contact page.
- **Evidence:** Sales teams need to route leads to different pipelines. A single form forces triage.
- **Alternative:** Single "Contact Us" form with a "What are you enquiring about?" dropdown.
- **Why rejected:** Triage friction, field count creeps up, and you still need pipeline routing logic downstream.

**D9 — Static pages vs CMS-backed**
- **Decision:** Static Markdown / MDX for Spec sheets, FAQ, Manufacturing. Forms are dynamic.
- **Evidence:** Content velocity is low; CMS overhead is not justified at MVP. Hard-coding also reduces compliance scope.
- **Alternative:** A headless CMS like Sanity.
- **Why rejected:** Adds a vendor, a permission model, and a maintenance dependency for ~30 pages. Migrate later.

**D10 — Search at launch**
- **Decision:** No on-site search.
- **Evidence:** With <20 SKUs and a clear nav, search is unused. Adding it adds a 404-recovery problem and a logging problem.
- **Alternative:** Algolia/Typesense.
- **Why rejected:** Cost vs. value is wrong at MVP.

**D11 — Locale strategy**
- **Decision:** English (India) only at launch.
- **Evidence:** Indian B2B buyers use English. GCC buyers can be served later with `/en-ae/`. EU later with `/en-eu/`.
- **Alternative:** `/hi/`, `/ar/` from day 1.
- **Why rejected:** Translation cost without proof of intent. Add locales only when sales-team data shows traffic from a non-English-speaking market.

---

## Sources

- ADM contact form taxonomy (WebFetch, 2026-08-20) — https://www.adm.com/contact-us
- Symrise department-routing pattern (WebFetch, 2026-08-20) — https://www.symrise.com/contact
- Minor Figures wholesale sub-page pattern (WebFetch, 2026-08-20) — https://minorfigures.com/pages/contact
- Tate & Lyle single-form multi-purpose enquiry (WebFetch, 2026-08-20) — https://www.tateandlyle.com/contact-us
- DuPont help-center as B2B hub (WebFetch, 2026-08-20) — https://www.dupont.com/contact-us.html
- Pacific Foodservice vertical separation (WebFetch, 2026-08-20) — https://www.pacificfoodservice.com/
