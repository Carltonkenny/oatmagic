"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

const VIDEO_SRC = "/videos/original-unsweetened.mp4";
const POSTER = "/images/products/original-unsweetened-1.webp";
const PARALLAX_MAX_PX = 10;
const LERP = 0.08;
const KEN_BURNS_PERIOD_S = 24;

/**
 * BottleMotion — full-bleed cinematic section on the homepage.
 *
 * Behaviour:
 *  - Video autoplays muted + looped. Just a video, nothing fancy.
 *  - Mouse parallax on the video wrap, ±10 px, smoothed lerp.
 *  - Slow Ken Burns scale (1.04 ↔ 1.06) on a 24 s sine wave.
 *  - If the user has prefers-reduced-motion enabled, all motion is
 *    disabled and only the static poster is shown.
 */
export function BottleMotion() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);

  const [reducedMotion, setReducedMotion] = useState(false);

  // Reduced-motion check
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Mouse parallax + Ken Burns — decorative, continuous
  useEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    const wrap = videoWrapRef.current;
    if (!section || !wrap) return;

    let raf = 0;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      target.x = -nx * 2 * PARALLAX_MAX_PX;
      target.y = -ny * 2 * PARALLAX_MAX_PX;
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
    };
    const tick = () => {
      current.x += (target.x - current.x) * LERP;
      current.y += (target.y - current.y) * LERP;
      const t = performance.now() / 1000;
      const breathe = 0.01 * Math.sin((t * 2 * Math.PI) / KEN_BURNS_PERIOD_S);
      const scale = 1.05 + breathe;
      wrap.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      raf = requestAnimationFrame(tick);
    };
    section.addEventListener("mousemove", onMove);
    section.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      section.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="bottle-motion-headline"
      className="relative overflow-hidden bg-[var(--color-ink-900)] text-[var(--color-oat-tan)]"
    >
      {/* Video layer with parallax + Ken Burns */}
      <div
        ref={videoWrapRef}
        aria-hidden="true"
        className="absolute inset-0 will-change-transform"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={POSTER}
          className="h-full w-full object-cover"
        >
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>
      </div>

      {/* Gradient overlays — both are full-strength at lg+ (desktop centred-left card),
      and disabled on mobile (text sits at the bottom; the bottom-2/3 mobile gradient
      below provides all the readability the text needs). */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-transparent lg:from-[var(--color-ink-900)]/95 lg:via-[var(--color-ink-900)]/65 lg:to-[var(--color-ink-900)]/15" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-transparent lg:from-[var(--color-ink-900)]/35 lg:via-transparent lg:to-[var(--color-ink-900)]/45" />

      {/* Mobile-only: subtle bottom gradient for the lone CTA. Keeps the rest of
          the video unobscured so the bottle is the visual focal point. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[var(--color-ink-900)]/85 via-[var(--color-ink-900)]/30 to-transparent lg:hidden" />

      {/* Copy layer — desktop unchanged; mobile: only a single CTA at the bottom. */}
      <div className="relative mx-auto flex min-h-[80vh] max-w-[1440px] items-end px-6 pb-20 pt-6 lg:items-center lg:px-12 lg:py-28">
        {/* Mobile: just the CTA, video stays dominant */}
        <div className="lg:hidden">
          <Button asChild size="lg">
            <Link href="/quote">
              Request a quote
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>

        {/* Desktop: full storytelling card (unchanged) */}
        <div className="hidden lg:flex max-w-xl flex-col gap-6 rounded-2xl bg-[var(--color-ink-900)]/45 p-7 backdrop-blur-md sm:p-8 lg:p-10">
          <span className="eyebrow text-[var(--color-amber-warm)]/90">
            The bottle in motion
          </span>
          <h2
            id="bottle-motion-headline"
            className="section-headline text-[var(--color-oat-tan)]"
          >
            One site.
            <br />
            One line.
            <br />
            <span className="serif-italic">One bottle.</span>
          </h2>
          <p className="lead text-[var(--color-oat-tan)]/85">
            One Bangalore line. One decision-making chain. Every batch
            traceable from oat intake to the glass bottle you pour.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <Link href="/quote">
                Request a quote
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <span className="text-xs text-[var(--color-oat-tan)]/60">
              or message sales on WhatsApp
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}