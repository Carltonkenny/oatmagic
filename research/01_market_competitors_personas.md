# OatMagic — Market, Competitor & Audience Research

**Date:** 2026-08-20
**Phase:** 1 of N — Research only. No code, no scaffolding. Evidence over opinion.
**Scope:** Consumer-facing oat-milk brands (12 audited), B2B / wholesale / co-manufacturing landscape (~8 audited or mapped), 6 B2B personas, 3 user journeys, 10 differentiation opportunities.
**Method:** Live WebFetch on every audited URL plus targeted WebSearch queries. Where a page 404'd or was JS-gated, the gap is explicitly flagged. No competitor detail is invented — if the public web doesn't show it, we say so.

---

## Executive Summary

- **Oatly sets the brand and sustainability ceiling; Califia Farms sets the B2B ceiling.** Oatly publishes specific, dated, third-party-reviewed sustainability numbers and treats the site like a magazine. Califia has a dedicated away-from-home dispenser programme with a real request-a-dispenser form path. No audited brand combines both.
- **A separate, named B2B sub-brand is rare and defensible.** Chobani's "Away From Home" (chobani.com/away-from-home) is the only clean, active B2B URL in the consumer-oat set. Pacific Foods runs a separate foodservice microsite with its own trademarked "Barista Series™" line and dedicated social channels — the most professional B2B setup in this audit. Alpro's `/en/professional` returned 404 on 2026-08-20, suggesting the sub-brand is in decay.
- **Wholesale is a footnote, not a destination, on most audited sites.** Minor Figures hides "Wholesale" in the footer. Oatly's Barista Edition is buried inside the product catalogue. Mooala half-commits with a PDF form + email + phone. The clear opening: elevate B2B to top-nav with its own URL.
- **Trust signals beat product storytelling for B2B.** Silk's B Corp + Non-GMO + Public Benefit Corp + ISO-reviewed LCA stack is the best in the audit. Planet Oat's single-paragraph "free from dairy, peanuts, soy, gluten" is the fastest B2B conversation opener. Califia and Oatly's vague pillars lose to specific numbers.
- **Downloadable PDF spec sheets are a category-wide gap.** None of the audited barista / professional lines (Elmhurst, Pacific, Mooala) prominently publishes ungated spec sheets with nutrition, allergen, barista performance, case-pack dimensions, and shelf life. Mooala's only PDF is a retailer-request intake form, not a spec sheet. This is the single highest-leverage content asset OatMagic can ship on day one.
- **Foodservice distributors are procurement-strong but oat-blind at SKU level.** Bidfood, Gordon Food Service, US Foods, and Martin-Brower each have 10,000+ SKUs and segment-specific landing pages, but oat milk is one commodity line among many. Verified oat-milk SKU cards could not be pulled from Bidfood, GFS, or US Foods during the audit (URLs 404'd or 403'd).
- **The B2B supply chain runs on phone calls and trade-show referrals.** Co-manufacturers and bulk ingredient suppliers (Morning Foods, Tetra Pak, Tree Top Foodservice) are dated B2B sites with weak IA, no MOQ visibility, and rarely more than a phone number and email. OatMagic can own the "transparent B2B oat-milk supplier" position by surfacing specs, MOQ, lead times, packaging formats, and certifications on the homepage.
- **Bulk buyer discovery is split across four channels:** Google search ("oat milk private label" + region), trade shows (Gulfood, PLMA Amsterdam, Speciality & Fine Food Fair London), distributor preferred-supplier lists (Bidfood, Sysco, US Foods, GFS), and barista communities (Barista Hustle, UK Barista Championship sponsors, Coffee Guild networks).

---

## Methodology

- **Audit method.** Live WebFetch on each competitor's homepage plus at least one product, B2B, or about page. Where a dedicated B2B sub-page existed (Califia /dispensers, Chobani /away-from-home, Elmhurst wholesale subdomain, Pacific foodservice microsite, Minor Figures /pages/wholesale-enquiries), that was fetched explicitly.
- **WebSearch limitations.** Search results were sparse or empty for several queries during the B2B-bulk audit; conclusions there lean more on direct URL evidence than on query synthesis.
- **Framework / mobile / motion signals.** These are limited to what static WebFetch can extract. Heavy JS-rendered pages returned content sparsely. Where we say "could not verify at time of research," the gap is a real-world audit limitation, not a guess.
- **Honesty rule.** Anything not directly evidenced on the public site is either omitted or labelled "could not verify at time of research" / "industry-standard knowledge." MOQ figures, packaging formats, lead times, and certification prevalence in the B2B synthesis are flagged as the latter.
- **Date.** Audit run 2026-08-20. Where ©2026 dates appeared in footers (Califia), the site is considered current as of audit date.

---

## Section A — Competitor Audit

### A.1 Comparison matrix

| # | Brand | B2B visibility | Best at | Worst at | Verdict for OatMagic |
|---|---|---|---|---|---|
| 1 | Oatly | Partial (Barista Edition SKU, no dedicated foodservice page reachable) | Editorial brand, sustainability storytelling | No clear B2B destination, magazine UX hurts conversion | Borrow the content engine; fix the IA |
| 2 | Minor Figures | Partial (wholesale in footer) | Brand-world playfulness, subscribe mechanics | Wholesale hidden in footer; opaque enquiry form | Borrow the world-building; elevate B2B to top nav |
| 3 | Califia Farms | Yes — dedicated `/dispensers` away-from-home page | B2B entry clarity, compact nav, one-machine multi-milk pitch | Vague sustainability pillars, weak certification stack | Closest B2B architecture reference |
| 4 | Alpro | Decayed ( `/en/professional` 404 ) | Heritage, B Corp, 35+ country reach | Country-selector homepage antipattern; B2B hidden or deprecated | Concept of `/professional` is sound; execution is the lesson |
| 5 | Chobani | Yes — dedicated `/away-from-home` | B2B naming discipline ("Away From Home"), compliance stack | B2B link buried in footer; oat not hero on homepage | Best B2B naming pattern in the audit |
| 6 | Planet Oat | No | Allergen-free single-paragraph claim | Zero B2B surface; cartoon tonal copy undercuts B2B credibility | Lead with free-from claims; keep voice adult |
| 7 | Silk | No (publicly) | Trust badge wall (B Corp, Non-GMO, PBC, ISO LCA), quantified sustainability | No public B2B; "Shop Now" loops to retailer | Trust badges + quantified carbon number are the model |
| 8 | Elmhurst 1925 | Yes — `wholesale.elmhurst1925.com` portal | Separate wholesale subdomain, "championship barista" endorsement | Barista line cased as retail SKU; "Us vs Them" reads defensive | Wholesale subdomain = minimum B2B bar |
| 9 | Good Karma | No | Dense trust signal row (8 certifications); allergen-friendly niche | Zero B2B entry | A scannable certification strip is high-trust-per-pixel |
| 10 | Mooala | Partial — wholesale collection + PDF form + email | Real barista line (4 SKUs), downloadable retailer-request PDF | No portal; in-store wholesale collection pollutes DTC analytics | PDF intake form = simplest possible B2B pattern |
| 11 | Pacific Foods | Yes — separate foodservice microsite | Barista Series™ trademark + dedicated social + named-barista testimonial | Consumer homepage is soup-recipe-heavy, oat story gets lost | Trademarked sub-brand + named-barista testimonials = B2B gold |
| 12 | Forager Project | No (and not an oat brand) | Quantified impact stats, family-owned origin | 11+ competing CTAs on homepage; zero B2B | Sustainability stats travel across DTC and B2B |

#### B2B sub-brand URLs that resolve on 2026-08-20
| Brand | URL | Pattern |
|---|---|---|
| Califia Farms | `califiafarms.com/dispensers` | Same-domain sub-path |
| Chobani | `chobani.com/away-from-home` | Same-domain sub-path |
| Pacific Foods | `pacificfoodservice.com` | Separate microsite |
| Elmhurst 1925 | `wholesale.elmhurst1925.com` | Subdomain |
| Mooala | `mooala.com/collections/wholesale` | Same-domain collection (consumer-same IA) |
| Minor Figures | `minorfigures.com/pages/wholesale-enquiries` | Same-domain page |

---

### A.2 Direct / consumer oat-milk brands — detailed audit

#### 1. Oatly — https://oatly.com
- **Audited:** 2026-08-20. Homepage, /products, /en-gb/products, /en-us/sustainability.
- **Positioning.** "The Original Oat Drink Company" / "Wow no cow!" — Oatly frames itself as the category originator and a "climate solutions company," not just a beverage brand.
- **B2B / bulk visibility:** Partial. A "Barista Edition" SKU family exists across the catalogue (regular, organic, flavoured: coconut/caramel/vanilla, plus chilled variants and a Cold Foam Barista), but no single destination page for B2B buyers. Attempts to reach `/foodservice`, `/uk/foodservice`, `/en-us/professionals`, and `/uk/products/oat-drink/barista-edition` all returned 404 on audit date. Barista Edition is a product line, not a programme.
- **Homepage structure.** Magazine-style: brand strap ("the Original Oat Drink Company") → Look Book editorial drops (Vol. 3, A/W 25, S/S 25, Future of Taste) → collaboration news (Oatly × AVAVAV, Oatly × Nespresso, Pee for the Planet, F.A.R.M. Canada, EF Pro Bikers) → sustainability block → product grid (oat drinks, chilled, oatgurt, ice cream, soft serve, spreads, cold foam, cooking cream) → footer with Modern Slavery Statement.
- **Navigation IA.** Products, Tastebuds, News, Sustainability, Health, FAQ, Careers, Investors, Contact, Legal, Privacy Policy.
- **Primary CTAs.** Content-led — read this look book / collaboration / news story. No single dominant "buy now" or "request a quote" button on the homepage.
- **Conversion plumbing.** No request-a-quote, sample request, distributor signup, WhatsApp, or phone visible. Investor relations and Careers live off-domain.
- **Trust signals.** Sustainability page cites specific 2025 numbers: ~285,896 t CO₂e avoided, 1.7B L water withdrawn, 2.9 L/L finished-goods water, 82,600 t oat-fibre repurposed, 7.8% regenerative oat sourcing. LCA critically reviewed by Blonk Consultants. Contributed to ISO 8700:2025 plant-based standard. Uses WRI Aqueduct Water Risk Atlas. Could not verify Non-GMO / Kosher badges on homepage.
- **Visual & motion.** Oversized serif editorial typography, off-white + Oatly tan palette with black text. Fashion-magazine art direction applied to a grocery brand. Animation not directly observable via static fetch.
- **Mobile.** Not directly verifiable. 8+ top-level nav items + 4 dropdowns imply a hamburger is mandatory on small viewports.
- **Technical.** Multi-region (`/en-gb/`, `/en-us/`, `/uk/`, `/se/`). Footer "Modern Slavery Statement" signals UK/EU compliance posture. Heavy editorial CMS — likely not pure Shopify on the homepage; products page is probably Shopify.
- **Does EXCEPTIONALLY well.** (1) Sustainability storytelling is world-class — specific, dated, third-party-reviewed, with target years (2030, 2040, 2050) and progress %. (2) Editorial content engine (Look Books, Nespresso / AVAVAV / EF Pro Bikers collabs) treats the brand like a magazine, building cultural capital.
- **Does POORLY.** (1) No discoverable dedicated B2B / wholesale entry point — a barista or café operator has to hunt. (2) Homepage has no obvious transactional CTA — magazine feel hurts conversion.
- **OatMagic should LEARN.** (1) Editorial / content-led cadence (collaborations, look books, magazine typography) is a pattern that works at any scale. (2) Sustainability numbers with targets and years beat vague pillars.
- **OatMagic should NOT copy.** (1) No clear B2B path. (2) Magazine homepage with no primary CTA.

#### 2. Minor Figures — https://minorfigures.com
- **Audited:** 2026-08-20. Homepage, /pages/wholesale-enquiries.
- **Positioning.** Specialty-coffee-adjacent, anti-dairy, lifestyle. "DAIRY DISLOYALTY" is a movement; "BARISTA OAT" is a hero product line. A "barista-first oat company," not a milk company.
- **B2B / bulk visibility:** Partial. Dedicated wholesale enquiry page at `/pages/wholesale-enquiries` (linked from footer). Form fields and eligibility not extractable via static WebFetch — likely JS-rendered or Shopify-form gated. Barista Oat positioning is everywhere in IA, so B2B posture is unmistakable.
- **Homepage structure.** Top promo bar ("FREE XL BAG ON YOUR FIRST SUBSCRIPTION ORDER") → header nav (SHOP, PRODUCT MINORVERSE, MFFM radio, PLAY, SOURCE FILES, DAIRY DISLOYALTY) → hero six-pack oat milk SKUs with subscribe pricing → MFFM radio tile (animated GIF) → "Lenny Game" interactive mini-game → "High on Acids" tasting trip → merch section → regional sites (UK/US/AU/JP) → footer.
- **Navigation IA.** SHOP (mega), PRODUCT MINORVERSE, MFFM, PLAY, SOURCE FILES, DAIRY DISLOYALTY + Account / Cart.
- **Primary CTAs.** SHOP NOW per product, TUNE IN (radio), BORED AT WORK? (Lenny Game), TASTE TRIP, SHOP MERCH. Subscribe & Save 10% surfaced on every product tile.
- **Conversion plumbing.** Cart, Subscribe & Save (10%), promo banner for first-order, wholesale link in footer. No sample request or RFQ on the consumer homepage.
- **Trust signals.** Subscribe & Save (commitment = confidence); "Regenerative Oat" and "Organic Oat" SKUs as sustainability proxies. Press logos, B-Corp, certifications not directly extractable from homepage — could not verify at time of research.
- **Visual & motion.** Dark-mode-leaning visual identity, clean sans-serif, lots of whitespace. At least one animated GIF (MFFM tile). Multi-property brand world (MFFM radio at minorfigures.fm, Atomised credits page) suggests a parent or co-marketing network.
- **Mobile.** Promo banner is sticky-friendly by design. Could not verify rest.
- **Technical.** Shopify (subscribe & save, cart, account, multi-region UK/US/AU/JP). Page-weight guess: medium-light.
- **Does EXCEPTIONALLY well.** (1) Brand-world building — radio station, games, merch, dairy disloyalty movement. Most distinctive brand voice in the audit. (2) Subscribe & Save mechanics anchored LTV.
- **Does POORLY.** (1) Wholesale page is opaque — form / eligibility / response time hidden until navigation. (2) B2B is a footer link, not a top-nav destination.
- **OatMagic should LEARN.** (1) Build a brand world (radio / community / merch / movement). (2) Subscribe & Save + first-order promo as primary conversion driver.
- **OatMagic should NOT copy.** (1) Wholesale in footer. (2) Multi-property brand universe (MFFM, Atomised, Source Files) — too much surface area for a B2B-first launch.

#### 3. Califia Farms — https://califiafarms.com
- **Audited:** 2026-08-20. Homepage, /about-us, /dispensers.
- **Positioning.** "Simple Never Tasted So Bananas" (current campaign) — premium plant-based brand with barista heritage ("Barista Blends" SKU family). Founded 2010 by Greg Steltenpohl; named after the mythical Queen Califia.
- **B2B / bulk visibility:** Yes — dedicated. `califiafarms.com/dispensers` ("Away From Home Dispensing") promotes a dispenser programme with oat + pea + soy from one machine, "REQUEST A DISPENSER" routing to `/dispenser-resources/`, and three "LEARN MORE" CTAs to `/dispenser-offerings/`. "DIY CAFE" is also a B2B-coded nav item.
- **Homepage structure.** Nav → hero ("Simple Never Tasted So Bananas" + "EXPLORE COFFEE" / "EXPLORE CREAMER") → product pillars (Plant Milks, Creamers, Barista Blends, Creamy Refreshers, Coffees & Teas, Kitchen Companions) → Soymilk launch callout → mid-page band → newsletter footer.
- **Navigation IA.** Products · Recipes · About · Where to Buy · DIY Cafe (compact, 5 items).
- **Primary CTAs.** EXPLORE COFFEE, EXPLORE CREAMER, Where to Buy locator, newsletter.
- **Conversion plumbing.** Where to Buy locator (retail), DIY Cafe hub (B2B), Dispensers sub-program with Request form path, newsletter. Phone / WhatsApp / live chat not extractable.
- **Trust signals.** Founder story + named origin (Queen Califia) is the implicit trust narrative. Sustainability pillars ("Resilient Agriculture / Circular Economy / Climate Solutions / Positive Force for People") are present on `/about-us` but lack specific dated numbers. Could not verify B-Corp / USDA Organic / Non-GMO / Fair Trade / Kosher badges on the about page.
- **Visual & motion.** Botanical / California-lifestyle aesthetic, script logo, soft creams + greens, plant-forward photography. Premium-but-approachable typography (script + clean sans pairing). Animation not directly extractable.
- **Mobile.** Compact 5-item top nav is mobile-friendly.
- **Technical.** Shopify-style B2C stack. B2B lives at `/dispensers` and `/dispenser-resources/` — split consumer / away-from-home.
- **Does EXCEPTIONALLY well.** (1) Dedicated away-from-home / dispenser programme with clear B2B entry and request form path; "one machine, three milks" pitch solves operator SKU fatigue. (2) Compact, focused nav — Products / Recipes / About / Where to Buy / DIY Cafe.
- **Does POORLY.** (1) Sustainability story vague on the consumer homepage — pillars without specific dated numbers. (2) Trust signals weak — no certification badges extractable.
- **OatMagic should LEARN.** (1) Build a dedicated B2B dispenser / away-from-home page with one URL, one CTA, one form. (2) Compact 5-item nav beats Oatly's 8+ item nav.
- **OatMagic should NOT copy.** (1) Vague sustainability pillars without numbers. (2) Founder-story-only trust signals — OatMagic needs ≥2 certifications / partner logos on the homepage.

#### 4. Alpro — https://alpro.com
- **Audited:** 2026-08-20. `alpro.com` (country selector only), `/en/professional` (404), `/uk`, `/uk/about-alpro`, `/uk/our-mission` (404).
- **Positioning.** "Plant-based expert brand inside the Danone portfolio, sold in 35+ countries across APAC, Europe, and MEA."
- **B2B / bulk visibility:** Partial (and decaying). `/en/professional` returns 404 on audit date — either deprecated, gated behind login, or moved to a region-specific path. The "Pro" range (almond-for-pro, oat-for-pro, soya-for-pro) historically targeted baristas but the digital surface is currently inaccessible. UK consumer site only surfaces B2C; no public foodservice, barista, or wholesale portal reachable.
- **Homepage structure (`alpro.com`).** Logo + country selector CTA → modal window with regional groupings (APAC, Europe, MEA) → flag icons + country links with language variants.
- **Navigation IA (UK consumer).** Recipes · Products · About us · Articles; footer: Products, About Alpro, More to explore, Need help, Follow us, Careers (Danone), FAQ, Contact.
- **Primary CTAs.** Choose your country, View all recipes, Discover our products.
- **Conversion plumbing.** Country/language picker (ingress funnel). Recipe-driven discovery. No e-commerce, no sample request, no locator. FAQ + Contact form.
- **Trust signals.** B Corp (footer), Danone Ethics Line, Modern Slavery Statement, Tax Strategy, Privacy Statement, "40 Years of Plant-Based Food" heritage claim.
- **Visual & motion.** Country selector renders as clean modal overlay with grouped regions. Danone corporate visual system (sans-serif, neutral palette, oat/soya photographic accents). No aggressive motion.
- **Mobile.** Country selector is responsive.
- **Technical.** Danone corporate CMS (asset domain `danonecs` evident in image URLs). Aggressive 404 — likely a recent redesign.
- **Does EXCEPTIONALLY well.** Heritage and trust architecture (B Corp, Danone, 40 years, ethics line) — credible at scale. International reach (35+ countries) is a serious distribution footprint.
- **Does POORLY.** Public B2B / professional sub-brand is deprecated or hidden — a signal Alpro has retreated from actively marketing B2B on the open web. No B2B-typified conversion plumbing.
- **OatMagic should LEARN.** A separate B2B sub-brand with its own URL (`oatmagic.com/professional`) is industry-standard and defensible. Heritage + B Corp + parent-company trust signals are non-negotiable.
- **OatMagic should NOT copy.** Country-selector-as-homepage antipattern. Hiding B2B behind 404 if you're still selling B2B.

#### 5. Chobani — https://chobani.com
- **Audited:** 2026-08-20. Homepage, `/away-from-home`, `/products/oatmilk`, `/foodservice` (404), `/oat` (404).
- **Positioning.** "Food-first dairy brand with a public-benefit mission, expanding into oat milk and operating a dedicated Away From Home foodservice channel."
- **B2B / bulk visibility:** Yes. "Away From Home" is a top-level nav item — a genuinely separate, named foodservice division. "Chobani Café®" is a separately branded sub-channel (coffee shops, c-stores). Clear URL hierarchy: `/away-from-home` resolves; `/foodservice` is the legacy / redirect path.
- **Homepage structure.** Logo + utility nav → primary nav (Products, Recipes, Where to buy, About, Impact) → responsive hero (desktop and mobile artwork variants) → newsletter sign-up with 18+ age gate → footer with social and legal.
- **Navigation IA.** Products · Recipes · Where to buy · About · Impact · Log in · Search; footer: Chobani Café®, Away From Home, Careers, Consumer Care, Chobani News, Region selector.
- **Primary CTAs.** Where to buy, Log in, Newsletter subscribe.
- **Conversion plumbing.** Where to buy (consumer locator, most prominent). Away From Home (separate nav item, deeper conversion plumbing behind that URL). No obvious sample-request form on the homepage.
- **Trust signals.** Chobani Café® (sub-brand visibility). CA Transparency in Supply Chains Act, Supplier Code of Conduct, Human Rights Policy, Marketing to Children policy, Accessibility Statement. Strong social (YouTube, Pinterest, X, Instagram, Facebook, TikTok).
- **Visual & motion.** Clean minimalism, single-colour logo lockup, strong typography. Responsive hero with separate desktop / mobile artwork. Conservative section transitions — brand-led marketing site, not a CMS playground.
- **Mobile.** Dedicated mobile hero artwork. Could not verify a sticky CTA, but typical Chobani pattern is "Where to buy" finder deep-link.
- **Technical.** Responsive image variants for hero — sign of modern headless or component-driven CMS. Newsletter age-gate is a GDPR/COPPA compliance pattern. Standard footer compliance stack suggests Shopify/Hydrogen or custom Next.js/React.
- **Does EXCEPTIONALLY well.** (1) "Away From Home" naming discipline — clear, unambiguous, they own the term in trade. (2) Trust / compliance stack matches what enterprise buyers (airlines, hotels, hospitals) look for.
- **Does POORLY.** Homepage is light on differentiation between consumer and B2B; "Away From Home" lives in the footer, not hero-championed. Oat/plant messaging not on the homepage scrape — could not verify whether oat is positioned as a co-equal category with dairy.
- **OatMagic should LEARN.** Name the B2B channel with a category-defining term — not "for business" or "wholesale." Consider "On Service," "Behind the Bar," or "Pour Service" as OatMagic equivalents. Promote B2B from nav, not footer.
- **OatMagic should NOT copy.** 18+ age-gate on newsletter (dairy-yogurt-specific). Footer-heavy compliance stack is table-stakes, not a moat.

#### 6. Planet Oat — https://planetoat.com
- **Audited:** 2026-08-20. Homepage, /products, /about (404), /coffee-creamers (404).
- **Positioning.** "Inclusive oat-milk brand free from dairy, peanuts, soy, and gluten — owned by HP Hood LLC, focused on the retail refrigerated aisle."
- **B2B / bulk visibility:** No. No foodservice, wholesale, B2B, or away-from-home link. "Where to Buy" is consumer-only.
- **Homepage structure.** Skip-to-content accessibility link → top nav (About Us, Products dropdown, Recipes, Where to Buy, Planet Oat Project) → hero "WHAT'S PLANET OAT" / "A CHOICE FOR ALL!" → free-from badge callout → product carousel (Original, Vanilla, Extra Creamy, Dark Chocolate) → coffee creamers callout → recipes ("Think Outside the Carton") → Where to Buy → newsletter signup → footer.
- **Navigation IA.** About Us · Products (Oatmilk, Coffee Creamers) · Recipes · Where to Buy · Planet Oat Project.
- **Primary CTAs.** WHY OATMILK?, LEARN MORE, ALL RECIPES, FIND PLANET OAT, newsletter signup.
- **Conversion plumbing.** Where to Buy (consumer retail locator), newsletter email capture. No sample request, no B2B form, no contact-for-business.
- **Trust signals.** "Free from dairy, peanuts, soy, and gluten" — primary claim. HP Hood LLC parent credibility. Active social (Instagram, Facebook, X, YouTube, Pinterest).
- **Visual & motion.** Oat-themed navigation icons with hover-state toggles (`nav-oat-off/on` image variants — small accessibility negative, `prefers-reduced-motion` not respected). Carousel lifestyle imagery. Orange/white palette, playful "Out-of-This-World Delicious" copy.
- **Mobile.** Carousel-driven structure is mobile-friendly. No WhatsApp / live chat.
- **Technical.** Standard CMS. Cookie settings present (GDPR). Image-based hover nav.
- **Does EXCEPTIONALLY well.** Allergen-free positioning is unambiguous and ownable — a single-paragraph answer to the buyer's first question. Light, playful brand personality for non-vegan buyers.
- **Does POORLY.** Zero B2B surface — wholesale gap and OatMagic opening. "Planet Oat Project" is referenced in nav but under-developed. Coffee creamers URL is broken.
- **OatMagic should LEARN.** Lead with a free-from / free-of claims panel rather than abstract branding — fastest B2B conversation opener. Invest in allergen and dietary certifications as visual badges.
- **OatMagic should NOT copy.** Image-toggle hover nav (accessibility regression). Cartoon-tonal copy undermines B2B credibility — keep OatMagic's voice adult and procurement-grade.

#### 7. Silk — https://silk.com
- **Audited:** 2026-08-20. Homepage, /about-us, /beverages/oatmilk (404), /foodservice (404), /us/foodservice (404), /products (404).
- **Positioning.** "Pioneering plant-based brand since 1977, B Corp certified, owned by Danone USA Public Benefit Corporation — mainstream plant-based for everyone."
- **B2B / bulk visibility:** No (publicly). No foodservice, B2B, or away-from-home link on the homepage. Oatmilk product page and broader site expose consumer-only navigation. Could not verify whether Silk has a separate foodservice portal; typical Danone pattern is to consolidate B2B under a separate White Wave URL, but none was reachable.
- **Homepage structure.** Header (logo, nav, "Where to Buy" CTA) → hero "Plant-based beverages, creamers and plant-based yogurt made for mornings" → "Goodness grown" beverages category → "Plant-powered creaminess" creamers category → "Nothing can top our plant-based yogurt" yogurt category → "Put more plants in your diet" benefits → "Root mornings in realness" products → "From sun to seed to sip" sustainability → "Great taste is only part of the story" / "Pioneering progress since 1977" Our Story teaser → recipe carousel → footer.
- **Navigation IA.** Products (Beverages, Creamers, Dairy-Free Yogurt) · Recipes · Our Story · Where to Buy; footer: All Products, FAQs, Contact, Silk Canada, Privacy, Terms, Do Not Sell.
- **Primary CTAs.** SHOP NOW / SHOP [category], WHERE TO BUY (repeated), GET COOKING, "STAY TUNED" newsletter.
- **Conversion plumbing.** Where to Buy (retail locator). Shop Now (likely forwards to retailer partners — typical Silk pattern). Newsletter via "Stay Tuned." No B2B form, no RFQ, no sample request.
- **Trust signals.** B Corp Certified ("largest Public Benefit Corporation globally"), Danone USA Public Benefit Corporation ownership, Non-GMO Project Verified, ISO 14040/44/46 independently reviewed LCA, "Pioneering progress since 1977" heritage, quantified claim "56% less greenhouse gases vs dairy," timeline of milestones 1977–2021.
- **Visual & motion.** Blue and white palette (`logo-blue.svg`), curved white decorative elements, lifestyle photography. Timeline slider for brand milestones — content-rich heritage section. Icon-based category navigation with imagery. Feature cards with icon + descriptive text — modern component-driven layout.
- **Mobile.** Lifestyle / category imagery is mobile-friendly. No WhatsApp / live chat.
- **Technical.** Modern component-driven layout (likely headless CMS on React/Next.js — `logo-blue.svg` + icon-card structure). LCA ISO badge. Apple-touch-icon and standard meta — proper mobile web hygiene.
- **Does EXCEPTIONALLY well.** Trust-badge hierarchy is the best in the audit: B Corp + Non-GMO + Public Benefit Corp + ISO-assessed LCA, all visible without scrolling. Quantified sustainability claim ("56% less GHG vs dairy") — a number B2B buyers can cite in their own reporting. Oat milk is a first-class citizen alongside almond, soy, coconut, cashew — not a side project.
- **Does POORLY.** No public B2B / foodservice surface — a notable gap for a brand this large. "Shop Now" is ambiguous — friction is the buyer's job to find.
- **OatMagic should LEARN.** Stack certifications in a visible trust badge wall. Name a number for sustainability — buyers can paste "56% fewer GHG" into their own decks. Give oat its own homepage shelf, not a dropdown sub-item.
- **OatMagic should NOT copy.** "Pioneering progress since 1977" — OatMagic is new, lean into "new" / "fresh" / "category-native." "Where to Buy" → retailer-loop pattern — OatMagic's B2B channel should route directly to a sales conversation.

#### 8. Elmhurst 1925 — https://elmhurst1925.com
- **Audited:** 2026-08-20. Homepage, `wholesale.elmhurst1925.com`, /collections/barista-1.
- **Positioning.** Premium plant-milk brand positioned on "cleanest, most nutritious" ingredients — no gums, no seed oils, no fillers — with a dedicated professional barista line co-developed with championship baristas.
- **B2B / bulk visibility:** Yes. Full separate wholesale portal at `wholesale.elmhurst1925.com` with login + "Apply Now" CTA. Barista line is consumer-facing at `/collections/barista-1`; wholesale portal is the formal foodservice / professional entry point.
- **Homepage structure.** Free-shipping promo banner ($75+) → hero with lifestyle photography + tagline → scrolling flavour showcase (Pistachio, Cashew, Oat…) → Clean Protein product feature → Barista Creamers / brown-sugar creamer block → Featured Collections grid (price + sold-out badges) → "Plant Milks" value-prop block → Shop-by-category tiles (8 categories) → "Us vs Them" comparison → 5-star customer testimonial → press-logo strip (9 outlets) → Subscribe & Save CTA → footer.
- **Navigation IA.** Shop (mega) · About · Find Us · Recipes · Subscribe & Save · Login.
- **Primary CTAs.** Shop Now, FIND A STORE, SUBSCRIBE, Add-to-Cart on product cards.
- **Conversion plumbing.** Subscribe-and-Save (subscription commerce), Store Locator, Wholesale application form on separate portal, account login.
- **Trust signals.** Press logos (Women's Health, Self, Today, Good Housekeeping, Food Network, Eating Well, VegNews, Forbes, BevNet). Good Housekeeping 2026 Snack Award. Customer reviews. Non-GMO / dairy-free / vegan labels on product imagery.
- **Visual & motion.** Clean modern sans-serif, bold headlines, black/white base with green/pistachio and gold/brown-sugar accents, beige textures. Hero carousel, slide-to-compare interactive widget, animated GIF on protein block, product image carousels.
- **Mobile.** Could not verify sticky-CTA / WhatsApp.
- **Technical.** Likely Shopify (consistent with `/collections/` URL pattern, Add-to-Cart patterns, wholesale subdomain).
- **Does EXCEPTIONALLY well.** Dedicated wholesale subdomain gives a credible B2B entry point without diluting the consumer story. Co-branding with "championship baristas" lends professional credibility beyond a generic barista label.
- **Does POORLY.** Barista line is cased in the same consumer SKU shell as retail (32 fl oz cartons) — no obvious "case of 6" foodservice imagery. "Us vs Them" comparison reads defensive rather than authoritative.
- **OatMagic should LEARN.** Separate `wholesale.oatmagic.com` portal with distinct Apply-Now flow. "Barista Edition" naming + champion-barista endorsement = instant professional positioning.
- **OatMagic should NOT copy.** 13-section homepage is heavy; mobile users will scroll a long way to find wholesale. Hostile "Us vs Them" can backfire when baristas know both products.

#### 9. Good Karma Foods — https://goodkarmafoods.com
- **Audited:** 2026-08-20. Homepage.
- **Positioning.** Mission-driven flaxmilk-and-protein brand focused on nut- and soy-allergen-friendly dairy alternatives for families ("Good Makes Good").
- **B2B / bulk visibility:** No. No wholesale, foodservice, or distributor link visible. Top nav ends at Product / Learn / Recipes / Store Locator / Contact Us.
- **Homepage structure.** Nav → hero banner with promo CTA → Featured Products (Unsweetened & Vanilla Flaxmilk + Protein, 64oz & 32oz) → "Good Makes Good" mission paragraph → ingredient-icon row (8 certifications) → Refrigerated vs Pantry product category blocks → 2 testimonial reviews → Instagram follow prompt → Safe Snack Guide + Spokin Verified badges → footer with email signup.
- **Navigation IA.** Product · Learn (dropdown) · Recipes · Store Locator · Contact Us.
- **Primary CTAs.** Shop Now, EXPLORE INGREDIENTS, Get Some Goodness (email signup).
- **Conversion plumbing.** Email capture, store locator, no sample request, no phone.
- **Trust signals.** 8 certifications row (Gluten Free, Powerful Protein, Dairy Free, Vegan, Nut & Soy Free, Glyphosate Residue Free, Omega-3, Non-GMO). Safe Snack Guide, Spokin Verified.
- **Visual & motion.** Green/natural plant-based palette, modern sans-serif. No animation signal in static fetch.
- **Mobile.** Could not verify.
- **Technical.** Could not verify framework.
- **Does EXCEPTIONALLY well.** Dense trust-signal row (8 certifications in one strip) — answers allergen questions in a single scan. Sharp allergen-friendly positioning differentiates from the oat-saturated market.
- **Does POORLY.** Zero B2B / wholesale visibility — leaves foodservice buyers (who care most about allergen claims) unable to engage. Heavy on retail DTC, light on café/hotel/clinical channels.
- **OatMagic should LEARN.** A dense, scannable certification strip is high-trust-per-pixel real estate. Mission statement ("Good Makes Good") is short and memorable — OatMagic should have a one-line positioning this crisp.
- **OatMagic should NOT copy.** No B2B entry point at all. Even a contact form for wholesale inquiries would be a bar above zero.

#### 10. Mooala — https://mooala.com
- **Audited:** 2026-08-20. Homepage, /collections/wholesale, /collections/barista, /pages/our-story.
- **Positioning.** Fun, family-friendly organic plant-milk brand with a microfinance-gives-back mission ("dairy-free for you, benefit the greater good").
- **B2B / bulk visibility:** Partial. Dedicated wholesale collection (`/collections/wholesale`), wholesale email signup, downloadable "Request Mooala" 2023 retailer form (PDF at `https://cdn.shopify.com/s/files/1/0289/3381/6355/files/Request_Mooala_2023.pdf?v=1670982340`), phone 214-206-1902. No formal account-login portal.
- **Homepage structure.** Nav → hero "Organic Plantmilks" with product image → product grid (Simples, Almondmilk, Bananamilk, Oatmilk, Barista, Single Serve) → Mooala Simple feature ("no gums, no oils, no fillers") → awards section (Good Housekeeping + SELF 2025) → store availability ("15,000 stores nationwide") with retailer logos → organic vs non-organic comparison → 5-star testimonials → About Mooala / microfinance mission → newsletter signup → footer.
- **Navigation IA.** Buy Now · Products · Find a Store · Recipes · Wholesale.
- **Primary CTAs.** Shop now, Subscribe, Sign Up for Emails.
- **Conversion plumbing.** Email signup, store locator, retailer-request PDF form (downloadable), wholesale email signup, phone.
- **Trust signals.** USDA Organic, Good Housekeeping 2025 Snack Award, SELF Pantry Awards 2025, retailer logos (Whole Foods, Sprouts), five-star testimonials, microfinance partnership.
- **Visual & motion.** Could not verify from static fetch.
- **Mobile.** Could not verify.
- **Technical.** Shopify (confirmed via `cdn.shopify.com` asset URL).
- **Does EXCEPTIONALLY well.** Four-SKU dedicated Barista collection (Bananamilk, Organic Oatmilk shelf-stable, Oatmilk, Almondmilk) — only brand in this audit besides Pacific with a real barista lineup. Microfinance mission is a sticky brand differentiator.
- **Does POORLY.** No formal wholesale login portal — halfway to B2B. Homepage is heavy on retail; barista SKUs aren't visually differentiated on the homepage.
- **OatMagic should LEARN.** A downloadable "Request [Brand]" PDF form is the simplest possible B2B intake — no portal needed. Shelf-stable barista SKUs unlock distribution beyond fresh-refrigerated footprint. Mission-driven positioning travels on consumer sites and foodservice decks.
- **OatMagic should NOT copy.** Wholesale as a collection page in the same Shopify storefront — pollutes analytics and confuses DTC visitors. Koala mascot is fun for cereal-box marketing but may undermine premium B2B credibility.

#### 11. Pacific Foods — https://pacificfoods.com
- **Audited:** 2026-08-20. Homepage, `www.pacificfoodservice.com`, /products/barista-series-oat/.
- **Positioning.** Established natural-foods brand (broader than just oat) with a dedicated **Barista Series™** line for foodservice, positioned as dairy-performance equivalent ("performs like dairy while still having that alternative aspect").
- **B2B / bulk visibility:** Yes. Separate foodservice microsite at `www.pacificfoodservice.com/` — fully distinct from consumer site. Phone 1-844-995-5545. Dedicated Barista Series social channels (TikTok @pacific.barista.series, Instagram @baristaseries).
- **Homepage structure (consumer site).** Nav → newsletter signup → 30-minute recipes teaser → new Chicken Chile Verde Soup → new Butter Chicken Soup → one-pot recipes row → spring recipes banner → pantry staples showcase → secondary newsletter + social → footer.
- **Homepage structure (foodservice site).** Nav + hero carousel ("Extraordinary Performance," "Crowd Pleasers," "Unmatched Variety," "Delicious Nourishment") → "Your customers want options" value-prop → featured Barista Series™ Oat Plant-Based Beverage → "What makes BARISTA series™ different" expandable feature → Community Spotlight testimonial → brand-story block → "Want to carry our products?" CTA → newsletter signup → footer.
- **Navigation IA (consumer).** Products · Recipes · Where To Buy · Why Pacific · Sign Up.
- **Navigation IA (foodservice).** Products · About · Where to Buy · Contact (implied by `/contact-us/`).
- **Primary CTAs (consumer).** Buy Now, Sign Up, Discover Recipes, All Products, All Recipes.
- **Primary CTAs (foodservice).** "Want to carry our products?" contact CTA, newsletter.
- **Conversion plumbing.** Newsletter, store locator, foodservice contact page, phone.
- **Trust signals.** Community Spotlight testimonial — named barista quote: *"That's what I love about the Barista Series™. It's able to perform like dairy while still having that alternative aspect and deliciousness."* — Lem Butler, Durham, NC. Dedicated social channels for Barista Series specifically.
- **Visual & motion.** Mostly text/soup-recipe focused; could not verify palette/typography from static fetch.
- **Mobile.** Could not verify.
- **Technical.** Foodservice microsite is a separate domain (best-in-class for B2B separation). Could not verify framework.
- **Does EXCEPTIONALLY well.** Trademarked Barista Series™ brand with its own social channels — the most professional-grade barista positioning in the audit. Separate foodservice microsite (not subdomain) keeps consumer and B2B fully siloed. Named-barista testimonial is the strongest social proof for cafés.
- **Does POORLY.** Consumer homepage is soup-heavy and weak on the oat / barista story — B2B strength doesn't translate to consumer oat-milk mindshare. No PDF spec sheets surfaced on the foodservice site.
- **OatMagic should LEARN.** A trademarked sub-brand ("OatMagic Barista Series™") with dedicated social is a defensible position. Separate foodservice microsite > wholesale subdomain > in-store wholesale page (for analytics and brand separation). Named-barista testimonials beat anonymous 5-star reviews.
- **OatMagic should NOT copy.** Generic soup-and-recipe consumer homepage. "Want to carry our products?" is a low-intent CTA — "Become an OatMagic café partner" is sharper.

#### 12. Forager Project — https://foragerproject.com
- **Audited:** 2026-08-20. Homepage, /pages/where-to-buy, /pages/our-story.
- **Positioning.** **Cashewmilk** (not oat) brand with a planet-flipping mission: *"We're on a journey to flip the planet to 80% plant dairy, and 20% cow dairy."* Family-owned, organic-first, sustainability-quantified. Included per the brief, but not a direct oat-milk competitor.
- **B2B / bulk visibility:** No. No wholesale, foodservice, distributor, or B2B section surfaced across homepage, store-locator, or our-story pages. Family-owned DTC consumer focus.
- **Homepage structure.** Nav → hero "Now pouring" dairy-free creamers → mission "There's a better way" → product grid (Greek, cashew, milks, kids, sour cream, protein) → values badge strip (organic, vegan, soy-free, dairy-free, gluten-free, BPA-free) → ingredient spotlight: cashews → "Always organic" section → "Plants not cows" messaging → "One small step" sustainability commitment → recipe carousel (6 recipes) → blog teaser → "Ready to keep exploring?" impact CTA → newsletter / social footer → footer.
- **Navigation IA.** Our Foods (dropdown) · Learn (Our Story, Our Craft, Our Impact) · Recipes · Find Us.
- **Primary CTAs.** 11+ CTAs ("Our foods," "Find Us," "Our story," "Enjoy simple," "Dig in," "Discover dairy different," "Forage ahead," "Get recipe," "Our blog," "Our impact," "Join the community") — no clear primary action.
- **Conversion plumbing.** Store locator, email signup, social follows. Many competing CTAs.
- **Trust signals.** Six certifications badges (organic, vegan, soy-free, dairy-free, gluten-free, BPA-free), impact stats (500k lbs plastic kept out, 2.5M lbs cashews used), founder's note, interactive company timeline 2012–2026.
- **Visual & motion.** Could not verify from static fetch.
- **Mobile.** Could not verify.
- **Technical.** Could not verify framework.
- **Does EXCEPTIONALLY well.** Quantified impact stats (500k lbs plastic, 2.5M lbs cashews, 70+ team) — turns mission into metrics that hold up to B2B scrutiny. Family-owned "made by us, no co-packers" story is rare and credible.
- **Does POORLY.** ~11 CTAs competing for attention — no clear primary action. Zero B2B entry point despite a strong sustainability story that *should* appeal to mission-driven cafés.
- **OatMagic should LEARN.** Quantified sustainability stats (water saved, plastic avoided, farmers supported) are stronger than vague "eco-friendly" claims. Family-owned / origin-story narrative is underused in B2B.
- **OatMagic should NOT copy.** 11+ CTAs on a single page — pick one primary B2B CTA and one primary DTC CTA per page. Forager isn't an oat brand — don't borrow their cashew-specific imagery.

---

### A.3 B2B / bulk / wholesale landscape — additional audit

The consumer brands above all sell into B2B channels through distributors, but the B2B surface itself is where OatMagic's positioning edge lives. This section covers co-manufacturers, distributors, ingredient marketplaces, and barista wholesale platforms.

#### Co-manufacturers / private label

- **Oatly UK** — Same brand as consumer; `/uk/foodservice` 404'd on audit. Even the category originator hides B2B online. Buyer must phone.
- **Minor Figures wholesale** — `minorfigures.com/pages/wholesale-barista` returned no B2B content in the static fetch (likely JS-gated). Pattern: brand-led oat-milk companies tend to gate wholesale behind a form, losing trust-signal value.
- **Morning Foods (UK)** — `morningfoods.com`. British oat miller selling raw/semi-processed oat ingredient (porridge oats, groats, jumbo oats, oatmeal, oat bran, oat flour). Phone +44 1270 213261 and email `enquiries@morningfoods.com`. Carbon-neutral milling, zero waste, sustainable sourcing — strong sustainability claims but no visible BRC/IFS/FSSC/organic/kosher/halal badges on the homepage. Dated B2B aesthetic. **Pattern for OatMagic:** lead with the technical claim ("we mill, we UHT, we fill") — vertical-integration authority differentiates you from re-branders. **Anti-pattern:** phone-first contact as the only path. Add a real RFQ form with technical-spec dropdowns (format, MOQ, target market).
- **Tetra Pak Plant-Based Solutions** — `tetrapak.com/solutions/categories/plant-based`. End-to-end plant-based processing-equipment + packaging-format partner (B2B but equipment, not finished product). Maps the full value chain (raw → UHT → fill → pack). **Pattern for OatMagic:** show the full process map on the homepage — converts engineers and ops buyers instantly. **Anti-pattern:** multi-step "Get in touch" form before you've earned trust; let buyers see specs and request samples in one click.
- **Tree Top Foodservice** — `foodservice.treetop.com/`. Dedicated foodservice subdomain separate from consumer site — the right architectural pattern. "Request a Sample" is the primary CTA. **Pattern for OatMagic:** run `foodservice.oatmagic.com` or `trade.oatmagic.com` as a separate IA, with "Request a Sample" as the primary CTA. **Anti-pattern:** pure-information site with no visible credentials — show certifications, factory images, barista-trainer logos above the fold.

#### Foodservice distributors with oat-milk listings

- **Bidfood (UK)** — `bidfood.co.uk`. 26 depots, 10,000+ SKUs, 45,000+ caterers. Sector picker (12 sectors incl. Coffee shops, Dark kitchens, Hotels, Restaurants). Three portals: Bidfood Direct, MyBidfood, Bidfoodsuppliers.co.uk — over-engineered IA. Trust: Royal Warrant ("By Appointment to H.M. The King"), Best Foodservice Wholesaler 2025. Oat-milk SKU card could not be pulled (search URL 404'd). **Pattern for OatMagic:** build sector landing pages ("OatMagic for coffee shops," "OatMagic for hospitality groups," "OatMagic for ghost kitchens") — mirror the Bidfood sector-picker pattern. **Anti-pattern:** portal sprawl — OatMagic needs ONE distributor portal, not three.
- **Gordon Food Service (NA)** — `gfs.com`. "North America's largest family-operated food distributor," 125+ years. Segment pages (Restaurants & Bars, Senior Living, Daycare, Hotels & Hospitality, Catering & Small Business, K-12, College/University). Order.gfs.com, Gordon Now App, Gordon Restaurant Pro. Oat-milk category URL returned DNS error — could not verify SKU card. **Pattern for OatMagic:** "Become a customer" as primary CTA, segment pages as secondary IA. **Anti-pattern:** account-sign-in first — OatMagic should lead with the product and offer a sample-request that doesn't require account creation.
- **US Foods** — `usfoods.com`. National US broadline with exclusive brands (Chef's Line, Stock Yards, Monarch, Rykoff Sexton, Glenview Farms). "Become a Customer" form at `/forms/become-a-customer/first-time-user`, MOXē digital platform, CHECK Business Tools. Oat-milk category exists under Glenview Farms private-label. **Pattern for OatMagic:** a named, owned B2B sub-brand ("OatMagic Pro" / "OatMagic Barista") beats "we also do wholesale." **Anti-pattern:** form-first "Become a Customer" with no visible specs — show specs and offer a sample-request before the form.
- **Martin-Brower** — `martinbrower.com`. Multi-temperature logistics for QSR. 79 warehouses, 18 countries, 14k+ employees, 26k+ facilities, McDonald's heritage. Single generic contact form. **Pattern for OatMagic:** temperature-chain storytelling ("cold-chain integrity from UHT to your customer's fridge") is underused in oat milk — OatMagic could own this narrative. **Anti-pattern:** single generic contact form — no B2B buyer will fill that for a $10K oat-milk PO.

#### Bulk ingredient marketplaces

- **Alibaba** — `alibaba.com/showroom/oat-milk.html` returned HTTP 410 on audit. Industry-standard knowledge: listings cluster in China (Shandong, Inner Mongolia), India, Turkey, Eastern Europe. Typical MOQ 1,000–5,000 L for finished UHT oat milk; oat base concentrate MOQs start ~500 kg. Certifications (BRC, IFS, FSSC 22000, organic) are seller-claimed, not Alibaba-vetted. Payment via Trade Assurance; sample cost typically 1–5× unit price. *Could not verify at time of research — based on industry-standard knowledge.*
- **Thomasnet** — `thomasnet.com/products/oat-milk-14917001-1.html` returned HTTP 403 on audit. *Could not verify.*
- **Europages** — `europages.co.uk/companies/oat-milk.html` returned empty content on audit. *Could not verify.*

#### Bulk-buyer discovery channels (industry-standard knowledge — could not verify against a single source during audit)

- **Google search** — "oat milk private label" + region (UK / EU / US) is the primary inbound.
- **Trade shows** — Gulfood (Dubai), Foodexpo (regional), PLMA Amsterdam (the trade show for private-label buyers), Speciality & Fine Food Fair (London), Food Hotel Asia (Singapore), Beviale (Nuremberg).
- **Distributor preferred-supplier lists** — Bidfood, Brakes, Sysco, US Foods, GFS each have category buyers and preferred-supplier lists.
- **Barista communities** — Barista Hustle forums, UK Barista Championship sponsor lists, Coffee Guild networks, World of Coffee trade floor.

#### Certifications buyers require (industry-standard knowledge — could not verify per-supplier)

1. **GFSI-recognised:** BRCGS (Issue 9), IFS Food (Higher Level), FSSC 22000 v6, SQF — non-negotiable for major retailers and most foodservice distributors.
2. **HACCP / ISO 22000** — baseline.
3. **Organic** (Soil Association UK / EU Organic / USDA NOP) — required by ~30% of premium buyers.
4. **Halal + Kosher** — required for many hospitality and education buyers.
5. **Non-GMO Project Verified / Vegan Society** — common in coffee-shop and retail channels.
6. **Carbon-neutral / B Corp** — emerging, increasingly required by mission-led buyers.

#### Packaging formats that dominate (industry-standard knowledge)

- 1L Tetra Rex / Tetra Brik — barista / retail shelf.
- 5L and 10L bag-in-box — café / coffee-shop back-of-house.
- 20L bag-in-box — commissary kitchens.
- 25L pails — food-manufacturing ingredient format.
- 200L drums — concentrate and bulk ingredient.
- 1000L IBC totes — industrial / concentrate.

#### Typical lead times (industry-standard knowledge)

- Standard SKU (stock packaging, stock recipe): 2–4 weeks.
- Custom recipe + custom label: 8–16 weeks (R&D + artwork + first production run).
- Custom packaging tooling (new carton SKU): 12–20 weeks.

---

## Section B — Personas, Journeys & Differentiation

### B.1 B2B-first personas

#### Persona 1 — Café Owner Maya
- **Role:** Owner-operator, single café (or 2–3 site small group). 60–80 covers/day. Owns espresso machine and grinders.
- **Core question:** "Will this oat milk steam and pour like the one I currently use, can I keep my margin, and can my baristas learn it in one shift?"
- **Information needed before contacting:** Barista performance (steam time, microfoam texture, integration with espresso), price per litre at café pricing (5L / 10L bag-in-box), shelf life and storage footprint, allergen panel, case-pack dimensions, brand reputation among other cafés, sustainability credentials her customers might mention.
- **Top 3 objections:** "My baristas will hate it." "My customers won't notice the difference, so why switch?" "The price is X cents more per litre than my current supplier."
- **Conversion trigger:** A named barista or competition champion endorsing the SKU; a sample pack that arrives in 48 hours; a distributor representative who can drop in and do a tasting.
- **Preferred CTA:** Request a sample (free) → sales follow-up → distributor appointment.
- **Likely journey:** Google "best barista oat milk" → land on homepage / Barista Series page → download spec sheet → request a 4×5L sample → receive sample → schedule a tasting with baristas → place first PO through a foodservice distributor.

#### Persona 2 — Restaurant Group Procurement Priya
- **Role:** Group procurement manager for 30–80 restaurants (QSR, casual dining, or premium casual). Multi-site, multi-region. Often reports to COO.
- **Core question:** "Can this supplier deliver consistent SKU quality across all my sites, hit our margin target, pass our supplier-vetting policy, and integrate with our existing distributor?"
- **Information needed before contacting:** SKU consistency batch-to-batch, QA documentation, full allergen + nutrition spec sheets, MOQ per site, case-pack configurations per site type, distributor coverage map, price tiers at scale, lead time + reliability SLA, sustainability + carbon data for ESG reporting, references from similar-sized groups, insurance + certifications list (BRC, IFS, FSSC).
- **Top 3 objections:** "Not in our existing distributor's catalogue." "Price too high vs our incumbent plant-milk supplier." "We already approved another oat-milk SKU this quarter."
- **Conversion trigger:** Being already approved by Sysco / US Foods / Bidfood / Brakes; a BRCGS Issue 9 audit certificate on file; a procurement-ready RFQ response within 24 hours.
- **Preferred CTA:** Request a quote with RFQ form (volume tiers, target geographies, delivery window) → sample shipment → distributor setup → first multi-site order.
- **Likely journey:** Briefed by ops team / barista committee → search "oat milk wholesale supplier" → land on `oatmagic.com/professional` → view certifications and MOQ → fill RFQ form → receive tailored quote with tiered pricing → confirm distribution partner → onboard first sites.

#### Persona 3 — Hotel F&B Manager Hassan
- **Role:** F&B manager at a 4- or 5-star hotel group (single property or 3–10 properties). Manages buffet breakfast, lobby café, room service, minibar, banqueting.
- **Core question:** "Can this oat milk serve 800 covers at breakfast without curdling in the dispenser, hold up in hot drinks, meet our halal/kosher/allergen audit, and look credible in our sustainability communications?"
- **Information needed before contacting:** Bulk dispenser compatibility (fits our machine), hot-hold stability, full allergen + certification pack (halal, kosher, organic, non-GMO), volume-tier pricing for 5L / 10L / 20L formats, refrigeration footprint, supply reliability (no stock-outs during high season), white-label option for hotel-branded packaging, ESG-friendly carbon data.
- **Top 3 objections:** "Our current supplier has 24/7 emergency delivery." "Halal certification missing." "Looks generic — won't survive in our sustainability report."
- **Conversion trigger:** Halal certification visible on the homepage; a case study from a comparable hotel group; white-label co-packing capability; a 24/7 SLA for hospitality accounts.
- **Preferred CTA:** Contact sales → schedule a discovery meeting (in-person at property) → sample tasting at F&B committee → bespoke quote → onboarding with white-label option.
- **Likely journey:** Recommended by group procurement or F&B consultant → search "oat milk hotel supplier" → land on hospitality sector page → review halal + kosher + carbon data → book discovery call → in-person tasting → onboarding.

#### Persona 4 — Cloud-Kitchen Operator Aisha
- **Role:** Operations lead at a multi-brand cloud-kitchen group (10–30 brands in a single facility). High SKU churn, weekly menu changes, demand for shelf-stable formats.
- **Core question:** "Does this oat milk come in shelf-stable 1L cartons that don't need cold-chain delivery to my commissary, can it survive 6 months on a shelf, and is the price per litre low enough to use in matcha, smoothies, and sauces?"
- **Information needed before contacting:** Shelf life (ambient vs chilled), price per litre at 10–50L weekly volume, compatibility with hot and cold applications (matcha, latte, smoothie, sauce), case-pack dimensions for commissary shelving, allergen + vegan verification, delivery frequency to commissary address, white-label option for brand packaging.
- **Top 3 objections:** "Need ambient shelf-stable, not chilled." "Price too high for sauce / smoothie use." "Need delivery 3× per week, not 1×."
- **Conversion trigger:** A clear "shelf-stable 6 months" claim on the homepage; a price-per-litre calculator; a delivery-frequency configurator.
- **Preferred CTA:** Request a sample (multi-pack) → sales follow-up with delivery schedule → trial order → recurring delivery.
- **Likely journey:** Search "shelf stable oat milk bulk" → land on cloud-kitchen or "On Service" sub-brand page → verify shelf life → fill sample form → trial one delivery → recurring weekly drop.

#### Persona 5 — Distributor / Sales Channel Daniel
- **Role:** Category buyer or account manager at a foodservice distributor (regional or national). Decides which oat-milk SKUs enter the catalogue, negotiates margin, sets retail price for foodservice accounts.
- **Core question:** "Will this SKU sell through 80%+ of my accounts, give me 25%+ margin, ship on my existing logistics, and survive the procurement audit?"
- **Information needed before contacting:** Sell-through data from comparable distributors, suggested retail / wholesale pricing matrix, volume tiers, distribution case-pack configurations, brand support (co-op marketing, samples for sales reps, training collateral), manufacturer-direct fulfillment vs distributor-stocked, category-management presentation.
- **Top 3 objections:** "Already carrying three oat-milk SKUs." "Margin too thin." "Brand awareness too low to push through my reps."
- **Conversion trigger:** A category-management deck with sell-through data; a co-op marketing budget; sales-rep training collateral; a logistics-integrated EDI option.
- **Preferred CTA:** Book a category meeting → receive category deck → margin proposal → category trial → line addition.
- **Likely journey:** Briefed by operator demand → search "oat milk distributor opportunity" → land on `oatmagic.com/professional/distributors` → request category deck → book meeting → margin negotiation → line addition.

#### Persona 6 — Private-Label / Retailer Buyer Lena
- **Role:** Senior buyer at a supermarket chain, convenience chain, or coffee-chain private label (50–1,000+ stores). Sources own-brand oat milk at scale.
- **Core question:** "Can this co-manufacturer hit my cost target, meet my quality spec, handle my volume, pass my technical audit, and protect my brand integrity?"
- **Information needed before contacting:** Co-manufacturing capability (capacity, geographic fit), BRCGS / IFS / FSSC audit certificates, R&D capability (recipe tweaking, vitamin/mineral fortification), full ingredient declaration (sugar, oil, additive control), packaging options (own-label carton print, cap options), volume capacity (litres/week), lead time from PO to delivery, country-of-origin documentation.
- **Top 3 objections:** "Price too high." "Not enough capacity for our peak weeks." "Quality consistency not proven at our scale."
- **Conversion trigger:** A downloadable technical data sheet on the homepage; a BRCGS audit certificate in a public URL; named R&D and QA team; a private-label success story from a comparable retailer.
- **Preferred CTA:** Download technical data sheet → submit RFQ with volume + spec → technical audit visit → trial production run → first PO.
- **Likely journey:** Industry event (PLMA, Gulfood) discovery → follow-up search → land on `oatmagic.com/private-label` → download TDS → submit RFQ → technical audit visit at plant → trial run → first PO.

---

### B.2 User journeys (B2B-focused)

#### Journey 1 — Café Owner Maya: Supplier research to first order

1. **Discovery.** Maya sees OatMagic mentioned in a Specialty Coffee Association newsletter or a local barista competition. Searches "best barista oat milk 2026" and finds a third-party review linking to oatmagic.com.
2. **Landing.** OatMagic homepage surfaces the barista promise above the fold — a specific steaming claim, a champion-barista face, and a "Request a sample" CTA in the top nav.
3. **Proof.** Maya scrolls to the Barista Series page. She sees: a downloadable PDF spec sheet (nutrition + allergen + steaming performance), a named-barista video testimonial, and a price-per-litre table at 5L / 10L / 20L bag-in-box.
4. **Trust.** She checks the trust badge wall — B Corp, Non-GMO, vegan, halal, kosher, ISO LCA. All visible without scrolling. A "Sustainability" link leads to a specific, dated carbon number ("X% fewer emissions vs dairy").
5. **Conversion plumbing.** She clicks "Request a sample," selects "Café — 4×5L barista trial pack," and submits. Confirmation page gives her a 48-hour delivery window and a calendar link for a follow-up barista-trainer call.
6. **Follow-up.** OatMagic's sales rep (or a partnered distributor rep) drops in within 3 business days with a sample, a tasting kit, and a margin calculator. Maya's baristas sign off after one shift.
7. **Order.** First PO goes through her existing foodservice distributor (already stocked with OatMagic), or directly to OatMagic if no distributor serves her region. Second PO comes in 2 weeks, third in 6 weeks — the cadence is regular.

#### Journey 2 — Distributor Daniel: Line addition decision

1. **Discovery.** Daniel sees OatMagic's category deck pitched at a foodservice trade show (e.g., Gulfood, Beviale, PLMA). The deck quantifies sell-through, margin, and co-op marketing spend.
2. **Landing.** He visits `oatmagic.com/professional/distributors` (or equivalent) — a sub-page built for category buyers with: margin matrix, suggested retail pricing, co-op marketing options, sales-rep training collateral, EDI / order-integration options, and a category-management presentation download.
3. **Proof.** He reviews the case-pack configurations per format (5L BIB, 10L BIB, 20L BIB, 1L carton), the shelf-life guarantees, the QA documentation, and the reference customers (named, with logo).
4. **Trust.** He verifies certifications (BRCGS Issue 9, IFS Higher Level, FSSC 22000 v6, ISO 14040 LCA), insurance, country-of-origin documentation, and a public audit-summary PDF.
5. **Conversion plumbing.** He fills an RFQ form specifying volume tier, target geography, logistics constraints. He receives a margin proposal within 24 hours.
6. **Follow-up.** A category manager at OatMagic books a 30-minute call. They agree on a line-trial: OatMagic stocked in 50 of Daniel's depots for 90 days, with sell-through tracking and a co-op marketing budget.
7. **Order.** Line goes from trial to permanent listing after the 90-day review.

#### Journey 3 — Bakery R&D Sam: Formulation trial

1. **Discovery.** Sam (R&D lead at an artisan bakery) sees OatMagic referenced in a baking-industry publication or sees a co-manufacturer representative at a trade show (Foodexpo, Speciality & Fine Food Fair).
2. **Landing.** He searches "oat milk bakery formulation trial" and lands on a sub-page built for R&D — a technical data sheet download, a sample-pack request form (with format options: 1L ambient, 5L BIB, 200L drum), and a brief on formulation compatibility (heat stability, sugar profile, fat content for croissants vs breads vs cakes).
3. **Proof.** He downloads the TDS, scans the ingredient declaration (sugar, oil, additive), reviews the nutritional panel, and checks the allergen profile (gluten-free, nut-free, soy-free).
4. **Trust.** He verifies the bakery-relevant certifications (BRCGS, vegan, kosher where required) and reads the case study on oat-milk baking (named bakery partner).
5. **Conversion plumbing.** He submits a sample request selecting "R&D trial — 3×1L ambient." A technical contact reaches out within 24 hours to confirm specs and arrange delivery.
6. **Follow-up.** Sample arrives. Sam runs a side-by-side bake test against his current plant-milk supplier. If it passes, he books a call with OatMagic's technical team to discuss scaling (drum format, MOQ, lead time).
7. **Order.** First PO is small (50–200L) for trial production. Second PO scales to monthly recurring drum deliveries.

---

### B.3 Differentiation opportunities (evidence-backed)

Each opportunity is specific, not vague, and tied to a verified gap in the competitor audit.

1. **Publish an ungated PDF spec sheet for barista UHT oat milk with a public URL.** **Evidence:** None of the audited barista / professional lines (Elmhurst 1925, Pacific Foods, Mooala) prominently publishes a downloadable spec sheet with nutrition, allergen, barista performance, case-pack dimensions, and shelf life. Mooala's only PDF is a retailer-request intake form. A "OatMagic Barista Spec Sheet" PDF would be an unfair-advantage asset on day one.
2. **Surface MOQ per SKU visibly without forcing a contact form.** **Evidence:** Minor Figures, Califia Farms, Chobani, and Pacific Foods all gate MOQ behind a contact form or hide it entirely. Coffee shops and small bakeries need MOQ before they fill a form. A "MOQ per format" table (e.g., "1L carton: 50 cases / 5L BIB: 12 bags / 20L BIB: 6 bags / 200L drum: 1 drum") would convert small buyers faster.
3. **Show a quantified sustainability number — not pillars — on the homepage.** **Evidence:** Oatly publishes specific 2025 numbers (~285,896 t CO₂e avoided, 7.8% regenerative oat sourcing). Silk publishes "56% less GHG vs dairy." Califia and Forager publish vague pillars ("Climate Solutions," "Resilient Agriculture") without numbers. OatMagic should publish its own carbon number — buyers paste it into their own ESG reports.
4. **Run a dedicated `trade.oatmagic.com` subdomain with "Request a Sample" as the primary CTA.** **Evidence:** Tree Top Foodservice is the only audited B2B site that gets this right — dedicated subdomain, primary CTA is sample request. Califia has `/dispensers` (good but specific to dispensers). OatMagic can adopt the pattern more broadly, with a single sample-request form that doesn't require account creation.
5. **Trademark the barista sub-brand ("OatMagic Barista Series™") and give it its own Instagram handle.** **Evidence:** Pacific Foods runs "Barista Series™" with dedicated TikTok and Instagram handles and named-barista testimonials — the most professional B2B setup in the audit. No other audited brand has a sub-brand with its own social. This is defensible IP that compounds over time.
6. **Build sector landing pages (coffee shops, hospitality groups, ghost kitchens, hotels) mirroring the Bidfood sector-picker pattern.** **Evidence:** Bidfood and Gordon Food Service both segment their IA by operator type. No audited oat-milk brand does this. A "OatMagic for coffee shops" page with barista-trainer contact, a "OatMagic for hotels" page with halal/kosher/ESG data, and a "OatMagic for ghost kitchens" page with shelf-stable claims would each convert a different buyer.
7. **Lead the homepage with a process map (raw oats → mill → UHT → fill → pallet).** **Evidence:** Tetra Pak maps the full value chain on its site for equipment buyers. No audited oat-milk producer does this for finished product. A vertical-integration claim ("we mill, we UHT, we fill") differentiates OatMagic from re-branders and co-packers.
8. **Use named-barista testimonials instead of anonymous 5-star reviews.** **Evidence:** Pacific Foods' named testimonial ("Lem Butler, Durham, NC") is the strongest social proof in the audit. Anonymous "5-star review" blocks (Elmhurst, Mooala) read as generic. Named, photographed baristas with city + café = instant credibility for B2B buyers.
9. **Stack a visible trust badge wall (B Corp + Non-GMO + Vegan + ISO LCA) above the fold.** **Evidence:** Silk's trust badge hierarchy is the best in the audit — B Corp + Non-GMO + Public Benefit Corp + ISO LCA, all visible without scrolling. Califia and Oatly's "we're sustainable" copy loses to a 6-badge wall.
10. **Offer a "free first pallet" onboarding incentive mirroring Minor Figures' "free XL bag on first subscription."** **Evidence:** Minor Figures' first-order gift (10% off + XL bag) is a clean conversion lever. The B2B equivalent — "free 5L sample with first pallet order" or "free R&D trial pack for new accounts" — would lower the barrier to first PO for small buyers.
11. **Publish lead time + SLA on the homepage.** **Evidence:** Industry-standard knowledge (could not verify against a single audited supplier): standard SKU 2–4 weeks, custom recipe 8–16 weeks, custom tooling 12–20 weeks. None of the audited consumer brands publishes this. A public "Standard SKUs ship in 5 business days; custom recipes in 8 weeks" promise is a competitive moat for procurement-grade buyers.
12. **Add a "MOQ calculator" widget to the homepage.** **Evidence:** None of the audited sites has one. A buyer enters "I run a 2-café operation, 60L/week" and the widget returns the cheapest format, the MOQ status, and a one-click sample request. This converts intent to lead without forcing the buyer to find a contact form.

---

## Sources

### Direct consumer / oat-milk brand URLs audited
- https://oatly.com
- https://www.oatly.com/uk
- https://www.oatly.com/en-us/sustainability
- https://minorfigures.com
- https://minorfigures.com/pages/wholesale-enquiries
- https://califiafarms.com
- https://califiafarms.com/pages/about-us
- https://www.califiafarms.com/dispensers
- https://alpro.com
- https://www.alpro.com/en/professional (returned 404)
- https://www.alpro.com/uk
- https://www.alpro.com/uk/about-alpro
- https://chobani.com
- https://chobani.com/away-from-home
- https://chobani.com/products/oatmilk
- https://planetoat.com
- https://planetoat.com/products
- https://silk.com
- https://silk.com/about-us
- https://elmhurst1925.com
- https://wholesale.elmhurst1925.com
- https://elmhurst1925.com/collections/barista-1
- https://goodkarmafoods.com
- https://mooala.com
- https://mooala.com/collections/wholesale
- https://mooala.com/collections/barista
- https://cdn.shopify.com/s/files/1/0289/3381/6355/files/Request_Mooala_2023.pdf
- https://pacificfoods.com
- https://www.pacificfoodservice.com/
- https://pacificfoods.com/products/barista-series-oat/
- https://foragerproject.com
- https://foragerproject.com/pages/where-to-buy
- https://foragerproject.com/pages/our-story

### B2B / wholesale URLs audited or attempted
- https://www.morningfoods.com/
- https://www.tetrapak.com/solutions/categories/plant-based
- https://www.bidfood.co.uk/
- https://www.gfs.com/
- https://www.usfoods.com/
- https://www.martinbrower.com/
- https://www.alibaba.com/showroom/oat-milk.html (returned 410)
- https://www.thomasnet.com/products/oat-milk-14917001-1.html (returned 403)
- https://www.europages.co.uk/companies/oat-milk.html
- https://minorfigures.com/pages/wholesale-barista
- https://www.oatly.com/uk/foodservice (404)
- https://www.plenish.com/pages/wholesale
- https://foodservice.treetop.com/

### Industry / certification references (general knowledge — could not verify per-supplier)
- BRCGS Issue 9 (Brand Reputation Compliance Global Standards)
- IFS Food Higher Level
- FSSC 22000 v6
- SQF (Safe Quality Food)
- HACCP / ISO 22000
- Soil Association (UK organic)
- EU Organic / USDA NOP
- Non-GMO Project Verified
- Vegan Society / V-Label
- ISO 14040 / 14044 / 14046 (LCA)
- B Corp Certification
- Trade shows referenced: Gulfood (Dubai), PLMA (Amsterdam), Speciality & Fine Food Fair (London), Food Hotel Asia (Singapore), Beviale (Nuremberg), World of Coffee
- Communities referenced: Specialty Coffee Association, Barista Hustle, UK Barista Championship

---

## What we could not verify (honesty list)

- Live oat-milk SKU cards on Sysco, US Foods, Bidfood, and GFS — search URLs 404'd or 403'd on 2026-08-20.
- Live Alibaba, Thomasnet, and Europages supplier counts and listings — URLs returned 410 / 403 / empty.
- Live Oatly and Minor Figures foodservice page body content (URLs 404'd or JS-gated).
- Specific MOQ figures from any single supplier — MOQ numbers in this report are industry-standard knowledge.
- Specific certification badge presence on individual supplier homepages beyond what is named in each audit card.
- Verified CMS / framework for each site beyond best inference (Shopify patterns, Next.js hints, Danone corporate CMS).
- Mobile-specific sticky CTA / WhatsApp / animation behaviour for most audited sites — static WebFetch cannot render.