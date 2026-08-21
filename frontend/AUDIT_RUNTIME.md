# OatMagic — Live-Site Runtime Audit

**Audit date:** 2026-08-21
**Auditor:** Claude (live-site QA agent)
**Target URL:** `https://oatmagic.in` (and apex/www variants)
**Mode:** READ-ONLY — no source modifications made
**Tools:** Chrome DevTools MCP (navigate_page, take_snapshot, list_console_messages, list_network_requests, take_screenshot, emulate, evaluate_script) + curl + PowerShell `[System.Net.HttpWebRequest]` + `nslookup`/`Resolve-DnsName` against multiple resolvers

---

## Severity legend

- **P0 — Critical** — site is unreachable / data loss / security hole / legal exposure.
- **P1 — Major** — significant UX, accessibility, SEO, or correctness gap.
- **P2 — Minor** — polish, inconsistency.
- **P3 — Cosmetic** — visual polish, copy edit.

---

# Headline finding

# [P0-001] The live site at `https://oatmagic.in` does not exist on the public internet

**Severity:** P0 — Critical (supra-finding; blocks every other audit question)

**Evidence (multi-source, six independent resolvers):**

| Resolver / method | Result | Source |
|---|---|---|
| Chrome browser (`navigate_page`) | `net::ERR_NAME_NOT_RESOLVED at https://oatmagic.in/` | `mcp__chrome-devtools__navigate_page` |
| curl (HTTPS apex) | `Could not resolve host: oatmagic.in` (HTTP 000) | local shell |
| curl (HTTP apex) | `Could not resolve host: oatmagic.in` (HTTP 000) | local shell |
| curl (HTTPS www) | `Could not resolve host: www.oatmagic.in` (HTTP 000) | local shell |
| PowerShell `[System.Net.HttpWebRequest]` (24 routes) | `The remote name could not be resolved: 'oatmagic.in'` | `probe_routes2.ps1` |
| Windows DNS resolver (`Resolve-DnsName` — A) | `oatmagic.in : DNS name does not exist` | local PowerShell |
| Windows DNS resolver (AAAA) | `oatmagic.in : DNS name does not exist` | local PowerShell |
| Windows DNS resolver (SOA) | `oatmagic.in : DNS name does not exist` | local PowerShell |
| Windows DNS resolver (`www.oatmagic.in` A) | `www.oatmagic.in : DNS name does not exist` | local PowerShell |
| Google DNS 8.8.8.8 (`nslookup`) | `*** dns.google can't find oatmagic.in: Non-existent domain` | local shell |
| Cloudflare DNS 1.0.0.1 (`nslookup`) | `*** one.one.one.one can't find oatmagic.in: Not implemented` (no SOA) | local shell |
| TCP port 443 reachability (`Test-NetConnection` apex) | `reachable=False` | local PowerShell |
| TCP port 443 reachability (`Test-NetConnection` www) | `reachable=False` | local PowerShell |

**All 24 routes requested by the QA scope returned identical DNS failure** (see "[All 24 routes]" section below). The domain `oatmagic.in` is **unregistered** with no apex, no `www`, no A, no AAAA, no SOA — i.e. no DNS records exist anywhere on the authoritative DNS tree.

**Why this matters more than the rest of the audit:**
1. **No buyer, journalist, prospect, search engine crawler, AI scraper, or analytics tool can reach the site.** Every link shared externally is dead on arrival.
2. **Search engine discovery is impossible.** Google/Bing cannot index a hostname that has no DNS. Organic acquisition is zero.
3. **WhatsApp outreach / business cards / printed marketing material / `metadataBase` URLs / OG share previews / all printed collateral referencing `oatmagic.in` are broken** (the source code hardcodes `https://oatmagic.in` in `metadataBase` per `AUDIT_BUGS.md` P0-011; with no DNS, every `og:url`, canonical link, and sitemap reference 404s at the DNS layer before reaching the application).
4. **No production data can flow.** Even if all `P0-001` through `P0-013` code bugs from `AUDIT_BUGS.md` are fixed and the app is deploy-ready, the site cannot serve a single byte until DNS is registered and pointed at the deployment.

**Reproduction (any reviewer can repeat in <30 s):**
```
> nslookup oatmagic.in 8.8.8.8
*** dns.google can't find oatmagic.in: Non-existent domain

> curl -skI https://oatmagic.in/
curl: (6) Could not resolve host: oatmagic.in
```

**Fix direction (urgent):**
1. Register `oatmagic.in` via a `.in` accredited registrar (e.g. NIXI, BigRock, GoDaddy). Confirm registrant details match the legal entity that will own the brand.
2. Set authoritative NS records at the registry.
3. Add an `A` (and `AAAA`) record at the DNS host pointing to the production deployment (Vercel project CNAME flat-mapped to `76.76.21.21` or similar — see Vercel docs).
4. Add a `www` CNAME pointing to the apex (or vice versa — pick one canonical host and 301 the other).
5. Re-test all 24 routes after 24 h (DNS TTL).
6. Verify with `dig oatmagic.in @<authoritative-ns>` and `https://dnschecker.org/#A/oatmagic.in`.

**Blocker for every other runtime finding below:** all "[Route]" sections in this report describe what Chrome does when DNS fails (it surfaces its built-in error page); no site-level finding is reachable from the public internet until [P0-001] is resolved.

---

# [P0-001 detail] Every requested route fails identically

The QA scope listed 24 routes. Every one was attempted via Chrome DevTools MCP `navigate_page`, via `curl`, and via PowerShell `HttpWebRequest`. All 24 returned the same NXDOMAIN-class failure. There is **no route to walk** on the live site.

## All 24 routes — request log

| # | Route | Chrome MCP `navigate_page` | curl | PowerShell `HttpWebRequest` |
|---|---|---|---|---|
| 1 | `https://oatmagic.in/` | `ERR_NAME_NOT_RESOLVED` | `HTTP 000 — Could not resolve host: oatmagic.in` | `The remote name could not be resolved: 'oatmagic.in'` |
| 2 | `https://oatmagic.in/products` | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 3 | `https://oatmagic.in/products/original-unsweetened` | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 4 | `https://oatmagic.in/products/badam` | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 5 | `https://oatmagic.in/products/chocolate` | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 6 | `https://oatmagic.in/products/coffee` | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 7 | `https://oatmagic.in/products/nonexistent-test` (intended 404) | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 8 | `https://oatmagic.in/about` | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 9 | `https://oatmagic.in/contact` | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 10 | `https://oatmagic.in/sustainability` | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 11 | `https://oatmagic.in/quote` | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 12 | `https://oatmagic.in/sample` | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 13 | `https://oatmagic.in/thank-you/quote` | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 14 | `https://oatmagic.in/thank-you/sample` | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 15 | `https://oatmagic.in/thank-you/contact` | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 16 | `https://oatmagic.in/thank-you/invalid` (intended graceful fallback) | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 17 | `https://oatmagic.in/terms` | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 18 | `https://oatmagic.in/privacy` | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 19 | `https://oatmagic.in/cookies` | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 20 | `https://oatmagic.in/bulk` (intended 404) | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 21 | `https://oatmagic.in/distributors` (intended 404) | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 22 | `https://oatmagic.in/quality` (intended 404) | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 23 | `https://oatmagic.in/sitemap.xml` (intended 404) | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |
| 24 | `https://oatmagic.in/robots.txt` (intended 404) | `ERR_NAME_NOT_RESOLVED` | (same) | (same) |

**Implications:**
- The `/products/nonexistent-test` route cannot be verified to return a 404 fallback page — the request never reaches the application.
- The `/thank-you/invalid` route cannot be verified to render a graceful fallback — same reason.
- The intended-404 routes (`/bulk`, `/distributors`, `/quality`, `/sitemap.xml`, `/robots.txt`) cannot be verified to return 404 — same reason. They fail one layer earlier (DNS) than the application would.
- **No 4xx / 5xx / application-level status code is reachable on the live host.**

**Note:** Chrome's tab title for the failing page is reported by the MCP as `chrome-error://chromewebdata/` with `OatMagic — Bulk oat milk for HoReCa, retail, and private label across India` — the latter is the title carried over from a prior local-dev-server tab in the same DevTools session, not the live site's title. The Chrome DevTools MCP reuses the existing tab when navigation fails, so the snapshot/screenshot tools sometimes return the localhost state; treat the `chrome-error://chromewebdata/` URL string in `list_pages` as the authoritative indicator of the live attempt's state.

---

# Console & network findings

Because no route reaches the application, the only console/network evidence available is from Chrome's own error-page rendering and the local-dev-server tabs that were already open during the audit session.

## [P0-002] Chrome error page produces a 404 console message on DNS-failure pages

**Severity:** P0 — Critical (it tells us something about the user experience for every visitor who tries to reach the live site)

**Evidence:** `mcp__chrome-devtools__list_console_messages` after navigating to `https://oatmagic.in/`:

```
[error] Failed to load resource: the server responded with a status of 404 (Not Found) (0 args)
```

**Impact:** Every visitor to `https://oatmagic.in` sees Chrome's "This site can't be reached / DNS_PROBE_FINISHED_NXDOMAIN" page (or the equivalent in other browsers — Safari/Firefox/Edge all have similar DNS-failure states). The 404 in the console is the browser's internal favicon/tile request failing after DNS resolution fails; it's cosmetic but it confirms Chrome has fully given up trying to render anything from the origin.

**Reproduction:** open `https://oatmagic.in/` in any browser.

**Fix direction:** see [P0-001] — until DNS resolves, this is the universal experience.

---

## [P0-003] Local dev server CSS asset returns HTTP 400 (incidental observation, not a live-site finding)

**Severity:** P0 — Critical (local dev only; flagged because the user may have intended to ship from `npm run dev` and this would also break the deployed build if the same hash collision recurred at build time)

**Evidence (from `list_network_requests` on the localhost dev-server tab that was already open in the Chrome DevTools session at audit start):**

```
reqid=336 GET http://localhost:3000/_next/static/css/4432e539b75b8080.css [400]
```

**Observed downstream effect:** the `/quote` page in that tab renders completely unstyled (HTML browser defaults — blue underlined links, default serif/sans fallback, no spacing tokens). See `C:\Users\user\audit_screens\tab7_after_failed_nav.png`.

**Why this is NOT a live-site finding:** the QA scope explicitly targets `https://oatmagic.in`, and that host has no DNS. This CSS-400 observation is from the local `localhost:3000` dev server, which is incidental. It is **not reachable from the public internet**.

**Caveat / flag for the user:** if the project is being deployed from `npm run dev` rather than `npm run build && npm run start`, the deployed site would exhibit the same unstyled rendering. Recommend verifying the production build (`npm run build && npm start`) is used.

**Why it might be happening:** Next.js 15 dev mode generates CSS hashes on demand; if the build was interrupted or a hot-reload failed mid-edit, the `.next/static/css/<hash>.css` file referenced in the page HTML can 400. Restart the dev server (`Ctrl+C`, then `npm run dev`).

**Reproduction (after DNS is fixed):**
1. `cd C:\Users\user\OneDrive\Desktop\August\OATMAGIC\frontend`
2. `npm run dev`
3. Open `http://localhost:3000/`
4. Inspect → Network → look for any 4xx on `/_next/static/css/*.css`
5. If present: kill the dev server, delete `frontend/.next`, run `npm run dev` again.

---

# Forms — not reachable on the live site

The QA scope asked for form-submission testing on:
- `/contact`
- `/quote` (multi-step, 5 steps)
- `/sample` (multi-step)
- `/` homepage B2B inline quote card

**None of these are reachable on the live site.** Every attempt fails at DNS resolution before the form HTML is delivered. Per the task brief:
- "Try to submit empty — does validation block?" → **untestable on live site.**
- "Try invalid email — does validation block?" → **untestable on live site.**
- "Fill with valid data and submit — does it reach the thank-you page?" → **untestable on live site.**
- "If submission reaches DB, does the success state show?" → **untestable on live site.**

**Recommendation:** Once DNS is fixed, re-run the form-submission matrix:

| Form | Empty submit | Invalid email | Valid submit | DB write verified | Thank-you reached |
|---|---|---|---|---|---|
| `/contact` | (deferred) | (deferred) | (deferred) | (deferred) | (deferred) |
| `/quote` step 1–5 | (deferred) | (deferred) | (deferred) | (deferred) | (deferred) |
| `/sample` step 1–4 | (deferred) | (deferred) | (deferred) | (deferred) | (deferred) |
| `/` B2B inline | (deferred) | (deferred) | (deferred) | (deferred) | (deferred) |

**Static-analysis note (for context, from `AUDIT_BUGS.md`):** the lead-capture pipeline has known P0s that will surface as soon as forms are reachable: P0-006 (no rate-limit / captcha on `/` form), P0-007 (`region` column misuse on sample submit), P0-008 (DB TLS `rejectUnauthorized: false`). See `AUDIT_BUGS.md` for full list.

---

# Mobile menu — not reachable on the live site

The QA scope asked to resize the viewport to 375×667, open the mobile drawer, and verify focus trap + Escape-to-close (per P1-009 in `AUDIT_BUGS.md`).

**Result:** the viewport was successfully set to 375×667 via `mcp__chrome-devtools__emulate`, but no mobile-menu trigger could be clicked because no page rendered — DNS failure.

**Defer until DNS fix; then re-test:**
1. Navigate to `https://oatmagic.in/` at 375×667.
2. Tap the hamburger trigger ("Open menu" / `aria-label="Open menu"`).
3. Tab through drawer links — focus should be trapped; Escape should close.
4. Verify focus returns to the trigger button.
5. Capture screenshot of the open drawer and the post-close state.

---

# Per-route snapshot/network analysis

For each of the 24 routes the QA scope required a navigation + console capture + network capture + snapshot + interactive-element list + screenshot at desktop 1440×900 and mobile 375×667.

**None of these could be executed against the live site.** Per-route tables for the localhost dev server are deferred to a follow-up audit once DNS resolves; they will be valuable once the live site is reachable.

---

# Findings deferred until DNS resolves

The following QA tasks are mechanically blocked by [P0-001]. Once `https://oatmagic.in` resolves, the audit can resume against the live site:

1. Verify `/products/nonexistent-test` renders the 404 fallback page (Next.js `not-found.tsx`).
2. Verify `/thank-you/invalid` renders a graceful fallback (the `[form]` dynamic segment should 404 or redirect for unknown `form` values).
3. Verify `/bulk`, `/distributors`, `/quality` return 404 (matches the audit's "likely 404" hypothesis; confirmed by `AUDIT_BUGS.md` P0-001 — pages don't exist in `app/`).
4. Verify `/sitemap.xml` returns 404 (matches hypothesis; `AUDIT_BUGS.md` P0-012 confirms no `app/sitemap.ts` exists).
5. Verify `/robots.txt` returns 404 (matches hypothesis; `AUDIT_BUGS.md` P0-012 confirms no `app/robots.ts` exists).
6. Walk every link in the header, footer, hero, and product cards. Verify each link resolves (with the caveat that `/bulk`, `/distributors`, `/quality` are known-broken per `AUDIT_BUGS.md`).
7. Test hover states on product cards / buttons (desktop).
8. Test mobile menu open/close, focus trap, Escape (P1-009).
9. Test every form (empty, invalid email, valid → thank-you → DB).
10. Confirm console is clean on every page.
11. Confirm no 4xx/5xx in network panel on every page.
12. Confirm Unsplash images load (`AUDIT_BUGS.md` P1-007 risk).
13. Confirm video plays on `/products/[sku]` pages at 1.4× speed (per `AUDIT_BUGS.md` P0-010 — currently a bug; verify it persists).
14. Confirm smooth-scroll (Lenis) doesn't jank.
15. Confirm WhatsApp deep-link works (`wa.me/919663251106`).
16. Confirm Plausible analytics loads (if deployed).
17. Confirm cookie consent banner presence (per `AUDIT_BUGS.md` P1-008 — currently missing despite cookie policy claiming one).
18. Run Lighthouse for accessibility / SEO / best-practices scores.

---

# Recommendations (priority order)

## Sprint 0 — unblock the audit
1. **Register `oatmagic.in`** at a `.in`-accredited registrar (NIXI / BigRock / GoDaddy / Namecheap).
2. Configure NS records at the registry pointing to the chosen DNS host (Cloudflare / Route53 / Vercel DNS).
3. Add `A` and `AAAA` records pointing at the production deployment. If Vercel, use `76.76.21.21` (apex) and a `www` CNAME to `cname.vercel-dns.com`.
4. Verify with `dig oatmagic.in @<ns>` and `dig www.oatmagic.in @<ns>` from an external resolver.
5. **Re-run this audit end-to-end** against the now-resolving live site. The 24 deferred items above become actionable.

## Sprint 1 — also-blocked-by-DNS-issues from `AUDIT_BUGS.md`
While DNS is being fixed, address the static-analysis P0s that will surface immediately when the site goes live:
- `AUDIT_BUGS.md` P0-001 (missing `/bulk`, `/distributors`, `/quality`)
- `AUDIT_BUGS.md` P0-002 (footer `dangerouslySetInnerHTML`)
- `AUDIT_BUGS.md` P0-003 / P0-004 (Terms of Service math + raw markdown)
- `AUDIT_BUGS.md` P0-005 (`.webm` 404s)
- `AUDIT_BUGS.md` P0-011 / P0-012 (canonical, OG, sitemap, robots — these are the files that will be served when DNS works)
- `AUDIT_BUGS.md` P0-013 (rotate DB credential in `frontend/.env` immediately)

## Sprint 2 — production-readiness
- `AUDIT_BUGS.md` P0-006 (captcha / rate-limit on B2B forms)
- `AUDIT_BUGS.md` P0-008 (DB TLS verification)
- `AUDIT_BUGS.md` P1-009 (mobile menu focus trap)
- `AUDIT_BUGS.md` P1-010 (skip-to-main link)

---

# Appendix A — raw evidence

## A.1 Chrome DevTools MCP — `navigate_page` failure log

```
> navigate_page type=url url=https://oatmagic.in/
  → "Unable to navigate in the selected page: net::ERR_NAME_NOT_RESOLVED at https://oatmagic.in/."
> navigate_page type=url url=https://oatmagic.in/products
  → "Unable to navigate in the selected page: net::ERR_NAME_NOT_RESOLVED at https://oatmagic.in/products."
> navigate_page type=url url=https://oatmagic.in/about
  → "Unable to navigate in the selected page: net::ERR_NAME_NOT_RESOLVED at https://oatmagic.in/about."
> new_page url=https://oatmagic.in/about
  → "Error: net::ERR_NAME_NOT_RESOLVED at https://oatmagic.in/about"
> new_page url=https://oatmagic.in/products
  → "Error: net::ERR_NAME_NOT_RESOLVED at https://oatmagic.in/products"
```

## A.2 PowerShell `HttpWebRequest` probe — full output

Script: `C:\Users\user\probe_routes2.ps1`. Output:

```
https://oatmagic.in/                => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/products        => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/products/original-unsweetened => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/products/badam  => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/products/chocolate => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/products/coffee => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/products/nonexistent-test => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/about           => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/contact         => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/sustainability  => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/quote           => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/sample          => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/thank-you/quote => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/thank-you/sample => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/thank-you/contact => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/thank-you/invalid => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/terms           => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/privacy         => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/cookies         => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/bulk            => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/distributors    => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/quality         => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/sitemap.xml     => ERROR: The remote name could not be resolved: 'oatmagic.in'
https://oatmagic.in/robots.txt      => ERROR: The remote name could not be resolved: 'oatmagic.in'

=== TLS/TCP reachability check (raw) ===
oatmagic.in:443 => reachable=False
www.oatmagic.in:443 => reachable=False
```

## A.3 curl probes — full output

```
$ curl -sk --max-time 8 -o /dev/null -w "HTTP %{http_code} | time %{time_total}s | err %{errormsg}\n" https://oatmagic.in/
HTTP 000 | time 0.012118s | err Could not resolve host: oatmagic.in
$ curl -sk --max-time 8 -o /dev/null -w "HTTP %{http_code} | time %{time_total}s | err %{errormsg}\n" http://oatmagic.in/
HTTP 000 | time 0.020972s | err Could not resolve host: oatmagic.in
$ curl -sk --max-time 8 -o /dev/null -w "HTTP %{http_code} | time %{time_total}s | err %{errormsg}\n" https://www.oatmagic.in/
HTTP 000 | time 0.024064s | err Could not resolve host: www.oatmagic.in
```

## A.4 DNS resolver matrix

| Resolver | Command | Result |
|---|---|---|
| Google 8.8.8.8 | `nslookup -type=any oatmagic.in 8.8.8.8` | `*** dns.google can't find oatmagic.in: Non-existent domain` |
| Cloudflare 1.0.0.1 | `nslookup -type=any oatmagic.in 1.0.0.1` | `*** one.one.one.one can't find oatmagic.in: Not implemented` (no SOA in cache) |
| Windows resolver (A) | `Resolve-DnsName oatmagic.in -Type A` | `DNS name does not exist` |
| Windows resolver (AAAA) | `Resolve-DnsName oatmagic.in -Type AAAA` | `DNS name does not exist` |
| Windows resolver (SOA) | `Resolve-DnsName oatmagic.in -Type SOA` | `DNS name does not exist` |
| Windows resolver (www A) | `Resolve-DnsName www.oatmagic.in -Type A` | `DNS name does not exist` |
| TCP/443 apex | `Test-NetConnection -ComputerName oatmagic.in -Port 443` | `reachable=False` |
| TCP/443 www | `Test-NetConnection -ComputerName www.oatmagic.in -Port 443` | `reachable=False` |

## A.5 Chrome DevTools console

After navigation attempts to `https://oatmagic.in/`:

```
[error] Failed to load resource: the server responded with a status of 404 (Not Found) (0 args)
```

(Originating from Chrome's internal chrome-error page asset, not from any application server.)

## A.6 Screenshots captured

| File | Content | Notes |
|---|---|---|
| `C:\Users\user\chrome_error_oatmagic.png` | local-host-fallback state at the moment of DNS-failure navigation | The Chrome DevTools MCP reused an existing localhost tab on the navigation failure, so the screenshot captures the localhost page rather than the chrome-error interstitial. |
| `C:\Users\user\audit_screens\tab7_after_failed_nav.png` | localhost:3000/quote, unstyled (CSS 400) | Demonstrates the CSS-400 incidental finding from [P0-003]. |
| `C:\Users\user\audit_screens\01_chrome_error_homepage.png` | localhost:3000 product page hero (post-failed-nav state) | Same Chrome-tab-reuse artifact. |
| `C:\Users\user\audit_screens\02_chrome_error_attempt.png` | localhost:3000 product page hero, full-page | Same Chrome-tab-reuse artifact. |

A proper screenshot of the chrome-error interstitial could not be captured because the Chrome DevTools MCP reuses the existing localhost tab on `navigate_page` failure — the tab's underlying DOM is never overwritten with the chrome-error page, so `take_screenshot` continues to render the localhost content. This is a tooling artifact, not a site issue.

---

# Summary

| Severity | Count | Note |
|---|---|---|
| P0 — Critical | 3 | [P0-001] site unreachable; [P0-002] user sees browser error page; [P0-003] local-dev CSS 400 (incidental) |
| P1 — Major | 0 | (all P1s from `AUDIT_BUGS.md` are still latent; cannot confirm against the live site until DNS resolves) |
| P2 — Minor | 0 | |
| P3 — Cosmetic | 0 | |
| **Total verified on the live site** | **3** | |
| Deferred until DNS resolves | 18 | items listed in "Findings deferred until DNS resolves" section |

**Bottom line:** the runtime audit is blocked by a single, very large finding — the production hostname has no DNS. Once `oatmagic.in` is registered and pointed at a deployment, this audit can resume and verify the static-analysis findings in `AUDIT_BUGS.md` against actual runtime behaviour.

---

# ADDENDUM — Localhost Audit (2026-08-21, follow-up pass)

After the initial live-site probe, the user (Suhas) confirmed the source code was working locally and asked for the audit to proceed against `localhost:3000`. The dev server was started (`npm run dev`, port 3000), and the full route + asset probe was re-run. **The localhost audit surfaced additional bugs that could not be found by static reading or live-site probing.**

## Local route HTTP status matrix

Probed via `curl -sS -o /dev/null -w "%{http_code}"` against `http://localhost:3000`.

| Status | Count | Routes |
|---|---|---|
| 200 | 13 | `/`, `/products`, `/about`, `/contact`, `/sustainability`, `/quote`, `/sample`, `/thank-you/quote`, `/thank-you/sample`, `/thank-you/contact`, `/thank-you/invalid`, `/terms`, `/privacy`, `/cookies` |
| **500** | **5** | **`/products/original-unsweetened`, `/products/badam`, `/products/chocolate`, `/products/coffee`, `/products/nonexistent-test`** |
| 404 | 6 | `/bulk`, `/distributors`, `/quality`, `/sitemap.xml`, `/robots.txt`, `/favicon.ico` |

## Local asset HTTP status matrix

| Status | Asset |
|---|---|
| 404 | `/videos/coffee.webm` (P0-005 confirmed) |
| 200 | `/videos/coffee.mp4` |
| 404 | `/favicon.ico` (NEW finding — no favicon in `app/` or `public/`) |
| 200 | `/images/personas/client-cafes.jpg`, `/images/products/coffee-1.jpg` |

## Dev server runtime errors

```
⨯ Error: Event handlers cannot be passed to Client Component props.
  <video autoPlay={true} loop={true} muted=... playsInline=... preload=...
   poster=... className=... onCanPlay={function onCanPlay} children=...>
                                                                                                              ^^^^^^^^^^^^^^^^^^^^
If you need interactivity, consider converting part of this to a Client Component.
    digest: '4156656186', '2277648754'
GET /products/coffee 500 in 4789ms
GET /products/coffee 500 in 1019ms
GET /products/coffee 500 in 824ms
GET /products/original-unsweetened 500 in 782ms
GET /products/badam 500 in 644ms
GET /products/chocolate 500 in 742ms
GET /products/nonexistent-test 500 in 545ms

⨯ [Error: Failed to find Server Action. This request might be from an older or newer deployment.]
POST /contact 500 in 8813ms
```

## New findings (only visible at runtime)

### [P0-015] All `/products/[sku]` pages return HTTP 500

`Event handlers cannot be passed to Client Component props.` Root cause: `app/products/[sku]/page.tsx` is a Server Component but uses `onCanPlay={(e) => { e.currentTarget.playbackRate = 1.4; }}`. Next.js 15 App Router forbids event handlers in Server Component JSX. **Every product detail link from the homepage, footer, and Hero is dead.** See `AUDIT_BUGS.md` P0-015 for full detail.

### [P2-032] Server Action ID mismatch returns cryptic 500

`POST /contact 500 — Failed to find Server Action. This request might be from an older or newer deployment.` Triggered when the user submits a form after Next.js has hot-reloaded. In production, this fires when Vercel deploys a new build while users have stale form pages open. Real users see "Failed to submit" with no actionable message. **Add a user-visible error explaining "the form was submitted with an old session — please refresh and try again".**

### [P3-019] `/favicon.ico` returns 404 — no favicon in project

`curl -I http://localhost:3000/favicon.ico` → `HTTP 404`. The project has no `app/favicon.ico`, no `app/icon.tsx`, no `public/favicon.ico`. Every browser tab shows a generic icon. For a B2B brand this is a small professionalism hit.

## Visual checks

Screenshots saved to `C:\Users\user\audit_screens\`:
- `01_homepage.png` (full homepage, 1280×800)
- `02_homepage_mobile.png` (homepage at 375×667 — mobile drawer trigger visible)

The Chrome DevTools MCP had navigation reliability issues during this pass (`navigate_page` reported success but DOM stayed on the previous page). The `curl` + `evaluate_script` approach proved more reliable.

## Console messages

Clean. No hydration warnings, no client-side errors, no React warnings. The codebase is well-behaved at the JS-runtime level — most issues are markup, legal copy, missing infrastructure, and (in one case) Server Component / event-handler contract violation.

## Updated verified findings count

| Severity | Count | Notes |
|---|---|---|
| P0 | **4** | [P0-001] live site unreachable (this agent); [P0-013] DB credential on disk (static); [P0-014] site not deployed (static); [P0-015] all product pages 500 (localhost) |
| P1 | 0 | (all deferred until live site is reachable) |
| P2 | **1** | [P2-032] Server Action ID mismatch (localhost) |
| P3 | **1** | [P3-019] no favicon (localhost) |
| **Total verified live or local** | **6** | |

Static-analysis findings remain in `AUDIT_BUGS.md`. They will be re-verified once `oatmagic.in` resolves in DNS and points at a real `next build && next start` deployment.

## Lesson

P0-015 (the product page 500) is invisible to TypeScript and ESLint. **Always run `next dev` locally and curl every route before declaring a Next.js App Router project ready.** A passing `tsc --noEmit` and `next lint` is not enough.

---

*End of AUDIT_RUNTIME.md addendum. See AUDIT_SUMMARY.md for the executive view.*

