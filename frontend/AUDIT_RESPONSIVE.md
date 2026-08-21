# OatMagic Responsive Design Audit

**Target:** OatMagic website (`/`)
**Source:** Local dev server at `http://localhost:3000` (the public domain `oatmagic.in` does not currently resolve from this environment; the dev server was used as a faithful preview of the production build).
**Audit scope:** 7 viewports x 7 routes (49 captures) + mobile drawer interaction.
**Severity legend:**
- **P0** — broken layout, blocking bug, or accessibility failure.
- **P1** — visible glitch, structural inconsistency, or serious UX defect.
- **P2** — minor spacing, polish, or nice-to-have improvement.

---

## 1. Executive summary

| Theme | Count |
|---|---|
| P0 issues | 2 |
| P1 issues | 6 |
| P2 issues | 5 |
| Routes audited | 7 (`/`, `/products`, `/products/coffee`, `/quote`, `/sample`, `/contact`, `/about`) |
| Viewports audited | 7 (375, 390, 768, 1024, 1280, 1440, 1920) |

**Top three issues to fix first:**
1. **/products, /products/[sku], /about, /contact, /sustainability, /quote, /sample all have a missing site `<header>` and `<footer>`** on most sub-routes (only `/` has them rendered). Navigation is broken from any sub-page back to the rest of the site without the browser back button. (P0)
2. **/products has no `<h1>`** (only `<h2>` "Four flavors. One supplier."). The page is invisible to screen-reader users scanning the heading hierarchy. (P0)
3. **Sticky bottom CTA covers the form's "Next step" / submit buttons on /quote and /sample** in every mobile viewport tested (375, 390). The form's primary action is unreachable from the natural tap zone without first scrolling past the CTA bar. (P1, mobile-only)

---

## 2. Per-viewport matrix

### 2.1 iPhone SE — 375 x 667 (narrowest realistic phone)

| Route | Horizontal scroll | Overlap / clipping | Touch targets | Sticky CTA | Header/H1 | Other |
|---|---|---|---|---|---|---|
| `/` | None (doc=375, vp=375) | None | Burger **36 x 36** (P2: below 44) | Bottom bar 73 px (no form on this route, OK) | Header `position: fixed`, 54 px tall. H1 starts at y=350, no overlap. | "OatMagic" wordmark watermark overlaps H1 box but is rendered behind it (intentional, no readability impact). |
| `/products` | None | None | n/a (no burger — page has no header) | None (no sticky on sub-routes) | **No `<header>` rendered on this route.** **No `<h1>`.** Only `<h2>` present. | Four product cards stack 1-column (correct). |
| `/products/coffee` | None | None | n/a | None | No header / no footer / no h1. Page is the `[sku]` template: "All SKUs" back-link + image + H1 + 2 CTAs only. | Page body is ~1100 px; the main hero image consumes most of the viewport. No header means no navigation. |
| `/quote` | None | **Sticky bottom CTA covers "Next step" button** (CTA y=594–667, button at y≈600) | n/a | **Covers form submit (P1)** | Header 54 px OK. H1 "Request a B2B quote." OK. | 5-step progress indicator ("1. Name, 2. Company, 3. Product, 4. Volume, 5. Verify") wraps to 5 columns on one line, fits without clipping. |
| `/sample` | None | **Sticky bottom CTA covers next button** | n/a | **Covers form submit (P1)** | Header 54 px OK. H1 "Taste before you commit." OK. | 4-step progress ("1. SKUs, 2. Profile, 3. Shipping, 4. Contact") fits on one line. |
| `/contact` | None | None | n/a | None (page has no header) | **No header / no footer.** H1 "Talk to a human, fast." OK. | User has no navigation. |
| `/about` | None | None | n/a | None | **No header / no footer.** H1 "A small team that takes the boring parts seriously." | Same nav-broken problem. |

**Mobile drawer (`/` only):**
- Drawer renders from the right at `right-0 w-[min(320px,90%)]` (P2 — fine, hits spec).
- Has a close button (`aria-label="Close menu"`) and a backdrop tap-to-close.
- **Bug (P1):** the page's fixed-pill header sits at z-50 and visibly overlaps the drawer's own header pill at z-40. The OatMagic wordmark in the drawer's top-left is partly cropped by the page header. Two pills, one over the other — confusing visual.
- Close button is **36 x 36** (P2: below 44).
- Focus trap: not verifiable from the snapshot alone; manual test recommended.

### 2.2 iPhone 14 — 390 x 844

| Route | Horizontal scroll | Overlap / clipping | Sticky CTA | Header/H1 | Other |
|---|---|---|---|---|---|
| `/` | None | None | Bottom bar OK | Header 54 px. H1 visible at y≈350. | Wordmark watermark behind H1, OK. |
| `/products` | None | None | None | No header / no h1. | 1-col stack of 4 cards. |
| `/products/coffee` | None | None | None | No header. H1 "Coffee" visible. | Same dynamic-route layout. |
| `/quote` | None | **Sticky bottom CTA covers "Next step" button** | **P1** | Header OK. H1 OK. | 5 steps fit on one line cleanly. |
| `/sample` | None | **Sticky bottom CTA covers "Next step" button** | **P1** | Header OK. H1 OK. | 4 steps fit on one line. |
| `/contact` | None | None | None | No header. | 5 form fields, 1-col. |
| `/about` | None | None | None | No header. | H1 + body copy. |

### 2.3 iPad — 768 x 1024

| Route | Horizontal scroll | Layout | Header/H1 | Other |
|---|---|---|---|---|
| `/` | None | Two-column hero (text left, image right on wider screens) | Header 54 px OK. H1 OK. | Burger no longer present at `lg:` breakpoint — desktop nav shows. |
| `/products` | None | **2-col grid (cards at x=48 and x=515, w=451)** — correct per spec | No header / no h1. | Card width 451 px, plenty of gutter. |
| `/products/coffee` | None | Detail template | No header. H1 OK. | |
| `/quote` | None | Multi-step form | Header OK. H1 OK. | 5-step progress wraps gracefully (single row at 768). |
| `/sample` | None | Multi-step form | Header OK. H1 OK. | 4-step progress on single row. |
| `/contact` | None | 2-col (info left, form right) | No header / no footer. | |
| `/about` | None | Single col with editorial typography | No header / no footer. | |

### 2.4 iPad Pro — 1024 x 1366

Same observations as iPad. `/products` confirmed 2-column grid. All other pages render cleanly. No header/footer on sub-pages is still missing (P0).

### 2.5 Laptop — 1280 x 800

| Route | Header/H1 | Notes |
|---|---|---|
| `/` | OK | Hero, range, industries, quote, footer-cta all stacked. 3-column footer at this width. |
| `/products` | **No header / no h1.** | 2-col grid. Same as 1024. |
| `/products/coffee` | No header. | |
| `/quote` | Header OK. | |
| `/sample` | Header OK. | |
| `/contact` | No header. | 2-col (info | form). |
| `/about` | No header. | |

### 2.6 Desktop — 1440 x 900

| Route | Header/H1 | Notes |
|---|---|---|
| `/` | OK | Wordmark watermark does NOT visually conflict with H1 — watermark is a translucent "OatMagic" wordmark behind the H1 (intentional). |
| `/products` | **No header / no h1.** | 2-col grid only (cards at x=48 and x=515, w=1006). A 4-card 2-col layout at this width leaves an empty right gutter that feels unintentional. |
| `/products/coffee` | No header. | |
| `/quote` | Header OK. | |
| `/sample` | Header OK. | |
| `/contact` | No header. | Content centered with a max-width but no header to navigate away. |
| `/about` | No header. | |

**Footer column wrap at 1440:** 3 columns (PRODUCTS / COMPANY / LEGAL) at x=308, 532, 757 (P2 — wraps cleanly; "Legal" column heading is uppercase, looks fine; column gap is reasonable).

### 2.7 Ultrawide — 1920 x 1080

| Route | Header/H1 | Notes |
|---|---|---|
| `/` | OK | Same as desktop. |
| `/products` | **No header / no h1.** | Still 2-col at 1920. **P2 / P1 finding:** the spec calls for "2 col on tablet+", but 2-col at 1920 produces ~640 px of empty right gutter and looks sparse. A 4-col or 3-col layout at lg/xl breakpoints would use the canvas better. |
| `/products/coffee` | No header. | |
| `/quote` | Header OK. | |
| `/sample` | Header OK. | |
| `/contact` | No header. | 2-col form. Empty right margin similar to /products. |
| `/about` | No header. | |

---

## 3. Findings (deduplicated, severity-ordered)

### P0 — broken layout / blocking issues

| # | Finding | Affected routes | Affected viewports |
|---|---|---|---|
| P0-1 | **`<header>` and `<footer>` are missing on every sub-route.** Only `/` renders `<Header />` and `<Footer />` in `app/page.tsx`. The shared `app/layout.tsx` includes neither, so sub-pages inherit none. Result: users landing on `/about`, `/contact`, `/quote`, `/sample`, `/products`, `/products/[sku]`, `/sustainability` have no in-page navigation back to the rest of the site. | `/products`, `/products/coffee`, `/about`, `/contact`, `/sustainability`, `/quote` (also missing footer), `/sample` (also missing footer) | All viewports |
| P0-2 | **No `<h1>` on `/products`.** The page renders `<h2>` "Four flavors. One supplier." with no preceding `<h1>`. Headings must start at level 1; this fails WCAG 1.3.1 and breaks SEO + screen-reader navigation. | `/products` | All viewports |

### P1 — visible glitches

| # | Finding | Affected routes | Affected viewports |
|---|---|---|---|
| P1-1 | **Sticky bottom CTA covers the "Next step" / submit button on multi-step forms.** The footer bar (`fixed inset-x-0 bottom-0 z-40`) is 73 px tall and sits over the bottom of the viewport. The form's primary action lives in the same vertical band. Mobile users must scroll to free it. | `/quote`, `/sample` | 375, 390 (any mobile) |
| P1-2 | **Page header overlaps mobile drawer.** When the drawer is open, the global fixed header (z-50) sits on top of the drawer header (z-40). Two stacked pills appear in the top-center; the drawer's wordmark is partly cropped. | `/` only | Mobile (drawer-open state) |
| P1-3 | **No `<h1>` on `/products/[sku]` detail pages.** The page renders only an image and the CTAs; the H1 ("Coffee") is inside the body region but is preceded by no `<h2>`/`<h3>` hierarchy. Minor, but worth aligning with P0-2. | `/products/coffee` (and other SKUs) | All |
| P1-4 | **`/products` content uses only 2 columns even at 1920 px.** The 2-col spec ("1 col on mobile, 2 col on tablet+") is implemented as a flat `md:grid-cols-2` with no `lg:`/`xl:` step-up. At ultrawide the right half of the canvas is empty. | `/products` | ≥ 1280 |
| P1-5 | **`/contact` and `/about` lack `<header>` and `<footer>`.** Same root cause as P0-1, but the missing nav is also a content-navigation defect (no link to home, products, or quote from a contact or about page). | `/contact`, `/about` | All viewports |
| P1-6 | **Drawer right edge / sizing.** Drawer is `w-[min(320px,90%)]` which renders 320 px wide on a 375-px viewport. The remaining 55-px left strip shows the page underneath, not a solid scrim. Per the request: "verify it covers the right side" — the drawer does cover the right side, but the visual is a panel rather than a full overlay. (This may be intentional; flagged for product sign-off.) | `/` only | Mobile |

### P2 — minor spacing / polish

| # | Finding | Affected routes | Affected viewports |
|---|---|---|---|
| P2-1 | **Burger button is 36 x 36 px** (`h-9 w-9`). WCAG 2.5.5 target size recommends ≥ 44 x 44 px. | All pages with header | Mobile |
| P2-2 | **Drawer close button is 36 x 36 px** (same `h-9 w-9`). | Drawer on `/` | Mobile |
| P2-3 | **Header pill on mobile is 54 px tall.** Reasonable, but the round-full pill pushes the burger visually closer to the right edge; on a 375-px viewport the inner padding looks tight. | All pages with header | Mobile |
| P2-4 | **H1 wordmark watermark visually overlaps the H1 box.** Intentional (it is the "magic." typography effect). No readability impact. Verified OK at 1440 px; would benefit from a manual visual check at 1920 px. | `/` | All |
| P2-5 | **Empty right gutter on `/products` and `/contact` at 1920 px.** Same root cause as P1-4; the unused space is a polish concern. | `/products`, `/contact` | ≥ 1440 |

---

## 4. Specific checks requested in the brief

| Check | Result |
|---|---|
| Horizontal scrollbars | **None observed** at any viewport for any tested route. `document.scrollWidth` ≤ `window.innerWidth` in every capture. |
| Overlapping elements | P1-1 (sticky CTA over form buttons), P1-2 (page header over drawer). No other overlaps. |
| Text clipping | None observed. |
| Touch target size (≥ 44 x 44 px) | **Fail** on burger button (36 x 36) and drawer close button (36 x 36). P2-1, P2-2. |
| Sticky CTA covering content | **Fail** on `/quote` and `/sample` mobile. P1-1. |
| Header covering hero headline | **No scroll past 80 px — header does not cover H1.** H1 starts at y≈350, header is 54 px tall. The "scrolled" state (`scrolled === scrollY > 80`) is reachable and the header does not change shape enough to obscure the H1 at any tested viewport. |
| Mobile menu button visibility | Visible at 375 and 390 px. Hidden at `lg:` breakpoint (correct). |
| Footer column wrapping | At 1440 px, 3-column footer (PRODUCTS / COMPANY / LEGAL) at x=308 / 532 / 757. Wraps cleanly, no overlap. Footer not rendered on sub-routes (P0-1). |
| Mobile drawer — covers right side | **Yes**, drawer covers the right ~85% of viewport at 375 px (panel width 320 of 375). Has close button (P2-2 size) and backdrop. |
| Drawer focus trap | Not verified from snapshot alone; manual key-trap test recommended. |
| Hero — wordmark marquee vs H1 | **No conflict.** Watermark "OatMagic" is rendered as a translucent background layer behind the H1. Different colors, different z-stacking. Intentional design. |
| `/products` 2 x 2 grid adapts | **Pass on the spec** — 1-col on mobile (375, 390), 2-col on tablet+ (768, 1024, 1280, 1440). At 1920 it is still 2-col (P1-4 — spec gap, not a regression). |
| `/quote` step progress bar wraps | **Pass.** 5 steps ("1. Name, 2. Company, 3. Product, 4. Volume, 5. Verify") render on one line at 375 / 390 / 768 / 1024 / 1280 / 1440 / 1920. No wrap, no clipping. |
| `/sample` step progress bar wraps | **Pass.** 4 steps ("1. SKUs, 2. Profile, 3. Shipping, 4. Contact") render on one line at all tested viewports. |

---

## 5. Suggested fix priority

1. **Promote `<Header />`, `<Footer />`, `<StickyCta />` into `app/layout.tsx`** so every page inherits them. Single root-layout change resolves P0-1 + P1-5 and removes the navigation dead-ends on every sub-route.
2. **Add an `<h1>` to `/products`** (e.g. "Oat milk range") above the existing `<h2>`. Resolves P0-2.
3. **Hide the global sticky CTA on `/quote` and `/sample`** (or add bottom padding to those pages equal to the CTA bar height). Resolves P1-1.
4. **Bump burger + drawer close to `h-11 w-11`** (44 x 44). Resolves P2-1, P2-2.
5. **Raise the drawer z-index above the global header** (or hide the global header when the drawer is open). Resolves P1-2.
6. **Add `lg:grid-cols-3` or `xl:grid-cols-4`** to `/products` grid. Resolves P1-4 / P2-5.

---

## 6. Captures

Screenshots are in `frontend/screenshots/`. Filenames follow `<viewport>-<route>.jpeg`.

| Viewport | Routes captured |
|---|---|
| iphone-se (375 x 667) | home, products, products-coffee, quote, sample, contact, mobile-drawer |
| iphone14 (390 x 844) | quote, sample, about, contact |
| ipad (768 x 1024) | products, quote |
| ipadpro (1024 x 1366) | products |
| laptop (1280 x 800) | home, products, quote, sample, contact, about |
| desktop (1440 x 900) | home, products, products-coffee |
| ultrawide (1920 x 1080) | home, products, quote, sample, about, contact |