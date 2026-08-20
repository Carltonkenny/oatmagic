"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Coffee, UtensilsCrossed, Hotel, Wine, ChefHat, Truck, Tag, ShoppingBag, ChevronDown } from "lucide-react";

type Sector = {
  slug: string;
  icon: typeof Coffee;
  name: string;
  detail: string;
  extraCost: boolean;
  photo: string;
  reasons: string[];
};

const U = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=800&q=80&auto=format&fit=crop`;

const WHOLESALE_SECTORS: Sector[] = [
  {
    slug: "cafes",
    icon: Coffee,
    name: "Cafés",
    detail: "Independent cafés and specialty coffee chains.",
    extraCost: false,
    photo: "/images/personas/client-cafes.jpg",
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
    photo: "/images/personas/client-restaurants.jpg",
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
    photo: "/images/personas/client-hotels.jpg",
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
    photo: U("1555396273-367ea4eb4db5"),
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
    photo: U("1556910103-1c02745aae4d"),
    reasons: [
      "Ambient shelf life suits delivery-only model",
      "Multiple SKUs from one supplier = simpler ops",
      "Glass bottles ship better than plastic",
    ],
  },
];

const RETAIL_SECTORS: Sector[] = [
  {
    slug: "distributors",
    icon: Truck,
    name: "Distributors",
    detail: "Regional foodservice distributors and sub-stockists.",
    extraCost: false,
    photo: U("1586528116311-ad8dd3c8310d"),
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
    photo: U("1618005182384-a83a8bd57fbe"),
    reasons: [
      "Your brand, our manufacturing",
      "Custom formulation, label, and pack size",
      "Setup cost quoted separately — transparent",
    ],
  },
  {
    slug: "specialty-retail",
    icon: ShoppingBag,
    name: "Specialty Retail",
    detail: "Gourmet stores, boutique shops, and premium retail shelves.",
    extraCost: false,
    photo: U("1542838132-92c53300491e"),
    reasons: [
      "Premium glass bottle shelf appeal",
      "Appeals to health-conscious consumers",
      "Four popular flavor SKUs at launch",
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
              Wholesale &amp; Retail.
              <br />
              Eight doors in.
            </h2>
            <p className="lead mt-4 max-w-[52ch] text-[var(--color-ink-700)]">
              We work with foodservice, distributors, and retailers across the country. All channels ship from the same single-site line with full batch traceability.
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

        {/* 2 Cards Layout */}
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {/* Wholesale Card */}
          <IndustryCard
            title="Wholesale (HoReCa)"
            subtitle="Custom formulations, bulk formats, and consistent delivery schedules built for commercial kitchens."
            sectors={WHOLESALE_SECTORS}
          />

          {/* Retail Card */}
          <IndustryCard
            title="Retail &amp; Trade"
            subtitle="Premium glass bottle shelf presence, private-label capabilities, and margin-friendly logistics."
            sectors={RETAIL_SECTORS}
          />
        </div>
      </div>
    </section>
  );
}

function IndustryCard({
  title,
  subtitle,
  sectors,
}: {
  title: string;
  subtitle: string;
  sectors: Sector[];
}) {
  const [activeSlug, setActiveSlug] = useState<string>(sectors[0]?.slug || "");

  const activeSector = sectors.find((s) => s.slug === activeSlug) || sectors[0];

  return (
    <div className="edge-light flex flex-col overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-oat-tan)] shadow-sm">
      {/* Top half: Photo of the active sub-category */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-ink-100)]">
        {sectors.map((sector) => (
          <Image
            key={sector.slug}
            src={sector.photo}
            alt={sector.name}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className={`object-cover transition-all duration-700 ${
              sector.slug === activeSlug
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105 pointer-events-none"
            }`}
          />
        ))}
        {activeSector?.extraCost && (
          <span className="absolute right-3 top-3 placeholder-pill border-[var(--color-amber-warm)]/60 bg-[var(--color-oat-tan)]/90 text-[var(--color-amber-warm)]">
            Extra cost · white label
          </span>
        )}
      </div>

      {/* Bottom half: Card Title, description and Sector Accordions */}
      <div className="flex flex-1 flex-col p-7 lg:p-9">
        <div>
          <h3 className="text-2xl font-medium tracking-tight text-[var(--color-ink-900)]">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-700)]">
            {subtitle}
          </p>
        </div>

        {/* Sectors accordion list inside card */}
        <div className="mt-8 flex-1 space-y-3">
          {sectors.map((sector) => {
            const Icon = sector.icon;
            const isOpen = sector.slug === activeSlug;

            return (
              <div
                key={sector.slug}
                className={`rounded-[var(--radius-sm)] border transition-all duration-300 ${
                  isOpen
                    ? "border-[var(--color-ink-300)] bg-[var(--color-ink-100)]/40 p-4"
                    : "border-transparent bg-transparent px-4 py-2 hover:bg-[var(--color-ink-100)]/20"
                }`}
              >
                {/* Header / Click trigger */}
                <button
                  type="button"
                  onClick={() => setActiveSlug(sector.slug)}
                  className="flex w-full items-center justify-between text-left"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-[var(--color-amber-warm)] bg-[var(--color-amber-warm)]/10 text-[var(--color-amber-warm)]"
                          : "border-[var(--color-ink-300)] text-[var(--color-ink-700)]"
                      }`}
                    >
                      <Icon aria-hidden className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <span className="font-medium text-[var(--color-ink-900)] text-sm">
                      {sector.name}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 text-[var(--color-ink-500)] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Collapsible Details */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[300px] opacity-100 mt-4" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-xs text-[var(--color-ink-700)] leading-relaxed">
                    {sector.detail}
                  </p>

                  {/* Bullet reasons */}
                  <ul className="mt-3 space-y-1.5 text-xs text-[var(--color-ink-700)] border-t border-[var(--color-ink-300)]/40 pt-3">
                    {sector.reasons.map((reason) => (
                      <li key={reason} className="flex items-start gap-2">
                        <span
                          aria-hidden
                          className="mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full bg-[var(--color-amber-warm)]"
                        />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Quote action link */}
                  <div className="mt-4 flex items-center justify-between">
                    <Link
                      href={`/quote?persona=${sector.slug}`}
                      className="link-underline inline-flex items-center gap-1 text-xs font-medium text-[var(--color-ink-900)]"
                    >
                      Request {sector.name.toLowerCase()} quote
                      <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
