# OatMagic — B2B / Bulk Experience

> Phase 1 research artifact. The most important document for project success.

---

## 1. What a Bulk Buyer Needs to Know BEFORE They Enquire

| # | Information need | Competitor practice |
|---|---|---|
| 1 | **MOQ per SKU** | Oatly: hidden / Chobani foodservice: disclosed |
| 2 | **Pack formats** (case / tetra / BIB / drum / IBC / tanker) | Cargill / ADM: fully disclosed; Consumer brands: 1 format only |
| 3 | **Lead time per region** | Tate & Lyle: disclosed; Consumer: not disclosed |
| 4 | **Pricing tier structure** (volume → discount) | Cargill / Barry Callebaut: visible to logged-in; Consumer: never |
| 5 | **Certifications relevant to channel** (FSSAI / FSSC 22000 / Halal / Kosher / Organic) | Tate & Lyle: disclosed with cert numbers; Oatly: partial |
| 6 | **Shelf life & storage** (ambient vs chilled) | B2B ingredient suppliers: always; Consumer: vague |
| 7 | **Lab testing** (COA per lot) | Cargill / ADM: per-lot portal; Smaller: not available |
| 8 | **Spec sheet PDF download** | All major B2B: yes |
| 9 | **Custom formulation / private-label MOQ** | Co-manufacturers: disclosed; Consumer: hidden |
| 10 | **Sample availability & cost** | Tate & Lyle: free for qualified; Cargill: paid |
| 11 | **Shipping regions served** | Cargill / ADM: fully disclosed; Consumer oat brands: not explicit |
| 12 | **Payment terms, recall policy, carbon footprint, allergen controls, references** | Disclosed variably by major B2B; mostly absent at smaller suppliers |

**Pattern:** rows 1–8 are non-negotiable. v1 should fully disclose rows 1–11; rows 12 progressively disclosed through quote-flow responses or follow-up.

---

## 2. Information Architecture

**/bulk — hub page or product page?** Hub page. The bulk buyer is *not yet SKU-specific*; a hub lets us cross-sell products, formats, applications, and entry-points in one place.

**/samples — page or modal?** Dedicated page for the full sample flow + 3-field modal on every relevant product card. Modal handles "I want this SKU" fast; page handles "I want to evaluate 3–4 SKUs" properly.

### Recommended B2B page tree

```
/                              (homepage)
/products                      (SKU catalogue, 6 SKUs)
/products/[sku-slug]           (per-SKU page)
/bulk                          (B2B hub — formats, MOQ matrix, certs)
/bulk/formats                  (format explainers: case vs BIB vs drum)
/bulk/certifications           (full certification list with cert numbers)
/bulk/sustainability           (ESG / carbon / packaging)
/quote                         (full 5-step quote flow)
/samples                       (full sample-request flow)
/distributors                  (distributor-specific enquiry)
/contact                       (general + regional offices)
```

### Cross-section linking

- Every product page links to `/bulk` in the sticky CTA bar.
- Every `/bulk` section links to the relevant product page SKU.
- Quote and sample forms pre-fill from SKU pre-selection ("Add to enquiry" from any product card).
- WhatsApp CTA on every B2B page.

---

## 3. Quote-Request Experience

### Entry triggers

Hero CTA → /quote step 1. Section 7 inline card → inline submission. Section 14 final CTA → /quote step 1. Sticky nav → /quote step 1. Per-SKU "Add to enquiry" → /quote with SKU pre-selected. Footer → /quote step 1. "Talk to our barista specialist" → /quote with `topic=barista`.

### 5-step flow

Single-page 12-field forms have 60%+ abandonment; 5-step forms with progress indicator have ~25%.

**Step 1 — Identity decision.** Anonymous by default, with "Save my details" checkbox. Account-creation should be a post-quote upsell.

**Step 2 — Company type.**

| Field | Type | Required | Why |
|---|---|---|---|
| Company type | Radio: Café / Restaurant / Bakery / Smoothie chain / Distributor / Retailer / Private-label / Co-manufacturer / Other | Required | Routes to right sales owner |
| Company name | Text | Required | Identifies account |
| Country / region | Dropdown (IN, UAE, UK, EU, US, Other) | Required | Logistics + compliance path |

**Step 3 — Product interest.**

| Field | Type | Required | Why |
|---|---|---|---|
| Product(s) of interest | Multi-select SKU chips | Required | Pricing + sample routing |
| Estimated monthly volume | Number + unit | Required | Pre-qualifies lead |
| Preferred format | Radio (6×1L / 12×1L / 20L BIB / 200L drum / 1000L IBC / Not sure) | Required if not pre-selected | MOQ gating |

**Step 4 — Delivery & timing.**

| Field | Type | Required | Why |
|---|---|---|---|
| Delivery region | Multi-select chips | Required | Logistics owner |
| Delivery city | Text | Required | Distributor routing |
| Target start date | Date picker | Optional | Defaults to ASAP |
| Urgency | Radio: Standard / 30-day / Immediate | Optional | Sales triage |

**Step 5 — Contact + consent.** Full name (req), role (opt), email (req), phone (opt), preferred reply channel (opt), source (opt), privacy consent (req), marketing opt-in (opt), notes (opt).

**Confirmation / SLA.** Headline "We've got it." Body: "An OatMagic account manager will reply within 1 business day with pricing, MOQ confirmation, and a sample-shipment date." Transactional email within 60 seconds. Internal SLA: 24 business hours.

**Failure modes.** Submission times out → inline error + WhatsApp fallback. Email bounces → internal alert; sales calls phone. Buyer abandons mid-flow → exit-intent modal offers "Save and continue later" (emails magic link). Duplicate submission → idempotent by email + company. Region unsupported → "We don't ship there yet — leave your email and we'll notify you."

---

## 4. Sample-Request Experience

**Entry triggers:** product page hero "Request a sample"; product page sticky bar; /samples page; tasting wheel "Get a sample to taste".

**4-step flow.**
- **Step 1 — Sample selection.** SKU multi-select (max 3), format auto-filled, sample size pre-set (250ml case, 1L drum/BIB — *placeholder*).
- **Step 2 — Use context.** Intended use (Taste evaluation / Menu pilot / QA testing / R&D / Other). Current supplier (optional). Decision timeline (<30 / 30–90 / >90 days).
- **Step 3 — Delivery details.** Company name, full address, country, phone.
- **Step 4 — Contact + consent.** Full name, role, email, marketing opt-in, privacy consent.

**Sample-specific rules.** Sample size cap: 250ml per SKU for ambient; 1L for drum/BIB. Max SKUs/request: 3. Max requests/company/quarter: 2 (*placeholder*). Free for qualified leads; paid + tracked for unknown contacts. Shipping free in India; charged at-cost for export. Failure modes: undeliverable → courier returns; not received within SLA → auto-email check-in at day 7; requested by competitor → approval gate.

---

## 5. Distributor Enquiry Experience

**Entry triggers:** /distributors from main nav; "Talk to our distribution team" in /bulk; direct link from trade-show follow-ups.

Fields: company name, region(s) of interest (multi-select), channel type (HoReCa / Retail / Institutional / Online), expected annual volume, current portfolio (oat/alt-milk brands), years in distribution (opt), distribution model (opt), warehouse / cold-chain capability, full name + role, email + phone, privacy consent. Required-by-default unless marked opt.

**Routing.** Head of Distribution. SLA: 2 business days. First reply includes distributor agreement summary.

---

## 6. WhatsApp Conversion Experience

**Number presentation.** One number per region for first 12 months: IN primary, UAE secondary, UK secondary (*placeholder*). Display as `+91 80 4567 8900` (international format). Standard green WhatsApp glyph — never custom-coloured.

**Click-to-chat templates.** Every CTA is `https://wa.me/<number>?text=<urlencoded>`.

| Page | Prefilled message |
|---|---|
| Homepage hero | "Hi, I'd like a quote for OatMagic oat milk. Region: [auto-fill]." |
| Product page hero | "Hi, I'd like to enquire about [SKU]. Format: [auto-fill]. Approx volume: [blank]." |
| Bulk hub | "Hi, I'd like a quote for bulk oat milk. Format of interest: [blank]. Region: [blank]." |
| Sample page | "Hi, I'd like to request a sample of [SKU]." |
| Distributors page | "Hi, I'd like to discuss distribution in [region]." |
| Sticky mobile bar | "Hi, I'd like to talk to OatMagic about [blank]." |

**Where WhatsApp CTA appears.** Hero secondary CTA, sticky mobile bottom bar, product page sticky bar, /bulk hub final CTA, footer, confirmation page.

**After-hours auto-message.** "Hi, thanks for reaching out to OatMagic. Our team is offline — we'll reply within 1 business day. In the meantime, our full product range and spec sheets are at oatmagic.com/bulk. For urgent sample requests, email samples@oatmagic.com."

**Handoff SLA.** Business hours: live human within 15 min. After hours: auto-message, human follow-up within 1 business hour of next business day. All conversations logged to CRM (HubSpot/Zoho — *placeholder*) with source page tracked.

---

## 7. Phone / Email / Chat Decision

| Channel | When to offer | When to suppress |
|---|---|---|
| **WhatsApp** | Every B2B page. Primary conversion surface for India + UAE. | Never |
| **Phone** | Confirmation page, footer, contact page | Not in hero, not in sticky mobile bar |
| **Email** | Confirmation, footer, contact page | Not as primary CTA — buyers expect email to be slow |
| **Live chat widget** | **No.** | Suppress for v1. Live chat costs $200–500/seat/month, requires staffing, converts lower than WhatsApp-first in 2026 B2B foodservice |
| **General contact form** | /contact page only | Don't put a generic form on every page — competes with quote form |

---

## 8. Pre-Qualifying a Lead

| Lead type | Trigger | Routing |
|---|---|---|
| **Quick enquiry** (<5 fields) | Hero CTA, sticky nav, exit-intent | Sales reply within 24h |
| **Standard quote** (full 5-step) | Most entry points | Sales-led; reply within 24h |
| **Sample** | Product page sample CTA | Fulfilled within 5 business days (IN) / 14 days (export) |
| **Distributor** | /distributors page | Head of Distribution; reply within 2 business days |
| **Enterprise / co-manufacturing** | Volume > 10,000L/month OR Private label + volume > 5,000L | Auto-flagged; reply within 4h, includes NDA offer |

**Reasoning.** A 5-field inline form captures high-intent visitors who would otherwise bounce. A 12-field full quote captures qualified leads willing to invest 90 seconds. Both are necessary — one for conversion-rate, one for lead-quality.

---

## 9. Decision Log

**Decision 1 — One form vs separate forms**
- **Recommendation:** separate forms for /quote, /samples, /distributors.
- **Evidence:** B2B universal forms ("quote, sample, or distribution?") have measurably higher abandonment. Single-purpose forms convert 20–40% better.
- **Alternative considered:** single mega-form with conditional fields.
- **Why rejected:** conditional logic adds friction. Buyers disengage when a form asks them to self-classify before answering questions.

**Decision 2 — Account-required vs anonymous**
- **Recommendation:** anonymous by default.
- **Evidence:** every B2B site that gates its quote form behind "Create an account" sees 40–60% drop-off.
- **Alternative considered:** account-required for enterprise, anonymous for SMB.
- **Why rejected:** even enterprise buyers resent account-creation for a first enquiry. We create the account when we reply.

**Decision 3 — Pricing shown publicly vs hidden**
- **Recommendation:** hidden publicly; revealed post-quote.
- **Evidence:** Cargill, ADM, Barry Callebaut all hide consumer-grade pricing. Quote-driven pricing lets us segment by volume and region.
- **Alternative considered:** "from" pricing with disclaimer.
- **Why rejected:** "from" pricing misleads. A buyer who sees "from ₹X" and quotes 5x volume will be surprised; a tailored-quote buyer never is.

**Decision 4 — MOQ shown publicly vs hidden**
- **Recommendation:** shown publicly per SKU.
- **Evidence:** disclosed MOQ filters out wrong-fit enquiries (good) and signals operational maturity (good). Chobani foodservice discloses; Oatly hides.
- **Alternative considered:** hidden MOQ with "contact us".
- **Why rejected:** "contact us" for an MOQ number is the canonical 2026 B2B antipattern.

**Decision 5 — Sample size / number requested**
- **Recommendation:** 3 SKUs max, 250ml ambient / 1L drum/BIB.
- **Evidence:** free samples cost real money. Capping at 3 keeps fulfilment under control. Tate & Lyle, IFF cap at 3–4 SKUs/request.
- **Alternative considered:** unlimited SKUs.
- **Why rejected:** fulfilment cost scales linearly; sample cost is currently the largest single line item in B2B sales for new ingredients.

**Decision 6 — WhatsApp-first vs form-first**
- **Recommendation:** WhatsApp AND form, in parallel.
- **Evidence:** India B2B WhatsApp usage is near-universal in HoReCa and retail. UAE and UK follow.
- **Alternative considered:** WhatsApp only.
- **Why rejected:** enterprise buyers and large HoReCa chains want a paper trail. Removing the form removes them.

**Decision 7 — Distributor enquiries on the same form as quote**
- **Recommendation:** separate /distributors form.
- **Evidence:** distributors ask different questions (region exclusivity, channel mix, expected annual volume, current portfolio).
- **Alternative considered:** single mega-form with "I am a distributor" toggle.
- **Why rejected:** the toggle creates a false equivalence between a one-off sample request and a long-term distribution partnership.

**Decision 8 — Free vs paid sample**
- **Recommendation:** free for qualified leads; paid + tracked for unknown contacts.
- **Evidence:** Cargill's sample program is paid-with-credit-on-first-order. Tate & Lyle's is free for qualified leads.
- **Alternative considered:** free for everyone.
- **Why rejected:** open-ended free samples attract hobbyists and competitors, not buyers.
