"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

type Sku = {
  slug: string;
  name: string;
  family: string;
  format: string;
  blurb: string;
  photos: string[];
  featured?: boolean;
};

const SKUS: Sku[] = [
  {
    slug: "original-unsweetened",
    name: "Original (unsweetened)",
    family: "Original",
    format: "1 L glass · unsweetened",
    blurb:
      "Pure unsweetened oat milk. The cleanest base for baristas, purists, and HoReCa menus.",
    photos: [
      "/images/products/original-unsweetened-1.webp",
      "/images/products/original-unsweetened-2.webp"
    ],
  },
  {
    slug: "badam",
    name: "Badam",
    family: "Badam",
    format: "1 L glass · lightly sweetened",
    blurb:
      "Almond-forward oat milk with a creamy body. Built for cafés, premium retail, and gifting SKUs.",
    photos: [
      "/images/products/badam-1.webp",
      "/images/products/badam-2.webp"
    ],
  },
  {
    slug: "chocolate",
    name: "Chocolate",
    family: "Chocolate",
    format: "1 L glass · cocoa blend",
    blurb:
      "Real cocoa with oat-milk smoothness. A retail hero and a HoReCa dessert-pairing SKU.",
    photos: [
      "/images/products/chocolate-1.webp",
      "/images/products/chocolate-2.webp"
    ],
  },
  {
    slug: "coffee",
    name: "Coffee",
    family: "Coffee",
    format: "1 L glass · premium coffee blend",
    blurb:
      "Smooth oat milk infused with single-origin coffee. Robust, creamy, and ready to pour.",
    photos: [
      "/images/products/coffee-1.webp",
      "/images/products/coffee-2.webp"
    ],
  },
];

export function ProductRange() {
  return (
    <section
      aria-labelledby="range-headline"
      className="border-b border-[var(--color-ink-300)]/60 bg-[var(--color-ink-100)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-28 lg:px-12 lg:py-40">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">The range</span>
            <h2
              id="range-headline"
              className="section-headline mt-3 text-[var(--color-ink-900)]"
            >
              Four flavors.
              <br />
              One supplier.
            </h2>
            <p className="lead mt-4 max-w-[52ch] text-[var(--color-ink-700)]">
              Four hero SKUs at launch — one per flavor family. All packed in
              premium 1 L glass bottles with OatMagic stickers. Private-label
              artwork and custom branding options are available upon request.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-xs text-[var(--color-ink-500)]">
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-green-quiet)]"
              />
              Premium 1 L glass · OatMagic sticker
            </p>
          </div>
          <Button asChild variant="secondary">
            <Link href="/products">
              All SKUs
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>

        {/* 2 up 2 down grid layout */}
        <ul
          role="list"
          className="mt-12 grid gap-4 md:grid-cols-2"
        >
          {SKUS.map((sku, index) => (
            <li key={sku.slug}>
              <SkuCard sku={sku} motionIndex={index} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * Per-card motion profile — 4 distinct keyframes (kb-1 through kb-4),
 * each with a different direction, magnitude, duration, and start delay.
 * No two cards ever do the same thing at the same time. Durations 1.4-1.8s
 * (mobile users scroll fast; the motion must complete in the time the card
 * is in view). With `alternate` direction, the full visible cycle is 2.8-3.6s.
 * Durations are coprime (no common multiple under 6s) so the 4 cards
 * visibly never re-sync.
 */
const MOTION_PROFILES = [
  { keyframe: "kb-1", duration: "1.6s", delay: "0s" },
  { keyframe: "kb-2", duration: "1.4s", delay: "-0.4s" },
  { keyframe: "kb-3", duration: "1.8s", delay: "-0.9s" },
  { keyframe: "kb-4", duration: "1.5s", delay: "-0.2s" },
];

/**
 * SkuCard — dual-image hover-slide & continuous Ken Burns effect.
 * D2.1: removed MOQ + Lead time rows. Featured SKU gets a wider layout.
 * D3.0: per-card Ken Burns duration + start delay so the 4 images never sync.
 */
function SkuCard({
  sku,
  featured = false,
  motionIndex = 0,
}: {
  sku: Sku;
  featured?: boolean;
  motionIndex?: number;
}) {
  return (
    <Link
      href={`/products/${sku.slug}`}
      className={`edge-light group relative flex h-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-oat-tan)] transition-colors ${
        featured ? "md:flex-row" : "flex-col"
      }`}
    >
      {/* Photo stack (2 photos per flavor, CSS-driven slide reveal on hover) */}
      <div
        className={`relative overflow-hidden bg-[var(--color-ink-100)] w-full ${
          featured
            ? "aspect-[16/9] md:aspect-auto md:h-auto md:w-1/2"
            : "aspect-[4/5]"
        }`}
      >
        {/* Primary Photo: Ken Burns active (per-card duration + delay so the
            4 images never sync), slides left on hover (crossfades on mobile) */}
        <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-out-quart)] md:group-hover:-translate-x-full mobile-fade-1 mobile-slide-override-1">
          <Image
            src={sku.photos[0] || ""}
            alt={`${sku.name} primary product shot`}
            fill
            sizes={
              featured
                ? "(min-width: 768px) 50vw, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            }
            style={{
              animationDuration: MOTION_PROFILES[motionIndex % MOTION_PROFILES.length].duration,
              animationDelay: MOTION_PROFILES[motionIndex % MOTION_PROFILES.length].delay,
            }}
            className={`object-cover w-full h-full animate-[${MOTION_PROFILES[motionIndex % MOTION_PROFILES.length].keyframe}_infinite_alternate]`}
            priority
          />
        </div>

        {/* Secondary Photo: Sits right, slides in on hover (crossfades on mobile) */}
        <div className="absolute inset-0 md:translate-x-full transition-transform duration-700 ease-[var(--ease-out-quart)] md:group-hover:translate-x-0 mobile-fade-2 mobile-slide-override-2">
          <Image
            src={sku.photos[1] || sku.photos[0] || ""}
            alt={`${sku.name} secondary product shot`}
            fill
            sizes={
              featured
                ? "(min-width: 768px) 50vw, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            }
            style={{
              animationDuration: MOTION_PROFILES[motionIndex % MOTION_PROFILES.length].duration,
              animationDelay: MOTION_PROFILES[motionIndex % MOTION_PROFILES.length].delay,
            }}
            className={`object-cover w-full h-full group-hover:animate-[${MOTION_PROFILES[motionIndex % MOTION_PROFILES.length].keyframe}_infinite_alternate]`}
            priority
          />
        </div>

        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="placeholder-pill bg-[var(--color-oat-tan)]/90">
            {sku.family}
          </span>
        </div>
      </div>

      {/* Body — no MOQ / Lead time rows (D2.1) */}
      <div
        className={`flex flex-1 flex-col gap-3 ${
          featured ? "p-8 md:p-10 md:w-1/2" : "p-7"
        }`}
      >
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-medium tracking-tight text-[var(--color-ink-900)]">
            {sku.name}
          </h3>
          {featured ? (
            <span className="placeholder-pill shrink-0">Featured SKU</span>
          ) : null}
        </div>
        <p className="text-xs text-[var(--color-ink-500)]">{sku.format}</p>
        <p
          className={`leading-relaxed text-[var(--color-ink-700)] ${
            featured ? "text-base" : "text-sm"
          }`}
        >
          {sku.blurb}
        </p>

        <div className="mt-auto flex items-center gap-1 pt-1 text-sm font-medium text-[var(--color-ink-900)]">
          View spec sheet
          <ArrowRight
            aria-hidden
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
}
