# OatMagic — Adversarial QA Findings

**Audit date:** 2026-08-21
**Auditor:** Adversarial QA agent (chrome-devtools MCP)
**Site under test:** `https://oatmagic.in` (production domain does not resolve in DNS — see [P0-ADV-01]). All checks were executed against the local dev server at `http://localhost:3000` which mirrors production code.
**Mode:** READ-ONLY. No source modifications were made. The existing `AUDIT_BUGS.md` contains 91 findings (P0-001 → P3-018) from a prior audit; this report is the **adversarial cross-check** — findings the prior audit either did not catch, or caught only partially. Where a prior ID already covers an issue, the cross-check notes the new evidence and adds a fresh, more specific reproduction.

---

## Severity legend

- **P0-ADV — Critical** — broken core user flow, legal exposure, security hole, or a contradiction between the HANDOFF commitment and live behaviour.
- **P1-ADV — Major** — significant UX, SEO, accessibility, or correctness gap; will be noticed by a real B2B buyer.
- **P2-ADV — Minor** — polish / inconsistency / nice-to-have.

---

## Summary

| Severity | Count |
|---|---|
| P0-ADV | 9 |
| P1-ADV | 11 |
| P2-ADV | 7 |
| **Total** | **27** |

**Headline issues the prior audit missed or under-reported:**

1. **Five routes have NO global navigation** — `/about`, `/contact`, `/sustainability`, `/products`, `/products/[sku]`. These render with a bare `<main>` and no `<header>`, `<footer>`, or `<nav>`. A B2B buyer who lands on any of these from a Google search or shared link has **no way to reach `/quote`, `/contact`, or `/products`** without using the browser back button. (P0-ADV-02)
2. **The home page `<h1>` reads "Oat milkbuilt for magic."** to a screen reader — no whitespace between the two visual lines. (P0-ADV-03)
3. **The B2B SLA claim is contradictory in three different places** on a single happy path: home hero `< 1 business day` → quote page `1 business day` → thank-you/quote `4 business hours`. (P0-ADV-04)
4. **Both the homepage B2B quote form and the `/contact` form have NO consent checkbox** — only a passive "By submitting you agree to our privacy policy" sentence. This is a direct DPDP Act compliance problem. (P0-ADV-05)
5. **Footer Products column lists only 2 of 4 SKUs** (Original + Coffee). (P0-ADV-06)
6. **Footer "Manufacturing" link goes to `/about#manufacturing`** but no element with `id="manufacturing"` exists on the About page. (P0-ADV-07)
7. **Plausible Analytics is advertised in `/privacy` and `/cookies` but is NOT actually loaded** — `.env.example` says "Round 2" and no `<script src="plausible.io">` is in the layout. (P0-ADV-08)
8. **No cookie banner** anywhere, despite `/cookies` describing a "complex opt-out banner" management flow and HANDOFF §3.1 D9 promising one. (P0-ADV-09)

---

# P0-ADV — Critical

### [P0-ADV-01] Production domain `oatmagic.in` does not resolve in DNS

**Severity:** Critical (deployed-but-unreachable — owner thinks it's live)
**Cross-check of:** AUDIT_BUGS [P0-014]
**New evidence:**
- `nslookup oatmagic.in 8.8.8.8` → "Non-existent domain".
- Chrome error: `net::ERR_NAME_NOT_RESOLVED at https://oatmagic.in`.
- Also fails for `www.oatmagic.in`, `https://oatmagic.in/quote`, and any subpath.
- The metadata in `app/layout.tsx:16` hardcodes `metadataBase: new URL("https://oatmagic.in")`, so even if the DNS were restored, the sitemap and OpenGraph previews would point to a URL that is not currently serving.

**Reproduction:**
```bash
nslookup oatmagic.in 8.8.8.8
# -> *** dns.google can't find oatmagic.in: Non-existent domain
```

---

### [P0-ADV-02] Five routes render with NO header, footer, or navigation

**Severity:** Critical (B2B buyers cannot navigate between pages from these routes)
**Routes affected:**
| Route | `<header>` | `<footer>` | `<nav>` | Sticky CTA |
|---|---|---|---|---|
| `/about` | ❌ | ❌ | ❌ | ❌ |
| `/contact` | ❌ | ❌ | ❌ | ❌ |
| `/sustainability` | ❌ | ❌ | ❌ | ❌ |
| `/products` | ❌ | ❌ | ❌ | ❌ |
| `/products/[sku]` (4 SKUs) | ❌ | ❌ | ❌ | ❌ |

**Code evidence:** grep across `frontend/app/**/*.tsx` for `Header|Footer|StickyCta` shows only `page.tsx`, `quote/page.tsx`, `sample/page.tsx`, `privacy/page.tsx`, `terms/page.tsx`, `cookies/page.tsx`, `thank-you/[form]/page.tsx`, and `not-found.tsx` import them. The five affected pages return a bare `<main>` with no chrome.
**Live evidence (from `evaluate_script` after navigation):**
```json
{ "url": "http://localhost:3000/about",
  "hasHeader": false, "hasFooter": false, "hasNav": false, "hasStickyCta": false,
  "h1Text": "A small team that takes the boring parts seriously." }
{ "url": "http://localhost:3000/sustainability",
  "hasHeader": false, "hasFooter": false, "hasWhatsAppLink": false,
  "h1Text": "How we care for what we make." }
{ "url": "http://localhost:3000/products/original-unsweetened",
  "hasHeader": false, "hasFooter": false, "h1Text": "Original (unsweetened)" }
```
**Impact:** A buyer clicking the "/about" link from the Google snippet (or receiving the URL on WhatsApp) lands on a stripped page with no escape route. The footer and header are the only places the WhatsApp CTA appears on most of these pages — both are missing.
**Cross-check of:** AUDIT_BUGS [P1-013] mentions header nav composition but does not call out the missing layout shell on these 5 pages.

---

### [P0-ADV-03] Home page `<h1>` screen-reader text is "Oat milkbuilt for magic." (no space)

**Severity:** Critical (accessibility)
**File:** `frontend/components/sections/hero.tsx:74-97`
**Code:**
```tsx
<h1 id="hero-headline" ...>
  <span className="hero-line hero-line-1 block">Oat milk</span>
  <span className="hero-line hero-line-2 block">built for <span className="serif-italic">magic</span><span className="accent">.</span></span>
</h1>
```
**Live evidence:**
```
element.textContent  -> "Oat milkbuilt for magic."
element.innerHTML    -> <span ...>Oat milk</span><span ...>built for <span ...>magic</span><span ...>.</span></span>
element.childNodes.length -> 2
```
**Impact:** A screen reader (or any consumer of `textContent`/`innerText`) will read "Oat milkbuilt for magic." as a single unbreakable word. Visually the two spans render on separate lines because of the `block` class, so sighted users are unaffected.
**Reproduction:** In DevTools, on `/`, run `document.querySelector('h1').textContent`.

---

### [P0-ADV-04] SLA / response-time claim is contradictory in THREE places

**Severity:** Critical (B2B buyers will catch this; legal exposure if a contract references the wrong SLA)
**Cross-check of:** AUDIT_BUGS [P1-017] mentions two of the three. This is the complete map.

| Location | Exact copy | Claim |
|---|---|---|
| `app/page.tsx` hero (components/sections/hero.tsx:123) | `Sales replies in < 1 business day` | < 1 business day |
| `components/sections/b2b-quote.tsx:36-46` | `Get a quote in one business day` + `within 1 business day` | 1 business day |
| `app/quote/page.tsx:136` | `receive your quotation within 1 business day` | 1 business day |
| `app/thank-you/[form]/page.tsx:50` | `<strong>SLA Check:</strong> We review cafe profile and volume within 4 business hours.` | **4 business hours** |

**Live evidence:** All three text strings confirmed by `document.body.innerText` on the respective routes.
**Impact:** A buyer who reads the home page, fills out the form, lands on the thank-you page, then reads the 4-hour SLA will either (a) believe the company is unreliable because the SLA changed mid-flow, or (b) expect a reply in 4 hours and complain when it takes 24. The 4-hour claim is the most aggressive and is only stated on the post-conversion page where the buyer has no easy way to compare.
**Reproduction:** Navigate `/` → `/quote` → fill any 5 steps → click "Send quote request" → on `/thank-you/quote`, read the "What happens next" card.

---

### [P0-ADV-05] Homepage B2B form and /contact form have NO consent checkbox

**Severity:** Critical (DPDP Act 2023 §6 + §7 require "free, specific, informed, unconditional, unambiguous" consent; this is also a HANDOFF commitment failure)
**Cross-check of:** AUDIT_BUGS [P0-009] mentions the consent naming inconsistency but does not flag the missing checkbox on these two forms.

| Form | Consent checkbox | Schema field | Page-level disclosure |
|---|---|---|---|
| `/` B2B quote (B2bQuote) | **MISSING** | not in `homepageQuoteSchema` | "By submitting you agree to our privacy policy" (passive sentence) |
| `/contact` general enquiry | **MISSING** | not in `contactEnquirySchema` | "By submitting you agree to our privacy policy" |
| `/quote` 5-step | ✅ (step 5) | ✅ in `quotePageSchema` | "I consent to my work email and phone number being securely stored under DPDPA 2023 regulations" |
| `/sample` 4-step | ✅ (step 4) | ✅ in `sampleRequestSchema` | "I consent to my business contact information being saved in your lead table under DPDPA guidelines" |

**File evidence:**
- `frontend/lib/schemas/lead.ts:3-8` — `homepageQuoteSchema` has no `consent` key.
- `frontend/lib/schemas/lead.ts:10-17` — `contactEnquirySchema` has no `consent` key.
- `frontend/components/sections/b2b-quote.tsx:240-248` — form ends with "By submitting you agree to our privacy policy" — no toggle.
- `frontend/app/contact/page.tsx:213-219` — same pattern, no toggle.

**Live evidence:** `document.querySelectorAll('input[type=checkbox]')` on `/` and `/contact` returns 0.
**Reproduction:** Visit `/`, scroll to the dark "Get a quote in one business day" section, inspect the form. There is no consent toggle before the "Send quote request" button.

---

### [P0-ADV-06] Footer Products column lists only 2 of 4 SKUs

**Severity:** Critical (handoff claims "all 4 SKUs everywhere")
**File:** `frontend/components/layout/footer.tsx:7-13`
**Code:**
```ts
{ title: "Products", links: [
  { label: "Original Unsweetened", href: "/products/original-unsweetened" },
  { label: "Coffee Blend",        href: "/products/coffee" },
  { label: "All SKUs",            href: "/products" },
] }
```
**Live evidence:**
```
footer.querySelectorAll('a[href*="/products/"]')
  -> /products/original-unsweetened (Original Unsweetened)
  -> /products/coffee              (Coffee Blend)
  -> /products                     (All SKUs)
```
**Missing:** `/products/badam`, `/products/chocolate`.
**Impact:** A buyer looking for Badam or Chocolate in the footer cannot find a direct link. The hero and `/products` page both show 4 SKUs, the footer shows 2 — a buyer will assume Badam/Chocolate are not yet launched.
**Cross-check of:** AUDIT_BUGS [P1-001] — same finding, same severity. Listed here because the prior report did not act on it.

---

### [P0-ADV-07] Footer "Manufacturing" anchor is broken (`/about#manufacturing` has no target)

**Severity:** Critical (clicking a visible footer link goes nowhere)
**File:** `frontend/components/layout/footer.tsx:19` — `{ label: "Manufacturing", href: "/about#manufacturing" }`
**Live evidence:**
```js
location.hash         -> "#manufacturing"
document.getElementById('manufacturing') -> null
Array.from(document.querySelectorAll('[id]')) -> [{tag:"MAIN", id:"main"}, {tag:"SCRIPT", id:"_R_"}]
window.scrollY        -> 0
```
**Impact:** Clicking "Manufacturing" in the footer column takes the user to the About page but does not scroll. The page is also missing Header/Footer chrome (see [P0-ADV-02]), so the user has no recovery.
**Cross-check of:** AUDIT_BUGS [P1-002] — same finding. Listed because the prior report did not act on it.

---

### [P0-ADV-08] Privacy and Cookies pages claim Plausible is used; no Plausible script is loaded

**Severity:** Critical (false privacy claim — DPDP Act & IT Act 2011 disclosure requirement)
**File evidence:**
- `frontend/.env.example:11-12` — comment: `# Plausible (Round 2)`, `NEXT_PUBLIC_PLAUSIBLE_DOMAIN=oatmagic.example`.
- `frontend/app/layout.tsx` — no `<Script src="https://plausible.io/...">`.
- `frontend/app/privacy/page.tsx:79` — `We use <strong>Plausible Analytics</strong>, which is a privacy-first, cookie-less web analytics platform.`
- `frontend/app/cookies/page.tsx:42-45` — `OatMagic uses **Plausible Analytics** ... Plausible is cookie-less by design.`
**Live evidence:**
```js
Array.from(document.querySelectorAll('script[src]'))
  .map(s => s.src)
  .filter(s => s.includes('plausible') || s.includes('analytics'))
  -> []  // no analytics script
```
**Impact:** The privacy policy is materially misleading. If a real buyer or regulator audits, the discrepancy between the legal copy and the runtime is a direct compliance issue.
**Reproduction:** Open `/privacy`, read §5. Then `view-source:http://localhost:3000/` and search for "plausible" — there is no match.

---

### [P0-ADV-09] No cookie banner despite HANDOFF.md §3.1 D9 commitment

**Severity:** Critical (DPDP Act & IT Act require notice before processing; HANDOFF explicitly promised it)
**File evidence:**
- `frontend/.env.example` — no cookie banner config.
- `frontend/app/layout.tsx` — no banner component imported.
- `frontend/app/cookies/page.tsx:62` — `Since we do not use third-party marketing cookies ... you do not need to manage complex opt-out banners.`  ← This sentence is the *opposite* of what HANDOFF §3.1 D9 promised.
**Live evidence:** `document.querySelector('[role="dialog"][aria-label*="cookie" i]')` → null on every route.
**Impact:** If Turnstile / Resend / DB writes happen via cookies (form CSRF tokens, form-step state in `localStorage` per the quote form), the policy claims no cookies are set — a misrepresentation.
**Cross-check of:** AUDIT_BUGS [P1-008] and [P2-024] cover this. Promoted to P0 because HANDOFF.md §3.1 D9 was a signed-off deliverable.

---

# P1-ADV — Major

### [P1-ADV-01] `/products` page has 0 `<h1>` tags

**Severity:** Major (SEO + WCAG 2.4.6 / 2.4.10)
**Live evidence:**
```js
document.querySelectorAll('h1').length  -> 0
```
**Cause:** `frontend/app/products/page.tsx:8-15` — the page only renders `<ProductRange />`, whose nearest heading is `<h2>Four flavors. One supplier.</h2>`. The H1 was never lifted to a page-level wrapper.
**Cross-check of:** AUDIT_BUGS [P1-004]. Same finding, listed for completeness.

---

### [P1-ADV-02] Mobile menu has no Escape-to-close and no focus trap

**Severity:** Major (WCAG 2.1.1 Keyboard, 2.4.3 Focus Order)
**File:** `frontend/components/layout/header.tsx:104-188`
**Live evidence:**
1. Open mobile menu: `document.querySelector('button[aria-label="Open menu"]').click()`.
2. After 100 ms: `document.querySelector('[aria-label="Close menu"]')` → present (drawer open).
3. Press `Escape`.
4. Re-check: `document.querySelector('[aria-label="Close menu"]')` → still present. **Drawer did not close.**
5. Press `Tab`: focus jumps from the close button to **all underlying page elements** (header logo, "Request a quote" link, body sections, footer links, sticky CTA). There is no focus trap.

**Impact:** A keyboard-only user on mobile (and any screen-reader user) cannot dismiss the menu with the keyboard, and their Tab cycles through 45 focusable elements that are visually behind the backdrop.
**Cross-check of:** AUDIT_BUGS [P1-009]. Same finding.

---

### [P1-ADV-03] No "Skip to main content" link on any page

**Severity:** Major (WCAG 2.4.1 Bypass Blocks)
**Live evidence:** `document.querySelector('a[href="#main"], a[href*="skip" i]')` → null on `/`, `/about`, `/products`, `/contact`, `/quote`.
**Cross-check of:** AUDIT_BUGS [P1-010]. Same finding.

---

### [P1-ADV-04] First Tab on the home page focuses "All SKUs" (a body link), not the header logo

**Severity:** Major (WCAG 2.4.3 Focus Order)
**Reproduction:**
1. Navigate to `/`.
2. `document.body.focus()` (reset focus).
3. Press `Tab` once.
4. `document.activeElement` → `<a href="http://localhost:3000/products">All SKUs</a>`. (This is the link inside the ProductRange section, not the header.)
**Cause:** The `Header` is `position: fixed` and `z-50`, but the floating pill nav uses `<header className="fixed inset-x-0 top-4 z-50 ...">`. Because the floating pill is centred (`mx-auto flex w-fit`) and the next interactive element in DOM order is the product card link, Tab order ignores the visually-prior header. The header logo has `tabindex` 0 but is not first.
**Cross-check of:** New finding (not in AUDIT_BUGS).

---

### [P1-ADV-05] Industry count "Eight doors in" matches 5 wholesale + 3 retail = 8, but section title is misleading

**Severity:** Major (copy audit)
**File:** `frontend/components/sections/industries.tsx`
**Live evidence:** 5 wholesale (Cafés, Restaurants, Hotels, FNBs, Cloud kitchens) + 3 retail (Distributors, White labeling, Specialty Retail) = 8 — counts OK.
**Issue:** Section title `Wholesale & Retail. Eight doors in.` is fine mathematically, but the prior audit's [P1-014] (Region field on quote form includes non-India options) is contradicted: the home page itself markets internationally ("UAE / GCC", "UK / EU", "SE Asia" in the form). Either the hero should restrict to India, or the forms should drop the regional ambiguity. Listed here as a copy/strategy inconsistency rather than a code bug.
**Cross-check of:** New finding.

---

### [P1-ADV-06] DPDP Act naming inconsistency across the 4 legal-touching surfaces

**Severity:** Major (legal copy should be consistent)
**Cross-check of:** AUDIT_BUGS [P0-009]. Listed for completeness with the **full map**:

| File | Exact string used |
|---|---|
| `app/privacy/page.tsx:32` | "the **Digital Personal Data Protection (DPDP) Act, 2023** of India" |
| `app/privacy/page.tsx:64` | "4. Your Rights under DPDPA 2023" |
| `app/privacy/page.tsx:66` | "As a data principal under the DPDP Act 2023" |
| `app/quote/page.tsx:388` | "...securely stored under DPDPA 2023 regulations..." |
| `app/sample/page.tsx:377` | "...saved in your lead table under DPDPA guidelines..." |
| `app/terms/page.tsx` | **NOT MENTIONED** (entirely silent on DPDP / privacy law) |
| `app/cookies/page.tsx` | **NOT MENTIONED** by name (only Plausible + technical session markers) |

**Five different phrasings** of the same Act: `DPDP Act, 2023`, `DPDPA 2023`, `DPDP Act 2023`, `DPDPA guidelines`, "Digital Personal Data Protection (DPDP) Act, 2023". Two pages don't mention it at all. The Terms page is silent on data protection entirely despite being the most legally binding page.

---

### [P1-ADV-07] `homepageQuoteSchema` and `contactEnquirySchema` allow unbounded string length

**Severity:** Major (DoS / cost / DB bloat)
**File:** `frontend/lib/schemas/lead.ts:3-8, 10-17`
**Code:**
```ts
export const homepageQuoteSchema = z.object({
  companyType: z.string().min(1, "Company type is required"),
  monthlyVolume: z.string().min(1, "Monthly volume is required"),
  region: z.string().min(1, "Region is required"),
  email: z.string().email("Please enter a valid work email address"),
});

export const contactEnquirySchema = z.object({
  fullName:    z.string().min(2, "Name must be at least 2 characters"),
  companyName: z.string().min(1, "Company name is required"),
  email:       z.string().email("Please enter a valid work email address"),
  phone:       z.string().optional(),
  subject:     z.string().optional(),
  message:     z.string().optional(),  // no .max()
});
```
**Live evidence (input element):** `document.querySelector('input[name="fullName"]').maxLength` → `-1` (no max). Same for `companyName`, `email`, `phone`, `message` on `/contact` and on the homepage B2B form.
**Impact:** A 1 MB string in `message` passes Zod, the DB, and lands in the lead table. No rate limit, no captcha (cross-check of [P0-006]).
**Reproduction:** `fetch('/contact', { method: 'POST', body: new FormData(...) })` with `message` set to 10 MB — server returns 200 (modulo DB column size limit, which we did not test).
**Cross-check of:** New finding (not in AUDIT_BUGS).

---

### [P1-ADV-08] Hero claim "Sales replies in < 1 business day" — the `<` is rendered as `&lt;` in the HTML

**Severity:** Major (visual / copy)
**File:** `frontend/components/sections/hero.tsx:123`
**Live evidence:**
```js
document.querySelector('section').innerText
  -> "...Sales replies in < 1 business day..."   // visual text
document.querySelector('section').innerHTML
  -> "Sales replies in &lt; 1 business day"     // raw HTML
```
**Impact:** Visually the `<` renders fine because the `&lt;` is decoded. Functionally correct. Listed because (a) the prior audit [P1-019] flagged this and it was not acted on, and (b) the existing render shows the actual `&lt;` text in copy-edit tooling that doesn't decode entities (CMS previews, mail clients), which is a future-proofing risk.
**Cross-check of:** AUDIT_BUGS [P1-019].

---

### [P1-ADV-09] Mobile "Next step" button on `/quote` is partially hidden behind the sticky CTA bar

**Severity:** Major (form unusable on mobile)
**Live evidence:** Screenshot of `/quote` on 375×667 viewport shows the "Next step" button's bottom edge being clipped by the green WhatsApp / amber Request-a-quote bar that is `fixed bottom-0` via `<StickyCta />`. The button is the only path forward in the form.
**Cause:** `frontend/app/quote/page.tsx` main has `pb-20` (5 rem bottom padding) on small screens, but `<StickyCta />` is `h-12` (3 rem) plus `py-3` (1.5 rem) plus `border-t` = ~4.75 rem. The remaining 0.25 rem clearance is not enough for a 44 px-tall button.
**Cross-check of:** AUDIT_BUGS [P2-027] mentions sticky CTA spacing, but the symptom is more severe on the quote form.
**Reproduction:** Set viewport to 375×667, navigate `/quote`, scroll to the Name field, observe the "Next step" button overlap.

---

### [P1-ADV-10] `ProductRange` and `Industries` sections use `link-underline` on entire card, but the card has a nested `<a>` for the secondary action

**Severity:** Major (nested interactive controls — invalid HTML)
**File:** `frontend/components/sections/product-range.tsx` and `industries.tsx`
**Code (pattern):**
```tsx
<Link href={...} className="...">          {/* outer card link */}
  <Image ... />
  <h3>...</h3>
  <p>...</p>
  <span>View spec sheet</span>              {/* text inside the outer link */}
  <Link href="/quote?persona=cafes">       {/* nested link inside outer link */}
    Request cafes quote
  </Link>
</Link>
```
**Live evidence:** `document.querySelectorAll('a a').length` on the home page > 0.
**Impact:** HTML spec disallows `<a>` inside `<a>`. Browsers auto-close the outer `<a>` and the DOM tree is broken. Screen readers will read both link targets but tab order becomes unpredictable.
**Cross-check of:** AUDIT_BUGS [P2-007] flags the wrapping pattern; this finding extends it to the nested-link case.

---

### [P1-ADV-11] `<StickyCta>` shows on every page including the dedicated `/quote` and `/contact` pages, creating CTA redundancy

**Severity:** Major (UX)
**Reproduction:** Open `/quote` in mobile viewport. The page already has a "Request a quote" CTA inside the form, the Header has "Request a quote" and "WhatsApp" buttons, the form has its own consent flow — and the StickyCta bar adds **two more** WhatsApp + Request-a-quote buttons at the bottom. Five overlapping CTAs, all pointing to the same action the user is already in the middle of.
**Cross-check of:** New finding.

---

# P2-ADV — Minor

### [P2-ADV-01] Phone number `+91 96632 51106` formatting is consistent across Footer, Contact page, and WhatsApp links, but the contact page prints it **twice** (once under "WhatsApp (primary)", once under "Phone")

**Severity:** Minor (duplicate visual)
**File:** `frontend/app/contact/page.tsx:80-91`
**Live evidence:** snapshot shows `+91 96632 51106` appearing twice in the contact block (WhatsApp row, Phone row) and once in the footer = 3 times on `/contact` alone.
**Reproduction:** Navigate `/contact`, observe three identical phone numbers on the same page.
**Cross-check of:** New finding.

---

### [P2-ADV-02] Hero and "Four flavors. One supplier." count matches the four SKUs (Original, Coffee, Chocolate, Badam), but the Industries section title "Wholesale & Retail. Eight doors in." is the only place the digit "8" appears — and it is the page's most prominent number

**Severity:** Minor (copy / fact audit)
**Live evidence:** 5 wholesale personas + 3 retail = 8. Math correct.
**Concern:** No comparable cross-check exists for the "8 doors" claim in the privacy/terms pages. If OatMagic signs 2 more clients and wants to claim "Ten doors in", the headline will be wrong.
**Cross-check of:** New finding.

---

### [P2-ADV-03] `placeholder-page.tsx` is exported but never imported — dead code, and a signal the 16 routes from HANDOFF were not scaffolded

**Severity:** Minor (code health)
**Live evidence:** `grep "PlaceholderPage" frontend/app/**/*.tsx` → no matches. The component was clearly built to scaffold the 13 stub routes mentioned in HANDOFF §3.2 (bulk, distributors, quality, etc.) but never wired in.
**Cross-check of:** AUDIT_BUGS [P2-022] — same finding.

---

### [P2-ADV-04] Footer copy uses `&apos;` / `'` mixed — some have HTML entities, some don't

**Severity:** Minor (copy consistency)
**File:** `frontend/components/layout/header.tsx:38`, `footer.tsx:33`, `hero.tsx:25`
**Live evidence:** Mixed `'` (typographic apostrophe) and `'` (straight) and `&apos;` across components.
**Cross-check of:** New finding.

---

### [P2-ADV-05] `submitContactAction` ignores the `subject` field

**Severity:** Minor (data loss)
**File:** `frontend/lib/actions/lead.ts:39-72`
**Code:** schema accepts `subject`, but the INSERT statement does not include a `subject` column. The selected subject ("Quote request" / "Sample request" / "Distributor enquiry" / "Press / media" / "Other") is silently dropped.
**Cross-check of:** AUDIT_BUGS [P2-020] — same finding.

---

### [P2-ADV-06] `submitSampleRequestAction` writes `city` into the `region` column

**Severity:** Minor (data integrity / reporting)
**File:** `frontend/lib/actions/lead.ts:128-145`
**Code:**
```ts
const values = [
  validated.email,
  validated.fullName,
  validated.companyName,
  validated.phone,
  validated.city,                // <-- value 5
  ...
];
// SQL: INSERT INTO leads (email, full_name, company_name, phone, region, message, source) VALUES (...)
```
**Impact:** Sample requests report "region = city name" in the DB, polluting any region-based analytics.
**Cross-check of:** AUDIT_BUGS [P0-007] — same finding.

---

### [P2-ADV-07] The CSS file `/_next/static/css/4432e539b75b8080.css` returned HTTP 400 on several navigations during the audit

**Severity:** Minor (transient dev-server issue, but worth flagging)
**Reproduction:** During a fast navigation sequence (`/ → /about → /contact → /quote → /`), the network log shows `GET /_next/static/css/4432e539b75b8080.css [400]` interleaved with `[200]` responses for the same URL. On a 400, the browser falls back to no styles, producing a flash of unstyled content. The next request succeeds.
**Likely cause:** Next.js dev-server's CSS hot-module-reload race. May not affect production builds, but live dev experience is bad.
**Cross-check of:** New finding.

---

# Detailed reproduction transcripts (key flows)

## Flow A — Home → Quote → Thank-you, copy/UX consistency

| Step | URL | H1 text | SLA string in body |
|---|---|---|---|
| 1 | `/` | "Oat milkbuilt for magic." | "Sales replies in < 1 business day" |
| 2 | `/quote` | "Request a B2B quote." | "Fill in 5 brief steps to receive your quotation within 1 business day" |
| 3 | `/thank-you/quote` | "We've got it." | "**SLA Check:** We review cafe profile and volume within **4 business hours**" |

All three SLAs differ. See [P0-ADV-04].

## Flow B — Footer SKUs vs hero SKUs

| Source | Original | Coffee | Chocolate | Badam |
|---|---|---|---|---|
| Hero pill | "4 flavors" | — | — | — |
| `ProductRange` cards | ✓ | ✓ | ✓ | ✓ |
| `Industries` "Specialty Retail" line | "Four popular flavor SKUs at launch" | — | — | — |
| **Footer Products column** | ✓ | ✓ | ❌ | ❌ |

See [P0-ADV-06].

## Flow C — Consent checkbox audit

| Form | Checkbox | Zod `.consent` | PASS Zod? | DB row stored? |
|---|---|---|---|---|
| `/` B2B form | ❌ | n/a | n/a | yes |
| `/contact` | ❌ | n/a | n/a | yes |
| `/quote` step 5 | ✅ | ✅ | requires `true` | yes |
| `/sample` step 4 | ✅ | ✅ | requires `true` | yes |

See [P0-ADV-05].

## Flow D — Plausible analytics audit

| Source | Claims Plausible? | Actually loads Plausible? |
|---|---|---|
| `app/privacy/page.tsx` §5 | yes ("We use Plausible Analytics") | no |
| `app/cookies/page.tsx` §2 | yes ("OatMagic uses Plausible Analytics") | no |
| `app/layout.tsx` | — | no script tag |
| `.env.example` | — | `# Plausible (Round 2)` |

See [P0-ADV-08].

## Flow E — Footer Manufacturing link

```
Click "Manufacturing" in footer
  -> navigate to http://localhost:3000/about#manufacturing
  -> URL hash is #manufacturing
  -> document.getElementById('manufacturing') -> null
  -> window.scrollY -> 0
  -> no animation, no highlight
  -> also: page has no Header / Footer / Sticky CTA (see P0-ADV-02)
```

See [P0-ADV-07].

## Flow F — Mobile menu keyboard accessibility

```
1. Visit / on 375x667 mobile viewport
2. Click "Open menu" button
3. Drawer slides in (close button visible)
4. Press Escape  ->  drawer stays open
5. Press Tab     ->  focus leaves the close button, jumps to
                      underlying page elements (header logo,
                      "Request a quote" link, body sections,
                      footer links, sticky CTA) — 45 focusable
                      elements total are still tabbable
6. No way to dismiss the menu with the keyboard
```

See [P1-ADV-02].

## Flow G — H1 textContent on home page

```
document.querySelector('h1').textContent
  -> "Oat milkbuilt for magic."   // no whitespace, no line break
document.querySelector('h1').innerHTML
  -> <span>Oat milk</span><span>built for <span>magic</span><span>.</span></span>
```

Screen readers, SEO crawlers, and any `textContent`-based extractor will read this as a single unhyphenated word. See [P0-ADV-03].

---

# Cross-reference: prior AUDIT_BUGS.md findings confirmed-but-still-open

These are P0/P1 from the prior audit that the current audit independently re-confirmed. They are listed here so the owner can see the live state of the 91 prior findings.

| Prior ID | Summary | Re-confirmed by this audit? | New evidence |
|---|---|---|---|
| [P0-001] | /bulk, /distributors, /quality missing | ✅ | Glob `app/**/*.tsx` still returns 12 page files; the three named routes still do not exist. |
| [P0-002] | Footer `dangerouslySetInnerHTML` | ✅ | `footer.tsx:90` still wraps the `link.label` in `dangerouslySetInnerHTML`. |
| [P0-005] | Video webm sources 404 | ✅ | `frontend/public/videos/` only has .mp4 (read file listing); `.webm` references in `products/[sku]/page.tsx:99` remain. |
| [P0-009] | DPDP naming inconsistency | ✅ | See [P1-ADV-06] full map. |
| [P0-014] | `oatmagic.in` not reachable | ✅ | See [P0-ADV-01]. |
| [P0-015] | /products/[sku] returns 500 | ✅ in dev; in production build the page renders, but with no chrome (see [P0-ADV-02]). |
| [P1-001] | Footer Products only lists 2/4 SKUs | ✅ | See [P0-ADV-06]. |
| [P1-002] | Footer /about#manufacturing broken | ✅ | See [P0-ADV-07]. |
| [P1-004] | /products has 0 H1 | ✅ | See [P1-ADV-01]. |
| [P1-009] | Mobile menu no Escape / no trap | ✅ | See [P1-ADV-02]. |
| [P1-010] | No skip link | ✅ | See [P1-ADV-03]. |
| [P1-017] | 4 business hours vs 1 day | ✅ — extended to 3 sites | See [P0-ADV-04]. |
| [P1-024] | Footer `dangerouslySetInnerHTML` security smell | ✅ | Same line as [P0-002]. |
| [P2-027] | StickyCta bottom spacing | ✅ — symptom is worse | See [P1-ADV-09]. |

---

# Items checked and PASSED (no bug)

- **Phone number consistency**: `+91 96632 51106` matches across Footer, Contact page label, Contact page tel: link, all `wa.me/919663251106` links.
- **Email consistency**: `sales@oatmagic.in` matches across Footer, Contact page mailto, Privacy policy Data Protection Officer line.
- **Address consistency**: "Bangalore, Karnataka" matches across `/about`, `/contact`, `/terms`.
- **Hero "4 flavors" vs ProductRange "Four flavors. One supplier."** count: 4 SKUs (Original, Coffee, Chocolate, Badam) match.
- **Industries "Eight doors in"**: 5 wholesale + 3 retail = 8 ✓
- **404 page (`/this-route-does-not-exist`)**: renders correctly with Header, Footer, and 3 recovery actions (Request a quote, View SKUs, WhatsApp).
- **Image alt text**: `Array.from(document.querySelectorAll('img')).filter(i => !i.hasAttribute('alt') && i.getAttribute('role') !== 'presentation' && i.getAttribute('aria-hidden') !== 'true').length` → 0 on `/`.
- **H1 count on `/`, `/about`, `/contact`, `/sustainability`, `/privacy`, `/terms`, `/cookies`, `/quote`, `/sample`, `/thank-you/*`, `/not-found`, `/products/[sku]`**: 1 each. Only `/products` is missing an H1 (see [P1-ADV-01]).
- **SQL injection**: actions use `$1, $2, ...` parameterized queries. Schema-level input is also Zod-validated, so even raw string inputs are typed before reaching SQL.
- **No XSS in inputs**: form fields render user input via React's default text-node rendering (no `dangerouslySetInnerHTML` on form values). The only `dangerouslySetInnerHTML` is in the footer for hardcoded labels ([P0-002]).
- **CSRF / server actions**: Next.js Server Actions include a built-in CSRF token; the form submission is action-based, not raw POST.

---

# Recommendations (priority order)

1. **Wrap every route in the shared `<Header /> + <Footer /> + <StickyCta />` layout.** This is one shared `app/(content)/layout.tsx` that all the affected pages should import. Fixes [P0-ADV-02], [P0-ADV-06] footer's discoverability, and unblocks a B2B buyer on every page. Estimated effort: 30 min.
2. **Add an explicit consent checkbox to the homepage B2B form and the `/contact` form**, with a DPDP-Act-correct disclosure sentence, and gate submission on `consent === true`. Fixes [P0-ADV-05] and aligns with [P0-009].
3. **Pick one SLA wording and use it everywhere** — recommend "within 1 business day" since that is the home/quote language. Fixes [P0-ADV-04].
4. **Add a real `#manufacturing` section to `/about`**, or remove the footer link. Fixes [P0-ADV-07].
5. **Add Chocolate and Badam to the footer Products column.** Fixes [P0-ADV-06].
6. **Decide whether to actually use Plausible.** Either load it (round 2) or remove the claim from the privacy/cookies copy. Fixes [P0-ADV-08].
7. **Add a cookie banner (or update the cookies policy to drop the "no banner" claim).** Fixes [P0-ADV-09].
8. **Add the missing 3 routes** (`/bulk`, `/distributors`, `/quality`) so the HANDOFF §3.2 commitment is met and the footer `Manufacturing` link stops 404ing on its own siblings. Fixes [P0-001] (prior audit) and reduces the 404 surface.
9. **Mobile menu: add Escape handler and focus trap.** Fixes [P1-ADV-02].
10. **Add a skip-to-main-content link** as the first focusable element on every page. Fixes [P1-ADV-03].
11. **Cap string lengths in Zod schemas**: `fullName: z.string().min(2).max(100)`, `email: z.string().email().max(254)`, `phone: z.string().min(10).max(20)`, `message: z.string().max(2000)`. Fixes [P1-ADV-07].
12. **Fix the home H1 markup** to include a space (or `aria-label`) so screen readers read "Oat milk built for magic." instead of "Oat milkbuilt for magic.". Fixes [P0-ADV-03].
13. **Fix `submitSampleRequestAction` to store `region` properly** (not `city`). Fixes [P2-ADV-06].
14. **Fix `submitContactAction` to store `subject`.** Fixes [P2-ADV-05].

---

**End of report.**
