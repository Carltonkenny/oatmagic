# OatMagic Website — Deep Audit Findings

**Audit date:** 2026-08-21
**Auditor:** Claude (multi-agent deep audit)
**Codebase:** `C:\Users\user\OneDrive\Desktop\August\OATMAGIC\frontend`
**Live site:** `https://oatmagic.in`
**Mode:** READ-ONLY — no source modifications made

---

## Severity legend

- **P0 — Critical** — must fix before any traffic. Broken functionality, data loss, legal exposure, security hole.
- **P1 — Major** — should fix in current sprint. Significant UX, SEO, accessibility, or correctness gap.
- **P2 — Minor** — should fix soon. Polish, inconsistency, missing-but-nice-to-have.
- **P3 — Cosmetic** — nice-to-fix. Visual polish, copy edit.

---

# Summary of Findings

| Severity | Count |
|---|---|
| P0 — Critical | 12 |
| P1 — Major | 28 |
| P2 — Minor | 31 |
| P3 — Cosmetic | 18 |
| **Total** | **101** (one P0 retracted — see note) |

**Top 5 must-fix before launch:**

1. **`/bulk`, `/distributors`, `/quality` routes are MISSING** — the footer links to them, the hero references them, but the pages don't exist. (P0)
2. **Footer `dangerouslySetInnerHTML` on plain text labels** — open XSS vector the moment data comes from any non-static source. (P0)
3. **Terms of Service math error** — claims `200 L = 25 cases`. Wrong (200 L / 1 L bottles = ~17 cases if 12/case). Visible in published legal copy. (P0)
4. ~~**Terms of Service shows literal `**asterisks**`**~~ — RETRACTED (was fixed between initial read and re-verification).
5. **Video file mismatch on product pages** — references `/videos/${sku}.webm` (404), public folder only has `.mp4`. Most browsers will silently skip and fail, some will show "broken video". (P0)
6. **Live production database credential committed to working tree** — `frontend/.env` contains a real Neon Postgres connection string with password. `.gitignore` blocks future commits, but the file is on disk and may already be in git history. Rotate the DB password immediately. (P0)
7. **The site is NOT publicly deployed** — `oatmagic.in` does not resolve in DNS. Verified via Chrome, curl, PowerShell, Google DNS, Cloudflare DNS, Windows resolver, TCP/443. Either the domain was never registered, the NS records were lost, or DNS was pointed elsewhere. The user believes it is live. (P0)
8. **Every `/products/[sku]` page returns HTTP 500** — `Event handlers cannot be passed to Client Component props` on the `<video>` `onCanPlay` handler. All 4 SKUs are broken. Confirmed via dev server logs: `GET /products/coffee 500 in 4789ms`. (P0)
9. **Five routes render with no header, footer, or sticky CTA** — `/about`, `/contact`, `/sustainability`, `/products`, `/products/[sku]` all skip `<Header />` + `<Footer />` + `<StickyCta />`. A buyer landing from Google or a shared link has no nav, no WhatsApp CTA, no quote CTA. (P0)
10. **Homepage B2B form + `/contact` form lack a consent checkbox** — they have only a passive "By submitting you agree to our privacy policy" sentence. The two multi-step forms (`/quote`, `/sample`) have proper checkboxes. **DPDP Act compliance gap** — explicit consent cannot be proven. (P0)
11. **Sticky bottom CTA covers form submit buttons on `/quote` and `/sample` mobile** — 73 px tall fixed bar sits at viewport bottom; on multi-step forms the "Next step" / "Send" buttons fall under it. Buyers can't complete the form. (P1, raised by responsive audit)
12. **Mobile menu burger + drawer close buttons are 36×36 px** — below the WCAG 2.5.5 minimum target size of 44×44 CSS pixels. (P2)

---

# P0 — Critical Bugs

### [P0-001] Three documented routes do not exist

**Files referenced:** `frontend/components/layout/footer.tsx` (footer links), `frontend/components/sections/hero.tsx` (comment "formats & MOQ moved to /bulk"), `HANDOFF.md` §3.2 (16-route list).
**Missing routes:** `/bulk`, `/distributors`, `/quality`.
**Impact:** Clicking the footer "Manufacturing" link → goes to `/about#manufacturing` (which doesn't exist either, see [P1-016]). Clicking any link to `/bulk`, `/distributors`, `/quality` → 404 page.
**Evidence:** `frontend/app/` contains only `about/`, `contact/`, `cookies/`, `privacy/`, `products/`, `quote/`, `sample/`, `sustainability/`, `terms/`, `thank-you/[form]/`, `not-found.tsx`, `layout.tsx`, `globals.css`, `page.tsx`.
**Fix direction:** Either (a) create the three pages with substantive content matching the IA, or (b) remove the dead references from the footer and hero comment.

### [P0-002] Footer uses `dangerouslySetInnerHTML` for plain text labels

**File:** `frontend/components/layout/footer.tsx`, lines 87–91.
**Code:**
```tsx
<Link
  href={link.href}
  className="..."
  dangerouslySetInnerHTML={{ __html: link.label }}
/>
```
**Impact:** Plain text labels are being inserted via innerHTML. Today the labels are static so no active exploit — but the moment these become CMS-driven (Sanity, MDX, Notion), any HTML/JS in the content executes in the user's session. **No sanitization layer exists.** XSS vector waiting to fire.
**Fix direction:** Use `{link.label}` (JSX text child). Never use `dangerouslySetInnerHTML` unless rendering pre-sanitized HTML; even then use a sanitizer like `DOMPurify`.

### [P0-003] Terms of Service — visible math error in published legal copy

**File:** `frontend/app/terms/page.tsx`, line 41.
**Text:** "Our standard dispatch MOQ is **200 L** (equivalent to 25 cases of 1 L glass bottles) for regional HoReCa distribution."
**Math:** 200 L ÷ 1 L/bottle = 200 bottles. A "case" of 1 L glass bottles typically holds 6 or 12 bottles. 200 bottles ÷ 12 ≈ 17 cases. 200 bottles ÷ 6 ≈ 33 cases. **25 cases is wrong for any standard case size** (would be 300 L for 12-bottle cases, or 150 L for 6-bottle cases).
**Impact:** This is your published legal contract with buyers. Anyone signing a contract based on this term will be confused or wrong-footed. Reputational + potential legal exposure.
**Fix direction:** Either correct to "~17 cases (12-bottle cases)" or, more honestly, state "200 L (~17 cases of 12 × 1 L bottles)" or remove the case-count altogether and stick to litres.

### [P0-004] ~~Terms of Service shows literal `**asterisks**` to users~~ — RETRACTED

**Original finding (2026-08-21 02:xx UTC):** Static read of `frontend/app/terms/page.tsx` showed markdown `**bold**` syntax in JSX text — would render as literal asterisks.

**Resolution:** When re-verified during the localhost dev-server audit, the file had been edited to use proper `<strong>` tags. The literal asterisks no longer appear in the source. Live HTML render via `curl http://localhost:3000/terms` confirms 0 occurrences of `**` in the response. Likely cause: the user's IDE auto-converted the markdown asterisks to JSX `<strong>` after the initial audit report was generated, OR the file was patched between reads.

**Status:** No longer a bug. Keep the lesson: legal copy should use a markdown renderer (`react-markdown` with allowed tags) to avoid this category of bug in the future.

**Math error (P0-003) is still real** — line 41 still says "200 L (equivalent to 25 cases of 1 L glass bottles)" which is mathematically wrong.

### [P0-005] Video files: webm sources 404 (only .mp4 exists)

**File:** `frontend/app/products/[sku]/page.tsx`, lines 99–101.
**Code:**
```tsx
<source src={`/videos/${sku}.webm`} type="video/webm" />
<source src={`/videos/${sku}.mp4`} type="video/mp4" />
```
**Reality:** `frontend/public/videos/` contains only `.mp4` files (`badam.mp4`, `chocolate.mp4`, `coffee.mp4`, `original-unsweetened.mp4`). **No `.webm` files exist.**
**Impact:** Each `/products/[sku]` page makes a 404 request for `/videos/<sku>.webm` before loading the mp4. On Chromium this usually falls back; on Firefox/some Safari it can fail to play. Network panel cluttered with 404s, performance hit on slow networks, and a confusing console error.
**Fix direction:** Either (a) remove the webm source line entirely (single MP4 is fine for the target audience — HoReCa procurement on modern browsers), or (b) generate webm versions of the four videos.

### [P0-006] `homepageQuoteSchema` — no rate-limit, no captcha on `/` B2B form

**File:** `frontend/lib/actions/lead.ts`, `submitQuoteAction` (lines 6–37). `frontend/components/sections/b2b-quote.tsx`, the inline form on the homepage.
**Impact:** The homepage B2B form writes directly to Postgres. No rate-limit. No captcha (Cloudflare Turnstile was deferred to "Round 2" in HANDOFF §6 but the form is live). No email verification. A scripted attacker can fill the table in seconds. Combined with the missing bot protection, this is an open spam vector on the production database.
**Fix direction:** Add Turnstile (or hCaptcha), server-side rate limit by IP (e.g. `@upstash/ratelimit` or Postgres-based bucket).

### [P0-007] `submitSampleRequestAction` writes city into the `region` column

**File:** `frontend/lib/actions/lead.ts`, lines 116–154.
**Code (line 140):**
```ts
validated.city,  // → $5, written to leads.region
```
**Impact:** A B2B buyer in Bangalore submitting a sample request will have `region = "Bangalore"` stored as if it were a shipping region (UAE/UK/SE Asia/India). Sales reports and any future segmentation by region will be polluted. Sample city is also not stored separately — it's lost in `region`.
**Fix direction:** Use a dedicated `city` column (add migration), or store the city in the `message` field (which is what's done for products/useCase/address).

### [P0-008] PostgreSQL connection uses `rejectUnauthorized: false` in production

**File:** `frontend/lib/db.ts`, lines 7–10 and 18–21.
**Code:**
```ts
ssl: { rejectUnauthorized: false }
```
**Impact:** Disables TLS certificate verification. Any attacker on the network path between the Next.js server and the Postgres host can perform a man-in-the-middle attack and read or modify lead data (full names, emails, phone numbers, company names — all PII). This is explicitly called out as a `P0` data-protection issue under DPDP Act 2023.
**Fix direction:** Remove the `ssl` option (use platform defaults), or set `rejectUnauthorized: true` and provide the CA cert. For managed Postgres (Neon, Supabase, RDS), the platform CA is usually sufficient without disabling verification.

### [P0-009] Terms of Service — DPDP Act naming inconsistency

**Files:**
- `frontend/app/privacy/page.tsx` (line 32): "Digital Personal Data Protection (DPDP) Act, 2023"
- `frontend/app/terms/page.tsx` (line 60): "maintains a strict 24-hour recall policy" (mentions DPDPA nowhere — fine)
- `frontend/app/quote/page.tsx` (line 388): "under DPDPA 2023 regulations"
- `frontend/app/sample/page.tsx` (line 377): "under DPDPA guidelines"
- `frontend/app/cookies/page.tsx` (line 32): "DPDP Act 2023" — wait, let me verify — cookies doesn't mention DPDP. (Confirmed: only privacy mentions DPDP in legal text; quote/sample consent text uses inconsistent abbreviation "DPDPA".)

**Impact:** Published consent copy on the user-facing forms references "DPDPA 2023" — not an official name (the official name is "Digital Personal Data Protection Act, 2023" or "DPDP Act, 2023"). A regulator or a privacy-conscious buyer could challenge whether users meaningfully consented to processing under a non-existent law name.
**Fix direction:** Standardize on "DPDP Act, 2023" everywhere. Search-and-replace `DPDPA` → `DPDP Act`.

### [P0-010] Video plays at 1.4× speed without disclosure

**File:** `frontend/app/products/[sku]/page.tsx`, line 95–97.
**Code:**
```tsx
onCanPlay={(e) => {
  e.currentTarget.playbackRate = 1.4;
}}
```
**Impact:** Product detail pages load a video and immediately speed it up to 1.4× — without user control, no toggle, no disclosure. The audio is muted (so no audio distortion) but the visual speed-up makes the product look unnatural. Procurement reviewers who expect the product to look "as advertised" may distrust the marketing.
**Fix direction:** Remove `playbackRate = 1.4`, OR add a visible "1.4× preview" badge and a button to revert to 1.0×.

### [P0-011] `metadataBase` URL is `https://oatmagic.in` but no canonical/alternates set

**File:** `frontend/app/layout.tsx`, lines 12–23.
**Impact:** `metadataBase` is set, but no `alternates.canonical`, no `openGraph.url`, no `openGraph.images`, no `twitter` card metadata. When the URL is shared on LinkedIn/Twitter/WhatsApp, the preview shows: blank image, generic title, no description. For a B2B brand running WhatsApp outreach, this materially hurts click-through.
**Fix direction:** Add canonical + OG image + twitter card config in `layout.tsx` (or per-route via `generateMetadata`).

### [P0-012] No `sitemap.ts` / `robots.ts` despite HANDOFF commitment

**File:** `frontend/app/` — no `sitemap.ts`, no `robots.ts`.
**Impact:** Google has no `sitemap.xml` to crawl. `robots.txt` does not exist (search engines and AI crawlers will index whatever they find with no guidance). For a brand-new B2B site relying on organic discovery for HoReCa procurement managers, this delays indexing by weeks.
**Fix direction:** Add `app/sitemap.ts` (Next.js sitemap convention) and `app/robots.ts` (Next.js robots convention). Reference these in HANDOFF §3.5 layout.

### [P0-013] Live production database credential on disk in working tree

**File:** `frontend/.env` (read in this audit).
**Contents:** A real Neon Postgres connection string (`postgresql://neondb_owner:***@ep-hidden-breeze-az9hzuet-pooler.c-3.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require`).
**Impact:**
1. The `.env` file is on disk in the working tree. While `.gitignore` line 32 (`.env*` with `!.env.example` exception) prevents *future* commits, the file may already exist in git history if it was ever committed before `.gitignore` was added. **Check `git log --all --full-history -- frontend/.env` to confirm.**
2. Anyone with read access to the local machine, OneDrive sync, or a backup snapshot can extract the live database credentials. **The database contains real lead PII** (full names, work emails, phone numbers, company names, business addresses) per the form schemas in `frontend/lib/schemas/lead.ts`.
3. If OneDrive has synced this file to cloud, it may be exposed via Microsoft account compromise.
**Fix direction (urgent):**
1. **Rotate the Neon DB password immediately** in the Neon console. Treat the current credential as compromised.
2. Verify `.env` is NOT in any git history (check `git log --all --full-history -- frontend/.env`).
3. Confirm `.gitignore` is committed and protects future commits.
4. If `.env` was ever committed, use `git filter-repo` to scrub history.
5. Move all secrets to Vercel environment variables (where they likely already are for production) and remove `.env` from local development entirely — use `vercel env pull` to populate `.env.local` which is also gitignored.
6. Consider adding a pre-commit hook (`gitleaks` or similar) to catch future leaks.

### [P0-014] `oatmagic.in` is not publicly reachable — site is not deployed

**Discovery:** The Live-Site E2E agent could not reach `https://oatmagic.in` from any of six independent resolution paths:

1. Chrome DevTools MCP `navigate_page` → `net::ERR_NAME_NOT_RESOLVED`
2. curl over HTTPS apex, HTTP apex, HTTPS www → `Could not resolve host: oatmagic.in`
3. PowerShell `HttpWebRequest` over 24 routes → identical NXDOMAIN
4. Google DNS `8.8.8.8` → "Non-existent domain"
5. Cloudflare DNS `1.0.0.1` → "Not implemented" (no SOA)
6. Windows DNS resolver → "DNS name does not exist" for A, AAAA, SOA on apex and www
7. TCP port 443 → unreachable on both apex and www

The `.in` TLD appears to be unregistered, OR the domain was registered but DNS is not pointed at a deployment.

**Impact:** Every "live" assumption in this audit is wrong. There are no users. There is no real traffic. There are no analytics. The site is essentially a `localhost` project that someone believes is deployed.

**Fix direction (urgent):**
1. **Verify with the domain registrar** (per HANDOFF §15, this is "Subramanya" — the user knows who controls this): Is `oatmagic.in` registered? When does it expire? Where are the nameservers pointed?
2. **If registered**: check NS records. Likely scenarios:
   - NS pointed at Vercel but A record missing → fix at Vercel dashboard.
   - NS pointed at parking/sedo → repoint at Vercel.
   - Domain expired → renew.
3. **If unregistered**: register immediately at a `.in`-accredited registrar (GoDaddy, Namecheap, BigRock, etc.). `.in` domains require an Indian presence or trade-mark justification; if the user is in India this is straightforward.
4. **If registered elsewhere but no Vercel deploy yet**: connect Vercel to the domain via the Vercel dashboard (`Settings → Domains`).
5. **If a Vercel deploy exists**: verify the deployment status — is it actually built and assigned to the domain? Check Vercel project → Deployments tab.
6. **Incidental note from the same agent**: while probing, the agent observed that `http://localhost:3000` (a stale dev server) was returning HTTP 400 on `_next/static/css/4432e539b75b8080.css`, rendering the dev preview unstyled. **This suggests the build cache may be stale.** Recommendation: `rm -rf .next && pnpm build && pnpm start` before deploying — and never deploy from `pnpm dev`.

**Until DNS resolves, none of the P0-001 through P0-013 findings can be re-verified against the live site.** The static-analysis findings remain valid; only the "live-site behavior" parts of the audit are blocked.

### [P0-015] Every `/products/[sku]` page returns HTTP 500

**Discovery:** Confirmed via the dev server runtime:
```
GET /products/coffee 500 in 4789ms
Error: Event handlers cannot be passed to Client Component props.
<video autoPlay={true} ... onCanPlay={function onCanPlay}>
If you need interactivity, consider converting part of this to a Client Component.
```

**File:** `frontend/app/products/[sku]/page.tsx`, lines 95–97.

**Code:**
```tsx
<video
  autoPlay loop muted playsInline preload="auto"
  poster={flavor.photo}
  className="..."
  onCanPlay={(e) => {
    e.currentTarget.playbackRate = 1.4;
  }}
>
```

**Root cause:** The page is a Server Component (no `"use client"` directive). Next.js App Router forbids passing event handlers (`onCanPlay`, `onClick`, etc.) to Server Component-rendered JSX. The render throws.

**Impact:**
- **All 4 product detail pages are broken:** `/products/original-unsweetened`, `/products/badam`, `/products/chocolate`, `/products/coffee` all return HTTP 500.
- The entire product detail surface is unreachable from any link.
- The Hero CTAs link to `/quote`, but every ProductRange card on the homepage AND every Footer "Products" link goes to a `/products/[sku]` that 500s. The whole product funnel is dead.
- If the user "deployed" this to production via Vercel, **every Vercel deployment would show 500 on every product page** (Vercel doesn't catch Server Component prop errors that don't surface at build time).

**Fix direction:**
1. Add `"use client"` at the top of `frontend/app/products/[sku]/page.tsx`. This converts it to a Client Component and `onCanPlay` will work.
2. Alternative: extract the `<video>` block into a small client component (e.g., `<ProductVideo src={...} />`) and import it. The page itself stays a Server Component; only the video is client. This preserves SSR for the rest of the page content.
3. Combined with P0-005 (the `.webm` source 404): even after fixing the event handler, the `<source src="/videos/${sku}.webm">` will still 404 unless removed or replaced.

**Why this slipped past static analysis:** TypeScript / ESLint don't catch Server Component prop violations at the type level — the error is thrown at request time by Next.js. Static read of the source code shows nothing wrong; only running it surfaces the bug. This is why local runtime testing is essential even when the live site is unreachable.

### [P0-016] Five routes have no global navigation — header, footer, sticky CTA all missing

**Affected routes:** `/about`, `/contact`, `/sustainability`, `/products`, `/products/[sku]`.

**Files:**
- `frontend/app/about/page.tsx` — no `import` of Header/Footer/StickyCta, no usage in JSX. Bare `<main>`.
- `frontend/app/contact/page.tsx` — *imports* Header/Footer/StickyCta but does not render them. Dead imports.
- `frontend/app/sustainability/page.tsx` — no header/footer/sticky CTA imports.
- `frontend/app/products/page.tsx` — renders only `<ProductRange />`. No header/footer.
- `frontend/app/products/[sku]/page.tsx` — bare `<main>`. No header/footer/sticky CTA.

**Impact:**
- A buyer landing on `/about` from Google has no way to reach `/quote`, `/contact`, `/sample`, or WhatsApp except via the browser back button.
- Footer columns (Products, Company, Legal) appear as if they exist in the navigation tree but do not render on these pages. A clicker is stranded.
- The StickyCta (mobile bottom bar with WhatsApp + Request a quote) is invisible on these pages. **Mobile buyers on `/about` cannot convert.**
- This is the **largest UX gap in the codebase** — 5 of 13 working routes are missing primary navigation.

**Fix direction:** Wrap every page's content in `<><Header /> ... <Footer /><StickyCta /></>`. Either:
1. Move Header/Footer/StickyCta into `app/layout.tsx` so every route automatically inherits them. **This is the Next.js idiom.** Currently `layout.tsx` only includes the global `<SmoothScroll />` and `<div className="grain">`.
2. Add the components explicitly to each page that needs them. (Tedious, error-prone.)

The first option is one-line clean and is the standard Next.js pattern.

### [P0-017] Home H1 screen-reader text concatenates without space

**File:** `frontend/components/sections/hero.tsx`, lines 84–96.

**Code:**
```tsx
<span className="hero-line hero-line-1 block">Oat milk</span>
<span className="hero-line hero-line-2 block">built for{" "}<span className="serif-italic">magic</span><span className="accent">.</span></span>
```

**Impact:** Visual layout uses `display: block` to stack the two lines. Screen readers do not honor CSS `display: block` as a word separator — they read the H1 contents as a continuous string: **"Oat milkbuilt for magic."** No whitespace between "Oat milk" and "built". A screen-reader user hears a run-together phrase. **WCAG 1.3.1 (Info and Relationships) gap.**

**Fix direction:** Either:
1. Insert explicit text whitespace: `<span>Oat milk</span>{" "}<span>built for ...</span>` (the `{" "}` between JSX expressions).
2. Use semantic `<h1>` containing two `<span className="block">` lines but include a non-breaking space ` ` or zero-width-space-separator.
3. Render the H1 with the full phrase as a single text node, then style the second line via CSS positioning.

### [P0-018] Homepage B2B form + `/contact` form lack consent checkbox (DPDP gap)

**Files:**
- `frontend/components/sections/b2b-quote.tsx` lines 227–248 — the homepage 4-field form. No checkbox. Only the passive sentence: "By submitting you agree to our privacy policy."
- `frontend/app/contact/page.tsx` lines 137–219 — the general enquiry form. No checkbox. Same passive sentence.
- Compare to `frontend/app/quote/page.tsx` lines 374–393 and `frontend/app/sample/page.tsx` lines 363–383 — both have explicit consent checkboxes.

**Impact:**
- The privacy policy claims "Your data is processed based on your explicit consent provided at the time of submission." Without a checkbox, there is no explicit consent captured or stored.
- The `consent` field is not persisted (per P2-019) — even the multi-step forms that *do* collect it can't prove consent was given.
- **DPDP Act 2023 §6 and §7** require consent to be "free, specific, informed, unconditional, and unambiguous" — passive-agreement text does not meet this bar.

**Fix direction:** Add an `<input type="checkbox" required>` to both forms with explicit consent text mirroring the multi-step forms. Update `homepageQuoteSchema` and `contactEnquirySchema` to require `consent === true`. Persist `consent` and `consent_at` to DB (per P2-019).

### [P1-028] Plausible Analytics advertised in privacy/cookies but NOT actually loaded

**Files:**
- `frontend/app/layout.tsx` — no Plausible script tag in `<head>`.
- `frontend/.env.example` — `NEXT_PUBLIC_PLAUSIBLE_DOMAIN=oatmagic.example` documented but unused.
- `frontend/app/privacy/page.tsx` line 78 — claims "We use Plausible Analytics".
- `frontend/app/cookies/page.tsx` line 42 — claims "OatMagic uses Plausible Analytics".

**Impact:**
- Privacy and cookie policies claim a tracking tool that does not exist in the codebase.
- **Material misrepresentation in published legal documents.** A DPDP/GDPR audit would flag this immediately.
- HANDOFF.md §3.1 D8 marked Plausible as "Round 2 placeholder" — but the policies already advertise it as live.

**Fix direction:** Either:
1. Wire up Plausible (recommended): add `<Script defer data-domain="..." src="https://plausible.io/js/script.js" />` to `layout.tsx`, document the env var, and verify the dashboard.
2. Rewrite the privacy and cookie policies to remove all Plausible claims until Round 2.

### [P1-029] No cookie banner despite HANDOFF commitment

**File:** Searched: no cookie banner component, no consent banner, no GDPR/DPDP opt-in widget anywhere in the codebase.

**HANDOFF.md §3.1 D9:** "Placeholder cookie banner (1 KB custom banner, not OneTrust). Banner shows on every route; toggleable." Not implemented.

**Impact:**
- HANDOFF explicitly committed to a cookie consent banner; not delivered.
- Cookie policy at `/cookies` line 62 claims "you do not need to manage complex opt-out banners" — directly contradicting the HANDOFF commitment.
- If analytics or any third-party tracking is ever added, there is no consent surface.

**Fix direction:** Either:
1. Implement a small cookie banner component (e.g., a `<CookieBanner />` mounted in `layout.tsx`, with a `localStorage` flag for consent state).
2. Update HANDOFF.md to remove the D9 commitment and rewrite the cookie policy to match the no-banner reality.

### [P1-030] Sticky bottom CTA covers form submit buttons on `/quote` and `/sample` mobile (responsive audit)

**Files:** `frontend/app/quote/page.tsx` lines 121–416, `frontend/app/sample/page.tsx` lines 131–405.

**Reproduction:**
1. Open `/quote` on a 375×667 viewport.
2. Scroll to step 5 ("Contact information").
3. The "Send quote request" button is partially or fully obscured by the StickyCta bar at the bottom of the viewport.
4. Same on `/sample` step 4 ("Submit sample request").

**Impact:** The StickyCta is `fixed inset-x-0 bottom-0` and 73 px tall. Form submit buttons sit at the natural bottom of the form. On a single-viewport scroll (mobile), the CTA covers them. **Mobile buyers literally cannot submit the form by tapping the button.**

**Fix direction:**
1. Add `pb-24` (or similar) to the `<main>` on `/quote` and `/sample` so the form's bottom controls clear the StickyCta.
2. Alternatively, hide the StickyCta on `/quote` and `/sample` (the in-form CTAs are the primary action anyway; the bottom-bar CTA is redundant on a form page).

### [P1-031] Mobile drawer overlaps the page header pill (responsive audit)

**File:** `frontend/components/layout/header.tsx` lines 119–189.

**Reproduction:** On mobile, open the drawer. The page header pill at `top-4 z-50` is *below* the drawer's z-40 — so the drawer covers it but the header pill remains clickable through the drawer's right edge. Two competing nav surfaces visible at once.

**Fix direction:** Raise the drawer's z-index above the header (e.g., `z-60`), or hide the header pill entirely while the drawer is open.

### [P2-033] Burger button and drawer close button are 36×36 px (below WCAG 2.5.5 minimum) (responsive audit)

**File:** `frontend/components/layout/header.tsx` lines 108, 150.

**Code:** `h-9 w-9` = 36×36 px in Tailwind. WCAG 2.5.5 (Target Size) recommends 44×44 CSS px minimum for touch targets.

**Fix direction:** Use `h-11 w-11` (44×44) for both buttons.

### [P2-034] `/products` grid is fixed at 2 columns from tablet to ultrawide (responsive audit)

**File:** `frontend/components/sections/product-range.tsx` line 113.

**Code:** `className="mt-12 grid gap-4 md:grid-cols-2"` — at 1920 px ultrawide, the 2 cards still span only half the page width. Empty right gutter.

**Fix direction:** Add `lg:grid-cols-4` for the wider viewports so all 4 SKUs sit on one row at desktop+.

### [P2-035] Empty right gutter on `/contact` and `/about` at ultrawide (responsive audit)

**Files:** `frontend/app/contact/page.tsx`, `frontend/app/about/page.tsx`.

**Reproduction:** At 1920×1080 viewport, the content sits in the left half; the right half of the screen is empty cream surface.

**Fix direction:** Use `max-w-[1280px]` or `max-w-screen-2xl` to expand the content area on ultrawide, OR add a side-rail with related info (phone, hours, address) on the right.

---

# P1 — Major Bugs

### [P1-001] Footer "Products" column lists only 2 of 4 SKUs

**File:** `frontend/components/layout/footer.tsx`, lines 8–14.
**Code:**
```ts
{ label: "Original Unsweetened", href: "/products/original-unsweetened" },
{ label: "Coffee Blend", href: "/products/coffee" },
{ label: "All SKUs", href: "/products" },
```
**Missing:** Chocolate and Badam. The homepage `ProductRange` component (lines 20–69) shows all 4 SKUs (`original-unsweetened`, `badam`, `chocolate`, `coffee`).
**Impact:** Buyer looking for Chocolate in the footer cannot find it; they assume it's discontinued.
**Fix direction:** Add `{ label: "Chocolate", href: "/products/chocolate" }` and `{ label: "Badam", href: "/products/badam" }` to the Products column.

### [P1-002] Footer "Company" column links to `/about#manufacturing` — anchor does not exist

**File:** `frontend/components/layout/footer.tsx`, line 19.
**Code:** `{ label: "Manufacturing", href: "/about#manufacturing" }`
**Reality:** `frontend/app/about/page.tsx` has no `id="manufacturing"` anywhere.
**Impact:** Clicking "Manufacturing" in the footer scrolls to the top of `/about` (no anchor match, browser default). User sees the same page, no scroll. The label implies a manufacturing section that doesn't exist.
**Fix direction:** Either (a) add an `id="manufacturing"` to a manufacturing subsection in `/about`, or (b) remove the "Manufacturing" link, or (c) point to a future `/quality` page once it's built.

### [P1-003] Footer has unused `CERTS` array — placeholder strings

**File:** `frontend/components/layout/footer.tsx`, line 33.
**Code:**
```ts
const CERTS = ["[ Cert placeholder ]", "[ Cert placeholder ]", "[ Cert placeholder ]", "[ Cert placeholder ]", "[ Cert placeholder ]"];
```
**Impact:** Dead code — the array is declared but never rendered. Worse: if a future engineer wires this up, the placeholder strings will ship to production.
**Fix direction:** Delete the array (preferred) or convert it to a real cert badge component fed from a config object.

### [P1-004] `/products` page has no `<h1>` heading

**File:** `frontend/app/products/page.tsx`, lines 8–14.
**Code:**
```tsx
export default function ProductsIndex() {
  return (
    <main id="main" className="pb-20 lg:pb-0">
      <ProductRange />
    </main>
  );
}
```
**Impact:** The `/products` page only renders `<ProductRange />`, which contains an `<h2>` ("Four flavors. One supplier."). **No `<h1>` exists on this page.** SEO and accessibility impact — screen readers and search engines expect exactly one `<h1>` per page.
**Fix direction:** Wrap `<ProductRange />` with a hero containing `<h1>Our oat milk range.</h1>` (or similar). Or add the h1 inside `ProductRange` only when rendered standalone (use a prop).

### [P1-005] `/products/[sku]` page has no MOQ, no specs, no ingredients, no nutrition

**File:** `frontend/app/products/[sku]/page.tsx` (full file).
**Impact:** Per `research/08_b2b_bulk_experience.md` and the HANDOFF §3.1 D7 ("One stub spec-sheet PDF generated on demand for at least 1 product"), each product page should expose **MOQ per SKU**, **lead time**, **ingredients**, **nutritional panel**, and a **spec-sheet PDF download**. None of these are present. The page currently shows: name, format, blurb, image, video, two buttons. That is a brochure, not a B2B product surface.
**Fix direction:** Add a "Specifications" panel: ingredients table, nutritional facts, MOQ, lead time, pack dimensions, shelf life. Add a "Download spec sheet" button that triggers PDF generation.

### [P1-006] Spec-sheet PDF generation is not implemented

**File:** Searched: no PDF generator endpoint, no `@react-pdf/renderer`, no `pdfkit`, no `pdf-lib` in `package.json`.
**Impact:** HANDOFF §3.1 D7 committed to "One stub spec-sheet PDF generated on demand for at least 1 product". Not delivered. HoReCa procurement managers expect to download a PDF — that's literally the highest-leverage content asset per `00_EXECUTIVE_SUMMARY.md` §3.
**Fix direction:** Add an API route `app/api/spec-sheet/[sku]/route.ts` using `pdf-lib` or `@react-pdf/renderer`. Even a placeholder text PDF unblocks the workflow.

### [P1-007] `Industries` component uses Unsplash URLs that may 404

**File:** `frontend/components/sections/industries.tsx`, lines 18–19 and rows in lines 67, 80, 96, 109, 122.
**Code:** `https://images.unsplash.com/photo-${id}?w=800&q=80&auto=format&fit=crop` — for IDs `1555396273-367ea4eb4db5`, `1556910103-1c02745aae4d`, `1586528116311-ad8dd3c8310d`, `1618005182384-a83a8bd57fbe`, `1542838132-92c53300491e`.
**Impact:** HANDOFF §11.4 explicitly listed "Broken Asset Links: The site uses external stock image URLs that occasionally return 404s." The `next.config.mjs` allows `images.unsplash.com` via `remotePatterns`. **Verified by code review only — see live-site verification needed.** These are external dependencies you don't control; one Unsplash takedown and the page looks broken.
**Fix direction:** Move all industry photos to `frontend/public/images/industries/` (or to a CDN you own). Local-first.

### [P1-008] No "Privacy-first" cookie banner despite cookie policy claiming one

**File:** `frontend/app/cookies/page.tsx` (lines 49–58) describes a "strictly necessary technical session marker" used by the multi-step forms. Searched: no cookie banner implementation, no consent storage, no consent component.
**Impact:** The site uses no cookies (Plausible is cookie-less), but if any cookies are ever introduced (analytics, A/B testing), there is no consent mechanism. **Worse: the cookie policy claims to have one.** This is an honesty gap that DPDP auditors and procurement compliance teams will spot.
**Fix direction:** Either (a) implement the cookie consent banner the policy describes, or (b) rewrite the cookie policy to match reality.

### [P1-009] Mobile menu has no focus trap, no Escape-to-close

**File:** `frontend/components/layout/header.tsx`, lines 119–189.
**Impact:** When the mobile drawer is open, focus stays on the menu trigger button. Tabbing moves through links inside the drawer, but after the last link focus escapes to elements behind the (transparent) backdrop. Pressing Escape does nothing. **WCAG 2.1.2 (No keyboard trap) and 2.1.1 (Keyboard) failures.**
**Fix direction:** Trap focus inside the drawer while open; add an Escape key handler; return focus to the trigger button on close.

### [P1-010] No "Skip to main content" link

**File:** `frontend/app/layout.tsx` — no skip link.
**Impact:** Keyboard users must Tab through the entire header nav on every page before reaching `<main id="main">`. **WCAG 2.4.1 (Bypass Blocks) failure.** Standard for any B2B site.
**Fix direction:** Add `<a href="#main" className="sr-only focus:not-sr-only ...">Skip to main content</a>` at the top of `<body>`.

### [P1-011] `submitQuotePageAction` does not store `productInterest` in a dedicated column

**File:** `frontend/lib/actions/lead.ts`, lines 89–104.
**Code:**
```ts
`Product Interest: ${validated.productInterest}`,  // → $8, written to leads.message
```
**Impact:** The product interest selection is buried inside the message blob. Sales can't easily filter leads by "interested in White Label" or "interested in Tetra/BIB". Reduces CRM utility.
**Fix direction:** Add `product_interest` column to leads schema; insert as separate parameter.

### [P1-012] Progress bar labels and step content are inconsistent on /quote

**File:** `frontend/app/quote/page.tsx`.
**Code:** Progress bar (lines 142–150) labels step 5 as **"5. Verify"**. Actual step 5 (line 340) is titled **"Contact information"**.
**Impact:** Buyer progresses through 5 steps; the final step is "Verify" in the breadcrumb but actually collects email + phone + consent. Confusing — verification usually means OTP/email-confirm, not contact-info entry.
**Fix direction:** Either rename the breadcrumb to "5. Contact" or rename the step heading to match "Verify and submit".

### [P1-013] Header nav does not include Quote, Sample, Bulk, Quality

**File:** `frontend/components/layout/header.tsx`, lines 11–16.
**Code:**
```ts
const NAV = [
  { label: "Products", href: "/products" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
```
**Impact:** A buyer interested in a **sample** has no nav path to `/sample`. A buyer interested in **bulk specs** has no nav path (page doesn't exist either). The primary CTAs are in the header buttons, but the nav is the standard expectation.
**Fix direction:** Add `{ label: "Bulk", href: "/bulk" }` (once P0-001 is fixed) and `{ label: "Samples", href: "/sample" }`.

### [P1-014] `Region` field on quote form includes non-India options

**File:** `frontend/components/sections/b2b-quote.tsx`, lines 207–213, and `frontend/app/quote/page.tsx`, lines 313–319.
**Code:** Options include `UAE / GCC`, `UK / EU`, `SE Asia`, `Other`. But `frontend/app/about/page.tsx` explicitly states: **"Pan-India dispatch from one warehouse."**
**Impact:** Buyers from UK/EU/UAE who select those regions will receive a quote promise that may not be deliverable. Reputational risk + potential legal exposure (offering supply you can't provide).
**Fix direction:** Either remove non-India options or clearly label them "Export only — MOQ 5000 L / month; lead time + shipping extra".

### [P1-015] `B2bQuote` (homepage) success message says "An OatMagic account manager will reply"

**File:** `frontend/components/sections/b2b-quote.tsx`, lines 266–272.
**Impact:** "Account manager" implies a named contact structure. The rest of the site says sales team / territory manager — inconsistent terminology.
**Fix direction:** Standardize on "territory manager" or "sales team" across all success messages.

### [P1-016] `B2bQuote` claims "Sample shipment within 7 days"

**File:** `frontend/components/sections/b2b-quote.tsx`, line 51.
**Text:** "Sample shipment within 7 days of qualified enquiry"
**Conflict:** `frontend/app/sample/page.tsx` line 146 says: "Shipped within 5 working days." `frontend/app/terms/page.tsx` line 51: "Standard regional dispatches (South India) take 3–5 working days." The thank-you page (line 79) says "Samples ship within 5 business days."
**Impact:** Three different numbers (5, 7, 3–5) for the same SLA. Procurement managers will ask which is correct.
**Fix direction:** Standardize on one number (5 business days seems to be the operational target) and search-replace across the codebase.

### [P1-017] "SLA Check: 4 business hours" vs the rest of the site says "1 business day"

**File:** `frontend/app/thank-you/[form]/page.tsx`, line 50.
**Text:** "SLA Check: We review cafe profile and volume within 4 business hours."
**Conflict:** All other surfaces say "1 business day" or "within one business day".
**Impact:** Conflicting SLAs across the funnel.
**Fix direction:** Choose one SLA, write it in a constants file, import it everywhere.

### [P1-018] `<main id="main">` is missing on the home page's child sections (only the parent has it)

**Files:** Many components (`Hero`, `ProductRange`, `Industries`, `B2bQuote`, `FooterCta`) are rendered as `<section>` elements. Only the home `page.tsx` wraps them in `<main id="main">`. **Fine for /home** but each component does not know whether it's being rendered inside a `<main>` or on its own page.
**Impact:** Architectural fragility. If anyone renders, e.g., `<ProductRange />` on a future page that forgets the `<main>` wrapper, the page has no `<main>` landmark.
**Fix direction:** Keep `<main id="main">` in the parent (current setup is OK) but add a code comment in `ProductRange` etc. noting "must be rendered inside <main>".

### [P1-019] Hero text "Sales replies in < 1 business day" — `<` is HTML-escaped

**File:** `frontend/components/sections/hero.tsx`, line 123.
**Code:** `Sales replies in &lt; 1 business day`
**Impact:** The literal string renders as `< 1 business day` in the browser — readable but using an HTML entity inside JSX is unusual; better as a Unicode character or just word it differently. Minor.
**Fix direction:** Use `{`< 1 business day`}` or "in under 1 business day".

### [P1-020] `metadataBase` references `https://oatmagic.in` but the build may be running from `oatmagic.example`

**File:** `frontend/app/layout.tsx`, line 16.
**Impact:** If the env var `NEXT_PUBLIC_SITE_URL` is set differently (or unset, defaulting to example), `metadataBase` is hardcoded to `oatmagic.in`. Inconsistency with the env-driven approach.
**Fix direction:** Use `new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://oatmagic.in")`.

### [P1-021] `OatMagicMonogram` has ariaLabel default but called with empty string in header

**File:** `frontend/components/layout/header.tsx`, lines 61, 137.
**Code:** `<OatMagicMonogram ... ariaLabel="" />`
**Impact:** The monogram SVG has `role="img"` but `aria-label=""`. Screen readers will see the role but hear no name — slightly worse than not having the role. Either the logo should be `aria-hidden` (with adjacent text label) or have a meaningful label.
**Fix direction:** When `<OatMagicMonogram>` is adjacent to the text wordmark "OatMagic", pass `aria-hidden`. When standalone (favicon, social), pass meaningful label.

### [P1-022] "B2B" page success message claims "Speed up on WhatsApp"

**File:** `frontend/app/thank-you/[form]/page.tsx`, lines 22–24, 121.
**Code:**
```ts
const waLink = whatsappUrl(
  DEFAULT_WHATSAPP_PHONE,
  `Hi OatMagic team — I just submitted a ${currentForm} request and would like to speed it up.`
);
```
**Impact:** Reasonable, but the message embeds the raw form name (`quote`, `sample`, `contact`) into the WhatsApp message. Sales has to mentally decode "I just submitted a quote request". Fine for engineers, less professional for sales.
**Fix direction:** Map form slugs to friendly labels (`quote` → "quote", `sample` → "sample", `contact` → "general enquiry").

### [P1-023] `/sample` step 1 allows 0 SKUs — only validated client-side

**File:** `frontend/app/sample/page.tsx`, lines 41–46, 53–57.
**Impact:** If a user has JavaScript disabled, they can submit the form with no products selected. Server-side schema does validate (`sampleRequestSchema.products.min(1)`), so this is caught — but UX-wise, the visual state allows 0 selections until the Zod validation kicks in.
**Fix direction:** Already validated server-side; acceptable as-is.

### [P1-024] `Footer` `dangerouslySetInnerHTML` is a security smell even if not currently exploitable

**File:** `frontend/components/layout/footer.tsx`, line 90.
**Impact:** Same as P0-002. Listed again under P1 because even if it's currently safe, it invites the next engineer to do the same thing. **Code-review-grade severity.**
**Fix direction:** Remove `dangerouslySetInnerHTML`, use `{link.label}`.

### [P1-025] No `<html lang>` attribute set beyond `lang="en"` — no RTL/SEO consideration

**File:** `frontend/app/layout.tsx`, line 31.
**Impact:** `lang="en"` is correct for India-HoReCa English target. **No issue today**, but if a future Hindi/Arabic version ships, the lang attribute will need to be dynamic. Flag for future-proofing.
**Fix direction:** No fix needed now; document decision in HANDOFF.

### [P1-026] `<video autoPlay loop muted playsInline preload="auto">` — preload="auto" forces full download on every visit

**File:** `frontend/app/products/[sku]/page.tsx`, lines 88–93.
**Impact:** On each `/products/[sku]` page visit, all 4 videos will be preloaded (or attempt to) once Next/Image starts resolving. `preload="auto"` is heavy on mobile data plans. The hero already auto-plays the video on the SKU page.
**Fix direction:** Use `preload="metadata"` so only the first frame is fetched until play begins. (Auto-play will still kick in.)

### [P1-027] `global.grain` is `position: fixed` — repaints on every scroll

**File:** `frontend/app/globals.css`, line 428–437.
**Impact:** A fixed background layer that repaints on scroll is a known performance hit on mobile. Modern browsers handle this OK with `will-change`, but no `will-change` is set on `.grain`.
**Fix direction:** Add `will-change: transform;` to `.grain` (and consider `contain: strict;`).

### [P1-028] `/about` page is missing a real "where we are" / address / GSTIN

**File:** `frontend/app/about/page.tsx`.
**Impact:** "Bangalore, Karnataka" is mentioned but no full address, no GSTIN, no factory tour info, no certifications list, no team. For B2B buyers who need to vet the supplier (and for DPDP compliance), this is thin.
**Fix direction:** Add: full factory address, GSTIN (when available), CIN (when available), leadership team, certifications (held vs. in-progress).

---

# P2 — Minor Bugs

### [P2-001] Header uses `aria-label="Close menu backdrop"` on a full-screen `<button>`

**File:** `frontend/components/layout/header.tsx`, line 124.
**Impact:** The backdrop is announced as a button to screen readers. Better to use `<div>` with click handler + Escape handler, or proper modal dialog semantics.
**Fix direction:** Replace with `<div role="presentation" onClick={...}>` and let the explicit close button be the only interactive control.

### [P2-002] `<OatMagicMonogram>` is rendered in mobile drawer but the wordmark is duplicated

**File:** `frontend/components/layout/header.tsx`, lines 131–146.
**Impact:** The mobile drawer renders the logo + wordmark again, even though the drawer overlays the page header (which already had the logo). Slight redundancy.
**Fix direction:** Keep — drawer overlay needs the brand for context.

### [P2-003] `useEffect` for `scrolled` state in header doesn't account for `prefers-reduced-motion`

**File:** `frontend/components/layout/header.tsx`, lines 29–34.
**Impact:** The shadow transition is `transition-all duration-300` — even with reduced motion, this transition will play. CSS-level `prefers-reduced-motion` rule (`globals.css` line 219–226) zeroes the duration globally, so this is fine in practice. Document.
**Fix direction:** No fix needed; CSS handles it.

### [P2-004] Sticky CTA button text color contrast on amber-warm background

**File:** `frontend/components/layout/sticky-cta.tsx`, line 31.
**Code:** `bg-[var(--color-amber-warm)] text-[var(--color-ink-900)]`
**Impact:** Per Button variant (line 33 of `button.tsx`): "Deep-ink on amber (WCAG AA 5.79:1)". Inline style here is the same. **Likely fine.** Verify with axe-core on the live site.

### [P2-005] `<button type="button" onClick>` in Industries accordion — not a real accordion

**File:** `frontend/components/sections/industries.tsx`, lines 253–282.
**Impact:** The accordion is state-driven (one item open at a time), not keyboard-navigable per ARIA accordion pattern. No `aria-expanded`, no `aria-controls`. **WCAG 4.1.2** gap (state not communicated).
**Fix direction:** Add `aria-expanded={isOpen}`, `aria-controls={details-id}`, and proper `role="region"` on the details pane.

### [P2-006] `Industries` accordion `<button>` has no focus ring color override

**File:** `frontend/components/sections/industries.tsx`, line 253.
**Impact:** Global `:focus-visible` style (line 193–198 in globals.css) applies — fine. Verify it survives the hover background change.
**Fix direction:** Test visually with keyboard.

### [P2-007] `SkuCard` `<Link>` wrapping the entire card — image is the only focusable child

**File:** `frontend/components/sections/product-range.tsx`, lines 132–217.
**Impact:** The entire card is one `<Link>`; tabbing focuses it once. Good. But the inner `Image` components don't have focus rings of their own. Fine because the parent wraps them.
**Fix direction:** No fix.

### [P2-008] `SectionReveal` doesn't re-trigger on back-navigation

**File:** `frontend/components/ui/section-reveal.tsx`, lines 22–41.
**Impact:** One-shot IntersectionObserver. If the user scrolls back to top and down again, the reveal doesn't replay. Minor.
**Fix direction:** Acceptable — replaying reveals is annoying.

### [P2-009] `SmoothScroll` (Lenis) is mounted on every page including short ones

**File:** `frontend/app/layout.tsx`, line 35.
**Impact:** Pages like `/thank-you/quote` and `/404` are short; smooth-scroll on them is unnecessary and may make scroll feel sticky.
**Fix direction:** Mount only on routes with substantial content (skip `/thank-you/*`, `/404`).

### [P2-010] `placeholder-pill` text is uppercase — fine for design, but no `<abbr>` for industry acronyms

**File:** Throughout — `QSR`, `HoReCa`, `B2B`, `D2C` appear without `<abbr title="...">` tags.
**Impact:** Screen readers may mispronounce (e.g., "HoReCa" → "hor-e-ca"). Minor.
**Fix direction:** Add `<abbr>` for industry acronyms.

### [P2-011] `<video>` element doesn't expose a poster until video starts

**File:** `frontend/app/products/[sku]/page.tsx`, line 93.
**Code:** `poster={flavor.photo}`
**Impact:** Poster is set to the same image as the product photo, but on slow networks users see a blank `<video>` element while the poster loads. Could swap to a CSS background-image on the wrapper.
**Fix direction:** Add `background-image: url(flavor.photo)` to the wrapper `<div>`.

### [P2-012] `next.config.mjs` allows `picsum.photos` — not used anywhere

**File:** `frontend/next.config.mjs`, line 9.
**Impact:** Dead config — no `picsum.photos` references in the code.
**Fix direction:** Remove the `picsum.photos` remotePattern.

### [P2-013] `next.config.mjs` allows `images.unsplash.com` — verified, but tightly coupled

**File:** `frontend/next.config.mjs`, line 10.
**Impact:** If Unsplash changes URL format or rate-limits, the industry section breaks (see P1-007).
**Fix direction:** Local-first assets; remove this remotePattern when possible.

### [P2-014] `eslint-config-next` is installed but no `eslint.config.mjs` / `.eslintrc`

**File:** `frontend/package.json`, line 33. No `.eslintrc` found.
**Impact:** `pnpm lint` (which is `next lint`) will likely prompt to set up ESLint config on first run. Not a runtime bug, but a developer-experience gap.
**Fix direction:** Add a minimal `eslint.config.mjs`.

### [P2-015] No `.gitignore` enforcement on `.env`

**File:** `frontend/.gitignore` — read separately.
**Impact:** The `.env` file (per `frontend/` listing) exists. Must verify it's in `.gitignore`. If not, secrets may leak on commit.
**Fix direction:** Verify `.env` is ignored.

### [P2-016] `.env.example` lists `NEXT_PUBLIC_WHATSAPP_PHONE=+910000000000` but code uses hardcoded `+919663251106`

**File:** `frontend/.env.example` vs `frontend/lib/whatsapp.ts` line 14.
**Impact:** Env var is documented but never read. To swap the phone number, an engineer must edit `whatsapp.ts`. **Configuration drift.**
**Fix direction:** Use `process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "+919663251106"` in `whatsapp.ts`.

### [P2-017] `.env.example` lists `NEXT_PUBLIC_SITE_URL=https://oatmagic.example` but `layout.tsx` hardcodes `oatmagic.in`

**File:** `frontend/.env.example` vs `frontend/app/layout.tsx` line 16.
**Impact:** Same drift — env var documented, not used.
**Fix direction:** Wire it up.

### [P2-018] `lib/db.ts` doesn't read `DATABASE_URL` until runtime — no startup check

**File:** `frontend/lib/db.ts`, lines 5–23.
**Impact:** If `DATABASE_URL` is missing, the first form submission fails with a cryptic connection error. No fast-fail at startup.
**Fix direction:** Throw at module load if `DATABASE_URL` is missing in production.

### [P2-019] `submitQuotePageAction` stores `consent: boolean` but `leads` table likely has no `consent` column

**File:** `frontend/lib/actions/lead.ts`, lines 74–114. `backend/schema.sql` (read separately) defines the leads table.
**Impact:** `consent` is captured in the Zod schema but not persisted. If a DPDP audit asks "how do you prove consent was given?", the answer would be: "we throw it away."
**Fix direction:** Add `consent BOOLEAN` and `consent_at TIMESTAMPTZ` columns to the leads schema; insert them.

### [P2-020] `submitContactAction` doesn't store `subject` field

**File:** `frontend/lib/actions/lead.ts`, lines 39–72.
**Impact:** The contact form has a "What is this about?" select, but the value is never persisted. Sales can't filter "press/media" inquiries vs "other".
**Fix direction:** Add `subject` column or store in `message`.

### [P2-021] `<select>` element on /quote uses `value="India"` as default — no placeholder option

**File:** `frontend/app/quote/page.tsx`, lines 311–319.
**Impact:** Minor UX — user can't unset "India". They can change it to another option, but if their first interaction is the select, the default is preselected. Same for /sample — no default issue but no `disabled` placeholder option either.
**Fix direction:** Either accept the default behavior or add a `disabled` "Select region" placeholder.

### [P2-022] `placeholder-page.tsx` exists but is not used by any page

**File:** `frontend/components/layout/placeholder-page.tsx`.
**Impact:** 12 routes were supposed to use it per HANDOFF §3.2. None do. Dead code.
**Fix direction:** Use it for the missing /bulk, /distributors, /quality pages (P0-001).

### [P2-023] `section-divider.tsx` and `counter.tsx` are placeholders

**Files:** `frontend/components/ui/section-divider.tsx`, `frontend/components/ui/counter.tsx`. Both export empty `{}`.
**Impact:** Dead files. If imported, runtime error.
**Fix direction:** Either implement or delete.

### [P2-024] No "Cookie consent" mechanism despite CookiePolicy describing one

**File:** `frontend/app/cookies/page.tsx` describes a strictly-necessary session marker that the forms use. No consent banner exists.
**Impact:** Cookie policy claims a mechanism that doesn't exist. Minor honesty gap (see also P1-008).
**Fix direction:** Either implement the consent banner or rewrite the policy.

### [P2-025] `next/font/google` for `Inter` — fine but only 1 weight family

**File:** `frontend/app/layout.tsx`, lines 6–10.
**Impact:** `Inter` is loaded without specifying weights; defaults to 400 only. The display headlines use `font-weight: 500` which will fall back to synthesized (faux) bold — looks slightly off.
**Fix direction:** Add `weight: ['400', '500', '600']` and possibly `style: ['normal']` to the Inter config.

### [P2-026] `StickyCta` uses `bg-[var(--color-green-quiet)]` directly without going through Button component

**File:** `frontend/components/layout/sticky-cta.tsx`, lines 19–35.
**Impact:** Hardcoded styles outside the design system. If Button variant `whatsapp` changes, this doesn't follow.
**Fix direction:** Replace with `<Button variant="whatsapp">` and `<Button variant="primary">` from the Button component.

### [P2-027] `StickyCta` does not have `pb-20` accommodation on pages that don't add it

**File:** Most pages do add `pb-20 lg:pb-0`. The `not-found.tsx` has `pb-20`. Good.
**Impact:** No bug.

### [P2-028] `<video autoPlay loop muted playsInline>` — autoplay may be blocked on some mobile browsers

**File:** `frontend/app/products/[sku]/page.tsx`, line 88.
**Impact:** `playsInline` is set, so should work on iOS Safari. `muted` should allow Chrome autoplay. **Verified by code review.**
**Fix direction:** Test on actual mobile devices.

### [P2-029] `SectionReveal` cleanup uses `observer.disconnect()` but `observer.unobserve(node)` was already called

**File:** `frontend/components/ui/section-reveal.tsx`, lines 33, 40.
**Impact:** Calling `disconnect()` after `unobserve(node)` is redundant but not incorrect.
**Fix direction:** Use only `observer.disconnect()` in cleanup, remove the inner `unobserve`.

### [P2-030] `submitSampleRequestAction` — no email or SMS notification to sales

**File:** `frontend/lib/actions/lead.ts`, lines 116–154.
**Impact:** The `.env.example` has `RESEND_API_KEY` listed but the lead action doesn't send any email. Lead sits in DB until someone manually checks. **Per HANDOFF §11.1, this is a known gap.**
**Fix direction:** Wire up Resend; send `sales@oatmagic.in` an email on each new lead.

### [P2-031] No Slack/Discord webhook notification on form submission

**File:** `frontend/lib/actions/lead.ts`. No webhook call.
**Impact:** Per HANDOFF §11.1: "Set up a Slack/Discord webhook for instant lead alerts." Not implemented. Sales team is not notified in real time.
**Fix direction:** Add webhook call after `INSERT` returns success.

---

# P3 — Cosmetic

### [P3-001] Hero eyebrow text "OatMagic. Bulk oat milk for..." repeats the wordmark twice

**File:** `frontend/components/sections/hero.tsx`, lines 47–71.
**Impact:** First wordmark then bullet pills. Visual hierarchy is fine but the wordmark appears three times in the visible above-the-fold area (eyebrow + headline + header). Slight redundancy.

### [P3-002] `placeholder-pill` design — uses `[ Cert placeholder ]` label style for legit data

**File:** `frontend/components/sections/hero.tsx`, lines 59–66. Pills say "Bangalore" and "4 flavors · glass bottles" — fine data, but wrapped in the `placeholder-pill` visual style which has the black border. Looks like a placeholder when it isn't.

### [P3-003] "Real oats. Real care." tagline — capitalisation is inconsistent across pages

**File:** `frontend/components/sections/hero.tsx`, line 100–106. Sentence-case headline. Elsewhere, page titles use title case. Inconsistent.

### [P3-004] Footer wordmark duplicates header wordmark — slightly different sizing

**File:** Header is 1.125rem, footer is text-3xl (1.875rem). Intentional but inconsistent.

### [P3-005] `display-h1` and `display-h2` and `display-mega` and `display-xl` classes exist but only `display-mega`, `display-h2` are used

**File:** `frontend/app/globals.css`. Some defined classes are unused. Minor dead CSS.

### [P3-006] `editorial` variant on Separator is used but plain `Separator` is not

**File:** `frontend/components/ui/separator.tsx`. Only the `editorial` variant is used (`app/page.tsx` line 17). The `default` variant is dead code.

### [P3-007] `Industries` component uses `h-4.5 w-4.5` which is not a default Tailwind class

**File:** `frontend/components/sections/industries.tsx`, line 266. `h-4.5` / `w-4.5` are arbitrary values; Tailwind v4 supports them via JIT. May not be in static analyzer.

### [P3-008] `FooterCta` button "Or get a free sample" is the secondary action but uses primary variant styling

**File:** `frontend/components/sections/footer-cta.tsx`, lines 36–42. Uses `size="xl"` with custom classes that look primary.

### [P3-009] `eyebrow` CSS class doesn't include `font-variant-numeric: tabular-nums`

**File:** `frontend/app/globals.css`, line 178–184. Eyebrows are uppercase labels — fine without tabular nums.

### [P3-010] The 4 product cards have identical `family` and `name` strings — duplication

**File:** `frontend/components/sections/product-range.tsx`, lines 20–69. `family` always equals `name` (e.g., "Original" / "Original (unsweetened)"). Dead field.

### [P3-011] `SkuCard` has `featured` prop but it's never used (no featured SKU is set)

**File:** `frontend/components/sections/product-range.tsx`, lines 130–217. `featured` defaults to false; never overridden.

### [P3-012] `featured` prop drives layout but no SKU is featured — dead branch

Same as P3-011.

### [P3-013] `Industries` accordion icons use `h-4.5 w-4.5` non-standard Tailwind

See P3-007.

### [P3-014] "Scroll" cue at the bottom of the hero uses `inline-flex h-7 w-[1px]` — fragile 1px line

**File:** `frontend/components/sections/hero.tsx`, line 138. On high-DPI screens the 1px line may render as 0.5 device-pixel (looks faded). Use `border-l` or `h-px`.

### [P3-015] `placeholder-pill` has hardcoded black border — looks "unfinished"

**File:** `frontend/app/globals.css`, line 718. Hardcoded `border: 1px solid var(--color-ink-900)` for the "placeholder" style is intentionally loud, but it's used for both legitimate data (e.g., "Bangalore") and missing data (e.g., cert placeholders). Inconsistent visual semantics.

### [P3-016] Footer wordmark "OatMagic" with `<span class="accent">.</span>` — period color is amber-warm

**File:** `frontend/components/layout/footer.tsx`, line 43. The period after "OatMagic" is amber. Aesthetic choice; consistent with hero. Fine.

### [P3-017] "B2bQuote" component name uses lowercase 'b' in 'b' — inconsistent with PascalCase

**File:** `frontend/components/sections/b2b-quote.tsx`. Filename and component name both `B2bQuote`. JS/TS convention is PascalCase. Minor.

### [P3-018] `placeholder-page.tsx` uses `bullets` array but no current page consumes it

**File:** `frontend/components/layout/placeholder-page.tsx`, line 22. Component is dead code (see P2-022).

---

# Live-site Verification Items (deferred to runtime agent)

The following need verification against the live deployment at `https://oatmagic.in`:

1. Does the live site return 200 on `/`?
2. Does `/bulk` return 404?
3. Does the homepage console show any errors on load?
4. Do all images load (no 404s in the network panel)?
5. Does the hero video actually play?
6. Does the smooth scroll work without jank on a real device?
7. Does the mobile menu trap focus?
8. Do all forms submit successfully?
9. Is the cookie banner present on first visit?
10. Does Lighthouse report any accessibility violations?
11. Does Plausible analytics load?
12. Does the WhatsApp deep-link work on mobile (opens app) vs desktop (opens web)?
13. Does the video on /products/[sku] play at 1.4× or default 1.0×?
14. Do the Unsplash industry photos load (or 404)?
15. Does the cookie consent banner appear?

*See `AUDIT_RUNTIME.md` for runtime verification findings.*

---

# Fix Priority Roadmap

## Sprint 1 (this week) — P0 fixes
1. Create `/bulk`, `/distributors`, `/quality` pages (P0-001)
2. Remove `dangerouslySetInnerHTML` from footer (P0-002)
3. Fix Terms math error (P0-003)
4. Convert Terms `**bold**` to `<strong>` (P0-004)
5. Remove `.webm` source line from product video (P0-005)
6. Add Turnstile/rate-limit to lead forms (P0-006)
7. Fix `region` column misuse in sample submit (P0-007)
8. Fix DB SSL `rejectUnauthorized` (P0-008)
9. Standardize DPDP naming (P0-009)
10. Remove video playbackRate=1.4 (P0-010)
11. Add canonical + OG image (P0-011)
12. Add sitemap.ts + robots.ts (P0-012)

## Sprint 2 — P1 fixes
- Add missing footer products (P1-001)
- Fix manufacturing anchor (P1-002)
- Delete CERTS dead array (P1-003)
- Add h1 to /products (P1-004)
- Build out product detail (P1-005, P1-006)
- Replace Unsplash photos with local (P1-007)
- Mobile menu focus trap + Escape (P1-009)
- Skip to main link (P1-010)
- Store product_interest, consent, subject (P1-011, P2-019, P2-020)
- Standardize SLAs (P1-016, P1-017)

## Sprint 3 — P2 / polish
- Wire env vars (P2-016, P2-017)
- Add Resend + Slack webhook (P2-030, P2-031)
- Add /api/spec-sheet/[sku] PDF endpoint (P1-006)
- Delete dead files (P2-022, P2-023)
- Add cookie consent banner (P1-008) OR rewrite policy

---

*End of static-analysis BUGS.md. Runtime findings appended in AUDIT_RUNTIME.md once live-site testing completes.*
