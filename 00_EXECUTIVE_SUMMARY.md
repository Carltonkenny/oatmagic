# OatMagic — Executive Summary

> **Phase 1 deliverable in one document.** What we found, what we believe, why we believe it, what we need from Suhas, what we build first.
> **Last updated:** 2026-08-20.
> **Status:** Research complete; Phase 2 (build) is unblocked the moment the top 10 P0 questions below are answered.

---

## 1. What I found

- **B2B-first oat milk is a real whitespace in India.** Global leaders (Oatly, Alpro, Minor Figures, Califia, Chobani, Elmhurst 1892) have set the HoReCa bar internationally; in India, the category is fragmented and the bulk / foodservice playbook is under-developed. The biggest sustainable moat is not a fancier liquid — it is a sharper B2B funnel.
- **Three universal gaps in the audited set** (`01_*.md`):
  1. No audited brand publishes an **ungated PDF spec sheet** for its barista / professional line.
  2. **MOQ is universally hidden** behind a contact form — even when there is no good commercial reason to hide it.
  3. **Transparent B2B storytelling is rare** — most "bulk" pages are PDF downloads, not real product surfaces.
- **Buyers buy on three things, in this order:** (a) taste and barista performance, (b) operational fit (MOQ, pack size, lead time, certifications), (c) trust (factory footprint, named buyers, sustainability with numbers). Brand story is a tiebreaker.
- **The "oat-milk as wellness drink" angle is crowded.** The defensible position is "engineered for foodservice" — a clean, neutral, tech-forward story that lets HoReCa buyers defend the price internally.
- **Conversion does not happen in cart.** B2B conversion happens in a sales conversation. The website's job is to make the conversation easier, faster, and more confident — not to process payment.
- **WhatsApp is the single most important CTA in India.** For HoReCa, phone + WhatsApp beat web forms for speed. Phone + WhatsApp as the **primary** CTA, web forms as the secondary for procurement teams.
- **The 2026 design language** has moved toward typography-driven editorialism, restrained motion, and visible "we are the boring, fast, trustworthy option" restraint. Heavy 3D and custom cursors are out for B2B; visible focus + measured reveal + Lenis smooth scroll + Motion library are in (`06_*.md`).
- **A boring Next.js + Tailwind + Motion stack is the right choice for this brief.** Vercel + Plausible + Cloudflare Turnstile + Resend + Notion-as-stop-gap-CRM gets the launch to ~9 weeks without re-platforming risk (`10_*.md`, `13_*.md`).

Honest research gaps: WebSearch returned empty result blocks for several keyword queries in this environment; primary competitor observations came from direct WebFetch on known URLs. Where a page 404'd or JS-gated, the gap is flagged in `01_*.md`. The synthesis pass for the Master Decision Log ran in parallel with the source research files and has been resumed to patch "(pending)" citations against the actual source files.

---

## 2. What I believe OatMagic should do

Ship a **B2B-first, lead-generation website** that treats the Indian HoReCa buyer as the primary persona and the curious consumer as the secondary. The site earns the conversation by being **the most operationally credible oat-milk brand in the country** — clear specs, transparent certifications, fast sample, fast quote, and a WhatsApp-first path that converts at the speed of India's smallest business. The tech stack is boring on purpose: it is engineered for performance, accessibility, and operational humility, not for design-blog novelty.

The recommended concept name is **"Field-to-Form Bulk-Oat Platform"** — oats from the field become a form (sample, quote, distributor) on the site. The word "platform" signals that the site is a tool for the buyer's procurement workflow, not a brochure.

Full position in `17_final_concept_roadmap.md` §3.

---

## 3. Why I believe OatMagic should do it

| Position | Reasoning | Counter / objection | Why we still recommend |
|---|---|---|---|
| B2B-first, not D2C | HoReCa and distributor deals have ACVs 100–1000× a single D2C order | "A consumer-friendly brand lifts B2B" | A B2B-first site **can grow into D2C** without a rebuild if the IA, CMS, and product schema are kept clean. The reverse — a D2C site that adds bulk — requires ripping out the cart and re-theming. B2B-first is the cheaper direction. |
| WhatsApp-first | HoReCa buyers, distributors, even large chains expect to text before they email | "A chatbot is more 'modern'" | Chatbots add cost, latency, and a privacy surface. For HoReCa the conversation is fast, asymmetric, and personal. WhatsApp Business is the Indian ground truth. |
| Quote-only pricing at v1 | Public B2B prices leak margin to resellers and create support burden | "Buyers want prices on the site" | The audited B2B set (Cargill, Tate & Lyle, Barry Callebaut, Martin-Brower) almost universally hides prices. The cost of public pricing on a category like this is real. We can revisit for v2 once we know margin behaviour. |
| Spec-sheet PDF on every product page | Universal gap in the audited set; this is the single highest-leverage content asset on day one | "PDFs feel dated" | The PDF is not marketing — it is the procurement artefact. A procurement manager will *save* and *forward* it. That is precisely the share that drives qualified leads. |
| MOQ visible per SKU | Universal gap; letting small buyers self-qualify converts them faster than any funnel | "Showing MOQ scares away small fish" | Showing MOQ scares away *unqualified* small fish and converts *qualified* small fish. The latter is what wins revenue. The former was never going to close anyway. |
| Next.js + Tailwind + Motion + Plausible | One runtime, one deploy, mobile-first CWV, WCAG 2.2 AA reachable, free tier sustains 100k MAU | "A low-code stack is faster to launch" | For 5 pages, sure. For 16 pages + 4 multi-step forms + ISR + RSC + structured data + Lighthouse-gated CI, a low-code stack will hit walls in 90 days. The cost of switching later is higher than the cost of building right now. |
| Single domain, no D2C at v1 | Operational simplicity; preserves SEO equity | "Split for cleanliness" | Splits SEO equity and doubles ops. The IA and CMS model can stay clean inside one site. Revisit at 100k MAU or when subscription economics justify the rebuild. |

---

## 4. What we still need from Suhas

The top 10 must-haves before Phase 2 (build) starts. The full 88-question list is in `15_questions_decision_log_requirements.md` Part A; the open unknowns register is in `16_risks_unknowns.md`.

| # | Need | Why | Blocks |
|---|---|---|---|
| 1 | Brand identity — logo, palette, type, three brand descriptors, voice | Every downstream asset is a placeholder until this is confirmed | Phase 1 |
| 2 | WhatsApp number ownership + a sales-DRI email | Primary mobile CTA points at a real number | Phase 2 |
| 3 | SKU list confirmed | Determines product taxonomy + IA | Phase 2 |
| 4 | Certifications list (held vs. planned) | Trust strip, product page trust surface, structured-data `hasCredential` | Phase 2 |
| 5 | Bulk specs (MOQ, lead time, formats, packs) | Product page substance, quote-form defaults | Phase 2 |
| 6 | Sustainability claims backed by data | Sustainability section; legal exposure if aspirational | Phase 2 |
| 7 | Customer logos with written permission | Homepage trust strip + product pages | Phase 2 |
| 8 | Legal entity + GSTIN + privacy + T&C draft | Compliance posture + form consent copy | Phase 2 |
| 9 | Domain + DNS owner + hosting target | Subramanya controls this; we need confirmed access | Phase 0 |
| 10 | A clear single-launch DRI (decision rights + timeline) | Without this the team thrashes | Phase 0 |

---

## 5. What we should build first

**P0 launch contract** (the line between research and engineering):

| Surface | What ships at launch | What does NOT ship |
|---|---|---|
| **Pages (16)** | Home, /products index + /products/[sku] (3 SKUs), /bulk, /distributors, /about, /quality, /sustainability, /contact, /sample, /quote, /terms, /privacy, /cookies, /thank-you (per form), 404 | careers, press, blog content production, blog skeleton only |
| **Forms (4)** | Quote (multi-step), Sample (multi-step), Distributor (multi-step), General Contact (single-step) | newsletter, account signup |
| **Integrations** | Resend (email), WhatsApp deep-link, Postgres (lead log), Slack/email/WhatsApp lead-notification, Plausible, Cloudflare Turnstile, custom 1 KB cookie banner, GDPR/DPDP consent | GA4, Hotjar/Clarity, Crisp/Intercom, HubSpot at v1 (Notion-as-stop-gap) |
| **Performance bar** | LCP < 2.0 s, INP < 200 ms, CLS < 0.1, JS < 200 KB per route, Lighthouse mobile ≥ 90 | hero video, WebGL 3D, multi-MB JS bundles |
| **Accessibility bar** | WCAG 2.2 AA, screen-reader smoke test, keyboard test, reduced-motion default | AAA, dark mode (tokens ready; UI ships in v1.1) |
| **Security bar** | CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy, rate-limit on form endpoints, env-var secrets, DB backups | SSO, account-based submissions |

**Explicit non-goals at v1** (from `17_final_concept_roadmap.md` §6):

- Cart / checkout / D2C purchase
- Customer login / account portal
- Multi-language (English only)
- Blog content production (skeleton only)
- Newsletter / email list
- Full press kit PDF
- Live chat widget
- AI chatbot
- Dark mode UI (tokens ready, ships v1.1)
- Mobile app
- Careers ATS
- Loyalty / referral programme

Scope creep is the #1 launch killer. Every feature above is **P2 or later** unless a Phase-2 user test shows otherwise.

---

## 6. Recommended stack at a glance

| Layer | Choice | Why this, not the alternative | Where the full reasoning lives |
|---|---|---|---|
| Framework | Next.js 15 (App Router) | Performance + DX; RSC + ISR for marketing pages | `10_nextjs_technical_architecture.md` (Decision #1–5) |
| Language | TypeScript strict | Type safety at module boundaries | `10_nextjs_technical_architecture.md` |
| Styling | Tailwind v4 + OKLCH tokens | Oxide engine, RSC compatibility, future-proof theming | `10_nextjs_technical_architecture.md`, `05_design_system_direction.md` |
| CMS | MDX + Git at v1; defer Sanity to v1.1 | YAGNI for ~30 pages; Sanity when editors need it | `10_nextjs_technical_architecture.md` |
| Animation | Motion + Lenis + GSAP ScrollTrigger | Role-separated; best 2026 default for B2B restraint | `06_interaction_motion_2026_trends.md` |
| Analytics | Plausible | 1 KB vs GA4's 45 KB; DPDP-ready | `13_analytics_strategy.md` |
| Bot protection | Cloudflare Turnstile (invisible) | Zero-UX anti-spam | `10_nextjs_technical_architecture.md` |
| Email | Resend | DX + deliverability + free tier | `10_nextjs_technical_architecture.md` |
| CRM | Notion as stop-gap | Adapter pattern → HubSpot/Pipedrive drop in later | `10_nextjs_technical_architecture.md` |
| Hosting | Vercel | Single deploy; preview per PR | `10_nextjs_technical_architecture.md`, `22_deployment_architecture` (folded into file 10) |
| CI | GitHub Actions | Branch protection + required checks | `14_testing_engineering_workflow.md` |
| Tests | Vitest + Playwright + axe + Lighthouse CI + Snyk | Layered posture | `14_testing_engineering_workflow.md` |
| Browser matrix | Chromium latest + Safari iOS latest 2 + Android Chrome latest 2 + Firefox latest | Realistic for B2B site | `14_testing_engineering_workflow.md` §4.9 |

---

## 7. Six-phase roadmap (timeline-agnostic)

| Phase | Deliverable | Duration | Gate | Exit |
|---|---|---|---|---|
| **0 — Foundation** | Repo, lint, type-check, CI, ADR template, design tokens, hosting accounts (Vercel + Neon + Resend + Plausible), domain + DNS, GitHub repo, runbook skeleton | 1 wk | DNS resolves, hosting deploys, CI runs | Blank Next.js on a staging URL |
| **1 — Design + Content + IA** | Wireframes, brand identity v1, design system, sitemap, copy deck (homepage, products, bulk, about, quality), CMS content model, photography shot-list | 2 wks | Brand owner approves identity v1; copy signed off | Figma with all v1 screens + CMS seeded |
| **2 — Build (MVP)** | All 16 P0 pages, all 4 forms, spec-sheet PDF generation, design system, motion library, analytics, cookie consent, lead routing, spam protection | 4 wks | Visual review (brand) + functional review (sales DRI) | All P0 routes pass acceptance; all forms route to email + Slack |
| **3 — Hardening** | Lighthouse CI gate, structured data, robots.txt, sitemap, OG images, security headers, GSC submission, accessibility audit | 1 wk | Lighthouse mobile ≥ 90 on every key route; axe-core zero critical; headers verified | 200-page audit report, no P0s |
| **4 — Beta + Staging** | Staging deploy, 5–10 HoReCa beta-tester sessions, feedback form, internal walkthrough | 1 wk | ≥ 5 sessions observed; no P0 bugs | "Ready to launch" sign-off from Suhas |
| **5 — Launch** | DNS cut-over, SSL, sitemap submission, social, internal announcement, runbook live | 1 day | All systems green; on-call rotation active | Site live at `oatmagic.com` |
| **6 — Post-launch** | Weekly analytics review, 1 blog/2 weeks, quarterly Lighthouse audit, monthly lead-routing review, monthly content audit | ongoing | Cycle fully run-rate; v1.1 scope defined | v1.1 plan signed off |

Total estimated timeline from the moment the top 10 P0 questions above are answered: **~9 weeks to launch.**

---

## 8. Top 5 risks + contingencies

Full 25-risk table in `16_risks_unknowns.md`. The five that could derail launch:

| # | Risk | Likelihood | Impact | Contingency |
|---|---|---|---|---|
| 1 | Brand assets not ready at launch | Med | High | Design system accepts placeholder tokens; swap on delivery — **no rebuild**. |
| 2 | Compliance scope creep (DPDP / GDPR / sustainability claims) | Med | High | Legal review on every claim; "in progress" copy instead of aspirational claims. |
| 3 | Lead leakage (form → wrong inbox, no Slack alert) | Med | High | Multi-channel routing + 60-second test before launch. |
| 4 | Performance / animation budget overrun | Med | High | Lighthouse CI gate; per-route JS budget; reduced-motion default. |
| 5 | Customer logo misuse (no permission) | Low | High | Permission checklist + sign-off before publishing. |

---

## 9. Top 15 decisions (master log)

Full 90-row Master Decision Log in `15_questions_decision_log_requirements.md` Part B. The 15 that stand above the rest:

| # | Decision | Recommendation | Why |
|---|---|---|---|
| 1 | Single site (no subdomain split) | `oatmagic.com` as one site | Operational simplicity + SEO equity |
| 2 | Primary CTA | "Request a quote" | B2B is the revenue path |
| 3 | Secondary CTA | WhatsApp deep-link | HoReCa prefers text |
| 4 | Form strategy | Multi-step (sample/quote/distributor) | Lower abandonment on mobile |
| 5 | Frontend stack | Next.js (App Router) + TypeScript + Tailwind | Performance + DX |
| 6 | CMS | MDX + Git at v1 | YAGNI for 30 pages |
| 7 | Hosting | Vercel | One runtime, one deploy |
| 8 | Performance targets | LCP < 2.0 s, INP < 200 ms, CLS < 0.1 | Achievable on Indian mobile 4G |
| 9 | Accessibility target | WCAG 2.2 AA | Standard B2B requirement |
| 10 | Analytics | Plausible | 1 KB, DPDP-ready, no banner needed |
| 11 | Pricing visibility | Quote-only at v1 | Avoids margin leakage |
| 12 | Account creation | None at v1 | Reduces friction + compliance |
| 13 | Languages | English only at v1 | Translation cost vs payoff unfavourable |
| 14 | Hero media | Static at v1 | Removes dependency on missing assets |
| 15 | Out-of-scope at v1 | Cart / D2C / login / multi-lang / blog | Launch surface is B2B lead-gen |

---

## 10. Where to go next

| You want to… | Open |
|---|---|
| Read the full blueprint | `17_final_concept_roadmap.md` |
| See the 88 questions for Suhas | `15_questions_decision_log_requirements.md` Part A |
| See every recorded decision (90 entries) | `15_questions_decision_log_requirements.md` Part B |
| See the requirements matrix (87 P0–P3 rows) | `15_questions_decision_log_requirements.md` Part C |
| Understand the B2B flow in detail | `08_b2b_bulk_experience.md` |
| Pick the conversion KPIs | `13_analytics_strategy.md` §6 |
| Critique the homepage design | `04_homepage_wireframe.md` |
| Critique the brand direction | `05_design_system_direction.md` |
| Audit the stack choice | `10_nextjs_technical_architecture.md` |
| Hand it to an engineer | `14_testing_engineering_workflow.md` |

---

*End of executive summary. Open `17_final_concept_roadmap.md` for the synthesis narrative, or `15_questions_decision_log_requirements.md` for the team contract.*

*Last updated 2026-08-20.*
