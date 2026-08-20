# OatMagic — Testing & Engineering Workflow (v1)

> **Phase 1 research doc.** No code. Workflows are reasoned against Next.js 15/16 (app router), a B2B foodservice lead-gen site with 3–5 forms, WhatsApp CTAs, and a single-role team at launch. Recommendations lean on Next.js, Vitest, Playwright, Vercel, and Sentry public docs.

---

## 1. Engineering workflow

The default "Research → Requirements → Content → Wireframes → Design → Implementation → Test → Launch" is a waterfall checklist. The current front-end consensus (Vercel / Next.js docs and 2024–2026 industry practice) is that **content is the rate-limiting input**, so we move content *upstream* of design and pull *technical risk* upstream of everything.

### 1.1 Pre-production

| Phase | Deliverable | Gate criteria | Exit conditions |
|---|---|---|---|
| Research | Competitive audit (Oatly, Califia, Minor Figures, PlanB, So Good, LiveGreen), SERP scan, GBP audit, ≥5 customer interviews. | Competitor teardowns and interview transcripts. | Decisions in `/research/` signed off. |
| Requirements | One-page PRD per feature. AC per user story. | Every PRD has measurable AC; no "should work" lines. | Lead eng + product review. |
| Content collection | Body copy, specs, FAQs, certifications, bios, photography, OG assets. | Every page has a Content Pack ready. | Content owner sign-off. |
| IA / Sitemap | URL map, navigation, breadcrumb rules, sitemap.ts source draft. | IA supports `/in/`, `/hi/`, `/products/[slug]/`. | SEO + IA review. |
| Wireframes | Low-fidelity wireframes per page. | Each maps to a sitemap page. | Design + product review. |
| Design system | Tokens (color, type, spacing, motion), primitives, components. | All primitives ship Storybook stories; tokens meet WCAG 2.2 AA. | Design + a11y review. |
| Motion spec | Page transitions, scroll, micro-interactions, reduced-motion fallbacks. | Every motion respects `prefers-reduced-motion`. | Lead eng + design review. |
| Content & copy finalisation | Final copy in CMS; legal review for FSSAI claims, DPDPA, warranties. | Legal sign-off; copy locked. | Marketing + legal sign-off. |

**Why this order:** the canonical 2024-era failure for B2B marketing sites is *building beautiful pages that don't convert*, because conversion copy never landed. Finalising content *before* implementation eliminates the rework where dev gets a wall of "this needs to be different" mid-build.

### 1.2 Implementation

| Phase | Deliverable | Gate criteria | Exit conditions |
|---|---|---|---|
| Foundation | Next.js 15/16 app router scaffold, TypeScript, ESLint, Prettier, Vitest, Playwright, Husky, lint-staged, CI workflow. | All devs can `pnpm dev` cleanly; CI passes on a "Hello World" PR. | All tooling checks green. |
| Design system + UI primitives | Button, Input, Textarea, Select, Checkbox, Radio, Card, Nav, Modal, Toast in Storybook with a11y annotations. | Each primitive has default / busy / error / a11y / snapshot. | Storybook published. |
| Sections | Hero, Feature, Logo strip, Testimonial, FAQ, Pricing, CTA, Footer, Industry-vertical templates. | Server components by default; client islands only where necessary. | Section tests green. |
| Pages | Home, /bulk, /products, /products/[slug], /about, /sustainability, /contact, /quote, /samples, /faq, /blog, /blog/[slug], /private-label, /contract-manufacturing, /distributors, /manufacturing, /industries/[slug]. | Each page hits its SEO spec. | Page-level integration tests green. |
| Forms | /quote, /samples, /contact, /distributor-enquiry. Validation, server action, email delivery, webhook to CRM, anti-spam. | Each form: validation, server action, success, error, anti-spam, DPDPA consent. | Form-integration tests pass; emails confirmed end-to-end. |
| SEO + a11y hardening | Structured data, sitemap, robots, canonical, OG, axe sweep, manual keyboard / screen-reader smoke. | Every page Lighthouse SEO ≥ 95; axe scan 0 critical; self-referencing canonical. | Lighthouse CI budget enforced. |
| Performance | Image optimization, font loading, critical CSS, code splitting, bundle analysis, CWV tuning. | Mobile LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at 75th percentile on 4G / Moto G4. | Performance budget enforced. |
| Final QA | Full E2E, cross-browser, mobile emulation, security headers, dependency review. | All critical E2E green; securityheaders.com ≥ A. | QA sign-off. |
| Launch | Production deploy, monitor, post-launch watch. | All DoD items checked; rollback rehearsed. | Site live; on-call armed. |

### 1.3 Post-launch

| Phase | Deliverable | Gate criteria | Exit conditions |
|---|---|---|---|
| Monitoring | Sentry, Vercel Speed Insights, Vercel Web Analytics, uptime monitor. | Alerts on 5xx, form-failure rate, LCP regression, WhatsApp funnel drop. | First 14 days reviewed daily. |
| Content iteration | Blog cadence, page A/B tests, FAQ expansion. | Every post follows SME → editor → publish. | Monthly content review. |
| Experimentation | Headline tests, CTA tests, page-level experiments. | Hypothesis + exit metric per experiment. | Each experiment documented. |

---

## 2. Branching / commit / PR

### 2.1 Branching model
**Trunk-based with short-lived feature branches.** Marketing sites have low merge conflict risk; we don't ship hotfixes to a long-lived `release` branch. Branch naming: `feat/<slug>`, `fix/<slug>`, `chore/<slug>`, `docs/<slug>`. Lifetime ≤ 3 days. No release branches. Production is whatever is on `main`.

**Alternative considered:** Git-flow. Rejected for a 1–3 person team.

### 2.2 Conventional commits
- Format: `<type>(scope): <description>` (e.g. `feat(quote): add DPDPA consent checkbox`).
- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`. ([conventionalcommits.org](https://www.conventionalcommits.org/en/v1.0.0/))
- Body only when "why" isn't obvious. Footer: `BREAKING CHANGE:` for breaking; `Closes #N` for closure.
- Changelog auto-generated (release-please / semantic-release).

### 2.3 PR template
- **What:** one-line summary.
- **Why:** motivation, linked ticket.
- **How tested:** checklist of layers with evidence.
- **Screenshots / recordings:** before-after for any visual change.
- **Risk & rollback:** how to revert, what flags involved.
- **Definition of Done:** checklist items (see §6).
- **Reviewer:** assigned.

### 2.4 Code review
- **Reviewers:** 1 default; 2 for changes touching `/products/[slug]/`, `/quote`, `/samples`, `/api/`, payment, or auth.
- **Why 1 default:** at v1 with a small team, 2 reviewers create a bottleneck. We tighten for high-risk paths.
- **Self-approval:** forbidden.
- **Reviewer SLA:** ≤ 24 hours first review on non-blocking PRs.
- **Checklist:** correctness, a11y, performance, security, naming, tests, docs, dead-code.

### 2.5 Required checks before merge
- Lint + type-check (Vitest)
- Unit tests pass
- Component tests pass
- Integration tests pass
- E2E (reduced) pass
- a11y scan pass
- Lighthouse CI budget pass
- Bundle-size budget pass
- Security audit (npm audit / Snyk) pass
- Dependency review pass
- ≥1 approval (or 2 for high-risk paths)

---

## 3. Environments

| Env | Purpose | Data | Recommendation |
|---|---|---|---|
| Local | Dev machine | Synthetic | Engineers |
| Preview (per-PR) | Visual + functional review | Synthetic seed | Reviewers + author |
| Staging (optional) | Pre-production integration | Anonymised prod-like | Skip at v1 |
| Production | Live | Real data | On-call only |

**Skip staging at v1.** Per-PR preview is sufficient for a single marketing site with low-risk changes. Add staging when we need a production-mirror for a real integration (e.g., CRM) — not at v1.

**Promotion path:** local → PR → preview deploy → merge to `main` → production deploy. Hotfixes: branch from `main`, PR, merge, production deploy.

---

## 4. Testing strategy — layered

### 4.1 Unit tests
- **What:** pure functions, server-side helpers, form validators, business rules, RSC data-fetching wrappers, structured-data builders.
- **Why:** fastest signal; catches logic regressions before integration.
- **Tooling:** **Vitest** (preferred over Jest). Vitest shares the Vite config, is ESM-native, faster in watch mode, and is the natural companion for modern Next.js. Jest is increasingly a tax — its transform pipeline duplicates the Vite one. ([Vitest docs](https://vitest.dev/guide/why))
- **Threshold:** coverage gate for changed files ≥ 80% lines. No global coverage gate at v1 (rewards the wrong thing).

### 4.2 Component tests
- **What:** UI primitives and section-level components.
- **Why:** the visual + interactive layer is where most regressions live.
- **Tooling:** **React Testing Library + Vitest** for behaviour; **Storybook interaction tests** for prop+state coverage.
- **Visual regression at v1: defer.** Add Chromatic or Percy once the design system stabilises (v1.1). Manual PR review of screenshots is enough for a small team. Chromatic is the more attractive option at v1.1 (built on Storybook).

### 4.3 Integration tests
- **What:** API routes, server actions, full form-submission flow (validation + email delivery), structured-data emission, sitemap generation.
- **Why:** unit tests miss the boundary between validation, transport, and external services.
- **Approach:** Vitest + mocked transport; a real integration with Resend sandbox once per release to verify deliverability.

### 4.4 E2E tests
- **What:** critical user journeys only.
  1. Visitor discovers OatMagic → reads /bulk → submits /quote.
  2. Visitor requests a sample via /samples.
  3. Visitor clicks WhatsApp CTA from a product page (deep-link verified).
  4. Visitor submits a distributor enquiry.
  5. Mobile navigation works with sticky CTA visible.
  6. /blog post renders schema + canonical + OG.
  7. /private-label form submits to CRM and triggers confirmation email.

- **Why:** E2E is expensive; we test the *money paths* and the *trap paths*.
- **Tooling:** **Playwright** (recommended over Cypress in 2024–2026). Cross-browser support (Chromium, WebKit, Firefox), native mobile emulation, trace viewer, parallel + isolation by default, accessibility tooling, HTML dashboard reporter. WebKit support is the only way to truly test iOS Safari at the CI level. ([Playwright docs](https://playwright.dev/docs/intro))
- **Configuration:** cross-browser matrix (Chromium + WebKit + Firefox); mobile emulation (iPhone 13, Pixel 5).
- **CI integration:** nightly full matrix; per-PR reduced set (Chromium + smoke on WebKit).

### 4.5 Accessibility testing
- **Tools:**
  - **axe DevTools via Playwright** on every page in the E2E matrix.
  - **Pa11y** as a CI lint pass on every PR.
  - **Lighthouse a11y category** as a CI budget.
  - **Manual VoiceOver / NVDA / TalkBack smoke** every 6 weeks.
- **Why:** automated tests catch ~30–40% of a11y issues; manual smoke catches the rest.
- **Target:** WCAG 2.2 AA at v1. ([W3C WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/))

### 4.6 Performance testing
- **Tools:**
  - **Lighthouse CI** in every PR — fails on budget regressions.
  - **WebPageTest** for streakier tests (3G, slow CPU).
  - **Vercel Speed Insights** for real-user metrics in production. ([Vercel docs](https://vercel.com/docs/speed-insights))
- **Field metrics:** Vercel Speed Insights for the first 90 days. Switch to CrUX + `web-vitals` library when we want user-segment visibility.
- **CI gate:** budget enforced on home, /products/barista-series, /bulk. Mobile LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at 75th percentile. ([web.dev LCP](https://web.dev/articles/lcp))

### 4.7 Visual regression
**Decision at v1: skip.** Small team, tight velocity, low frequency of visual changes. False positives cost more than regressions caught. Reconsider at v1.1. Recommendation if added: Chromatic (integrates with Storybook).

### 4.8 Security testing
- **Tools & cadence:**
  - **npm audit** in CI on every PR (advisory).
  - **Snyk** or **OSV** in CI on every PR (blocks on high/critical).
  - **Security headers** via `securityheaders.com` or Mozilla Observatory on preview deploy — gate ≥ A.
  - **Form fuzz testing** — small Playwright/Vitest scripts that submit junk payloads (SQL, XSS, oversized) to every form.
  - **Dependency review** GitHub Action on every PR.
  - **CSP** with `default-src 'self'`, `script-src 'self' 'nonce-{random}'`, `object-src 'none'`, `frame-ancestors 'none'`, `upgrade-insecure-requests`. ([Google CSP](https://csp.withgoogle.com/docs/index.html))
- No third-party pentest at v1 — attack surface too small. Add yearly at v1.1.

### 4.9 Browser & device coverage

| Browser / device | Tested at v1 | Why |
|---|---|---|
| Chromium (latest) | Yes | Engine of Edge + Brave + most B2B users |
| WebKit / Safari (latest desktop) | Yes | iOS desktop users |
| Firefox (latest) | Yes | Small but important |
| Mobile Safari iOS (latest 2) | Yes | 65% of B2B mobile research |
| Android Chrome (latest 2) | Yes | Growing B2B research |
| IE / legacy Edge | No | Endpoint dead |
| Opera, Brave, Vivaldi | No | Chromium underneath |

---

## 5. CI / CD

### 5.1 Recommended CI host
**GitHub Actions + Vercel build pipeline.**

- **GitHub Actions:** lint, unit, component, integration, a11y, perf, security, dependency review.
- **Vercel:** build, preview-per-PR, deploy to production.
- **Why not Vercel-only:** Vercel CI is fast for builds but poor for heavy test matrices. Charged per invocation, lacks rich matrix support, ties us to the vendor. GitHub Actions is the standard; Vercel is the standard for Next.js hosting; the two integrate cleanly. ([Sentry docs](https://docs.sentry.io/platforms/javascript/guides/nextjs/) reference this split.)

### 5.2 Required checks before merge
See §2.5.

### 5.3 Auto-deploy + safe rollback
- **Auto-deploy on merge to `main`** → production.
- **Per-PR preview** → preview URL.
- **Rollback:** Vercel instant rollback to previous deployment. Documented in `/docs/runbook/rollback.md`.
- **Feature flags:** minimal Vercel Edge Config / env-based at v1. Introduce a proper flag service only if needed.

---

## 6. Definition of Done (per PR)

- [ ] Acceptance criteria from the linked ticket met.
- [ ] Unit tests pass; changed file ≥ 80% covered.
- [ ] Component tests pass for changed primitives.
- [ ] Integration tests pass for changed form / API route.
- [ ] E2E (reduced) pass.
- [ ] a11y scan: 0 critical / 0 serious.
- [ ] Lighthouse CI budgets pass on relevant pages.
- [ ] No `console.log` / `debugger` / commented-out code.
- [ ] No new dependencies without PR justification.
- [ ] All PR feedback addressed.
- [ ] Required approvals received.
- [ ] Preview URL reviewed + screenshots attached.
- [ ] Docs updated (`README`, `CHANGELOG`, ADRs as needed).
- [ ] Conventional Commits format used.

---

## 7. Definition of Launch

- [ ] All DoD items hold for the last N PRs leading to launch.
- [ ] Full E2E matrix green on Chrome / Safari / Firefox + mobile emulations.
- [ ] Lighthouse CI passes on home, /products/[slug], /bulk.
- [ ] Sentry releases include the version tag.
- [ ] Vercel Speed Insights enabled and reachable.
- [ ] All forms tested live with real submissions (lead captured end-to-end).
- [ ] WhatsApp CTA deep-link verified live.
- [ ] DPDPA consent flow verified.
- [ ] Robots / sitemap / canonical verified in production.
- [ ] Structured data validated in Rich Results Test.
- [ ] securityheaders.com ≥ A.
- [ ] Backup / rollback rehearsed.
- [ ] On-call rotation armed.
- [ ] Post-launch checklist assigned.

---

## 8. Post-launch monitoring

### 8.1 Error tracking
**Sentry** for client, server, edge. ([Sentry Next.js docs](https://docs.sentry.io/platforms/javascript/guides/nextjs/))
- Releases tagged with deploy SHA.
- Source maps uploaded via `withSentryConfig`.
- `tracesSampleRate`: 100% dev, 10% prod.
- `sessionReplay`: enabled (with privacy masking).
- Alerts on 5xx rate, form-action failure rate, Sentry quota.

### 8.2 Analytics review cadence
- **Daily** for the first 14 days.
- **Weekly** thereafter.
- Reviewer rotates; never a single person's responsibility.

### 8.3 Lead-flow watch (first 30 days)
**The single most important v1 metric is "did the form submission land in the inbox / CRM and get a response within 24h?"**

- **Daily:** manually verify last 24h of form submissions.
- **Weekly:** tally forms-sent vs forms-responded; flag misses.
- **WhatsApp:** first 30 days, every inbound acknowledged within 4 working hours. After, relax to 24h.
- **Error budget:** if lead-loss incident rate exceeds 1% over a 7-day window, declare an incident.

### 8.4 Incident response
- **Severity 1** (production down, lead capture broken): page on-call within 5 min; revert to last good deploy if not resolvable within 30 min.
- **Severity 2** (form error rate ≥ 5%, single page broken): next business day.
- **Severity 3** (minor UI / non-critical): backlog.
- **Runbook:** `/docs/runbook/incident-response.md` — drafted before launch, updated after every incident.

---

## 9. Documentation policy

### 9.1 README
Project overview, setup (Node, pnpm, env vars), scripts, environment matrix, pointers to major docs.

### 9.2 ADRs
**Markdown Any Decision Records (MADR)** for any architectural decision that:
- Is hard to reverse.
- Affects more than one team.
- Introduces a new dependency.
- Sets a precedent.

Each ADR at `/docs/adr/0001-<slug>.md`: context, decision, status, consequences, alternatives.

### 9.3 Code commenting
- Comments explain *why*, not *what*. If hard to read, refactor.
- No comments for self-explanatory code.
- No commented-out code — delete or use git history.
- No banner comments. (Source: global engineering standards.)

---

## 10. Decision Log

| # | Decision | Recommendation | Alternative | Rejected because |
|---|---|---|---|---|
| 1 | Vitest vs Jest? | Vitest | Jest | Vite-native, ESM-native, faster; Jest duplicates Vite's transform pipeline |
| 2 | Playwright vs Cypress? | Playwright | Cypress | WebKit support is the only way to test iOS Safari in CI; better trace viewer |
| 3 | Chromatic / Percy at v1? | Skip | Chromatic from day 1 | Small team; false positives cost more than regressions caught |
| 4 | `next-sitemap` vs `app/sitemap.ts`? | `app/sitemap.ts` | `next-sitemap` | Framework-native; legacy workaround for pages router |
| 5 | Trunk-based vs git-flow? | Trunk-based | Git-flow | Overkill for a single-team marketing site; long-lived branches block CD |
| 6 | 1 vs 2 reviewers? | 1 default, 2 for high-risk | Always 2 | Bottleneck at v1 team size; high-risk paths well-defined |
| 7 | Staging env at v1? | No | Long-running staging | Integration surface at v1 too small to justify operational cost |
| 8 | CI host? | GitHub Actions + Vercel | Vercel CI only | Vercel CI is poor for heavy matrices; GHA is the standard |
| 9 | Visual regression tooling (later)? | Chromatic | Percy | Chromatic integrates with Storybook; fewer test-target frameworks |
| 10 | Auto-deploy on merge to main? | Yes | Manual approval gate | Single team; rollback is fast |
| 11 | Sentry at v1? | Yes | In-house logging | Cost of in-house observability is high; Sentry is industry-standard |
| 12 | DPDPA compliance baked into engineering? | Yes | Add later | Better to retrofit from a clean baseline than migrate user data later |

---

## Sources

- [Next.js — sitemap](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap)
- [Next.js — robots](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots)
- [Next.js — Environment variables](https://nextjs.org/docs/app/guides/environment-variables)
- [Next.js — Metadata](https://nextjs.org/docs/app/getting-started/metadata-and-og-images)
- [Playwright — Intro](https://playwright.dev/docs/intro)
- [Vitest — Why](https://vitest.dev/guide/why)
- [Vercel — Speed Insights](https://vercel.com/docs/speed-insights)
- [Vercel — Web Analytics](https://vercel.com/docs/analytics)
- [Sentry — Next.js](https://docs.sentry.io/platforms/javascript/guides/nextjs/)
- [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/)
- [web.dev — LCP](https://web.dev/articles/lcp)
- [Google — CSP](https://csp.withgoogle.com/docs/index.html)
- [Google — Image sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps)
- [W3C — WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/)
- [MeitY — DPDPA 2023](https://www.meity.gov.in/content/digital-personal-data-protection-act-2023)
