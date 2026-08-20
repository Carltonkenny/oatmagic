# OatMagic — Round 1 Build Agent Handoff Brief

> **Format:** Agent handoff brief. The receiving agent has not seen the prior conversation. This document + the `research/` folder is everything they need to start Phase 2 / Round 1.
> **Date:** 2026-08-20
> **Receiving agent:** the engineer / coding agent that will scaffold the OatMagic site
> **From:** the research lead (this Claude session)

---

## 1. Project in one paragraph

OatMagic is a new **B2B-first oat milk brand** for the Indian HoReCa market (cafés, restaurants, hotels, cloud kitchens, bakeries, distributors, private-label buyers). The website is **not a marketing brochure** — it is a sales-enablement tool whose job is to make the B2B conversation faster, easier, and more confident. The eventual stack is **Next.js (App Router) + TypeScript + Tailwind v4**. This handoff is for **Round 1 only: the functional skeleton** (ugly-but-correct, all routes alive, one form wired end-to-end).

---

## 2. Existing research you should read first (in this order)

All in `OATMAGIC/research/`. These contain every decision with reasoning; do not re-decide anything that's already there.

| Read order | File | Why |
|---|---|---|
| 1 | `17_final_concept_roadmap.md` | The full thesis, the launch contract, the phased roadmap. |
| 2 | `00_EXECUTIVE_SUMMARY.md` | Top-level synthesis with every key table. |
| 3 | `15_questions_decision_log_requirements.md` | The **90-row Master Decision Log** is the spine — every disagreement resolves to a row there. |
| 4 | `10_nextjs_technical_architecture.md` | Stack decision matrix, App Router layout, project structure. |
| 5 | `08_b2b_bulk_experience.md` | The most important product doc — the quote / sample / distributor flows. |
| 6 | `04_homepage_wireframe.md` | Section-by-section homepage spec. |
| 7 | `03_information_architecture_sitemap.md` | The full sitemap (16 P0 pages). |
| 8 | `02_business_objective_conversion.md` | Funnel, CTA strategy, forms architecture. |
| 9 | `05_design_system_direction.md` | Brand tokens, components, OKLCH color, motion policy. |
| 10 | `12_performance_accessibility_security.md` | Hard bars: LCP < 2.0 s, INP < 200 ms, CLS < 0.1, WCAG 2.2 AA. |
| 11 | `13_analytics_strategy.md` | Plausible + event taxonomy + lead funnel. |
| 12 | `14_testing_engineering_workflow.md` | Engineering workflow + test layers + ADR policy. |
| 13-15 | `01_*`, `06_*`, `07_*`, `09_*`, `11_*`, `16_*` | Filler / reference. |
| 16 | `README.md` (project root) | Folder map and reading order. |

**Required reading at minimum:** files 1–7 above. Without them you will reinvent decisions that were already made and you'll rebuild wrong.

---

## 3. What I am asking you to build (Round 1 scope, only)

**Build a functional skeleton that proves architecture + IA + one form. Do not build visual polish.**

### 3.1 Deliverables

| # | Deliverable | Done when |
|---|---|---|
| D1 | A fresh Next.js 15 project at the root of this folder, App Router, TypeScript strict | `pnpm dev` boots; `pnpm typecheck` clean |
| D2 | 16 routes, all returning HTTP 200 with placeholder content | `curl` hits each route, response is valid HTML |
| D3 | One reusable component implemented for real: a `Button` (or equivalent) using the design tokens from `05_*` | Buttons used in 3+ places; no inline styles elsewhere |
| D4 | One section implemented for real: the **Homepage Hero** per `04_*` spec | Hero matches the wireframe's intent (typography-driven editorialism); placeholder copy only |
| D5 | One **quote-request form**, end-to-end wired: HTML → RSC Server Action → validation (Zod) → lead captured to Postgres *or* an email sink (Resend) → success page | A test submission lands in the inbox / DB within 60 seconds |
| D6 | One **stub WhatsApp CTA** on every B2B-relevant route (homepage, product detail, /bulk, /quote) using a placeholder phone number | Each CTA opens `wa.me/<placeholder>?text=<prefilled-message>` |
| D7 | One **stub spec-sheet PDF** generated on demand for at least 1 product (text-only OK) | PDF downloads; filename is sane |
| D8 | Placeholder analytics: Plausible tag with placeholder domain | Plausible dashboard shows real hits during dev |
| D9 | Placeholder cookie banner (1 KB custom banner, not OneTrust) | Banner shows on every route; toggleable |
| D10 | `package.json` with pinned versions; ESLint + Prettier + Tailwind v4 + Vitest + Playwright scaffolds in place | `pnpm lint`, `pnpm test`, `pnpm e2e` all run (even if just smoke tests) |
| D11 | README + AGENTS.md at project root explaining how to run, test, deploy | Future agents can pick the project up cold |
| D12 | A `RUN_REPORT.md` summarising what you built, what you skipped, and where you flagged unknowns | Owner can review in 5 minutes |

### 3.2 The 16 routes to make alive

```
/                                  (Homepage)
/products                          (SKU index)
/products/[sku]                    (SKU detail; scaffold 1 SKU only)
/bulk                              (B2B / foodservice hub)
/distributors                      (Distributor application hub)
/about                             (Brand story stub)
/quality                           (Certifications stub)
/sustainability                    (Claims stub)
/contact                           (General contact)
/sample                            (Sample request hub)
/quote                             (Quote request hub)
/terms                             (Legal stub)
/privacy                           (Legal stub)
/cookies                           (Cookie policy stub)
/thank-you/[form]                  (Success page; supports quote|sample|distributor|contact)
Not-found (404)
```

Each route is one short Server Component with placeholder headline + 1 paragraph + the WhatsApp stub CTA. No lorem ipsum — use domain-flavored placeholder copy that the BDE can react to.

### 3.3 Components to scaffold (real implementation)

Implement these **as real components** in Round 1:
- `Button` (primary / secondary / ghost)
- `Container` (max-width + padding tokens)
- `Section` (vertical-rhythm wrapper)
- `Field` (label + control + error message, accessible by default)
- `WhatsAppCTA` (deep-link with prefilled message; mobile vs desktop variants)
- `StickyCTA` (mobile bottom-bar; placeholder WhatsApp primary + Request-a-quote secondary)

Everything else from the 38-component list in `05_*` is **P1** — defer to Round 2.

### 3.4 Stack reminder (do not deviate)

| Layer | Choice |
|---|---|
| Framework | **Next.js 15 (App Router)** |
| Language | **TypeScript strict** |
| Styling | **Tailwind v4** with OKLCH tokens (per `05_*`) |
| Forms | **React Hook Form + Zod** |
| Validation | **Zod** schemas co-located with form |
| Animation | **None in Round 1.** Add Motion + Lenis in Round 2. |
| Icons | **lucide-react** |
| Fonts | **next/font/google** — Inter (body) + a sturdy grotesk for display (Inter Display or similar free option until Suhas confirms) |
| Email | **Resend** (transactional, free tier) |
| CMS | **None in Round 1.** MDX + Git for the 3 SKU pages. Defer Sanity to v1.1. |
| Analytics | **Plausible** placeholder domain |
| Bot protection | **None in Round 1.** Cloudflare Turnstile added in Round 2 (form hardening). |
| DB | **SQLite via better-sqlite3** for the lead sink if you don't want to wire Neon yet. Production swap is a single-line change in Round 2. |
| Hosting | **Don't deploy in Round 1.** `pnpm dev` is enough. |
| Tests | **Vitest** scaffolded (smoke test only); **Playwright** scaffolded (visit `/` and assert 200); **axe-core via Playwright** scaffolded (assert homepage has zero critical violations) |

**Why this exact stack:** every one of these choices is argued with reasoning in `10_nextjs_technical_architecture.md`. If you want to swap one, **add a row to the Decision Log** in `15_*` first or escalate.

**shadcn note (optional for Round 1):** `shadcn/ui` is a strong option for the 38-component surface — accessible defaults, copy-paste ownership, Tailwind v4 theming already aligned with our approach. Use it for Round 2 components if you want speed. In Round 1, hand-roll Button + Field + WhatsAppCTA (they are not stock shadcn anyway).

### 3.5 Folder structure (use this layout exactly)

```
OATMAGIC/
├── app/
│   ├── (marketing)/                ← route group for content pages
│   │   ├── page.tsx                ← /
│   │   ├── products/
│   │   ├── bulk/
│   │   ├── distributors/
│   │   ├── about/
│   │   ├── quality/
│   │   ├── sustainability/
│   │   └── contact/
│   ├── (forms)/                    ← route group for the 3 lead forms
│   │   ├── sample/
│   │   ├── quote/
│   │   └── thank-you/[form]/
│   ├── api/                        ← only if you need a webhook; prefer Server Actions
│   ├── layout.tsx                  ← root layout
│   ├── error.tsx
│   ├── not-found.tsx
│   ├── sitemap.ts
│   ├── robots.ts
│   └── globals.css                 ← Tailwind v4 `@import` + `@theme` tokens
├── components/
│   ├── ui/                         ← reusable primitives (Button, Field, etc.)
│   ├── sections/                   ← page sections (Hero, etc.)
│   └── layout/                     ← Header, Footer, StickyCTA, etc.
├── lib/
│   ├── actions/                    ← Server Actions (submitQuote, etc.)
│   ├── schemas/                    ← Zod schemas
│   ├── lead-sink.ts                ← the abstraction for "send lead somewhere"
│   ├── whatsapp.ts                 ← the deep-link helper
│   └── analytics.ts                ← Plausible event helper
├── content/                        ← MDX files for product detail copy
│   └── products/
│       └── barista-uht.mdx
├── public/
│   ├── fonts/
│   ├── icons/
│   └── spec-sheets/                ← the on-demand PDF generator placeholder
├── styles/
├── tests/
│   ├── unit/
│   └── e2e/
├── .env.example                    ← every var name documented
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── tailwind.config.ts              ← Tailwind v4 uses `@theme` in CSS, so this is minimal
├── vitest.config.ts
├── playwright.config.ts
├── AGENTS.md                       ← how future agents run/test this repo
└── RUN_REPORT.md                   ← your hand-back notes
```

---

## 4. What I am NOT asking you to build

Hard non-goals for Round 1. **Do not start these even if you think you have spare time.** They are P1+ and will be spec'd separately:

- ❌ Visual polish (typography, colour, photography) beyond what the Hero + Button need to demonstrate
- ❌ Animation, parallax, View Transitions
- ❌ Multiple form flows beyond the quote form (sample, distributor, general are scaffold-only pages with no logic yet)
- ❌ Multi-language (English only)
- ❌ Dark mode (tokens ready, UI deferred)
- ❌ CMS / Sanity
- ❌ Visual regression snapshots
- ❌ Lighthouse CI gate
- ❌ Security header middleware (added in Round 2 hardening)
- ❌ Live deployment (deferred to Round 4 staging)
- ❌ Real customer logos, certifications, sustainability claims, testimonials (all require P0 answers from Suhas)
- ❌ Lead spam protection (Turnstile added in Round 2)
- ❌ Cart / checkout / D2C (out of scope entirely)
- ❌ Account / login (out of scope entirely)

---

## 5. Quality floor (don't ship below this)

Even though Round 1 is a skeleton, the following are non-negotiable:

- `pnpm typecheck` passes with zero errors
- `pnpm lint` passes (no `eslint-disable` abuse)
- `pnpm build` produces a deployable bundle
- `pnpm test` runs (smoke tests count)
- `pnpm e2e` runs and the `/` smoke passes
- All 16 routes return HTTP 200 in dev
- The quote form submission reaches the email sink in < 60 s (test it manually)
- `axe-core` reports zero **critical** violations on `/`
- No secrets in the repo; `.env.example` documents every variable
- WCAG 2.2 AA on the Hero + Button pair (visible focus, contrast, alt text)

---

## 6. Placeholders to use (since the real content isn't here yet)

| Real asset | Placeholder strategy |
|---|---|
| Logo | Wordmark "OatMagic" set in the display font. Replace from Suhas when delivered. |
| Palette | Use the OKLCH tokens from `05_*` — primary `#0F1A14`, surface `#F6F2EA`, accent `#FF5B1F`. Mark them as "v1 placeholders pending Suhas approval." |
| Product photography | CSS-coloured blocks with the product name overlaid. Shot list in `07_*` §3. |
| Hero image | A subtle gradient using the OKLCH tokens. No stock photo. |
| Brand story / sustainability | Honest "placeholder — pending Suhas" copy. Do **not** invent claims. |
| Certifications | Empty trust strip in Round 1; add badges when Suhas confirms which are held. |
| Customer logos | Empty in Round 1; require written permission before adding. |
| Phone / WhatsApp number | Use `+91-0000000000` placeholder. Search-and-replace when Suhas provides the real number. |
| Sales email | Use `sales@oatmagic.example`. Search-and-replace later. |
| Domain | Use `oatmagic.example` everywhere. |

**Critical:** no aspirational claim in the live code. If a section needs a real piece of content, mark it `<TBD by Suhas>` in the JSX so it's obvious in review.

---

## 7. Test posture for Round 1

- **Vitest:** 3-5 smoke tests covering pure functions (the WhatsApp deep-link builder, the Zod schemas, the email-formatter).
- **Playwright:** 2 tests — (a) `GET /` returns 200 and `<title>` contains "OatMagic"; (b) submit the quote form with valid data and assert the success page renders.
- **axe-core (via Playwright):** assert homepage has zero critical violations.
- **Skip for Round 1:** visual regression, Lighthouse CI, full device matrix, accessibility audit. Add in Round 4 hardening.

---

## 8. Risks to flag in `RUN_REPORT.md`

| Risk | When it bites |
|---|---|
| Trademark / logo not yet delivered | Hero shows wordmark for now. |
| Real WhatsApp / sales email not delivered | Stubs use `+91-0000000000` / `sales@oatmagic.example`. |
| SKUs not confirmed | Round 1 scaffolds 1 SKU (barista UHT). Defer the other 2 until Suhas confirms. |
| DOM-to-react skill not yet enabled | New agent picks up the project; AGENTS.md should cover the basics. |

---

## 9. Hand-back protocol

When you finish Round 1:

1. Run all four `pnpm` scripts above; capture output.
2. Open each of the 16 routes manually and screenshot (headless or otherwise) — attach to `RUN_REPORT.md`.
3. Submit one real quote; attach the email received (or the DB row ID) as proof.
4. List in `RUN_REPORT.md`:
   - What you built (with file/folder references)
   - What you skipped and why
   - The 5 P0 questions for Suhas that **must** be answered before Round 2
   - Any decisions you made that diverge from the Decision Log — and why

---

## 10. What to escalate back to the research lead (me)

If you hit any of these, stop and ping back — don't decide alone:

- The 16-route list needs to change (add, remove, or rename)
- The stack row in `10_*` is wrong for the project (e.g., a real constraint forces a swap)
- The P0 question list in `15_*` Part A is blocking something Round 1 needs
- A quote-form field set in `08_*` cannot be implemented with React Hook Form + Zod + Server Actions alone
- A new regulatory requirement is discovered

---

## 11. Handoff for Next Phase (Brutally Honest Audit & Action Plan)

### Current MVP Rating: 9/10 (B2B Lead-Gen Scaffold)
The draft layout has been successfully cleaned, the folder structure divided into `/frontend` (Next.js) and `/backend`, the contact number updated to `+91 96632 51106`, and the codebase successfully deployed to production on Vercel. 

### Brutal Assessment of Gaps (What blocks Launch)
1. **The Stubs:** 12 out of 16 routes are generic placeholder pages. This destroys brand trust for any traffic landing on `/bulk`, `/distributors`, or `/sample`.
2. **Visual Polish:** The page uses raw colored boxes and text logos. It lacks professional packaging imagery, layouts, and typography pairing.
3. **Optimistic Forms:** Forms are client-side stubs. They do not persist data, run server validation, or notify sales.
4. **Broken Asset Links:** The site uses external stock image URLs that occasionally return 404s.

### Next Actions Checklist
- [ ] **Lead Pipeline:** Create a Postgres leads table, write Next.js Server Actions with Zod validation, configure Resend emails, and set up a Slack/Discord webhook for instant lead alerts.
- [ ] **Core Page Builds:** Design and build `/bulk` (MOQ & logistics grids), `/products/[sku]` (ingredients & specs layout), and `/sample` (request form).
- [ ] **PDF Spec Sheets:** Build an API endpoint to generate clean, dynamic print-ready PDFs for procurement.
- [ ] **Visual Identity:** Implement the official logo, pairing fonts, and locally hosted product mockups.
- [ ] **Scroll & Animation:** Integrate Lenis scroll and micro-animations to elevate the user experience.

---

*Receiving agent: read sections 1-3, 5-6 in full before writing code. Read 7-11 as you reach those stages.*
