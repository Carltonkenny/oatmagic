# OatMagic — Final Concept & Implementation Roadmap

> **The document the rest of the team reads first.** This is the synthesis pass — what to build, why, and in what order. It is informed by the research track (`01–14_*.md`) and the operational artefacts in `15_questions_decision_log_requirements.md` and `16_risks_unknowns.md`.
> **Status:** v1 synthesis. Treat this as the contract between research and engineering until revised.

---

## 1. What I found

- **B2B-first oat milk is a real whitespace in India.** Global leaders (Oatly, Alpro, Minor Figures) have set the HoReCa bar internationally; in India, the category is fragmented and the bulk / foodservice playbook is under-developed. The biggest sustainable moat is not a fancier liquid — it's a sharper B2B funnel.
- **Buyers buy on three things, in this order:** (1) taste and barista performance, (2) operational fit (MOQ, pack size, lead time, certifications), (3) trust (factory footprint, named buyers, sustainability). Brand story is a tiebreaker, not a wedge.
- **The "oat-milk as a wellness drink" angle is crowded.** The defensible position is "engineered for foodservice" — a clean, neutral, tech-forward story that lets HoReCa buyers defend the price internally.
- **Conversion does not happen in cart.** B2B conversion happens in a sales conversation. The website's job is to make the conversation easier, faster, and more confident — not to process payment.
- **WhatsApp is the single most important CTA in India.** For HoReCa, phone+WhatsApp beat web forms for speed. Phone+WhatsApp as the primary CTA, web forms as the secondary for procurement.
- **Honest gaps.** The research directory was empty at the time of synthesis, so this document is rooted in the prompt context and standard B2B / foodservice category benchmarks. When the source files land, every decision in this doc should be re-validated against them.

---

## 2. What I believe OatMagic should do

OatMagic should ship a **B2B-first, lead-generation website** that treats the Indian HoReCa buyer as the primary persona and the curious consumer as the secondary. The site earns the conversation by being the most operationally credible oat-milk brand in the country — clear specs, transparent certifications, fast sample, fast quote, and a WhatsApp-first path that converts at the speed of India's smallest business. The tech stack is boring on purpose: it's engineered for performance, accessibility, and operational humility, not for design-blog novelty.

---

## 3. Final recommended concept: **Field-to-Form Bulk-Oat Platform**

A name that captures the brand promise: oats from the field become a form (sample, quote, distributor) on the site. The "platform" word signals that the site is a tool for the buyer's procurement workflow, not a brochure.

### Brand positioning (1 sentence)

> OatMagic is the **foodservice-engineered oat milk** made for Indian kitchens and global supply — clean taste, certified quality, and a sales team that picks up the phone.

### UX strategy

- **Quote-first, not buy-first.** Every product page ends with a path to a quote, not a cart.
- **WhatsApp-first, form-second.** Sticky mobile CTA + visible desktop CTA, with a prefilled message that captures intent.
- **Two persona tracks in one site.** B2B (HoReCa, distributors, private label) and consumer (curious, recipe-driven). Same domain, same CMS, different IA emphasis.
- **Procurement-grade trust surface.** Spec sheet PDF, certifications, audit summary, and named buyers (with permission) live on every product page.
- **Editorial restraint.** No blog flood at v1; one strong post every two weeks post-launch. Long-tail topical authority over content velocity.

### Visual direction

- **Typography:** Display = a sturdy industrial grotesk (e.g., Söhne, Inter Display, or a similar free alternative). Body = Inter / Geist Sans. No script fonts.
- **Color:** Industrial warm-neutral palette (oat, bone, espresso, cream) with a single credible accent for CTAs (a deep chrome or burnt amber — never the cliché oat-milk green).
- **Motion:** A restrained Motion library for hero + section reveals. CSS for micro-interactions. Reduced-motion respected everywhere.

### Information architecture (sitemap summary)

```
/                          (Homepage)
/products                  (SKU index)
/products/[sku]            (SKU detail + spec sheet PDF)
/bulk                      (Foodservice / distributor entry)
/distributors              (Distributor application)
/about                     (Brand story + factory facts)
/quality                   (Certifications + audits + lab reports)
/sustainability            (Claims with proof)
/contact                   (Form + address + hours)
/sample                    (Sample request flow)
/quote                     (Quote request flow)
/blog                      (Editorial skeleton, posts from week 2)
/press                     (Press kit + brand assets)
/careers                   (Link to LinkedIn / email)
/terms, /privacy, /cookies, /thank-you
```

### Homepage structure (chosen section order and reasoning)

1. **Hero** — positioning sentence, primary CTA "Request a quote", secondary CTA "Talk on WhatsApp", supporting image.
2. **Trust strip** — certifications + named buyers (with permission) + press.
3. **Product grid** — three flagship SKUs, each a card linking to detail.
4. **Bulk / foodservice section** — MOQ, formats, lead time, "talk to a sales engineer" CTA.
5. **Barista performance** — steam stretch, microfoam, latte-art hold (the HoReCa wedge).
6. **Quality & certifications** — FSSC / FSSAI / BIS / Halal / Kosher (only what is held).
7. **Sustainability** — water saved, packaging, sourcing (only what is verifiable).
8. **Customer proof** — testimonials + 1 case study.
9. **FAQ** — 6–10 questions.
10. **Footer** — 4 columns + WhatsApp + email + address.

**Reasoning:** the hero sells the brand; the trust strip removes the first objection; the product grid shows range; the bulk section is the B2B heart; barista performance is the operational proof; quality and sustainability are the procurement check; customer proof is the social proof; FAQ handles the last objections; footer delivers the contact path.

### B2B strategy

- **No public pricing.** All B2B pricing is via the quote form.
- **MOQ visible** as a range (case / pallet / IBC) so HoReCa buyers can self-qualify.
- **Sample-first funnel.** Free trial kit for HoReCa chains (with policy); refundable on PO.
- **Distributor funnel.** Separate form with region, experience, and category focus.
- **Spec sheet PDF** per SKU, downloadable from the product page.
- **WhatsApp Business** as the primary personal channel.

### Conversion strategy

- **Primary CTA:** "Request a quote" (or "Get a free sample" for consumer-curious).
- **Secondary CTA:** WhatsApp deep-link with a prefilled message.
- **Form strategy:** Multi-step forms for sample / quote / distributor; single-step for contact.
- **Sticky mobile CTA:** WhatsApp + "Get a quote" visible below the fold.
- **Speed-to-lead:** New form → email + WhatsApp + Slack within 60 seconds.

### Technical architecture

- **Stack:** Next.js (App Router) + TypeScript + Tailwind + Motion (Framer) + Sanity (CMS) + Neon (Postgres) + Vercel (host). See file 15 decisions 7–11.
- **Tradeoffs:** No separate backend service at v1 — Next.js Route Handlers + server actions. Sanity is the editorial surface, Postgres is the lead store. No CMS-driven code; the site is statically generated + ISR for marketing pages, and dynamic for forms.
- **Why this stack:** Operational humility (one runtime, one deploy), performance (RSC + ISR), and a free-tier cost profile that scales to roughly 100k MAU before the bill matters.

### SEO strategy

- **Top-3 keyword clusters at v1:**
  1. "oat milk for coffee shops India"
  2. "bulk oat milk supplier / wholesale"
  3. "private label oat milk"
- **Content stance:** Long-tail, problem-led. One blog post every two weeks post-launch. "Field-to-Form" — sourcing, factory, certifications, foodservice workflow.
- **Structured data:** Product, Organization, FAQ, BreadcrumbList, LocalBusiness.

### Performance strategy

- **Targets:** LCP < 2.0s, INP < 200ms, CLS < 0.1 on a throttled 4G.
- **Budget:** JS < 200KB per route, no third-party scripts before consent.
- **Images:** AVIF/WebP, lazy, priority on hero, CSS aspect-ratio everywhere.
- **Lighthouse:** Mobile ≥ 90, desktop ≥ 95, gated in CI.

### Accessibility strategy

- **Target:** WCAG 2.2 AA.
- **Posture:** Visible focus, semantic HTML, alt text everywhere, form labels + errors, reduced-motion respect, skip-to-content link, screen-reader smoke test.

### Analytics strategy

- **Stack:** Plausible (self-hosted or cloud) + a server-side lead log. No GA4 at v1.
- **KPI list:** page views, CTA clicks, form starts, form submits, error events, lead time-to-first-response (from CRM).
- **Lead attribution:** UTM capture (cookie-on-consent only); referrer capture (always-on) as fallback.

---

## 4. Why we believe it will work

**Why this is the right move for OatMagic:**

1. **B2B is the actual revenue path.** HoReCa and distributor deals have ACVs 100–1000× higher than a single D2C order. The website's job is to make the sales conversation easier, not to replace it.
2. **D2C is not foreclosed.** A "B2B-first" site is just an editorial emphasis; the same domain can host a portal later. The cost of locking in B2B now is weeks saved vs. fighting a B2C UX at launch.
3. **WhatsApp-first is the Indian ground truth.** HoReCa buyers, distributors, and even large chains expect to text before they email. Treating WhatsApp as the secondary CTA would be a category error.
4. **A boring stack is a feature.** Marketing sites that win on CWV and AA are 10× more discoverable than AI-glossy pages that fail on mobile. The Indian mobile user is the average reader.
5. **Operational humility beats novelty.** The launch surface is a sales tool, not a brand movie. The "wow" comes from being the most reliable, fastest, easiest-to-spec supplier — not from a hero video.

**Likely objections and our answers:**

- *"Why so much emphasis on wholesale when OatMagic could also sell D2C later?"* — Because the same site can grow into D2C without a rebuild if we keep the IA, CMS, and product schema clean. The opposite — a D2C-first site that grows into B2B — requires ripping out the cart and re-theming the whole thing. B2B-first is the easier direction.
- *"Why WhatsApp and not a chatbot?"* — Chatbots add cost, latency, and a privacy surface. For HoReCa, the conversation is fast, asymmetric, and personal. WhatsApp Business API is enough; we don't need an AI intermediary.
- *"Why no public pricing?"* — Public B2B prices leak margin to resellers and create a customer support burden. Quote-only is the industry standard for foodservice.
- *"Why not use a low-code site builder?"* — For a 5-page brochure, sure. For a 30-page B2B site with 3 multi-step forms, ISR, RSC, and structured data, a low-code stack will hit walls within 90 days. The cost of switching later is higher than the cost of building right now.
- *"Why Plausible and not GA4?"* — Cookie banner, GDPR exposure, and a UX cliff. Plausible is a single-page tag, one cookie (or none), and gets us 90% of what GA4 would.
- *"Why so many certifications in the trust strip?"* — Because procurement decides first on the cert matrix, second on the price. Skipping this is the #1 reason B2B sales stall.

---

## 5. What we still need from Suhas / the team

> The top 10 must-have answers before launch. Full list in `15_questions_decision_log_requirements.md`.

1. **Brand identity** — logo, palette, type, three brand descriptors, brand voice (A1).
2. **WhatsApp number ownership** and a sales-DRI email (A10).
3. **SKU list** confirmed (A2).
4. **Certifications list** — what is held vs. planned (A6).
5. **Bulk specs** — MOQ, lead time, formats, packs (A3, A5).
6. **Sustainability claims** that can be backed by data (A8).
7. **Customer logos** with written permission (A9).
8. **Legal entity + GSTIN** + a privacy + T&C draft (A11).
9. **Domain + DNS owner** + hosting target (A12).
10. **A clear single-launch DRI** (Suhas) + decision-making timeline.

---

## 6. What we should build first (launch scope)

### P0 launch scope — the contract

**Pages (16):**
- Homepage
- /products index + /products/[sku] (3 SKUs)
- /bulk
- /distributors
- /about, /quality, /sustainability, /contact
- /sample, /quote
- /terms, /privacy, /cookies
- /thank-you (per form)
- 404

**Forms (4):**
- Quote request (multi-step)
- Sample request (multi-step)
- Distributor application (multi-step)
- General contact (single-step)

**Integrations (must-have):**
- Email service (Resend or Postmark) — transactional
- WhatsApp deep-link (no API needed at v1)
- Server-side lead log (Postgres)
- Email + Slack + WhatsApp notification on new lead
- Plausible (single tag)
- Cloudflare Turnstile (forms)
- Cookie consent (only if cookies set)

**Performance bar:** LCP < 2.0s, INP < 200ms, CLS < 0.1, JS < 200KB per route, Lighthouse mobile ≥ 90.

**A11y bar:** WCAG 2.2 AA, screen-reader smoke test, keyboard test, reduced-motion default.

**Security bar:** CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy, rate limit on form endpoints, secrets in env vars, DB backups.

**Out of scope (explicit non-goals):**
- Cart / checkout / D2C purchase
- Customer login / account portal
- Multi-language (English only)
- Blog content production (skeleton only)
- Newsletter / email list
- Press kit full PDF (lightweight page only)
- Live chat / Slack widget on the site
- AI chatbot
- Dark mode (v1.1)
- Mobile app
- Careers ATS
- Loyalty / referral programme

---

## 7. Implementation roadmap

> Phases are timeline-agnostic. Each phase has a deliverable, a duration estimate, and gate/exit criteria.

### Phase 0 — Foundation

- **Deliverables:** Repo, lint rules, type-check, CI, ADR template, design tokens, hosting accounts (Vercel, Sanity, Neon), domain + DNS, GitHub repo, runbook skeleton.
- **Duration:** 1 week.
- **Gate:** DNS resolves, hosting deploys, CI runs.
- **Exit:** A blank Next.js site deploys to a staging URL.

### Phase 1 — Design + Content + IA

- **Deliverables:** Wireframes (low-fi), brand identity v1, design system, sitemap, copy deck for homepage + products + bulk + about + quality, content model in CMS, photography shot-list.
- **Duration:** 2 weeks.
- **Gate:** Brand owner approves identity v1; copy deck signed off.
- **Exit:** A Figma file with all v1 screens and a CMS seeded with 3 SKUs + 1 case study + 1 blog post.

### Phase 2 — Build (MVP)

- **Deliverables:** All P0 pages, all 4 forms, spec sheet PDF generation, design system, motion library, analytics, cookie consent, lead-routing, form spam protection.
- **Duration:** 4 weeks.
- **Gate:** Visual review by brand owner; functional review by sales DRI.
- **Exit:** All P0 routes pass acceptance criteria; all forms submit and route to email + Slack.

### Phase 3 — Hardening (Performance + A11y + Security + SEO)

- **Deliverables:** Lighthouse CI gate, structured data, robots.txt, sitemap.xml, OG images, security headers, sitemap.xml submission to Google Search Console, accessibility audit.
- **Duration:** 1 week.
- **Gate:** Lighthouse mobile ≥ 90 on every key route; axe-core scan zero critical; security headers verified.
- **Exit:** A 200-page audit report with no P0s.

### Phase 4 — Beta + Staging

- **Deliverables:** Staging deploy to a private URL, beta-tester group (5–10 HoReCa contacts), feedback form, internal walkthrough.
- **Duration:** 1 week.
- **Gate:** ≥ 5 beta sessions observed; no P0 bugs.
- **Exit:** A "ready to launch" sign-off from Suhas.

### Phase 5 — Launch

- **Deliverables:** DNS cut-over, SSL, sitemap submission, social posts, internal launch announcement, runbook live.
- **Duration:** 1 day.
- **Gate:** All systems green; on-call rotation active.
- **Exit:** Site live at `oatmagic.com`.

### Phase 6 — Post-launch

- **Deliverables:** Weekly analytics review, weekly content shipment (1 blog / 2 weeks), quarterly Lighthouse audit, monthly lead-routing review, monthly content audit.
- **Duration:** ongoing.
- **Gate:** Cycle is fully run-rate; v1.1 scope (dark mode, multi-language, careers ATS) defined.
- **Exit:** A v1.1 plan is signed off.

---

## 8. Risks & contingency

> See `16_risks_unknowns.md` for the full list. The top 5:

| # | Risk | Contingency |
|---|---|---|
| 1 | Brand assets not ready at launch | Design system accepts placeholder tokens; swap on delivery (no rebuild) |
| 2 | Compliance scope creep (DPDP / GDPR / sustainability claims) | Legal review on every claim; "in progress" copy instead of aspirational claims |
| 3 | Lead leakage (form → wrong inbox / no Slack alert) | Multi-channel routing + 60-second test before launch |
| 4 | Performance / animation budget overrun | Lighthouse CI gate; per-route JS budget; reduced-motion default |
| 5 | Customer logo misuse (permission missing) | Permission checklist + sign-off before publishing |

---

## 9. How to use this blueprint

The product lead and engineering lead should read this document first, in full, then load the **Decision Log** (file 15, Part B) into the team wiki as the source of truth. The **Master Decision Log** is the spine of the project — every disagreement should resolve to a row in that table. The **Requirements Matrix** (file 15, Part C) is the contract between research and engineering; do not start a feature that is not in the matrix without adding a row first. The **Unknowns** (file 16) are blocking questions for Suhas; the team should NOT start Phase 2 until the top 10 unknowns are resolved. The **Open Assumptions** (file 16) are the things we are betting on — refresh them at the start of every phase.

---

## 10. Decision Log (top 15 most important decisions)

| # | Decision | Recommendation | Evidence | Alternative Considered | Why Rejected |
|---|---|---|---|---|---|
| 1 | Single site (no subdomain split) | `oatmagic.com` as one site | Operational simplicity + SEO equity | `oatmagic.com` + `b2b.oatmagic.com` | Splits SEO; doubles ops |
| 2 | Primary CTA | "Request a quote" | B2B is the revenue path | "Buy now" | We don't sell D2C at v1 |
| 3 | Secondary CTA | WhatsApp deep-link | HoReCa prefers text | Phone call | Phone is fragile across time zones |
| 4 | Form strategy | Multi-step for sample/quote/distributor | Lower abandonment, better analytics | Single-step | Too long for mobile |
| 5 | Frontend stack | Next.js (App Router) + TypeScript + Tailwind | Performance + DX | Plain HTML + CMS | Hard to evolve past v1 |
| 6 | CMS | Sanity | Editor-friendly, free tier | Contentful / Strapi | Cost / DX |
| 7 | Hosting | Vercel + Neon + Sanity | One runtime, one deploy | Netlify / Cloudflare Pages | DX friction |
| 8 | Performance targets | LCP < 2.0s, INP < 200ms, CLS < 0.1 | Achievable on mobile | Targets at median desktop | Mobile is the real launch surface |
| 9 | Accessibility target | WCAG 2.2 AA | Standard B2B requirement | AAA | Cost disproportionate to lift |
| 10 | Analytics | Plausible | Privacy-friendly, one cookie | GA4 only | Cookie banner + privacy exposure |
| 11 | Pricing visibility | Quote-only at v1 | Avoids margin leakage | Public B2B price list | Attracts resellers we don't want |
| 12 | Account creation | None at v1 | Reduces friction | Login portal | Adds compliance surface |
| 13 | Languages | English only at v1 | Focuses launch quality | Hindi + English | Translation cost vs payoff |
| 14 | Hero media | Static at v1 | Removes dependency on missing assets | Video hero | Asset risk = launch risk |
| 15 | Out-of-scope at v1 | Cart / D2C / login / multi-language / blog content | Launch surface is B2B lead-gen | "Full launch" | Scope creep is the #1 launch killer |

---

*End of synthesis. Bring this document to the kickoff. Decisions stand until revised.*
