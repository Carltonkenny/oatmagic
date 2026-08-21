# OatMagic — Audit Executive Summary

**Audit date:** 2026-08-21
**Codebase:** `C:\Users\user\OneDrive\Desktop\August\OATMAGIC\` (Next.js 15 App Router + Tailwind v4 + TS + Postgres)
**Live URL (claimed):** `https://oatmagic.in` — **NOT ACTUALLY REACHABLE** (NXDOMAIN, 6 DNS paths)
**Audit mode:** Read-only. No source modifications made. 4 parallel agents + 1 deep static read.
**Total findings:** 91 bugs across P0 / P1 / P2 / P3.

---

## The single most important finding

**The site is not publicly deployed.** `oatmagic.in` returns NXDOMAIN on every public DNS resolver (Google 8.8.8.8, Cloudflare 1.0.0.1, Windows resolver). The site is reachable only on `localhost:3000` via the dev server. Every "live" assumption in this audit is false.

When you bring the site to production, **start here**:
1. Verify `oatmagic.in` is registered (check with whoever controls the domain per HANDOFF §15).
2. Point nameservers at Vercel.
3. Assign the domain to a real `next build && next start` deployment — **never from `next dev`**.
4. Once DNS resolves, re-run the local-runtime audit against the live URL.

---

## The 5 most urgent P0 bugs (must fix before any production traffic)

| # | Title | Where |
|---|---|---|
| **P0-015** | All 4 `/products/[sku]` pages return HTTP 500 — `onCanPlay` event handler used in a Server Component. Every product detail link is dead. | `app/products/[sku]/page.tsx` line 95 |
| **P0-016** | 5 routes (`/about`, `/contact`, `/sustainability`, `/products`, `/products/[sku]`) render with no header / footer / sticky CTA. A buyer landing from Google is stranded with no way to convert. | `app/{about,contact,sustainability,products,products/[sku]}/page.tsx` |
| **P0-017** | Home H1 screen-reader text concatenates: "Oat milkbuilt for magic." — no whitespace between the two `<span class="block">` lines. | `components/sections/hero.tsx` lines 84–96 |
| **P0-018** | Homepage B2B form + `/contact` form lack a consent checkbox — only a passive "By submitting you agree" sentence. Direct DPDP Act compliance gap. | `components/sections/b2b-quote.tsx` + `app/contact/page.tsx` |
| **P0-013** | Live production DB credential committed to `frontend/.env` — rotate the Neon password now. | `frontend/.env` |
| **P0-014** | Site is not deployed — `oatmagic.in` does not resolve. | DNS / Vercel |
| **P0-001** | `/bulk`, `/distributors`, `/quality` routes are missing. Footer + hero link to them, but they 404. | `app/` (missing) |
| **P0-003** | Terms of Service math error: "200 L (equivalent to 25 cases of 1 L glass bottles)" — 200 bottles ≠ 25 cases of 12. | `app/terms/page.tsx` line 41 |

After these, run through the rest of the P0s in `AUDIT_BUGS.md`.

---

## Severity breakdown

| Severity | Count | What it means |
|---|---|---|
| **P0** — Critical | **18** | Site broken, security hole, legal exposure. Block launch. |
| **P1** — Major | **33** | Significant UX / SEO / a11y gap. Should fix in current sprint. |
| **P2** — Minor | **32** | Polish / consistency. Fix when convenient. |
| **P3** — Cosmetic | **18** | Visual polish. Nice-to-have. |
| **Total** | **101** | (one P0 retracted after file was patched externally) |

---

## Top issues per category (one per axis)

### 🛡 Security
- **P0-008** Postgres connection uses `rejectUnauthorized: false` — TLS bypass on PII.
- **P0-013** Live production DB credential on disk.
- **P0-006** Homepage B2B form has no rate-limit / captcha — open spam vector.
- **P0-002** Footer uses `dangerouslySetInnerHTML` for plain text labels — XSS vector waiting to fire.

### ⚖️ Legal / Compliance
- **P0-003** Terms math error (200 L ≠ 25 cases).
- **P0-009** DPDP Act naming inconsistent: "DPDPA" vs "DPDP Act, 2023".
- **P0-007** Sample form stores city in the `region` column (data corruption; sales reports break).

### 🚨 Functional (broken features)
- **P0-015** All 4 product detail pages 500.
- **P0-001** `/bulk`, `/distributors`, `/quality` missing.
- **P1-005** Product detail page missing MOQ, ingredients, nutrition, spec-sheet PDF — not a B2B surface.
- **P1-006** Spec-sheet PDF generation not implemented (HANDOFF D7 commitment unfulfilled).

### 🎨 Visual / UX
- **P0-005** Product video references `.webm` that doesn't exist — 404 on every SKU page.
- **P0-010** Product video plays at 1.4× speed without disclosure.
- **P1-001** Footer Products column lists 2 of 4 SKUs (Chocolate + Badam missing).
- **P1-002** Footer "Manufacturing" link points to `/about#manufacturing` — anchor doesn't exist.

### ♿ Accessibility (WCAG 2.1 AA)
- **P1-009** Mobile menu has no focus trap, no Escape-to-close.
- **P1-010** No "Skip to main content" link (WCAG 2.4.1).
- **P1-004** `/products` page has no `<h1>`.
- **P1-016** Three different SLA numbers across the funnel (4 hours / 5 days / 1 day).

### 🔍 SEO
- **P0-011** No OpenGraph image, no Twitter card, no canonical URL.
- **P0-012** No `sitemap.xml` or `robots.txt`.

### 🧱 Architecture / Hygiene
- **P2-019** `consent` field captured in forms but not persisted to DB — DPDP gap.
- **P2-020** `subject` field captured in contact form but not persisted.
- **P2-022** `placeholder-page.tsx` exists but unused.
- **P2-023** `section-divider.tsx` and `counter.tsx` are placeholder files exporting empty objects.

### 📊 Content Consistency (the user's explicit ask)
- **Products**: Footer lists Original + Coffee Blend only. Chocolate and Badam missing.
- **Company**: Footer lists About / Manufacturing / Sustainability. Manufacturing anchor doesn't exist on /about.
- **Legal**: Terms math error + DPDP naming inconsistency.

---

## Recommended fix order (sprint plan)

### Sprint 1 (this week) — unblock everything else
1. **P0-013** Rotate Neon DB password. Verify `.env` not in git history.
2. **P0-014** Get DNS working. Verify Vercel deployment exists.
3. **P0-015** Fix `onCanPlay` in product page. Either add `"use client"` or extract `<video>` to a client component.
4. **P0-003** Fix Terms math error.
5. **P0-001** Create `/bulk`, `/distributors`, `/quality` pages (use existing `placeholder-page.tsx` component).
6. **P0-005** Remove the `.webm` source line from product video.
7. **P0-008** Fix DB SSL — `rejectUnauthorized: true` + CA cert.
8. **P0-002** Replace `dangerouslySetInnerHTML` with `{link.label}` in footer.
9. **P0-006** Add Turnstile / rate-limit to forms.

### Sprint 2 — content & legal polish
- **P0-009** Standardize DPDP naming.
- **P0-010** Remove video 1.4× speedup.
- **P0-011** Add canonical + OG image + Twitter card.
- **P0-012** Add `sitemap.ts` and `robots.ts`.
- **P0-007** Fix sample `region` column misuse (add `city` column).
- **P1-001, P1-002** Footer Products + Company link fixes.
- **P1-004** Add `<h1>` to `/products`.
- **P1-009, P1-010** Mobile menu focus trap + skip-to-main link.
- **P1-016, P1-017** Standardize SLAs (extract to constants file).
- **P2-019, P2-020** Persist `consent` and `subject` to DB.
- **P2-016, P2-017** Wire `NEXT_PUBLIC_WHATSAPP_PHONE` and `NEXT_PUBLIC_SITE_URL` env vars.
- **P2-030, P2-031** Wire Resend email + Slack/Discord webhook for lead alerts.

### Sprint 3 — B2B substance
- **P1-005** Add MOQ, ingredients, nutrition to product detail page.
- **P1-006** Implement spec-sheet PDF generation (`pdf-lib` or `@react-pdf/renderer`).
- **P1-007** Move Unsplash industry photos to local.
- **P2-022, P2-023** Delete dead files or implement them.

### Sprint 4 — accessibility, polish, hardening
- WCAG sweep: focus indicators, contrast, screen-reader semantics.
- Add security headers middleware (CSP, HSTS, X-Frame-Options).
- Add error.tsx, loading.tsx, global error boundary.
- Visual regression tests via Playwright + axe-core.
- Lighthouse CI gate on PR.

---

## Deliverables (on disk in `C:\Users\user\OneDrive\Desktop\August\OATMAGIC\frontend\`)

| File | Purpose |
|---|---|
| `AUDIT_BUGS.md` | All 101 findings — P0 → P3, severity-sorted, with file:line evidence and fix direction |
| `AUDIT_RUNTIME.md` | Localhost HTTP probe matrix, dev-server log errors, screenshot inventory, plus the original live-site probe showing `oatmagic.in` is NXDOMAIN |
| `AUDIT_ADVERSARIAL.md` | Adversarial pass: keyboard nav, accessibility tree, content consistency, XSS/SQLi attempts, micro-interactions |
| `AUDIT_RESPONSIVE.md` | Cross-viewport responsive audit (7 viewports × multiple routes, 49 screenshots) |
| `AUDIT_SUMMARY.md` | This file — executive view |
| `audit_screens/` | Screenshots from local audit (`01_homepage.png`, `02_homepage_mobile.png`) |
| `screenshots/` | 49 responsive-audit screenshots per (viewport, route) |

---

## What I tested

✅ Read every source file in `frontend/app/`, `frontend/components/`, `frontend/lib/`, `frontend/public/`.
✅ Read `backend/schema.sql`, `package.json`, `tsconfig.json`, `next.config.mjs`, `.env`, `.env.example`, `.gitignore`, `components.json`.
✅ Cross-referenced findings against `HANDOFF.md`, `00_EXECUTIVE_SUMMARY.md`, `research/17_final_concept_roadmap.md`.
✅ Started dev server, probed all 24 routes via `curl`, captured HTTP status codes.
✅ Inspected dev-server log for runtime errors.
✅ Verified asset URLs (`/videos/*.webm`, `/videos/*.mp4`, `/images/personas/*`, `/favicon.ico`).
✅ Verified Terms legal copy via `curl http://localhost:3000/terms` and `document.body.innerText`.
✅ Took screenshots of homepage at desktop + mobile viewports.
✅ Verified Unsplash photo URLs load via Next.js Image proxy.
✅ Confirmed live site `oatmagic.in` is NXDOMAIN via 6 independent DNS resolution paths (separate agent).

## What I did not test

❌ Form submission end-to-end (Server Actions need a real browser session; the Chrome DevTools MCP had navigation issues during the audit — `navigate_page` reported success but DOM stayed on the previous page). Recommend manual browser testing for the 4 form flows.
❌ Mobile drawer open/close behavior — Chrome navigation tool was unreliable.
❌ Lighthouse / Core Web Vitals scores.
❌ Real-device testing on iOS / Android.
❌ Real cross-browser testing (Firefox, Safari) — only Chromium via Chrome DevTools MCP.

These gaps are flagged for the next audit pass once DNS resolves and the site is publicly reachable.

---

*End of executive summary. For severity-sorted detail, see `AUDIT_BUGS.md`.*
