# OatMagic — Business Objective & Conversion Architecture

> Phase 1, File 2 of 4. Read alongside `01_personas.md` and `03_information_architecture_sitemap.md`.

---

## 1. Business Objective

### Primary objective
**Generate qualified B2B enquiries at the lowest possible cost per lead (CPL), with a hard focus on bulk orders, distributor deals, and sample requests.** Every page, every CTA, and every form on this site exists only if it can be traced back to this job.

The site is a **business development tool**, not a brochure. It is judged on enquiry volume, lead quality (measured by sales-team feedback), and pipeline contribution — not on traffic, vanity metrics, or dwell time.

### Secondary objectives
1. **Establish credibility** with foodservice operators, HORECA buyers, distributors, and private-label prospects via certifications, manufacturing transparency, and case-style proof.
2. **Pre-qualify inbound** so the sales team spends its time on buyers who can actually place a PO — not on answer-me-a-question traffic.
3. **Defend a price premium** for an oat-milk category where the cheapest claim is one competitor and one price cut away. The site must communicate "we are bulk-capable, certified, and not race-to-the-bottom" before a buyer asks for price.
4. **Build a remarketing pool** (email + WhatsApp) for slow-moving B2B prospects who take 4–8 weeks to convert.
5. **Capture product-sheet / spec downloads** as a top-of-funnel indicator that a buyer is comparing suppliers.

### Non-objectives (what this site is NOT trying to do)
- **Not e-commerce.** No cart, no checkout, no Stripe. Bulk requires negotiation, freight terms, and credit history.
- **Not a consumer brand site.** The site does not optimise for "where can I buy one carton near me." That belongs to a dealer-locator or a separate retail site later.
- **Not a content publication.** No blog to chase SEO traffic. See IA decision log in `03_information_architecture_sitemap.md`.
- **Not a chatbot-first helpdesk.** Chat widgets add latency, raise GDPR/India DPDPA surface, and bury the high-intent signal (a filled form) in low-intent noise.
- **Not a careers site.** Jobs post on LinkedIn / Indeed.
- **Not a founder story.** "Our Story" gets one paragraph on the About page, not its own URL.

---

## 2. Audience Segments (conversion-impact view)

| Segment | Priority | Conversion pathway | Friction points |
|---|---|---|---|
| **Cafe / QSR / cloud-kitchen chains** | P1 | Sticky CTA → Quote form → WhatsApp confirmation → sales follow-up within 4h | MOQ uncertainty, freight cost, delivery lead-time to tier-2 cities |
| **Specialty coffee roasters / barista-program buyers** | P1 | Sample request → spec sheet → WhatsApp conversation → trial PO | Price sensitivity vs. premium positioning, taste profile comparison |
| **Distributors / super-stockists (India + GCC)** | P1 | Distributor enquiry form → asset pack download → territory call → LOI | Territory conflict, exclusivity, credit terms |
| **Hotel / hospitality / airline catering** | P2 | Bulk quote → tender document upload → KAM follow-up | Tenders require specific certifications (FSSAI, ISO, Halal) |
| **Private-label / contract-manufacturing buyers** | P2 | Spec sheet download → "Talk to manufacturing" page → NDA-gated form | Capacity, minimum run, lead time |
| **Retail / modern-trade (D2C, future)** | P3 | Defer — this site is not built for them | Out of scope for Phase 1 |
| **End consumers** | P3 | Defer — link to "Where to buy" page; do not optimise for them | Wrong visitor profile for MVP |

**Conversion rule.** If a page is reached by a P1 segment and the next click is not a B2B CTA, the page has failed. P3 segments are tolerated but never designed for.

---

## 3. The Conversion Funnel

Six stages. For each: job-to-be-done, page, decision criteria, failure mode, CTA, owner.

**Stage 1 — Awareness (cold arrival)**
- **JTBD:** "Is this a real oat-milk brand I can buy in bulk, or a side project?"
- **Page:** Home, paid landing, organic search, Instagram link-in-bio.
- **Decision criteria:** Looks like a real factory. Has certifications. Has bulk-pack imagery. Has a clear "for business" signal.
- **Failure mode:** Bounce in <8s because the page reads like a Shopify D2C brand.
- **CTA:** "Request a Quote" (primary) + "Talk on WhatsApp" (mobile sticky).
- **Owner:** Marketing (paid) / brand (organic).

**Stage 2 — Consideration (self-qualification)**
- **JTBD:** "Can they actually serve my volume? Do they have my certifications? What is the MOQ?"
- **Page:** `/bulk`, `/products`, `/quality`, product detail pages.
- **Decision criteria:** MOQ displayed. Process explained. Certifications legible. Capacity visible.
- **Failure mode:** Visitor leaves to Google "minimum order quantity oat milk" — a search-intent leak we must plug.
- **CTA:** "Request a Quote" + "Download Spec Sheet" + "Chat on WhatsApp".
- **Owner:** Content + sales enablement.

**Stage 3 — Conversion (form submitted)**
- **JTBD:** "I want to start a conversation. Don't make me wait 3 days."
- **Page:** `/bulk` quote form, product-page "Request a Sample", header sticky CTA.
- **Decision criteria:** Is the form short? Does the page promise a real SLA? Is WhatsApp visible next to the form?
- **Failure mode:** Form abandonment because (a) too many fields, (b) no mobile version, (c) no visible response-time promise.
- **CTA:** Form submit + parallel WhatsApp shortcut.
- **Owner:** Sales / KAM.

**Stage 4 — Acknowledge (instant reply)**
- **JTBD:** "Did they get it? Will they actually reply?"
- **Page:** Post-submit success state + auto-WhatsApp confirmation + email.
- **Decision criteria:** Did the buyer see a real acknowledgment in their channel of choice within 5 minutes?
- **Failure mode:** Lead sits in a CRM for 18 hours, buyer Googles competitors in the meantime.
- **Owner:** Sales ops / founder (until volume requires CRM rotation).

**Stage 5 — Qualification (sales conversation)** — Off-site. WhatsApp / phone / email. Failure mode: sales rep dumps a generic PDF or pitches to a non-decision-maker. Owner: Sales / KAM.

**Stage 6 — Closed-won / hand-off** — Buyer places first PO; site job is done. Account is email + WhatsApp. "Refer another buyer" CTA in the post-sale email. Owner: After-sales KAM.

---

## 4. CTA Strategy (decision-log style)

### 4.1 Primary B2B CTA — "Request a Quote"
- **Decision:** High-contrast button in sticky header, hero, product page. Verb: "Request a Quote" — not "Contact Us", not "Get in Touch", not "Learn More".
- **Where:** Header (right), hero (above fold), every PDP (bottom), bulk page (multiple), footer.
- **Mobile:** Sticky bottom-bar, full-width, opens lightweight modal (not full-page redirect).
- **Reasoning:** "Request a Quote" is the canonical B2B intent phrase. Buyers self-qualify. Marketing analytics can attribute revenue cleanly. "Contact Us" is a black hole.
- **Alternative considered:** "Buy in Bulk" — rejected (implies e-commerce flow that doesn't exist).

### 4.2 Sample Request CTA — "Request a Free Sample"
- **Decision:** Always present on product pages and as a secondary CTA. Limit to 2 SKUs per buyer per quarter to protect COGS.
- **Where:** PDP (mid + bottom), bulk page (secondary), footer link.
- **Mobile:** Same bottom-bar sticky as Quote, but outline-button secondary ("Get a free sample").
- **Reasoning:** Spec sheets are weak for plant-based milk — buyers need to taste. A free-sample CTA is the single highest-converting asset in B2B foodservice. Discipline on cost.
- **Alternative considered:** "Book a tasting" page — rejected for MVP (calendar overhead).

### 4.3 WhatsApp CTA — "Chat on WhatsApp"
- **Decision:** Green WhatsApp icon as sticky mobile bottom-bar on every B2B-relevant page. Desktop: floating bubble bottom-right, collapsed on scroll.
- **Mobile behaviour:** `wa.me/91XXXXXXXXXX?text=...` with pre-filled message including the page URL. Pre-fill increases WhatsApp response quality materially.
- **Reasoning:** Indian HORECA buyers, GCC distributors, tier-2 procurement teams default to WhatsApp. Phone calls and email are slower. Cost of a bounced WhatsApp is low; cost of a missed enquiry is zero.
- **Alternative considered:** Live chat widget (Intercom-style) — rejected (adds latency, compliance surface, attenuates high-intent form-fills).

### 4.4 Phone CTA — "Call Sales"
- **Decision:** Real human number on Bulk and Contact pages. No sticky-bar phone CTA on mobile — competes with WhatsApp.
- **Where:** Contact (primary), Bulk (secondary), footer (small).
- **Mobile:** `tel:` link. Business-hours badge ("Available 9 AM – 7 PM IST").
- **Reasoning:** Decision makers above a certain order value want to hear a voice. Phone = trust signal that the company is reachable when it matters.
- **Alternative considered:** Sticky phone CTA — rejected (conflicts with WhatsApp, accidental taps).

### 4.5 Email CTA — "sales@oatmagic.in"
- **Decision:** Visible but secondary. Wrapped in `mailto:` with prefilled subject ("Enquiry from [page-title]").
- **Where:** Contact, footer, About footer block.
- **Reasoning:** Email is the audit trail channel — compliance, procurement departments, international buyers.
- **Alternative considered:** "Schedule a Call" Calendly-style widget — rejected (third channel we have not yet proven we need).

### 4.6 Spec-sheet / Product-sheet Download
- **Decision:** Gated PDF download, 3-field form (Name, Email, Company, Volume). CTA: "Download Barista Spec Sheet".
- **Where:** PDP (mid), Resources page (table view), inbound from Quora/LinkedIn.
- **Mobile:** Tap → form modal → submit → deep-link to PDF.
- **Reasoning:** Spec-sheet download is a high-intent signal and captures email when buyer is not yet ready for a quote form.
- **Alternative considered:** Un-gated PDF — rejected (loses lead capture).

### 4.7 Distributor Enquiry — "Become a Distributor"
- **Decision:** Separate form on `/distributors` with territory, current portfolio, distribution experience. Inline footer CTA.
- **Reasoning:** Distributors are a different buyer — margin, territory, exclusivity. Distinct form routes to a different KAM with a different script.
- **Alternative considered:** Single general-contact form — rejected (mixes two pipelines with different SLAs).

### 4.8 Newsletter (optional) — "Industry Insights"
- **Decision:** Defer. If shipped, thin footer subscribe only, monthly digest, no pop-ups.
- **Reasoning:** No editorial calendar yet. Newsletters without content are spam.
- **Alternative considered:** Exit-intent popup — rejected (hurts SEO, signals desperation).

---

## 5. Lead Capture & Form Architecture

**5.1 Bulk Quote Form (primary)**
- **Fields:** Full name, business email (validated), company, phone with country code, country, industry (dropdown), volume band (optional), product of interest (optional), message (30+ chars), consent checkbox.
- **Reasoning:** Email is the audit channel; phone is the immediate follow-up channel; country + industry enables routing; volume is self-qualification. No company size, no job title — those are CRM enrichment, not buyer friction.
- **Validation:** Business-domain hint (warn but don't block on Gmail), phone 10+ digits.
- **Privacy copy:** "By submitting, you agree to OatMagic's Privacy Policy. We will use your information to respond to your enquiry only. No newsletters unless you opt in."
- **Submission:** CRM (HubSpot Free / Pipedrive) + auto-WhatsApp to sales + auto-email to lead with SLA promise.
- **Success state:** "Thanks. A sales manager will WhatsApp you within 4 business hours."
- **Failure state:** Inline error per field, no full-page reload. "Something went wrong — WhatsApp us directly at +91-XXXXXXXXXX."
- **SLA:** First response within 4 business hours (IST), named owner per territory.

**5.2 Sample Request Form**
- **Fields:** Name, email, company, phone, product to sample, use case (dropdown), city (required for cold-chain), consent.
- **Validation:** City check (we cannot ship to non-serviceable pincodes quietly).
- **Submission:** CRM + email + auto-WhatsApp.
- **Success state:** "Sample dispatched within 5 working days. Tracking on WhatsApp."
- **Failure state:** "Out of stock for your city — leave your details; we'll notify you." Soft-fail converts cold traffic into a waitlist.
- **SLA:** Shipped within 5 business days; if not possible, sales calls within 24h.

**5.3 Distributor Enquiry Form**
- **Fields:** Name, email, company, phone, territory (country + region), current portfolio, annual turnover band, years in distribution, existing oat-milk/ex-UHT brands carried, message, consent.
- **Submission:** Dedicated CRM pipeline + email to founder.
- **Success state:** "Territory call scheduled within 48 hours. We'll send a calendar link on WhatsApp."
- **SLA:** Founder or KAM calls within 48 business hours.

**5.4 General Contact Form (small)**
- **Fields:** Name, email, message, consent.
- **Where:** Footer + `/contact` page.
- **Validation:** Email + 20+ char message.
- **SLA:** 1 business day; lowest priority.

---

## 6. Conversion Heuristics Applied to OatMagic

Specific, executable patterns, ranked by priority.

1. **MOQ is on every product page** with the unit (e.g., "MOQ: 200 L / 25 cases of 1 L tetra") so buyers self-qualify without contacting us.
2. **The word "Bulk" appears in the primary nav** as a top-level item, signalling this is a B2B site before the visitor even scrolls.
3. **WhatsApp is a sticky mobile bottom-bar** on every B2B-relevant page, with a pre-filled message including the page URL.
4. **The hero CTA is "Request a Quote" not "Contact Us"** and links to a single modal/form, not a separate page.
5. **Every form is multi-step-capable** (Quote is single-step, Distributor is 2-step) using a header progress indicator — no scrolling through 12 fields.
6. **Phone number, WhatsApp link, and email are visible on the Contact page within the first scroll** — no "click here to reveal" pattern.
7. **Certifications live in the header strip** (FSSAI, ISO 22000, Halal, EU export compliance) as small icons, not buried in a footer.
8. **A "Manufacturing" page** shows the factory floor (real photos, not stock) — this is the single highest-impact trust signal for B2B buyers.
9. **Sticky header CTA** on scroll past the hero, switching from "Request a Quote" to "Chat on WhatsApp" on mobile to reduce thumb travel.
10. **No live chat widget.** Per "What we will NOT do."
11. **Form submit triggers a WhatsApp message to the lead** with the sales rep's name and availability — this is the 4-hour SLA in practice.
12. **A "Recent bulk deliveries" or "Featured clients" carousel** (logos, no metrics) on the home page — social proof for B2B without case-study infrastructure.
13. **No exit-intent popup.** A/B test a single intent-based prompt (e.g., on `/distributors` after 30s) only if tracking shows it's a net lift.
14. **404 page is a CTA** — "The page you wanted is gone. Request a quote and we'll send you the right link."
15. **All PDFs are gated** with a 3-field form (name, email, company) — captures remarketing pool.

---

## 7. What We Will NOT Do (and why)

| Don't do | Why |
|---|---|
| No live chat widget | Adds latency, increases bounce on mobile, raises GDPR/DPDP compliance scope, and there is no clear conversion lift for our traffic profile (under research budget). Replaced by WhatsApp Business + monitored inbox. |
| No e-commerce checkout | Out of scope for launch. Bulk requires negotiation, freight terms, and credit history. Building a checkout now would create a broken promise. |
| No careers page | Jobs post on LinkedIn / Indeed. A careers page with 0 listings makes a brand look thin. |
| No founder blog / "About the Founder" page | Time-of-team is going to sales enablement. A long-form story is a luxury MVP does not need. |
| No exit-intent popup | Hurts search rankings, signals desperation, and our top traffic is paid — they have already opted in. |
| No consumer D2C storefront | Wrong ICP at launch. A retail D2C should be a separate site (`shop.oatmagic.in`) if/when we go that way. |
| No "Schedule a call" Calendly widget | Adds a third channel we have not yet proven we need. WhatsApp + email cover the same intent. |
| No pricing calculator | Pricing is too tender-sensitive to expose even a range. We do not want buyers anchoring on a low number we cannot defend. |
| No multi-language toggle at launch | English (India) only. Hindi + Arabic follow once we have audit-worthy translations. |
| No dark patterns | No pre-checked consent boxes, no hidden unsubscribe, no "we will also sign you up for 4 partner newsletters." Compliance and trust are part of the brand. |

---

## Sources

- ADM contact form structure (WebFetch, 2026-08-20) — https://www.adm.com/contact-us
- Symrise contact form fields (WebFetch, 2026-08-20) — https://www.symrise.com/contact
- Minor Figures wholesale pattern (WebFetch, 2026-08-20) — https://minorfigures.com/pages/contact
- Tate & Lyle single-form multi-purpose enquiry (WebFetch, 2026-08-20) — https://www.tateandlyle.com/contact-us
- Pacific Foodservice redirect pattern (WebFetch, 2026-08-20) — https://www.pacificfoodservice.com/
- DuPont help-center as B2B hub pattern (WebFetch, 2026-08-20) — https://www.dupont.com/contact-us.html
