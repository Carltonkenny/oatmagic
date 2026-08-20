# OatMagic — Performance, Accessibility, Security (Phase 1: Research)

> **Companion to:** `10_nextjs_technical_architecture.md`
> **Scope:** Concrete targets, rules, and decisions across the three disciplines that determine whether the site is production-grade.
> **Date:** 2026-08-20

This file covers performance, accessibility, and security in detail. The architectural choices in File 1 implement the targets set here.

---

## SECTION A — Performance

### A.1 Core Web Vitals targets

Field data (CrUX / RUM) is the source of truth; lab data (Lighthouse) is a regression gate.

| Metric | Good (field) | Needs improvement | Poor | OatMagic target (75th percentile, mobile field data) |
| --- | --- | --- | --- | --- |
| **LCP** (Largest Contentful Paint) | ≤ 2.5 s | 2.5–4.0 s | > 4.0 s | **≤ 2.0 s** (stricter than good — India mobile networks) |
| **INP** (Interaction to Next Paint) | ≤ 200 ms | 200–500 ms | > 500 ms | **≤ 150 ms** |
| **CLS** (Cumulative Layout Shift) | ≤ 0.1 | 0.1–0.25 | > 0.25 | **≤ 0.05** |
| **TTFB** (Time to First Byte) | n/a (informational) | n/a | n/a | **≤ 600 ms** (CDN edge, mobile field) |

**Rationale for tightening the targets:**
- India is the primary audience at v1. Mobile 4G median TTFB on commercial CDNs is closer to 800 ms than 200 ms; we set the LCP target at 2.0 s to leave headroom for slow regions.
- INP at 150 ms leaves room for the multi-step quote form's heaviest interaction (a volume-slider drag).
- CLS at 0.05 is achievable because every `next/image` reserves dimensions and `next/font` uses metric overrides.

Sources: [web.dev LCP thresholds](https://web.dev/articles/lcp), Google CrUX documentation.

### A.2 Lighthouse targets

- **Mobile (Moto G4 emulation, Slow 4G):** Performance ≥ 90, Accessibility = 100, Best Practices = 100, SEO = 100.
- **Desktop:** Performance ≥ 95, Accessibility = 100, Best Practices = 100, SEO = 100.

Enforced in CI via Lighthouse-CI; PR fails if scores drop below these thresholds on the home, product detail, and quote pages.

### A.3 Image optimization rules

- **Format:** AVIF first, WebP fallback, JPEG last. `next/image` negotiates this via `Accept` headers.
- **Responsive sizes:** `sizes` attribute per breakpoint — e.g., `(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw` for product grid items.
- **Lazy threshold:** All images below the fold lazy-load. Only the hero image uses `priority` and `fetchPriority="high"`.
- **Dimensions:** Always declare `width` and `height` to reserve aspect ratio and prevent CLS.
- **Quality:** `quality={75}` for product imagery, `quality={85}` for hero.
- **Above-the-fold budget:** Hero image + 2 above-the-fold secondary images = ≤ 250 KB total transfer on mobile.

### A.4 Font loading rules

- `display: 'swap'` (we accept the brief FOUT over invisible text).
- `preload: true` only on the hero text weight + style (typically 1 weight × 1 style = 1 file).
- Subset to Latin-Ext (covers Indian English).
- `size-adjust`, `ascent-override`, `descent-override`, `line-gap-override` declared on the `@font-face` for the fallback to minimize CLS when the web font swaps in.

### A.5 JavaScript budget per route

| Route | Hard cap (transferred, gzipped) |
| --- | --- |
| `/` | 90 KB |
| `/products` | 80 KB |
| `/products/[slug]` | 80 KB |
| `/products/compare` | 110 KB (comparison tool has state) |
| `/spec-sheets` | 60 KB |
| `/blog`, `/blog/[slug]` | 70 KB |
| `/quote` | 110 KB (form + Zod) |
| `/sample`, `/distributor`, `/contact` | 110 KB |
| `/about`, `/privacy`, `/terms`, `/cookies` | 30 KB |

Enforcement: `@next/bundle-analyzer` in CI; PR fails if a route exceeds its cap.

### A.6 CSS strategy

**Recommendation:** Tailwind v4 with `content` scanning, tree-shaking unused utilities at build time. No runtime CSS-in-JS. No CSS Modules for components that already have a Tailwind equivalent.

- **Why:** Tailwind v4's oxide engine generates only the CSS classes actually used. CSS Modules add per-file CSS files which are also tree-shaken but require a manual mapping between component and stylesheet. CSS-in-JS adds runtime JS cost.
- **Tradeoff:** Class names in JSX are denser than a clean BEM class; mitigated by `cn()` helper and consistent ordering lint.

### A.7 Third-party script governance

Allowlist (scripts that may load on OatMagic pages):

| Script | Where | Cost | Consent |
| --- | --- | --- | --- |
| Plausible analytics | All pages | ~1 KB | Yes |
| Cloudflare Turnstile | Form pages only | ~30 KB on submit | No (security) |
| Resend | None — server only | 0 | n/a |

Explicitly forbidden at v1 (require written justification to add):
- Google Tag Manager
- Facebook / Meta Pixel
- LinkedIn Insight Tag
- Hotjar / Microsoft Clarity
- YouTube embed (use a facade)
- Google Maps embed (use a static map with link-out)
- Intercom / Drift / any chat widget (use WhatsApp CTA)

### A.8 Caching strategy

- **Browser:** `Cache-Control: public, max-age=300, s-maxage=3600, stale-while-revalidate=86400` for static + ISR pages. `Cache-Control: private, no-store` for forms.
- **CDN (Vercel Edge):** Default. Edge cache invalidated via `revalidateTag` calls from `app/api/revalidate/route.ts`.
- **Server (RSC fetch):** Tag-based; `fetch(..., { next: { tags: ['products'], revalidate: 3600 } })`.
- **Service worker:** None at v1.

### A.9 CDN recommendation

**Vercel CDN** (no separate Cloudflare/Cloudfront needed at v1).

- **Why:** Native to Next.js; no integration tax; image optimizer colocated; preview deploys already on the edge.
- **When to reconsider:** When traffic exceeds ~1M MAU and we need multi-provider edge (Cloudflare + Vercel) for cost reasons.

### A.10 Performance regression prevention

- **CI step:** `lighthous-ci` runs against the preview deployment on every PR.
- **Budgets:** LCP, TBT, CLS, total transferred bytes — Lighthouse-CI enforces numeric budgets.
- **Block on:** Any score dropping more than 3 points vs the main branch.
- **PR comment:** Lighthouse-CI bot posts a delta summary.

---

## SECTION B — Accessibility

### B.1 Standard

**WCAG 2.2 Level AA is the floor.** We commit to AA on every page and aim for AAA on the legal pages where feasible. WCAG 2.2 introduced nine new success criteria at A and AA; the AA-relevant ones we explicitly cover: 2.4.11 Focus Not Obscured (Minimum), 2.5.7 Dragging Movements, 2.5.8 Target Size (Minimum), 3.2.6 Consistent Help, 3.3.8 Accessible Authentication (Minimum).

Source: [W3C WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/).

### B.2 Semantic-HTML-first discipline

- Use `<button>` for actions, `<a>` for navigation. No `<div onClick>`.
- `<main>`, `<nav>`, `<header>`, `<footer>`, `<article>`, `<section>` (with `aria-labelledby`) per page.
- Lists use `<ul>`/`<ol>`/`<dl>`. Tables use `<table>` with `<caption>`, `<th scope=...>`.

### B.3 Keyboard / focus management

- Every interactive element is keyboard reachable via Tab.
- Logical tab order matches visual order.
- **Focus indicator:** Always visible. 2 px solid outline at minimum, 3:1 contrast vs adjacent background. Tokens-level CSS variable for the focus color.
- **Focus not obscured:** WCAG 2.2 2.4.11. Sticky headers must not cover the focused element — focus-scroll margin `scroll-margin-top: var(--header-height)` on all sections.
- **Skip link:** "Skip to main content" link as the first focusable element on every page. Hidden until focused.

### B.4 Color contrast

- **Body text:** 4.5:1 minimum vs background.
- **Large text (24 px / 18.67 px bold):** 3:1 minimum.
- **UI components (button borders, input borders):** 3:1 vs adjacent background.
- **Brand color contrast:** All brand colors audited at the design-token level. If a brand color fails contrast, we either darken/lighten it or restrict it to non-text use only.

### B.5 Touch targets

- **Minimum:** 44 × 44 CSS pixels (WCAG 2.5.8 AA floor is 24 × 24 but we exceed it; many users need larger).
- **Spacing:** Adjacent touch targets have ≥ 8 px gap.

### B.6 Reduced motion

- Honor `prefers-reduced-motion: reduce` at the Motion library level (`MotionConfig reducedMotion="user"`).
- CSS: `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }` as a safety net.
- Auto-playing video and parallax effects are disabled under reduced motion.

### B.7 Alt-text strategy

- **Informative images:** Descriptive alt text that conveys the content/function. e.g., `<img alt="3-liter OatMagic Barista Edition carton on a café counter">`.
- **Decorative images:** `alt=""` (empty) so screen readers skip them. Plus `role="presentation"` if the image is also a CSS background with semantic value.
- **Functional images (icons that are buttons):** The button gets the accessible name; the icon is decorative.
- **Complex images (charts, comparison tables):** Long description via `aria-describedby` to a paragraph following the image.

### B.8 Form labels

- Every `<input>`, `<select>`, `<textarea>` has an associated `<label>` (via `htmlFor`/`id`).
- Required fields have `aria-required="true"` plus a visible "(required)" indicator.
- Error messages have `aria-describedby` linking to the input.
- Field-level error messages live in a `role="alert"` region so screen readers announce them.

### B.9 Live regions (toasts)

- Toast notifications use `aria-live="polite"` (not `assertive`, to avoid interrupting the user mid-task).
- Critical errors (form submission failed) use `aria-live="assertive"`.
- A persistent status region (`<div role="status">`) is mounted in the root layout.

### B.10 Accessible rich patterns

- **Modals:** WAI-ARIA dialog pattern. Focus trap inside the dialog. Return focus to the trigger on close. `Esc` closes.
- **Drawers:** Same as modals when full-screen; slide-in drawer uses a `role="dialog" aria-modal="true"` with focus trap.
- **Tabs:** WAI-ARIA tabs pattern (`role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"`). Arrow-key navigation between tabs.
- **Accordions:** `<button aria-expanded aria-controls>` pattern. Headings are preserved.
- **Tooltips:** Hover + focus trigger; visible on `:hover` and `:focus-visible`; `Esc` dismisses.

### B.11 Screen reader coverage

Tested manually with:
- **NVDA** on Windows + Firefox (or Chrome)
- **VoiceOver** on macOS + Safari
- **VoiceOver** on iOS + Safari
- **TalkBack** on Android + Chrome

The three test pages: home, product detail, multi-step quote form.

### B.12 Skip links

- "Skip to main content" — first focusable element.
- "Skip to footer" — second focusable element.

### B.13 Heading hierarchy

- One `<h1>` per page, derived from the page title.
- No skipping levels (`<h1>` → `<h3>` is invalid).
- Headings describe the content below them.

### B.14 Color is not the only signal

- Error state: red border + icon + text message (not red alone).
- Success state: green check + text message.
- Required field: asterisk + label text "required".
- Status badges: shape + color + text label.

### B.15 Accessibility testing tools

- **axe DevTools** (browser extension) — run on every page during development.
- **Lighthouse** Accessibility audit — CI gate.
- **Pa11y** — CI gate on a curated list of pages.
- **VoiceOver / NVDA manual tests** — manual checklist run before each release.
- **Color Contrast Analyzer** (TPGi) — for spot-checking new color combinations.

### B.16 Accessibility-in-CI

- `pa11y-ci` runs against the preview deployment on every PR; PR fails if any page has a serious/critical violation.
- `axe-core` is included in the Playwright e2e suite as a custom assertion for the home, product detail, and quote form pages.

---

## SECTION C — Security

### C.1 Threat model (high level)

**What we protect:**
- Brand integrity (defacement, fake lead capture)
- Lead data (PII: name, email, phone, company, country, monthly volume)
- Email deliverability (so our transactional emails don't end up in spam)
- Availability (so the site is reachable when a buyer is researching)

**Attack surface:**
- Public marketing pages — read-mostly.
- Form submission endpoints — write; primary attack surface (spam, scraping, injection).
- `/api/revalidate` webhook — CMS → site; must be authenticated.
- `/admin` route — content editor; gated by basic auth at v1.

**Threat actors considered:**
- Opportunistic spammers (low sophistication, high volume) — Turnstile + rate limit + honeypot.
- Targeted scrapers (medium sophistication, lower volume) — IP rate limit + behavioral analysis on suspicious patterns.
- Competitor brand impersonation — handled at the email/DNS layer (SPF/DKIM/DMARC), not the web layer.

### C.2 Form security

- **Validation:** Zod schemas on client and server; server re-validates with `safeParse`.
- **Sanitization:** Email body rendered by React Email (auto-escapes). No `dangerouslySetInnerHTML` on user input.
- **Server-side enforcement:** All form fields validated server-side regardless of client state.
- **Anti-spam:** Cloudflare Turnstile invisible + honeypot field + IP/email rate limit (5/IP/hour, 20/email/day).
- **PII handling:** PII is logged to Sentry with a `beforeSend` hook that strips `email`, `phone`, `company` fields; structured logs to Axiom redact the same fields.

### C.3 HTTP headers (recommendation table)

See §6.1 of File 1 for the recommended values. Summary impact:

| Header | Impact |
| --- | --- |
| CSP | Mitigates XSS by restricting script sources. Requires nonce-based inline scripts OR strict `script-src`. |
| HSTS | Forces HTTPS for 2 years; eligible for preload. |
| X-Frame-Options / CSP `frame-ancestors` | Prevents clickjacking. |
| X-Content-Type-Options | Prevents MIME sniffing → drive-by downloads. |
| Referrer-Policy | Prevents leaking internal URLs to third parties. |
| Permissions-Policy | Disables unused browser features (camera, geolocation). |
| COOP / CORP | Cross-origin isolation; defense in depth. |

### C.4 Cookie policy

- **Cookie categories:** Essential (session CSRF token, admin basic-auth), Analytics (post-consent), Marketing (post-consent, none at v1).
- **Consent banner:** Granular (essential-only by default; opt-in for analytics). Powered by a 1 KB custom banner — no third-party CMP at v1 to avoid CMP-script bloat and its own privacy issues.
- **EU/UK visitors:** Always see the banner regardless of region.
- **Indian visitors:** DPDP Act requires consent for processing personal data; same banner UI applies.

### C.5 Privacy / data residency

- **DPDP Act (India):** Lead data is stored in Notion (US region); a DPA + Standard Contractual Clauses equivalent is documented. PII minimization: we collect only what we need (no IP logging beyond the rate-limit store, no device fingerprinting).
- **EU GDPR:** Same minimization + DPA approach. A cookie banner covers EU/UK visitors.
- **US state laws (CCPA/CPRA, etc.):** "Do Not Sell or Share" link in the footer; opt-out request form available.
- **Data retention:** Lead data retained in Notion for 24 months then archived. Analytics data retained 90 days.

### C.6 Dependency audit

- `npm audit` on every PR (CI step). High/critical CVEs block merge.
- Dependabot weekly PRs for security updates.
- Renovate considered for non-security updates (Dependabot handles both at v1).

### C.7 Secret management

- All secrets in Vercel Environment Variables (encrypted at rest, decrypted at runtime).
- No secrets in repo; `.env.example` documents the keys, not their values.
- Quarterly rotation checklist.

### C.8 Backup posture

- **Code:** Git is the backup. GitHub repo mirrored.
- **Content (MDX):** Same — Git.
- **CMS (if added later):** Vendor responsibility; daily export to a backup bucket.
- **Lead data:** Notion DB is the source; weekly export to a backup bucket.
- **Form submissions en route to email:** Not separately backed up; the email itself is the durable record.

### C.9 Incident response

Linked to a future runbook (`docs/INCIDENT_RESPONSE.md`). High-level roles:
- Incident commander (rotating on-call for v1; founder at launch)
- Communications lead
- Engineering lead

Severity tiers and response times are documented in the runbook.

### C.10 Logging & monitoring boundaries

- **PII redaction:** Sentry `beforeSend` strips PII fields. Axiom structured logs redact the same fields.
- **What is logged:** Request metadata (path, status, latency, IP-hash for rate-limit lookup), error stack, business events (lead received, lead failed validation).
- **What is NOT logged:** Full form payloads, raw email content, IP addresses in plaintext.
- **Retention:** Logs retained 30 days; analytics events retained 90 days.

---

## Decision log (Performance + Accessibility + Security)

### D1 — Tightened Core Web Vitals targets for Indian mobile audience
- **Recommendation:** LCP ≤ 2.0 s (vs 2.5 s baseline), INP ≤ 150 ms, CLS ≤ 0.05, TTFB ≤ 600 ms.
- **Evidence:** Indian 4G mobile median TTFB is materially higher than global median; standard "good" thresholds leave no headroom.
- **Alternative considered:** Use baseline "good" thresholds.
- **Why rejected:** No buffer for network variability; would mask regressions.

### D2 — Lighthouse-CI as a merge gate
- **Recommendation:** Lighthouse-CI runs in CI; PR fails on >3-point score drop.
- **Evidence:** Performance regressions are easier to prevent than to find later.
- **Alternative considered:** Ad-hoc Lighthouse runs.
- **Why rejected:** Manual discipline does not scale.

### D3 — Tailwind v4 only (no CSS-in-JS, no CSS Modules)
- **Recommendation:** Tailwind v4 exclusively.
- **Evidence:** Oxide engine + CSS-first config = static CSS output, no runtime cost.
- **Alternative considered:** CSS Modules.
- **Why rejected:** Adds per-file CSS without measurable benefit at this scope.

### D4 — Built-in Lighthouse + Pa11y in CI
- **Recommendation:** Lighthouse-CI for performance, Pa11y for accessibility, axe-core in Playwright e2e.
- **Evidence:** Three independent tools catch different classes of issue; each has near-zero runtime cost.
- **Alternative considered:** axe DevTools only.
- **Why rejected:** Misses performance regressions and contrast nuances.

### D5 — WCAG 2.2 AA as the floor
- **Recommendation:** AA on every page; AAA where feasible on legal pages.
- **Evidence:** Industry standard; new WCAG 2.2 AA criteria (focus visibility, target size, dragging movements) close real usability gaps.
- **Alternative considered:** A-only compliance.
- **Why rejected:** AA is the practical bar; AAA-only is over-engineering for a B2B site.

### D6 — Touch targets ≥ 44 × 44 px
- **Recommendation:** 44 × 44 px minimum (exceeds WCAG 2.2 AA floor of 24 × 24).
- **Evidence:** Field research for B2B buyers on mobile; 24 × 24 is below comfortable touch accuracy.
- **Alternative considered:** 24 × 24 (WCAG floor).
- **Why rejected:** Mobile is a primary channel.

### D7 — Strict CSP with nonce-free inline-script allowlist
- **Recommendation:** CSP via `script-src 'self' https://challenges.cloudflare.com 'sha256-...inline'` (specific per-script hashes, no `'unsafe-inline'` blanket).
- **Evidence:** Eliminates a whole class of XSS at the cost of build-time script hashing.
- **Alternative considered:** `script-src 'self' 'unsafe-inline' 'unsafe-eval'`.
- **Why rejected:** Effectively no CSP.

### D8 — HSTS preload-eligible
- **Recommendation:** `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` + submit to hstspreload.org.
- **Evidence:** 2-year max-age is the HSTS preload list requirement; subdomains included.
- **Alternative considered:** 6-month max-age without preload.
- **Why rejected:** Preload is the only way to guarantee the first request is HTTPS.

### D9 — Cloudflare Turnstile invisible as the only CAPTCHA
- **Recommendation:** Turnstile invisible on all public forms; honeypot fallback.
- **Evidence:** Free, no UX cost, strong bot resistance.
- **Alternative considered:** hCaptcha.
- **Why rejected:** UX heavier; paid above free tier.

### D10 — Custom 1 KB cookie banner (no third-party CMP)
- **Recommendation:** In-house consent banner.
- **Evidence:** Avoids CMP-script bloat and the privacy concerns of CMPs themselves.
- **Alternative considered:** OneTrust / Cookiebot / Osano.
- **Why rejected:** License cost + JS weight + their own data collection.

### D11 — IP-hash (not raw IP) in logs
- **Recommendation:** Hash IPs with a per-environment salt before logging.
- **Evidence:** GDPR data-minimization principle; rate limiting still works against the hash.
- **Alternative considered:** Log raw IPs.
- **Why rejected:** Direct PII; not needed for the operational signal.

### D12 — Quarterly secret rotation
- **Recommendation:** Documented quarterly rotation; all secrets in Vercel env vars.
- **Evidence:** Standard secret hygiene; cost is one checklist run.
- **Alternative considered:** Annual rotation.
- **Why rejected:** Quarterly is the de-facto bar for B2B SaaS.

---

**End of File 2.**

For analytics and KPI strategy see `13_analytics_strategy.md`. For the architecture that implements these targets see `10_nextjs_technical_architecture.md`.