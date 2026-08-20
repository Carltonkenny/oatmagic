"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Coffee, UtensilsCrossed, Hotel, Wine, ChefHat, Truck, Tag } from "lucide-react";

type Persona = {
  slug: string;
  icon: typeof Coffee;
  name: string;
  detail: string;
  extraCost: boolean;
  photos: string[];
  reasons: string[];
};

// All IDs verified-working on Unsplash CDN.
const U = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=800&q=80&auto=format&fit=crop`;

const PERSONAS: Persona[] = [
  {
    slug: "cafes",
    icon: Coffee,
    name: "Cafés",
    detail: "Independent cafés and specialty coffee chains.",
    extraCost: false,
    photos: [
      "/images/personas/client-cafes.jpg",
      U("1495474472287-4d71bcdd2085"),
      U("1501339847302-ac426a4a7cbb"),
    ],
    reasons: [
      "Steams like dairy, holds microfoam",
      "Neutral sweetness, doesn't fight espresso",
      "Same taste every delivery, single-site mfg",
    ],
  },
  {
    slug: "restaurants",
    icon: UtensilsCrossed,
    name: "Restaurants",
    detail: "Full-service restaurants and QSR groups.",
    extraCost: false,
    photos: [
      "/images/personas/client-restaurants.jpg",
      U("1414235077428-338989a2e8c0"),
      U("1552566626-52f8b828add9"),
    ],
    reasons: [
      "Works across sweet and savory menus",
      "Bulk packs cut kitchen prep time",
      "Long ambient shelf life reduces waste",
    ],
  },
  {
    slug: "hotels",
    icon: Hotel,
    name: "Hotels",
    detail: "Hotel chains, banquets, room service, lobby cafés.",
    extraCost: false,
    photos: [
      "/images/personas/client-hotels.jpg",
      U("1566073771259-6a8506099945"),
      U("1584132967334-10e028bd69f7"),
    ],
    reasons: [
      "Premium glass bottles lift room-service presentation",
      "Bulk IBCs for banquets and buffets",
      "Consistent taste across properties",
    ],
  },
  {
    slug: "fnbs",
    icon: Wine,
    name: "FNBs",
    detail: "Food halls, bars, catering, food courts.",
    extraCost: false,
    photos: [
      U("1555396273-367ea4eb4db5"),
      U("1470337458703-46ad1756a187"),
      U("1517248135467-4c7edcad34c4"),
    ],
    reasons: [
      "Quick-service-friendly pour and texture",
      "Bulk formats for high-volume food courts",
      "Shelf-stable, no cold-chain required",
    ],
  },
  {
    slug: "cloud-kitchens",
    icon: ChefHat,
    name: "Cloud kitchens",
    detail: "Delivery-only kitchens and virtual restaurant brands.",
    extraCost: false,
    photos: [
      U("1556910103-1c02745aae4d"),
      U("1600585154340-be6161a56a0c"),
      U("1556910110-a1a620d65527"),
    ],
    reasons: [
      "Ambient shelf life suits delivery-only model",
      "Multiple SKUs from one supplier = simpler ops",
      "Glass bottles ship better than plastic",
    ],
  },
  {
    slug: "distributors",
    icon: Truck,
    name: "Distributors",
    detail: "Regional foodservice distributors and sub-stockists.",
    extraCost: false,
    photos: [
      U("1586528116311-ad8dd3c8310d"),
      U("1601584115197-04ecc0da31d7"),
      U("1587293852726-70cdb56c2866"),
    ],
    reasons: [
      "Single PO for the full SKU range",
      "Margin-friendly tiered pricing",
      "Co-marketing assets included",
    ],
  },
  {
    slug: "white-labeling",
    icon: Tag,
    name: "White labeling",
    detail: "Your brand, our manufacturing. Custom formulation, label, and pack.",
    extraCost: true,
    photos: [
      U("1618005182384-a83a8bd57fbe"),
      U("1513151233558-d860c5398176"),
      U("1509395062183-67c5ad6faff9"),
    ],
    reasons: [
      "Your brand, our manufacturing",
      "Custom formulation, label, and pack size",
      "Setup cost quoted separately — transparent",
    ],
  },
];

export function Industries() {
  return (
    <section
      aria-labelledby="industries-headline"
      className="border-b border-[var(--color-ink-300)]/60 bg-[var(--color-oat-tan)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-28 lg:px-12 lg:py-40">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">Industries we serve</span>
            <h2
              id="industries-headline"
              className="section-headline mt-4 text-[var(--color-ink-900)]"
            >
              One supplier, seven doors in.
            </h2>
            <p className="lead mt-4 max-w-[52ch] text-[var(--color-ink-700)]">
              We work with seven kinds of buyers across Indian foodservice and
              trade. Every channel ships from the same single-site line — same
              oat, same batch traceability, same cert.
            </p>
            <p className="mt-3 text-xs text-[var(--color-ink-500)]">
              Hover any card to cycle through real-channel imagery and reveal
              why OatMagic works for that buyer.
            </p>
          </div>

          <Link
            href="/quote"
            className="link-underline inline-flex w-fit items-center gap-1 text-sm font-medium text-[var(--color-ink-900)]"
          >
            Get a channel-specific quote
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          </Link>
        </div>

        <ul
          role="list"
          className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {PERSONAS.map((p) => (
            <PersonaCard key={p.slug} persona={p} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function PersonaCard({ persona }: { persona: Persona }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (hovered) {
      intervalRef.current = setInterval(() => {
        setIndex((i) => (i + 1) % persona.photos.length);
      }, 1600);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [hovered, persona.photos.length]);

  const Icon = persona.icon;

  return (
    <li
      className="edge-light group relative flex flex-col overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-oat-tan)] transition-colors"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setIndex(0);
      }}
    >
      {/* Multi-image stack — hover-cycled */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-ink-100)]">
        {persona.photos.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={`${persona.name} environment ${i + 1}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className={`object-cover transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            priority={i === 0}
          />
        ))}

        {persona.extraCost ? (
          <span className="absolute right-3 top-3 placeholder-pill border-[var(--color-amber-warm)]/60 bg-[var(--color-oat-tan)]/90 text-[var(--color-amber-warm)]">
            Extra cost · white label
          </span>
        ) : null}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-[var(--color-oat-tan)]/80 px-2 py-1 backdrop-blur-sm">
          {persona.photos.map((_, i) => (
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

      <div className="flex flex-1 flex-col gap-4 p-7">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] text-[var(--color-ink-900)]">
            <Icon aria-hidden className="h-4 w-4" strokeWidth={1.5} />
          </span>
          <span className="eyebrow text-[var(--color-ink-500)]">
            {persona.photos.length} photos · hover to cycle
          </span>
        </div>
        <div>
          <h3 className="text-lg font-medium tracking-tight text-[var(--color-ink-900)]">
            {persona.name}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-[var(--color-ink-700)]">
            {persona.detail}
          </p>
        </div>

        {/* Reasons — fade in on hover */}
        <div
          className={`overflow-hidden rounded-[var(--radius-sm)] border bg-[var(--color-ink-100)]/50 transition-all duration-300 ${
            hovered
              ? "max-h-40 opacity-100 border-[var(--color-ink-300)]"
              : "max-h-0 opacity-0 border-transparent"
          }`}
        >
          <ul className="space-y-2 p-3 text-xs text-[var(--color-ink-700)]">
            {persona.reasons.slice(0, 3).map((r) => (
              <li key={r} className="flex items-start gap-2">
                <span
                  aria-hidden
                  className="mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full bg-[var(--color-amber-warm)]"
                />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>

        <Link
          href={`/quote?persona=${persona.slug}`}
          className="link-underline inline-flex items-center gap-1 text-sm font-medium text-[var(--color-ink-900)]"
        >
          Request a {persona.name.toLowerCase()} quote
          <ArrowUpRight
            aria-hidden
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.5}
          />
        </Link>
      </div>
    </li>
  );
}
