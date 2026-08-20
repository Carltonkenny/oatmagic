# OatMagic — Homepage Wireframe

> Phase 1 research artifact. Layout intent, not visual design. Each section carries objective + content + visual + interaction + CTA + rationale.

---

## Hero Pattern Decision

| Pattern | Where it works | Where it fails | Verdict |
|---|---|---|---|
| Full-bleed cinematic video (Oatly-style) | Brand theatre | Sells oat-milk, not OatMagic-as-supplier. Kills LCP on 4G. | Reject |
| Oversized editorial typography (Linear / Arc / Vercel 2026) | Frames B2B claim fast, accessible | Needs confident headline + disciplined motion | **Adopt** |
| Scroll-driven product reveal (Apple-style) | Premium, modern | Eats 2–3 viewports before B2B CTA | Reserve for mid-page panel |

**Hero:** oversized editorial typography, warm-cream background, single product still (6×1L case) cropped bottom-right, primary CTA "Request a quote", secondary "See formats".

### ASCII sketch — Hero (desktop)

```
+--------------------------------------------------------------------------+
|  [OatMagic]   Products  Formats  Bulk  Quality  Sustainability   EN | IN|
+--------------------------------------------------------------------------+
|                                                                          |
|   Oat milk                                  [case render cropped]        |
|   built for service.                                                      |
|                                                                          |
|   Bulk formats. Lab-tested specs.                                         |
|   One supplier for HoReCa, retail,                                        |
|   and private label across India.                                         |
|                                                                          |
|   [ Request a quote  → ]    See formats & MOQ                            |
|                                                                          |
|   FSSC 22000 · Vegan · Halal options · FSSAI compliant                   |
+--------------------------------------------------------------------------+
```

---

## Sections

**1 — Utility Bar.** Announcement + region selector + WhatsApp. 36px. Hidden on mobile (WhatsApp moves to sticky bottom bar). **Rationale:** B2B buyers land already knowing they're in the wrong region 50% of the time; first 36px is the only place an already-a-customer scans.

**2 — Sticky Navigation.** Logo, primary nav (Products, Formats, Bulk & MOQ, Quality, Sustainability, About), "Request a quote" + Search + Region. 72px desktop, 56px mobile. Mega-menu under Products. **Rationale:** B2B sites with nav-level CTA outperform hero-only CTAs by 20–30% on enquiry rate (Tate & Lyle, Cargill foodservice). Sticky = buyer never scrolls back up to convert.

**3 — Hero.** H1 (≤8 words), supporting line (≤18 words), 2 CTAs, 4 certs strip. Display type 96–128px desktop, 56–64px mobile. One still image cropped at 30% from right. Headline reveal (200ms stagger, respects `prefers-reduced-motion`). **Rationale:** B2B visitors decide in 3 seconds. Oatly's consumer hero costs OatMagic HoReCa enquiries. First viewport is the only viewport paid-social/QR visitors reliably see.

**4 — Brand Band.** Three horizontal statements: "Bulk-first by design" / "Single-source manufacturing" / "Built for Indian HoReCa, scaling globally". 64px vertical padding. **Rationale:** moves *category* (oat milk) to *brand* (OatMagic). Frames everything below.

**5 — Why OatMagic.** 3-column grid of differentiation claims with one-line evidence: "Bulk formats from 1L tetra to 25L BIB", "MOQ as low as 60 cases for new accounts", "Single-site manufacturing — full traceability", "FSSC 22000 + FSSAI + Halal options". **Rationale:** B2B buyers maintain a 2–3 supplier shortlist and discriminate on binary claims. Placement #5 = a "no" decision leaves before 8 product cards.

**6 — Product Showcase (Range).** Horizontal scroll-snap row of 6–8 cards: 1:1 photo, name, format pill, tag, "View spec". Card 280–320px desktop, ~70% viewport mobile. Click → product page (not modal). **Rationale:** buyer still in "do you have my format?" mode answers without leaving the homepage.

**7 — B2B / Bulk Proposition.** 50/50 split — left: H2 + 3 claims; right: inline 4-field quote card (company type, volume, region, email). Posts to /api/quote with optimistic confirmation. **Rationale:** most B2B homepages hide the enquiry form 8 scrolls deep. Position #7 = far enough for brand + range, early enough to beat bounce.

**8 — Applications.** 6 tiles — café, bakery, kitchen, smoothie chain, R&D, private label. 16:9 photo, outcome line. 3×2 desktop / 2×3 mobile. **Rationale:** B2B buyers self-identify by application; six tiles cover six personas.

**9 — Product Specifications Summary.** Compact spec strip — fat %, protein %, Brix, shelf life, pack size, certifications — across 4 flagship SKUs. **Rationale:** in B2B foodservice, the spec table *is* the first decision artefact.

**10 — Certifications / Trust.** 6 badges — FSSC 22000, FSSAI, ISO 22000, Halal, Kosher, Vegan Society. **Rationale:** compliance teams reject a supplier without the right certs *before* pricing is discussed. Trust *after* the spec table = evidentiary, not decorative.

**11 — Sustainability.** Three columns — locally sourced oats / recyclable packaging / carbon disclosure (PDF). Display type for numbers (e.g., "62% of inputs sourced within 200km"). **Rationale:** modern B2B procurement includes ESG; sustainability is table-stakes for premium positioning.

**12 — Testimonials (B2B).** 3 cards, B2B-weighted. Greyscale logos, role + company. No headshots. Carousel, 4s autoplay. **Rationale:** three logos from credible chains beat 30 generic reviews. Procurement leads trust other procurement leads.

**13 — FAQ.** 8 accordion questions — MOQ, lead time, sample availability, certs per market, private label, payment terms, shipping regions, shelf life. First item open. **Rationale:** every FAQ item removed from a sales conversation is a sales-cycle day saved.

**14 — Final CTA.** H2 + same 4-field quote card from section 7, presented as *primary*. Full-bleed oat-green band (the only coloured section on the page). **Rationale:** visitors who reject the inline card at #7 need a second chance at the bottom.

**15 — Footer.** 5-column grid (Products / Company / Resources / Contact / Legal). Address, phone, WhatsApp, email, LinkedIn-primary social. **Rationale:** buyer at the bottom is unusually engaged; one more clear path.

---

## Sections Explicitly Rejected for v1

| Rejected pattern | Reason |
|---|---|
| 3D bottle rotator | Animation budget not justified; LCP cost real |
| Full-bleed autoplay video hero | Kills LCP, fails on low-end Android |
| "Build-your-pack" configurator | CMS dimension not ready for v1 |
| Live chat widget | Replaced by WhatsApp-first; converts lower than WhatsApp in 2026 B2B |
| Pricing on homepage | Hidden behind quote flow — see file 08 |
| Sustainability score graphic (A+ to F) | Self-grading looks performative |
| Influencer / chef UGC wall | Consumer pattern; B2B buyers ignore |
| Multi-language toggle in nav | Region selector covers 80%; full i18n is v2 |

---

## Page-Level Notes

- **Above-the-fold:** hero, brand band, differentiation reachable in 1 viewport desktop, 1.2 mobile.
- **Animation budget:** <400KB JS per page.
- **Conversion surfaces:** 3 quote-entry points — hero, section 7 inline card, section 14 final band. Footer is a 4th text-link.
