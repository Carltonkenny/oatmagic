# OatMagic — Phase 1 Research & Product Blueprint

> B2B-first website blueprint for **OatMagic**, a new bulk / foodservice oat-milk brand.
> **Status:** Phase 1 (research → decisions → requirements → architecture) complete. Phase 2 (implementation) is **not** in scope for this folder.
> **Last updated:** 2026-08-20.

---

## What this folder is

This folder holds the **implementation-ready blueprint** for the OatMagic website. Every recommendation is justified with reasoning (not generic praise), every major decision is recorded in a Decision Log, and every assumption / unknown is flagged.

The website is intended to be built in **Next.js** (App Router, TypeScript, Tailwind), targeting Indian HoReCa (cafés, restaurants, hotels, cloud kitchens, bakeries, distributors, private-label buyers) first and the curious consumer second. The site is positioned as a sales-enablement tool — its job is to **make the B2B conversation faster, easier, and more confident**, not to process payment.

**Read order:**

| If you are… | Read first | Then |
|---|---|---|
| Suhas / business owner | `00_EXECUTIVE_SUMMARY.md` | `17_final_concept_roadmap.md`, `15_questions_decision_log_requirements.md` (Part A) |
| Engineering lead | `00_EXECUTIVE_SUMMARY.md` | `10_nextjs_technical_architecture.md`, `12_performance_accessibility_security.md`, `14_testing_engineering_workflow.md`, `15_questions_decision_log_requirements.md` (Part C — Requirements Matrix) |
| Brand / design lead | `00_EXECUTIVE_SUMMARY.md` | `05_design_system_direction.md`, `06_interaction_motion_2026_trends.md`, `04_homepage_wireframe.md` |
| Sales / commercial lead | `00_EXECUTIVE_SUMMARY.md` | `08_b2b_bulk_experience.md`, `02_business_objective_conversion.md`, `17_final_concept_roadmap.md` §5 |
| Everyone else | `00_EXECUTIVE_SUMMARY.md` | the file most relevant to your role above |

---

## Folder structure

```
OATMAGIC/
├── README.md                                     ← this file (entry point)
├── 00_EXECUTIVE_SUMMARY.md                       ← start here
└── research/
    ├── 01_market_competitors_personas.md         ← 12 brands audited + 6 personas + 12 differentiation opportunities
    ├── 02_business_objective_conversion.md        ← objective, funnel, CTA strategy, forms architecture
    ├── 03_information_architecture_sitemap.md    ← sitemap, page-by-page spec, cross-page IA decisions
    ├── 04_homepage_wireframe.md                  ← section-by-section homepage blueprint + ASCII hero
    ├── 05_design_system_direction.md             ← brand axes, color (OKLCH), type, components, tokens
    ├── 06_interaction_motion_2026_trends.md      ← 25 motion patterns classified + reduced-motion policy
    ├── 07_product_experience.md                  ← product page structure, SKU taxonomy
    ├── 08_b2b_bulk_experience.md                 ← the most important doc — quote / sample / distributor flows, WhatsApp deep-links
    ├── 09_mobile_ux.md                           ← mobile-first analysis with 5-tab bottom nav + perf budget
    ├── 10_nextjs_technical_architecture.md       ← stack decision matrix, App Router, project structure
    ├── 11_seo_content_strategy.md                ← intent map, page-level SEO, content cadence
    ├── 12_performance_accessibility_security.md  ← CWV targets, WCAG 2.2 AA, security headers
    ├── 13_analytics_strategy.md                  ← Plausible over GA4, event taxonomy, lead funnel
    ├── 14_testing_engineering_workflow.md        ← Vitest + Playwright + axe + Lighthouse CI + ADR policy
    ├── 15_questions_decision_log_requirements.md ← 88 questions for Suhas + 90-row Master Decision Log + 87-row Requirements Matrix
    ├── 16_risks_unknowns.md                      ← 40 unknowns, 25 risks, 15 open assumptions, critical path
    └── 17_final_concept_roadmap.md               ← the synthesis: concept name, why it works, 6-phase roadmap
```

---

## What is **not** in this folder (and why)

| Item | Why |
|---|---|
| Next.js project / code | Phase 2 begins after Suhas answers the P0 questions in file 15. |
| Pricing decisions | Pricing requires business input (margin model, channel rules). |
| Brand assets (logo, photos, copy) | All use **disciplined placeholders** flagged in file 05. |
| Marketing claims | All sustainability / certification / customer logos require written permission — see file 16. |
| Final legal text (T&C, Privacy) | Drafted placeholders only; legal review needed before launch. |
| Domain DNS access | Required from Subramanya — see file 15, Domain/hosting questions. |

---

## Headline numbers (the contract)

These are the P0 launch bars. **Do not change without re-running the Decision Log.**

| Bar | Target | Source |
|---|---|---|
| **Performance (LCP, mobile 4G)** | < 2.0 s | `12_performance_accessibility_security.md` |
| **Performance (INP)** | < 200 ms | `12_performance_accessibility_security.md` |
| **Performance (CLS)** | < 0.1 | `12_performance_accessibility_security.md` |
| **JS budget (per route)** | < 200 KB | `12_performance_accessibility_security.md` |
| **Lighthouse mobile** | ≥ 90 | `14_testing_engineering_workflow.md` |
| **Accessibility** | WCAG 2.2 AA | `12_performance_accessibility_security.md` |
| **Forms at launch** | 4 (Quote, Sample, Distributor, General) | `08_b2b_bulk_experience.md` |
| **Pages at launch** | 16 | `17_final_concept_roadmap.md` §6 |
| **Languages at launch** | English only | `17_final_concept_roadmap.md` §6 |
| **Pricing visibility** | Quote-only (no public B2B pricing) | `17_final_concept_roadmap.md` §3 |
| **Account creation** | None at v1 | `17_final_concept_roadmap.md` §6 |
| **Dark mode** | v1.1 (tokens ready day-1) | `05_design_system_direction.md` |

---

## Stack at a glance

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 15 (App Router)** | RSC + ISR; one runtime to operate |
| Language | **TypeScript** (strict) | Type safety at module boundaries |
| Styling | **Tailwind v4** (oxide, OKLCH tokens) | Performance, theming, RSC compatibility |
| CMS | **MDX + Git at v1**; defer Sanity to v1.1 | YAGNI for ~30 pages |
| Animation | **Motion + Lenis + GSAP ScrollTrigger** (role-separated) | Best 2026 default for B2B restraint |
| Analytics | **Plausible** over GA4 | 1 KB vs 45 KB; DPDP-ready |
| Bot protection | **Cloudflare Turnstile** (invisible) | Zero-UX anti-spam |
| Email | **Resend** (transactional) | DX, deliverability, free tier |
| CRM | **Notion as stop-gap** | Adapter pattern → HubSpot/Pipedrive drop in later |
| Hosting | **Vercel** | Single deploy; preview per PR |
| CI | **GitHub Actions** | Branch protection + required checks |
| Tests | **Vitest + Playwright + axe + Lighthouse CI + Snyk** | Layered as documented in `14_*.md` |

Full reasoning for each choice lives in `10_nextjs_technical_architecture.md` (the Decision Log alone has 14 entries).

---

## The recommended concept (one paragraph)

**Field-to-Form Bulk-Oat Platform** — a B2B-first, lead-generation website for a foodservice-engineered oat-milk brand. **Quote-first, not buy-first.** **WhatsApp-first, form-second.** Procurement-grade trust surface (spec sheet PDF, certifications, audit summary) on every product page. Editorial restraint, not design-blog novelty. Stack is boring on purpose: engineered for performance (LCP < 2.0 s), accessibility (WCAG 2.2 AA), and operational humility. India launch, English only, single domain, no D2C at v1.

Full position in `17_final_concept_roadmap.md` §3.

---

## What blocks Phase 2

The top 10 must-have answers from Suhas before any Phase 2 work starts. Full 88-question list is in `15_questions_decision_log_requirements.md` Part A.

1. **Brand identity** — logo, palette, type, three brand descriptors, voice
2. **WhatsApp number ownership** + a sales-DRI email
3. **SKU list confirmed** (3 SKUs at launch)
4. **Certifications list** — what is held vs. planned (FSSC, FSSAI, BIS, Halal, Kosher, ISO 22000)
5. **Bulk specs** — MOQ, lead time, formats, packs
6. **Sustainability claims** that can be backed by data
7. **Customer logos** with written permission
8. **Legal entity + GSTIN** + privacy + T&C draft
9. **Domain + DNS owner** + hosting target
10. **A clear single-launch DRI** (decision rights + timeline)

---

## Critical path

```
Suhas answers P0 questions  →  Phase 0 (1 wk: repo + CI + hosting + DNS)
                             →  Phase 1 (2 wk: design system + IA + copy + CMS seed)
                             →  Phase 2 (4 wk: build MVP — all P0 pages + 4 forms)
                             →  Phase 3 (1 wk: CWV + a11y + security + SEO hardening)
                             →  Phase 4 (1 wk: beta + staging + sign-off)
                             →  Phase 5 (1 day: launch)
                             →  Phase 6 (ongoing: analytics + content cadence)
```

Total estimated timeline to launch: **~9 weeks from when the top 10 questions are answered.**

---

## Research methodology and limitations

**What we did:**

- Live WebFetch audits of 12 direct oat-milk / plant-milk brands and 6+ B2B / ingredient competitors (Oatly, Minor Figures, Califia Farms, Alpro, Chobani, Planet Oat, Silk, Elmhurst 1892, Good Karma, Mooala, Pacific Foods, Forager Project, plus B2B players Morning Foods, Tetra Pak, Tree Top, Bidfood, GFS, US Foods, Martin-Brower). Where a page 404'd, JS-gated, or returned empty, the gap is explicitly flagged in `01_*.md`.
- WebSearch for 2026 design / motion / Next.js / accessibility / SEO / analytics benchmarks.
- All major claims have sources inline.

**What we did not do (and why):**

- No code, no Next.js scaffold, no UI implementation — that's Phase 2 and requires the P0 answers above.
- No on-site interviews with buyers — Stage 2 (post-launch) consideration.
- No load-testing — Stage 2.
- No brand asset creation — Suhas / brand team.

**Known gaps the business team should know:**

- WebSearch returned empty result blocks for many keyword queries in this environment; primary competitor observations came from direct WebFetch on known URLs. Sources are listed at the bottom of each file.
- The synthesis agent ran in parallel with the other six research agents — it has now been resumed to patch the Master Decision Log "(pending)" citations against the actual source files. If you still see "(pending)" anywhere, that file needs a refresh; the patch should be in by the time you open the folder.

---

*Last updated 2026-08-20.*
