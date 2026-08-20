# OatMagic — SEO & Content Strategy (v1)

> **Phase 1 research doc.** No code. Recommendations are reasoned against B2B bulk-oat-milk positioning, Indian foodservice SERP reality, and Next.js 15/16 metadata tools. Search-volume estimates are qualitative ("high/medium/low") — validate against Ahrefs/SEMrush/Mangools/Google Keyword Planner before content calendar commit.

---

## 1. Business objective vs SEO objective

**Business objective:** Generate qualified B2B leads — wholesale / contract-manufacturing / private-label enquiries — from café chains, hospitality groups, HoReCa distributors, and QSR brand owners in India. Volume, contract value, retention are the principal KPIs.

**SEO objective:** Drive *attributable inbound* on decision-tier queries ("bulk oat milk supplier India", "oat milk private label", "oat milk manufacturer India") and *nurture authority* on awareness/consideration tiers so that when a buyer is ready, OatMagic is the obvious recall. SEO is a pipeline feeder, not a vanity channel.

**Why SEO is in service of lead-gen, not vice versa:**

1. **B2B buyers research before they contact.** Show up for the queries they actually type, not just brand-name queries.
2. **Commercial intent beats traffic.** "Oat milk wholesale price India" is worth orders of magnitude more than "is oat milk healthy".
3. **Authority compounds.** A café owner who reads a sharp spec sheet today may file an RFQ six months later. SEO is the only top-of-funnel channel whose outputs *appreciate*.
4. **CPL efficiency.** At India B2B-FMCG scale, organic CPL is routinely 5–10× lower than paid-search CPL once topical authority is established.

**Corollary:** content that does not ladder to a lead (CTA, form, WhatsApp, distributor enquiry) is editorial waste. Every published asset must have a conversion path.

---

## 2. Search intent mapping

Three buyer tiers map to the funnel: **café / QSR / hospitality operator** (consideration), **distributor / HoReCa channel partner** (decision), **brand owner / private-label buyer** (decision, long-cycle). Volume assessments are qualitative — pull exact numbers from keyword tools before committing.

### 2.1 Awareness intent
*Who: chefs, café owners "just looking", sustainability-curious operators.*

| # | Query | Vol. | Difficulty | Target page |
|---|---|---|---|---|
| 1 | oat milk benefits | High | Very hard (NYT, Healthline) | `/blog/oat-milk-benefits` |
| 2 | oat milk vs almond milk | Med | Hard | `/blog/oat-milk-vs-almond-milk` |
| 3 | oat milk vs soy milk | Med | Hard | `/blog/oat-milk-vs-soy-milk` |
| 4 | plant-based milk for café | Low–Med | Winnable | `/blog/plant-based-milk-for-cafes` |
| 5 | what is oat milk made of | Med | Hard | `/blog/what-is-oat-milk` |
| 6 | is oat milk sustainable | Med | Hard | `/blog/is-oat-milk-sustainable` |
| 7 | best milk for latte art | Low | Winnable | `/blog/best-milk-for-latte-art` |
| 8 | why is oat milk good for coffee | Low | Winnable | `/blog/why-oat-milk-for-coffee` |
| 9 | oat milk nutrition | Med | Hard | `/blog/oat-milk-nutrition` |

**Odds:** Awareness is dominated by publishers and incumbents. OatMagic's best move is *not* to chase positional #1 on these — use them as topical-cluster anchors feeding commercial-tier pages. Avoid thin awareness content that depends on ranking for "oat milk benefits" to succeed.

### 2.2 Consideration intent
*Who: café owner sourcing for next menu, barista comparing brands, hotel F&B manager.*

| # | Query | Vol. | Difficulty | Target page |
|---|---|---|---|---|
| 1 | oat milk wholesale | Med | Med–Hard | `/bulk` |
| 2 | bulk oat milk supplier | Med | Med | `/bulk` |
| 3 | oat milk for cafés | Med | Med | `/products/barista-series` |
| 4 | barista oat milk | Med–High | Hard (Oatly) | `/products/barista-series` |
| 5 | oat milk for coffee shops | Med | Med | `/products/barista-series` |
| 6 | best oat milk for coffee | Med | Hard | `/products/barista-series` + blog |
| 7 | oat milk bulk price | Low | Low–Med | `/bulk` |
| 8 | commercial oat milk | Low | Low | `/bulk` |
| 9 | HoReCa oat milk | Low | Low | `/bulk` |
| 10 | foodservice plant-based milk | Low | Low | `/bulk` |
| 11 | barista milk wholesale | Low | Low | `/products/barista-series` |
| 12 | oat milk UHT supplier | Low | Low | `/products/standard-uht` |

**Odds:** **Winnable** for `/bulk` and product pages if we publish differentiated content (spec sheets, FSSAI compliance, ingredient traceability). Less winnable for the head "barista oat milk" term — compete on long-tail commercial variants (HoReCa, foodservice, UHT, 1L tetra) where Oatly's content is shallow.

### 2.3 Decision / Lead intent
*Who: distributor, brand owner, hotel procurement, private-label buyer.*

| # | Query | Vol. | Difficulty | Target page |
|---|---|---|---|---|
| 1 | oat milk distributor India | Med | Med | `/distributors` |
| 2 | bulk oat milk supplier India | Med | Med | `/bulk` |
| 3 | oat milk manufacturer India | Med | Med | `/about` + `/manufacturing` |
| 4 | oat milk contract manufacturing | Low | Low | `/contract-manufacturing` |
| 5 | oat milk private label | Low–Med | Low | `/private-label` |
| 6 | private label oat milk manufacturer India | Low | Low | `/private-label` |
| 7 | white label oat milk India | Low | Low | `/private-label` |
| 8 | oat milk 3rd party manufacturing | Low | Low | `/contract-manufacturing` |
| 9 | bulk dairy alternative supplier | Low | Low | `/bulk` |
| 10 | oat milk for hotels | Low | Low | `/industries/hospitality` |
| 11 | oat milk for restaurants | Low | Low | `/industries/restaurants` |
| 12 | oat milk franchise supplier | Low | Low | `/industries/franchise` |

**Odds:** **Highly winnable.** The decision tier in India is content-thin. Most established Indian oat milk brands are D2C retail and lack proper B2B pages. This is where lead-gen ROI is highest.

---

## 3. Page-level SEO targeting

| Page | Primary KW | Intent | H1 | Meta title (≤60) | Meta description (≤155) | Schema |
|---|---|---|---|---|---|---|
| `/` | oat milk manufacturer India | Mixed | Bulk oat milk, made for India's cafés, hotels, and brands | OatMagic — Bulk Oat Milk Supplier & Manufacturer in India | Bulk oat milk for cafés, hotels, distributors, and private-label brands across India. Barista-grade, FSSAI-compliant. | `Organization`, `WebSite` w/ `SearchAction` |
| `/bulk` | bulk oat milk supplier India | Decision | Bulk oat milk supply for cafés, hotels, and distributors | Bulk Oat Milk Supplier India — Wholesale Pricing \| OatMagic | Order bulk oat milk from a single Indian supplier. UHT, barista, foodservice. Pan-India logistics, FSSAI certified. | `Product`, `FAQPage`, `BreadcrumbList` |
| `/products` | oat milk products | Consideration | Oat milk products for every foodservice use case | Oat Milk Products — Barista, UHT, Foodservice \| OatMagic | Three product lines. One plant. Barista-grade, UHT shelf-stable, and foodservice bulk pack. | `BreadcrumbList`, `ItemList` |
| `/products/barista-series` | barista oat milk | Consideration + Decision | Barista Series — Oat milk built for espresso machines | Barista Oat Milk for Coffee Shops \| OatMagic | Formulated for steaming, stretching, and latte art. Protein-stabilized, no separation. Bulk and case sizes. | `Product` (Offer, AggregateRating), `FAQPage`, `BreadcrumbList` |
| `/products/standard-uht` | oat milk UHT | Consideration | Standard UHT — Shelf-stable oat milk, ambient or chilled | UHT Oat Milk (Shelf-Stable) \| OatMagic | Long ambient shelf life. 1L Tetra Pak. Perfect for hotels, room service, retail pilots. | `Product`, `BreadcrumbList` |
| `/products/foodservice-bulk-pack` | foodservice oat milk | Decision | Foodservice Bulk Pack — 5L & 10L formats for high-volume kitchens | Foodservice Oat Milk Bulk Pack (5L / 10L) \| OatMagic | Bulk-pack formats for hotels, banquets, and central kitchens. High-volume pricing. | `Product`, `BreadcrumbList` |
| `/about` | oat milk manufacturer India | Trust | An Indian plant making oat milk at scale | About OatMagic — Indian Oat Milk Manufacturer | Our team, our facility, and the standards we hold: FSSAI, FSSC 22000, traceability. | `Organization`, `AboutPage`, `Person` |
| `/sustainability` | sustainable oat milk | Trust + Consideration | Built lighter. Built to last. | Sustainability at OatMagic — Sourcing, Packaging, Transport | Where our oats come from, how we ship, and what we are doing about packaging. Honest numbers. | `Article`, `BreadcrumbList` |
| `/contact` | oat milk supplier contact | Decision | Talk to our B2B team | Contact OatMagic — B2B Sales, Distribution, Media | Email, phone, WhatsApp, and a fast-track form for procurement, distribution, and private-label enquiries. | `Organization` (ContactPoint), `BreadcrumbList` |
| `/quote` | oat milk wholesale quote | Lead (conversion) | Request a bulk oat milk quote | Get a Bulk Oat Milk Quote \| OatMagic | Tell us your volume, format, and city. We reply within one business day with pricing, MOQ, and shipping. | `FAQPage`, `BreadcrumbList` |
| `/samples` | oat milk sample India | Lead (conversion) | Try OatMagic before you buy | Order a Sample Pack — Oat Milk for Cafés & Hotels \| OatMagic | Sample pack delivered to your kitchen. Test against your espresso machine and your menu. | `FAQPage`, `BreadcrumbList` |
| `/faq` | oat milk wholesale FAQ | Decision (objection) | Wholesale oat milk — frequently asked questions | Oat Milk Wholesale FAQ — MOQ, Pricing, Shipping \| OatMagic | MOQ, pricing, shelf life, FSSAI compliance, shipping, and private-label questions answered. | `FAQPage`, `BreadcrumbList` |

**Internal linking rules:** every page links to its commercial-tier parent (e.g., product → /bulk → /quote). Footer links to /contact, /quote, /bulk on every page. No orphan pages.

**Additional v1 pages:** `/private-label`, `/contract-manufacturing`, `/distributors`, `/manufacturing`, `/industries/hospitality`, `/industries/restaurants`, `/industries/franchise`, `/blog`.

---

## 4. Local SEO stance

### 4.1 Single-region, multi-region, or international?
**Single-region India at v1. Design for multi-region expansion.**

- India B2B SERP is the winnable battle — international SERPs are dominated by Oatly, Califia, Minor Figures.
- B2B logistics and FSSAI compliance are country-bound.
- IA must accommodate `/in/`, `/uk/`, etc. from day 1 so we don't migrate later, but content, GBP, and structured data ship India-only.

### 4.2 Google Business Profile
**Yes at v1.** Single GBP for the HQ / manufacturing facility — the strongest local entity signal.

- **Category:** "Food manufacturer" or "Beverage manufacturer" (primary), with "Wholesale food store" secondary.
- **Assets:** facility photos, plant, team, loading dock; service areas; hours; B2B-focused description.
- **Do not** create GBPs per warehouse — duplicates dilute authority.

### 4.3 Local landing pages at v1
**No city pages at v1.** India's B2B foodservice is metro-level (Mumbai, Bengaluru, Delhi NCR, Hyderabad, Chennai, Pune). City pages for an unproven brand produce thin content and broken entity models. Reassess at 6 months if organic leads skew by city.

### 4.4 India DPDP considerations
**DPDPA 2023 is binding** for any contact form, quote form, sample request, distributor enquiry, or analytics data.

1. **Consent-first forms.** DPDPA-compliant consent checkbox (separate from terms). Pre-checked checkboxes are not consent.
2. **Purpose limitation.** State only the purpose: "We will use this to respond to your wholesale enquiry."
3. **Notice at collection.** `/privacy` page lists data collected, purpose, retention, grievance contact, Data Principal Rights summary.
4. **Data Principal Rights.** Workflow for access, correction, erasure, grievance. Named grievance officer + email.
5. **WhatsApp.** Each WhatsApp deep-link paired with disclosure. Use WhatsApp Business with explicit opt-in.
6. **Analytics.** No PII to GA4. Use Vercel Web Analytics. No fingerprinting, no IP collection.
7. **Cookie consent.** No third-party cookies at v1; if added later, block non-essential by default.
8. **Data retention.** Cap form-submission retention at 24 months; purge flow.
9. **Cross-border transfer.** If any vendor (CRM, email, form-saver) is outside India, document the safeguard and disclose.

---

## 5. Content strategy

### 5.1 Blog at v1?
**Yes — with a tight, commercialised topic set.**

B2B buyers research before contacting. Topical authority is credibility. Internal linking leverage. But a thin awareness blog is a trap; the initial 12 posts must all ladder to a commercial page.

### 5.2 Initial 12 topics

| # | Topic | Target cluster | Lead-back page |
|---|---|---|---|
| 1 | Oat milk vs almond milk for cafés | oat milk vs almond milk | /products/barista-series |
| 2 | How to choose oat milk for latte art | best milk for latte art | /products/barista-series |
| 3 | Barista oat milk spec sheet | barista oat milk spec | /products/barista-series + /bulk |
| 4 | UHT oat milk vs refrigerated buyer's guide | UHT oat milk shelf life | /products/standard-uht |
| 5 | Setting up oat milk on a café menu | how to add oat milk to café menu | /products/barista-series + /quote |
| 6 | How to scale oat milk across a hotel chain | oat milk for hotels | /products/foodservice-bulk-pack + /industries/hospitality |
| 7 | Private label oat milk: a brand owner's checklist | private label oat milk | /private-label |
| 8 | Contract manufacturing: questions to ask | oat milk contract manufacturing | /contract-manufacturing |
| 9 | Plant-based milk for Indian QSRs | plant-based milk QSR | /industries/restaurants |
| 10 | The sustainability case for oat milk | is oat milk sustainable | /sustainability |
| 11 | Oat milk ingredients, allergens, and labelling | oat milk ingredients, FSSAI labelling | /about + /faq |
| 12 | Oat milk wholesale pricing: what to expect | oat milk wholesale price | /bulk + /quote |

### 5.3 Editorial cadence
**2 posts/week for the first 12 weeks, then 1/week.** Why 2/week: 24 posts in 12 weeks builds topical authority fast. Daily dilutes quality; weekly sustained is enough after launch.

### 5.4 Author / E-E-A-T strategy
- **Named authors.** CEO / Head of Coffee / VP Manufacturing as byline. A barista-alliances-trained exec outranks anonymous authors.
- **Author bio block** (photo, role, credentials, LinkedIn).
- **Person schema** for each author.
- **Editorial standards page** describing SME → legal → marketing pipeline and review cadence.

### 5.5 SME-first, marketing-polish second
- **SME writes the draft.** Plant manager writes the manufacturing post. Head of Coffee writes the barista post.
- **Marketing polishes for SEO** — schema, headings, links, meta. Does not rewrite substance.
- **Why:** marketing-led content fails E-E-A-T. Generic AI ghostwriters without Indian foodservice context fail authenticity.

### 5.6 Repurposing plan
- **LinkedIn:** blog → 1 post (≤200 words) + 1 carousel. 2×/week.
- **Instagram:** 1 reel (30–60s) per blog. ≥3 reels/week.
- **YouTube:** quarterly long-form (8–12 min). Plant tour, barista test shootout, sustainability deep-dive. Embedded in blog posts.
- Single editorial strategy fanned out, not separate social strategies.

---

## 6. Technical SEO at v1

### 6.1 Sitemap: `app/sitemap.ts` vs `next-sitemap`
**Use `app/sitemap.ts`.** Next.js 15+ has a first-class file convention returning `MetadataRoute.Sitemap`. `next-sitemap` is a pages-router workaround. Use `generateSitemaps` for chunking when product count > 1,000. ([Next.js docs](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap))

### 6.2 robots.txt
**Use `app/robots.ts`.** Allow all user-agents; disallow `/api/`, `/private/`, `/admin/`; pin `Sitemap:` URL. Do not blanket-block AI bots. ([Next.js docs](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots))

### 6.3 Structured data scope
**Ship at v1:** `Organization`, `WebSite` (with `SearchAction`), `BreadcrumbList`, `Product` (with `Offer`, `AggregateRating`), `FAQPage`.
**Defer:** `Article` (until author Person schema is live), `LocalBusiness` (until GBP integration), `HowTo` (not core).

Per Google, no required properties — only recommended. Validate every page through Rich Results Test. ([Google docs](https://developers.google.com/search/docs/appearance/structured-data/organization))

### 6.4 hreflang
**No hreflang at v1.** Single-region India (English only). Add when we have a second market or language.

### 6.5 Canonical
Self-referencing canonical on every public page. Single trailing-slash policy (Next.js default: no slash). Lowercase URLs.

### 6.6 Redirects
Set up at v1 even if empty. Use `next.config.js` `redirects()` for static; middleware for dynamic. No chained redirects. 301 for permanent moves. Log every redirect.

### 6.7 Mobile-first indexing
Assume mobile-first from day 1. Responsive layout, not m-dot. Same URL, same HTML. Viewport meta set by Next.js default. Mobile budget: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at 75th percentile on 4G/Moto G4. ([web.dev](https://web.dev/articles/lcp), [Vercel Speed Insights](https://vercel.com/docs/speed-insights))

---

## 7. On-page content rules

- **Headings:** single H1 per page; H2 → H3 hierarchy; no skipped levels.
- **Internal links:** 3–8 per 1,000 words; descriptive anchors; no orphan pages; hub-and-spoke for product pages.
- **Image alt-text:** describe *in context*, not just the image. Decorative images get `alt=""`. `oatmagic-barista-1l-tetra.jpg`, not `IMG_001.jpg`. Use Next.js `<Image>`.
- **Anchor text:** descriptive, not naked URL. No `nofollow` by default. Avoid link-farms.
- **Entities over keywords.** "Barista-grade oat milk formulated for espresso machines, 3.5% protein, beta-glucan stabilizers" beats "buy barista oat milk wholesale India online discount". Synonyms and related terms reward topical breadth.

---

## 8. Off-page / authority building (first 90 days)

| Channel | Action | KPI |
|---|---|---|
| Trade press | Press release to FoodNavigator-Asia, BeverageDaily, Indian Food Industry, FnB News India, Restaurant India. Plant-tour story. | ≥2 industry pickups |
| HoReCa media | "Best dairy alternatives in India" listicles. Provide samples + spec sheets. | ≥3 listicle inclusions |
| Certifications | FSSAI, FSSC 22000, ISO 22000 in footer + About page, linked to certifying body. | All linked |
| Hospitality listings | JustDial, IndiaMART, TradeIndia, ExportersIndia — claim profiles. | 5 active listings |
| Barista partnerships | 2–3 named cafés in Mumbai / Bengaluru for case studies. | 2 case studies live |
| Organic social | LinkedIn (CEO + Head of Coffee) ≥3 posts/week; Instagram ≥3 reels/week; YouTube 1 long-form/quarter. | Engagement rate tracked |
| Wikipedia / Wikidata | Decision at 90 days (only if notable + coverage + certs). | TBD |
| Guest posts | 1–2/month on B2B trade sites. No paid links. | 3 guest posts in 90 days |
| Industry directories | Distributor directories, India Food Association, Indian Dairy Association. | 5 directory listings |

**Do not do at v1:** paid link buying, PBN networks, mass guest-posting on unrelated sites, press-release syndication.

---

## 9. Measurement

| KPI | Source | Target at 90 days |
|---|---|---|
| Indexed pages | Google Search Console | 100% of public pages indexed |
| Organic impressions | GSC | +20% MoM after initial index |
| Organic clicks | GSC | ≥5% CTR on commercial-tier terms |
| Avg. position (commercial cluster) | GSC / Ahrefs | Top 10 for ≥3 commercial queries |
| Leads from organic | Form backend + UTM | 1–5/quarter at v1, scaling |
| Core Web Vitals (mobile 75th %) | Vercel Speed Insights + CrUX | LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 |
| Backlinks (referring domains) | Ahrefs | ≥10 referring domains in 90 days |
| Brand-search volume | GSC | +30% in 90 days |

**Attribution:** UTM-tag every CTA link from content to /quote or /samples. No lead is "organic" without UTM trace.

---

## 10. Decision Log

| # | Decision | Recommendation | Alternative | Rejected because |
|---|---|---|---|---|
| 1 | Blog at v1? | Yes, tight topic set | No blog | Loses topical authority; misses long-tail commercial intent |
| 2 | Local landing pages at v1? | No | City pages for top metros | Unproven city distribution; thin pages hurt authority |
| 3 | hreflang at v1? | No | English + Hindi | Hindi is not the buyer language for B2B SERP |
| 4 | Structured data scope at v1? | Tight scope (Organization, WebSite, Breadcrumb, Product, FAQ) | Every type | More types = more validation surface = more room for error |
| 5 | Google Business Profile at v1? | Yes, single factory GBP | No GBP | B2B procurement still uses Maps; GBP is the strongest local entity signal |
| 6 | Content quality bar? | SME-led, marketing polish | Marketing-led with SME review | Loses E-E-A-T; reads promotional |
| 7 | Single-region or multi-region? | Single-region India | India + UK simultaneously | Split authority; double operational cost |
| 8 | `next-sitemap` vs `app/sitemap.ts`? | `app/sitemap.ts` | `next-sitemap` | Framework-native; no extra dependency |
| 9 | DPDPA compliance at v1? | Built into v1 forms | Add later | The Act is enforceable; retrofit is harder |
| 10 | Self-referencing canonicals? | Yes, every public page | No canonicals | Cheap insurance; one missing canonical halves a page's ranking signal |

---

## Sources

- [Next.js — sitemap](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap)
- [Next.js — robots](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots)
- [Next.js — Metadata](https://nextjs.org/docs/app/getting-started/metadata-and-og-images)
- [Google — Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization)
- [Google — Image sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps)
- [web.dev — LCP](https://web.dev/articles/lcp)
- [Vercel — Speed Insights](https://vercel.com/docs/speed-insights)
- [Vercel — Web Analytics](https://vercel.com/docs/analytics)
- [MeitY — DPDPA 2023](https://www.meity.gov.in/content/digital-personal-data-protection-act-2023)
- [W3C — WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/)
- [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/)
- [Sentry — Next.js](https://docs.sentry.io/platforms/javascript/guides/nextjs/)
- [Playwright — Intro](https://playwright.dev/docs/intro)
- [Vitest — Why](https://vitest.dev/guide/why)
- [Semrush — SEO best practices](https://www.semrush.com/blog/seo-best-practices/)
