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
      "/images/products/original-unsweetened-1.jpg",
      "/images/products/original-unsweetened-2.jpg"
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
      "/images/products/badam-1.jpg",
      "/images/products/badam-2.jpg"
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
      "/images/products/chocolate-1.jpg",
      "/images/products/chocolate-2.jpg"
    ],
  },
  {
    slug: "vanilla",
    name: "Vanilla",
    family: "Vanilla",
    format: "1 L glass · natural vanilla",
    blurb:
      "Lightly sweetened with real vanilla. Designed for retail shelves and white-label programs.",
    photos: [
      "/images/products/vanilla-1.jpg",
      "/images/products/vanilla-2.jpg"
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
          {SKUS.map((sku) => (
            <li key={sku.slug}>
              <SkuCard sku={sku} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * SkuCard — multi-image hover-cycle (2 photos per flavor).
 * D2.1: removed MOQ + Lead time rows. Featured SKU gets a wider layout.
 */
function SkuCard({ sku, featured = false }: { sku: Sku; featured?: boolean }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (hovered) {
      intervalRef.current = setInterval(() => {
        setIndex((i) => (i + 1) % sku.photos.length);
      }, 1400);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [hovered, sku.photos.length]);

  return (
    <Link
      href={`/products/${sku.slug}`}
      className={`edge-light group relative flex h-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-oat-tan)] transition-colors ${
        featured ? "md:flex-row" : "flex-col"
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setIndex(0);
      }}
    >
      {/* Photo stack (2 photos per flavor, hover-cycled) */}
      <div
        className={`relative overflow-hidden bg-[var(--color-ink-100)] ${
          featured
            ? "aspect-[16/9] md:aspect-auto md:h-auto md:w-1/2"
            : "aspect-[4/5]"
        }`}
      >
        {sku.photos.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={`${sku.name} product shot ${i + 1}`}
            fill
            sizes={
              featured
                ? "(min-width: 768px) 50vw, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            }
            className={`object-cover transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            priority={i === 0}
          />
        ))}
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="placeholder-pill bg-[var(--color-oat-tan)]/90">
            {sku.family}
          </span>
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-[var(--color-oat-tan)]/80 px-2 py-1 backdrop-blur-sm">
          {sku.photos.map((_, i) => (
            <span
              key={i}
              aria-hidden
              className={`inline-block h-1 w-4 rounded-full transition-colors ${
                i === index
                  ? "bg-[var(--color-amber-warm)]"
                  : "bg-[var(--color-ink-300)]"
              }`}
            />
          ))}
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
