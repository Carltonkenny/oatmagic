# OatMagic — Interaction & Motion / 2026 Trends

> Phase 1 research deliverable. Motion direction for the OatMagic marketing site (future stack: Next.js + Motion + Lenis). No code in this file — pattern specs are design intent for Phase 2 build hand-off.

---

## 1. The role of motion on this site

**Principle**: *Motion must communicate hierarchy or meaning. It must not exist to demonstrate cleverness.*

For a B2B brand whose buyers scan for credibility, **a single bad animation is a trust hit**. Procurement officers won't articulate this — they'll just leave slightly faster. So every motion proposal must justify itself twice: once functionally, once aesthetically.

Three corollaries:
1. **No motion on the critical reading path.** Hero copy, spec sheet, MOQ, sample CTA — read, not experienced. Motion may *introduce* them. Once introduced, they sit still.
2. **Motion earns its place when it removes friction or uncertainty.** A scroll-driven sequence that lets the buyer "see" the supply chain = narration. A tilt-effect on a product card = decoration. We choose narration.
3. **Silent competence is the brand.** Linear, Stripe, Apple set this expectation. We aim for Stripe's calm with a slightly more editorial cadence.

This is a "motion when earned" position, not a no-motion manifesto.

---

## 2. Catalog of 2026 motion patterns

For each: description, why trending, our verdict (**Essential / Recommended / Optional / Avoid**), perf/a11y cost.

### 2.1 Scroll-driven hero reveal
Composite resolves over short scroll — copy fades, image rotates from 3° tilt, stat tile materializes. *Trending since 2023; Linear, Vercel, Stripe use variants.* **Verdict: Recommended (homepage only).** *Perf*: GPU transforms, 60fps on mid-laptop. *A11y*: must respect reduced-motion.

### 2.2 Sticky section transition
Section pins via ScrollTrigger / `position: sticky`, takes viewport for 2-4 vh while content progresses through stages. *Trending*: lets brand own narrative density without long pages. **Verdict: Recommended (supply-chain story).** *Perf*: pinning is free; interior paint cost depends on content. *A11y*: full RM fallback to normal vertical scroll.

### 2.3 Marquee / auto-ticker
Auto-scrolling logos, quotes, product names. *Trending*: easy credibility band. **Verdict: Recommended with strict controls** (pause on hover/focus; reduced-motion). *Perf*: cheap CSS-only; static row fallback. *A11y*: aria-hidden if non-essential.

### 2.4 Hover-tilt card
Product card tilts 3-6° in 3D on cursor proximity. *Trending*: physical-product brands. **Verdict: Avoid.** *Perf*: layout-thrash risk with shadow re-renders. *A11y*: missing RM handler usually → worse than perceived value.

### 2.5 Magnetic cursor / button
Cursor or button sticks to nearby elements. *Trending*: agency portfolio pattern. **Verdict: Avoid at v1.** *Perf*: continuous JS listener; mobile meaningless. *A11y*: antagonistic for keyboard / touch.

### 2.6 Page transitions
Cross-fade / morph between routes. *Trending*: Netflix/Disney+. **Verdict: Recommended (via View Transitions API).** *Perf*: native Chrome, polyfill if stats warrant. *A11y*: must be additive — never block content reveal.

### 2.7 View Transitions API (cross-document)
Native cross-page transitions for routes, including shared-element morphs. *Trending*: Chrome stable since 111; Safari/Firefox catching up 2025-26. **Verdict: Recommended at v1 with progressive enhancement.** *Perf*: GPU-driven, native. *A11y*: gated by reduced-motion automatically; **must explicitly opt out** in code.

### 2.8 Animated counters
Numbers tween 0 → target on scroll into view. *Trending*: makes stat tiles feel verified. **Verdict: Essential.** *Perf*: single rAF per counter. *A11y*: counter reveals as final number text; no flicker.

### 2.9 Accordion with measured motion
Opens to measured height (`auto` animatable via `interpolate-size: allow-keywords`). *Trending*: solves 20-year CSS limitation. **Verdict: Recommended.** *Perf*: free in Chromium; needs fallback for older Safari. *A11y*: keyboard/SR semantics unchanged.

### 2.10 Scroll-linked progress meter
"Where am I in this section" bar. *Trending*: data-dense editorial. **Verdict: Optional** (spec sheet download flow). *Perf*: cheap CSS. *A11y*: doubles as focus indicator if styled.

### 2.11 Cinematic portrait scroll (Apple pattern)
Full-bleed product rotates through 8 frames as user scrolls. *Trending*: AirPods/iPhone normalized it. **Verdict: Avoid hero; Recommended for one secondary page** (e.g., format comparison). *Perf*: large asset preloading + eager loading strategy. *A11y*: must allow linear scroll on RM.

### 2.12 Hero WebGL / Three.js
3D scene in hero — liquid surface / abstract gradient. *Trending*: easy with R3F. **Verdict: Avoid at v1.** *Perf*: heavy on mobile + sub-$500 laptops. *A11y*: no non-destructive RM path.

### 2.13 Scroll-snap sections
Sections snap to viewport on scroll. *Trending*: easy full-screen narratives. **Verdict: Avoid.** *Perf*: fine. *A11y*: loses scroll autonomy; disliked by buyers.

### 2.14 Text reveal on scroll (split / word-by-word)
Each word fades as it crosses viewport. *Trending*: editorial "premium" treatment. **Verdict: Recommended with restraint** (once per page for a hero quote max). *Perf*: cheap. *A11y*: text present and readable immediately; motion decorative.

### 2.15 Sticky CTA reveal
Bottom-anchored CTA appears after in-content CTA exits viewport. *Trending*: increases conversion on long pages. **Verdict: Recommended.** *Perf*: minimal. *A11y*: polite announce; no focus trap.

### 2.16 Image blur-up reveal
Low-res blur fades to real image on load. *Trending*: solves perceived LCP. **Verdict: Recommended (hero only).** *Perf*: depends on placeholder strategy; usually free.

### 2.17 Loading skeleton
Component-level placeholder. *Trending*: low-stakes, high-trust. **Verdict: Essential** for catalog + sample-form drawer. *Perf*: cheap. *A11y*: polite announce.

### 2.18 Hover preview pop
Small preview popup on hover (spec sheet over product card). *Trending*: Figma/Notion-style UI creeping onto marketing. **Verdict: Optional for power-user surfaces.** *Perf*: fine. *A11y*: pair hover with click/focus trigger.

### 2.19 Skew / tilt on scroll
Whole-image skew as user scrolls. *Trending*: subtle editorial. **Verdict: Avoid.** *Perf*: cheap. *A11y*: per WCAG 2.3.3 — non-essential motion that simulates parallax is the example *named* in the standard as a "disable."

### 2.20 Marquee reverse-on-catch-up
Logo strip reverses direction when tail catches up. *Verdict: Avoid** (introduces perceived instability; logos should feel confident).

### 2.21 Live-region social-proof ticker
"12 procurement managers viewed the spec sheet this hour." *Trending*: growth-hacky. **Verdict: Avoid** for OatMagic's brand register — undermines the calm positioning.

### 2.22 Tilted category cards
Category card rotates 4° on hover. **Verdict: Avoid** unless a *compelling* product-dimensionality reason exists (it doesn't for B2B formats).

### 2.23 Form-driven 3D preview
Sample form drives a tanker 3D rotation on the right. **Verdict: Avoid v1; revisit v2.** *Perf / a11y / dev cost* same as 2.12, plus it gates form on visual flair.

### 2.24 Cursor-conditioned gradients
Radial gradient follows cursor over hero. *Trending*: low-cost "fancy" feel. **Verdict: Optional in hero only** if performant. *Perf*: GPU-cheap as CSS var update. *A11y*: don't rely on cursor — touch exists.

### 2.25 Reduced-motion-only storytelling
Intentional conservative fades/short intrinsic transitions honoring vestibular disorders. *Not a trend — this is our default.* **Verdict: This is our posture**, not a pattern. *Perf*: cheapest. *A11y*: required.

---

## 3. Per-pattern classification & design specs

For each Approved pattern: spec for the build hand-off.

### 3.1 Scroll-driven hero reveal
- **Trigger**: `DOMContentLoaded` (after fonts ready) + scroll progress.
- **Duration**: 900ms initial reveal; 600ms scroll sub-stages.
- **Easing**: `cubic-bezier(0.22, 1, 0.36, 1)` ("ease-out-quart") — fast start, slow settle reads confident. Avoid linear.
- **RM fallback**: hero at final state on load; no scroll motion; full-page scroll remains.
- **Perf budget**: 1.5ms average per frame on Lighthouse mobile 6× CPU throttle. Transform/opacity only.

### 3.2 Sticky section transition
- **Trigger**: section enters viewport; pinned until exit.
- **Duration**: each stage = 1.0× viewport pinned; between-stage transitions 400ms.
- **Easing**: `cubic-bezier(0.65, 0, 0.35, 1)` ("ease-in-out-cubic") — symmetric, feels held not slid.
- **RM fallback**: stacked vertically; user scrolls normally.
- **Perf**: pinning free; interior transitions transform-only. ≤ 1ms paint per frame.

### 3.3 Marquee / auto-ticker strip
- **Trigger**: viewport entry; pause on hover, focus-within, or RM.
- **Duration**: continuous linear scroll; ~40 px/sec base (slow enough to read).
- **Easing**: linear (constant spacing).
- **RM fallback**: static row, logos L-R, no animation. Overflow rows: `overflow-x: auto` + arrow buttons for keyboard.
- **Perf**: GPU transform; negligible.
- **A11y**: `aria-hidden="true"` on moving row.

### 3.4 View Transitions API (cross-document)
- **Trigger**: route change.
- **Duration**: 250ms cross-fade; no shared-element morphs at v1 (complexity vs mixed-aspect content).
- **Easing**: default (ease).
- **RM fallback**: instantaneous.
- **Perf**: native GPU.
- **A11y**: opt out entirely if RM; verify by code.

### 3.5 Animated counter
- **Trigger**: tile enters viewport (IntersectionObserver at 30%).
- **Duration**: 1200ms total, ease-out.
- **Easing**: `cubic-bezier(0.22, 1, 0.36, 1)`.
- **RM fallback**: final value rendered no tween.
- **Perf**: 1 rAF per counter, ≤ 0.2ms per frame.
- **A11y**: `aria-label` carries final number; live-updating span `aria-hidden="true"`; SR receives final value once.

### 3.6 Accordion with measured motion
- **Trigger**: click / Enter / Space on header.
- **Duration**: `interpolate-size: allow-keywords` + `transition: height 250ms ease-out`. Fallback for older browsers: explicit `max-height` keyframes or grid-template-rows.
- **RM fallback**: instant open/close.
- **Perf**: 1ms paint/frame; free in modern.
- **A11y**: `aria-expanded` toggles; panel focus naturally; no trap.

### 3.7 Scroll-linked progress meter
- **Trigger**: section enters viewport.
- **Duration**: continuous mapping to scroll progress.
- **Easing**: linear (scroll = progress).
- **RM fallback**: hidden.
- **Perf**: 0.1ms/frame (transform on 4px div).
- **A11y**: doubles as `outline` alternative for focused section.

### 3.8 Text reveal (1/page max)
- **Trigger**: section enters viewport at 40% visibility.
- **Duration**: 500ms stagger of 8-14 words.
- **Easing**: `cubic-bezier(0.22, 1, 0.36, 1)`.
- **RM fallback**: text in final state immediately.
- **Perf**: opacity + small translateY; trivial.
- **A11y**: text in DOM readable in final position before animation.

### 3.9 Sticky CTA reveal
- **Trigger**: in-content CTA exits viewport (top edge passes above).
- **Duration**: 200ms slide-up + fade.
- **Easing**: `cubic-bezier(0.22, 1, 0.36, 1)`.
- **RM fallback**: always visible, no slide.
- **Perf**: transform-only, free.
- **A11y**: live-region announces appearance once; CTA tab-accessible throughout (no auto-focus).

### 3.10 Image blur-up
- **Trigger**: image `load`; placeholder already painted (16×9 low-res blur).
- **Duration**: 350ms.
- **Easing**: `cubic-bezier(0.22, 1, 0.36, 1)`.
- **RM fallback**: cross-fade only, no scale.
- **Perf**: blur pre-rendered; tween is opacity + small scale on placeholder.
- **A11y**: alt on image as poster; placeholder decorative.

### 3.11 Loading skeleton
- **Trigger**: network request pending.
- **Duration**: indeterminate; resolves on data arrival.
- **Easing**: shimmer 1.4s linear infinite.
- **RM fallback**: shimmer paused; static grey.
- **Perf**: SVG/CSS-only; < 0.5ms/frame.
- **A11y**: `role="status"`, `aria-live="polite"`.

### 3.12 Cursor-conditioned gradients (hero only, optional)
- **Trigger**: mousemove (desktop only; `pointer: fine`).
- **Duration**: 220ms lerp to target.
- **Easing**: linear lerp with damping 0.15.
- **RM fallback**: hidden / off.
- **Perf**: 1 CSS var update/frame; trivial.
- **A11y**: pure decoration.

---

## 4. Reduced-motion policy (mandatory)

WCAG 2.1 / 2.2 SC 2.3.3 (AAA). Operational rules.

### Behavioral changes with `prefers-reduced-motion: reduce`

| Category | With motion | With reduced motion |
|---|---|---|
| Cinematic hero | Full sequence | Static at final state |
| Sticky pinned section | Pinned, staged | Linear vertical scroll |
| Parallax of any kind | Transforms with scroll | None |
| Hover-tilt cards | 3D rotation | Static hover (color only) |
| Marquee | Auto-scroll | Static row + arrow buttons |
| Text reveal (split) | Per-word stagger | Final state immediately |
| Animated counters | Tween from 0 | Final value rendered |
| Image blur-up | Blur placeholder + scale-to-sharp | Cross-fade only |
| Cursor-conditioned gradients | Follows cursor | Hidden |
| View Transitions API | Cross-fade routes | Instantaneous |
| Skeleton shimmer | Animated | Static grey |
| Sticky CTA reveal | Slide + fade | Always visible from load |
| Audio (if any) | TBD | Never auto-play |

### Open vs subtle
- **Open**: scroll-driven sequences that teach (e.g., supply chain). RM user sees equivalent stacked static blocks.
- **Subtle**: button color transitions, focus-ring animation. RM user sees end state (color/ring present), transition instantaneous.

**Principle**: information content is preserved for all users; the way it arrives differs.

### Accessibility impact

WCAG 2.3.3 addresses vestibular disorders (inner-ear), ranging from disorientation to nausea. The AAA criterion is conservative by design. We implement as if required. We also verify against actual users if brand team can arrange a 1-on-1 pre-launch (`NEEDS BRAND TEAM INPUT`).

**Focus management**: any animated element that gains focus must not move underneath the user's keyboard cursor.

---

## 5. Performance-conscious animation

### CSS-only vs JS — division of labor

| Animation | Mechanism | Reason |
|---|---|---|
| Color / opacity / small transforms | **CSS only** | Most efficient; prerendering-safe |
| Keyframed reveals (one-shot) | **CSS only** | Zero JS runtime |
| Scroll-linked progress | **CSS `animation-timeline: scroll()`** where supported; JS shim otherwise | Native in 2026 Chromium |
| View Transitions | **Native CSS** | Browser handles heavy lifting |
| Spring-based hover states | **Motion** (Framer Motion) | Spring physics hard in pure CSS |
| Complex scroll choreography | **GSAP ScrollTrigger** | Best timeline editor; min bundle |
| Smooth-scroll baseline | **Lenis** | Pure smooth-scroll, decoupled |

### GPU-accelerated only

Animate only `transform`, `opacity`, `filter` (`blur()` / `brightness()` only — not arbitrary filters). **Never animate `width`, `height`, `top`, `left`, `margin`, `padding`** — anything triggering layout. Use `translate3d` or `will-change: transform` to keep elements on their own layer.

### Avoiding layout thrash

- Read layout, write layout, in same frame, **once per frame**. rAF batching standard; codepath should not require >1 read+write per handler per frame.
- No `scroll` event heavy work — `animation-timeline: scroll()` or rAF-throttled listeners.
- No `IntersectionObserver` chains that re-trigger themselves.

### View Transitions API recommendation

**Adopt at v1, progressive enhancement.** Reasoning:
- Chrome 111+ ships cross-document variant, stable.
- Safari TP + Firefox behind flag (2026 target).
- Falls back to instantaneous navigation cleanly.
- Next.js App Router wrapper handles most wiring.
- **Set up so reduced-motion users skip the transition.**

### Web Animations API vs CSS

- **CSS transitions** for one-shot state changes (hover, focus, click).
- **WAAPI** for browser-native orchestration when GSAP/Motion is overkill (multi-stage reveal without scroll choreography).
- **CSS animations** (`@keyframes`) for intrinsic, repeating, or scroll-timeline-driven motion.

### Stack — Motion + Lenis + GSAP ScrollTrigger

**Recommendation: Motion (primary) + Lenis (smooth scroll) + GSAP ScrollTrigger (complex timelines only).**

Reasoning:
- **Motion** is built for React/Next.js, leaner than GSAP for non-timeline work, increasingly inheriting native browser APIs (ScrollTimeline). Maps to App Router mental model.
- **Lenis** is the de-facto smooth-scroll library in 2026. Decoupled from the animation runtime so removing/swapping is straightforward.
- **GSAP ScrollTrigger** is the only mature orchestrator for *multi-stage scroll-driven narratives* (pinning + scrubbing across sub-states). Commercial license is high; engineering cost of replacement is higher. Use surgically.
- **Not** three.js at v1 (see §8).
- **Not** anime.js — Motion supersedes for React.

**Bundle**: Motion + Lenis lazy chunk; GSAP ScrollTrigger lazy-loaded only on routes needing it (e.g., `/about/supply-chain`). Homepage JS budget ≤ 80KB gzipped (excl. framework); Motion ≤ 25KB; Lenis ≤ 4KB; deferred to first idle.

---

## 6. Hover, focus, and active states

### Token-based interactive system

| State | Token | Behavior |
|---|---|---|
| Resting | `action.<role>.bg` default | Default color, default border |
| Hover | `action.<role>.hover.bg` | Up to 1.5× brightness shift |
| Focus | `focus.ring` | Always-visible 2px ring at 2px offset, color = token |
| Active / pressed | `action.<role>.active.bg` | 0.98 scale + slight darker bg |
| Disabled | `action.<role>.disabled.bg` | 50% opacity + cursor not-allowed |

### Focus state (WCAG 2.4.7)
- **Always visible.** No `outline: none` without a custom replacement at 3:1 contrast against adjacent background.
- **Not just a color change.** Focus has shape difference (ring, scale, border) — legible to color-vision differences.
- **Continuous on motion.** Element moves, focus moves with it. Don't break RM focus.
- **Keyboard parity with cursor.** Every hover state has focus/active analog. No hover-only reveals.

### Touch vs cursor
- Touch has no hover. Components must not depend on hover for essential information.
- `:hover` and `:focus-visible` share styles; `:active` respects touch. Hover-only behavior gated on `@media (hover: hover)`.

---

## 7. Page transitions

### Recommendation

**View Transitions API as default route-change mechanism with no-op fallback.**

### Behavior

- Routes cross-fade at 250ms when VT available.
- RM users: instantaneous.
- Persistent layout element (top bar) stays across transitions in v1; no shared-element morphs at v1.
- Next.js App Router's VT wrapper handles wiring; brand team provides `view-transition-name` only if added later.

### Why not a custom page transition library

Native, GPU-driven, gets better over time. RM semantics first-class. Custom libraries leak state and re-introduce layout thrash at route change. Native API is built into the renderer's snapshot model.

---

## 8. Interactive product experience

### Hover-zoom on product photos

**No.** Product cards display formats (tanker, IBC, bag-in-box, drum) — inherently not "zoom-worthy." Trust-builder is the spec, not a closer view. Click-to-zoom modal if zoom is needed.

### Tilt on hover

**No.** Same as §2.4.

### Scroll-triggered mini-experiences

**Yes, but only on two templates**:
1. `/about/supply-chain` — documentary story page, pinned sections.
2. `/products/[format]` — per-format page with one stagy moment (format rotates into view on scroll).

Nothing else gets a "mini-experience." We keep experience density at the level buyers actually want.

### WebGL / 3D

**No at v1.** Argument from three angles:
1. **Performance**: 3D scene costs 5-15ms/frame on a mid-laptop. Buyers are not all on MacBook Pros — many are on locked-down corporate hardware.
2. **Battery**: a literal battery tax on the buyer's laptop in a sales conversation.
3. **Trust signal inversion**: B2B buyers seeing WebGL on an ingredient company's site read it as "trying too hard, hiding something." We don't want that inference.

v2 may add a **lightweight 3D moment** — e.g., quiet 360° rotation of a tanker build, loaded on click — as an interactive control, not autoplay.

---

## 9. Decision log (8 decisions)

### M1 — Animation library
- **Decision**: Motion primary, GSAP ScrollTrigger for one timeline, Lenis for smooth scroll.
- **Recommendation**: Three libraries, role-separated.
- **Evidence**: Motion maps cleanly to React/Next.js; GSAP owns complex scroll choreography; Lenis is the best smooth-scroll library and decoupled. Together they cover without overlap.
- **Alternative**: GSAP-only (heavier per-route; high commercial license). Motion-only with native timeline (insufficient for 4-stage pinned story).
- **Rejected**: One library doing all is heavier than three doing one job each; one library covering most isn't enough.

### M2 — View Transitions API at v1?
- **Decision**: Yes, default route-change with graceful fallback.
- **Recommendation**: Adopt.
- **Evidence**: Chrome stable since 111; Safari/Firefox close behind. Native GPU + first-class RM semantics better than any custom library.
- **Alternative**: Custom fade transitions on route change.
- **Rejected**: Reinventing what the platform gives us; harder to keep RM correct.

### M3 — Custom cursor at v1?
- **Decision**: No.
- **Recommendation**: System cursor at v1.
- **Evidence**: Custom cursors break trust for procurement-grade sites; unfriendly to keyboard/touch. Trend cooled in 2025-26 even in agency work.
- **Alternative**: Subtle cursor-conditioned gradient over hero (allowed; not a custom cursor).
- **Rejected**: Custom cursor is higher cost with lower ROI for B2B.

### M4 — 3D at v1?
- **Decision**: No.
- **Recommendation**: WebGL/Three.js not adopted at v1; revisit v2 with specific use case.
- **Evidence**: Performance, battery, and trust-signal-inversion arguments all push back. Premium feel from typography + motion discipline alone.
- **Alternative**: Single Three.js scene in hero (40KB budget).
- **Rejected**: Buyer on battery-constrained device in a sales conversation is a real buyer; we don't fail them. v2 only if we have one specific concept (a 360° tanker view buyers actually use).

### M5 — Marquee / ticker at v1?
- **Decision**: Yes — press-logo strip and possibly certification strip.
- **Recommendation**: Adopt with strict controls (paused on hover/focus/RM).
- **Evidence**: Logo strips are conventional credibility signals; auto-scroll cheap; controls keep us accessible.
- **Alternative**: Static row with arrow buttons.
- **Rejected**: Static is fine as fallback but a slow auto-scroll reads as "enough logos to fill a strip," itself credibility.

### M6 — Magnetic buttons at v1?
- **Decision**: No.
- **Recommendation**: Standard hover/focus/active only.
- **Evidence**: Magnetic effects break keyboard/focus parity; 2024 agency-portfolio pattern that hasn't aged into B2B.
- **Alternative**: Very subtle magnetic (≤ 4px shift) on primary CTA only.
- **Rejected**: Even subtle magnets underdeliver vs cognitive cost of explaining them to a keyboard user.

### M7 — Smooth scroll / Lenis adoption?
- **Decision**: Yes.
- **Recommendation**: Lenis as scroll baseline; opt-out for users who explicitly disable.
- **Evidence**: Smooth scroll is table stakes for "premium feel" in 2026 (Linear, Vercel, Stripe). Decoupling from animation runtime (not getting it as GSAP plugin) means we can swap or remove without re-architecting.
- **Alternative**: Native `scroll-behavior: smooth`.
- **Rejected**: Native isn't configurable enough; we want clean disable on RM + tunable duration/easing.

### M8 — Hover-zoom on product images?
- **Decision**: No.
- **Recommendation**: No hover-zoom at v1. Click-to-zoom modal if zoom is needed.
- **Evidence**: B2B product photos carry spec, not delight. Buyers don't browse oat-milk formats like retail fashion. Click-to-zoom or spec-zoom (side panel with detail images) when needed.
- **Alternative**: Subtle zoom-on-hover (1.05× scale).
- **Rejected**: Done to death in e-commerce; dates the brand and signals generic e-commerce stack, not a serious B2B supplier.

---

## 10. Open questions for the brand team

1. Is the supply-chain story page (`/about/supply-chain`) in v1? It's the page that justifies a pinned-scroll. (`NEEDS BRAND TEAM INPUT`)
2. Is a single 3D moment (e.g., tanker 360°) desired in v2, or imagery-only forever? (`NEEDS BRAND TEAM INPUT`)
3. Regions in scope that need RTL support? Changes Motion+ScrollTrigger configuration. (`NEEDS BRAND TEAM INPUT`)
4. Verification plan for reduced-motion — access to vestibular-disorder-affected testers before launch? (`NEEDS BRAND TEAM INPUT`)
5. Real animation telemetry (FID, INP, CLS) from real corporate devices pre-launch? (`NEEDS BRAND TEAM INPUT`)
