"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { whatsappUrl, DEFAULT_WHATSAPP_PHONE } from "@/lib/whatsapp";
import { HeroBackground } from "./hero-background";

/**
 * Hero — Round 2.x.
 *
 * Layout (do not change foreground structure):
 *  Layer 0  — ambient wash + aurora (HeroBackground)
 *  Layer 0  — single oversized "OatMagic" marquee (hero-bg-marquee, infinite CSS scroll)
 *  Layer 10 — foreground content (z-10 sits above both background layers)
 *
 * The marquee replaces the previous scroll-driven wordmark watermark.
 *  - Pure CSS keyframe (`hero-bg-marquee-scroll`, 60s linear infinite)
 *  - translate3d only; no JS, no scroll listener
 *  - pointer-events: none, aria-hidden
 *  - Reduced motion: animation disabled, layer holds in place
 */
export function Hero() {
  const waLink = whatsappUrl(
    DEFAULT_WHATSAPP_PHONE,
    "Hi OatMagic team — I'd like to discuss a bulk oat-milk enquiry."
  );

  // Liquid-distortion driver for the floating brand element.
  // Tracks scroll velocity and feeds it into the SVG feDisplacementMap's
  // `scale` attribute. Slow scroll = subtle ripple. Fast scroll = dramatic
  // distortion that settles back to clean. Respects reduced-motion.
  const feDisplacementRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const lastScrollYRef = useRef(0);
  const lastScrollTimeRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!motionOk) return;

    let currentScale = 0;
    let targetScale = 0;

    const onScroll = () => {
      const now = performance.now();
      const dt = now - lastScrollTimeRef.current;
      const dy = Math.abs(window.scrollY - lastScrollYRef.current);
      const velocity = dt > 0 ? dy / dt : 0; // px / ms
      // Map velocity (px/ms) to displacement scale (0-22)
      targetScale = Math.min(velocity * 1.6, 22);
      lastScrollYRef.current = window.scrollY;
      lastScrollTimeRef.current = now;
    };

    const tick = () => {
      // Critically-damped lerp toward target
      currentScale += (targetScale - currentScale) * 0.18;
      // Natural decay so distortion settles to clean after scrolling stops
      targetScale *= 0.93;
      if (feDisplacementRef.current) {
        feDisplacementRef.current.setAttribute("scale", currentScale.toFixed(2));
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      aria-labelledby="hero-headline"
      className="relative flex min-h-[100vh] flex-col overflow-hidden border-b border-[var(--color-ink-300)]/60 bg-[var(--color-oat-tan)] pt-28 lg:pt-32"
    >
      <HeroBackground />

      {/* Single oversized OATMAGIC background typography — infinite, scroll-independent */}
      <div className="hero-bg-marquee" aria-hidden>
        <div className="hero-bg-marquee-track">
          <span className="hero-bg-marquee-type">OatMagic</span>
          <span className="hero-bg-marquee-type" aria-hidden>
            OatMagic
          </span>
        </div>
      </div>

      {/* SVG filter definition for the liquid-distortion effect on the floating
          brand element. feTurbulence generates noise; feDisplacementMap warps
          the text using that noise. The `scale` attribute is driven by the
          scroll-velocity effect above. Hidden, pointer-events: none, aria-hidden. */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
        width="0"
        height="0"
      >
        <defs>
          <filter id="liquid-distort" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.04"
              numOctaves="2"
              seed="3"
              result="noise"
            />
            <feDisplacementMap
              ref={feDisplacementRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Mobile-only: floating "OatMagic" wordmark in the empty space between
          the nav pill and the centered hero copy. SVG liquid-distortion filter
          (see above) responds to scroll velocity — slow scroll = subtle ripple,
          fast scroll = dramatic distortion that settles back to clean.
          Hidden on desktop where the hero already has plenty of type. */}
      <div
        aria-hidden="true"
        className="floating-brand pointer-events-none absolute left-1/2 top-24 z-[5] -translate-x-1/2 select-none text-center lg:hidden"
      >
        <span className="wordmark block text-3xl font-medium tracking-tight text-[var(--color-ink-900)] sm:text-4xl">
          OatMagic<span className="accent">.</span>
        </span>
        <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-500)]">
          est. bangalore · since 2025
        </span>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-6 pt-12 lg:px-12 lg:pt-20">
        {/* Eyebrow — full brand line (D2: brand-led nav answer) */}
        <div className="reveal reveal-2 mt-8 flex flex-col gap-3">
          <p className="text-[15px] leading-relaxed text-[var(--color-ink-700)] lg:text-base">
            <span className="wordmark text-[var(--color-ink-900)]" style={{ fontSize: "1.0625rem" }}>
              OatMagic<span className="accent">.</span>
            </span>{" "}
            Bulk oat milk for{" "}
            <span className="font-medium text-[var(--color-ink-900)]">HoReCa</span>,{" "}
            <span className="font-medium text-[var(--color-ink-900)]">retail</span>, and{" "}
            <span className="font-medium text-[var(--color-ink-900)]">private label</span>{" "}
            across India.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="placeholder-pill">
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-ink-500)]"
              />
              Bangalore
            </span>
            <span className="placeholder-pill">4 flavors · glass bottles</span>
            <span className="text-xs text-[var(--color-ink-500)] font-medium ml-1">
              Return your bottles. Complete the cycle.
            </span>
          </div>
        </div>

        {/* H1 — per-line reveal on load (no constant float) */}
        <h1
          id="hero-headline"
          className="mt-10 text-[var(--color-ink-900)]"
          style={{
            lineHeight: 0.92,
            letterSpacing: "-0.045em",
            fontWeight: 500,
          }}
        >
          <span
            className="hero-line hero-line-1 block"
            style={{ fontSize: "clamp(4rem, 2rem + 11vw, 11rem)" }}
          >
            Oat milk
          </span>
          <span
            className="hero-line hero-line-2 block"
            style={{ fontSize: "clamp(4rem, 2rem + 11vw, 11rem)" }}
          >
            built for{" "}
            <span className="hero-magic">
              <span className="serif-italic">magic</span>
              <span className="accent">.</span>
            </span>
          </span>
        </h1>

        {/* Care line — one-line, premium, marketing-flavored without the spec-sheet clutter */}
        <p className="reveal reveal-5 mt-10 max-w-[52ch] text-[15px] leading-relaxed text-[var(--color-ink-700)] lg:text-base">
          Real oats. Real care.{" "}
          <span className="font-medium text-[var(--color-ink-900)]">
            A cleaner cup for the baristas who pour it
          </span>{" "}
          — and the guests who taste it.
        </p>

        {/* CTA — single primary (formats & MOQ moved to /bulk) */}
        <div className="reveal reveal-5 mt-12 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="xl">
            <Link href="/quote">
              Request a quote
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>

        <div className="reveal reveal-6 mt-14 flex items-center gap-3 text-sm text-[var(--color-ink-700)]">
          <span
            aria-hidden
            className="inline-flex h-2 w-2 rounded-full bg-[var(--color-success)]"
          />
          Sales replies in &lt; 1 business day
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline font-medium text-[var(--color-ink-900)]"
          >
            or message us on WhatsApp →
          </a>
        </div>
      </div>

      {/* Scroll-cue (static, no pulse) */}
      <div className="reveal reveal-7 relative z-10 mt-16 flex flex-col items-center gap-2 pb-10 lg:mt-20">
        <span className="eyebrow text-[var(--color-ink-500)]">Scroll</span>
        <span className="inline-flex h-7 w-[1px] bg-[var(--color-ink-700)]" />
        <ChevronDown
          aria-hidden
          className="h-3.5 w-3.5 text-[var(--color-ink-500)]"
          strokeWidth={1.5}
        />
      </div>
    </section>
  );
}
