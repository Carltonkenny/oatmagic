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

import { useEffect, useRef } from "react";

export function Industries() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(node);
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="industries-headline"
      className="border-b border-[var(--color-ink-300)]/60 bg-[var(--color-oat-tan)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-28 lg:px-12 lg:py-40">
        <div className="flex flex-col items-center text-center gap-6 md:flex-row md:items-end md:justify-between md:text-left">
          <div className="max-w-2xl flex flex-col items-center md:items-start">
            <span className="eyebrow">Industries we serve</span>
            <h2
              id="industries-headline"
              className="section-headline mt-4 text-[var(--color-ink-900)] flex flex-col"
            >
              <span className="inline-block overflow-hidden pb-1">
                <span
                  className={`inline-block transition-transform duration-[1000ms] ease-[var(--ease-out-quart)] ${
                    revealed ? "translate-y-0" : "translate-y-[110%]"
                  }`}
                >
                  Wholesale &amp; Retail.
                </span>
              </span>
              <span className="inline-block overflow-hidden pb-1">
                <span
                  className={`inline-block transition-transform duration-[1000ms] ease-[var(--ease-out-quart)] delay-100 ${
                    revealed ? "translate-y-0" : "translate-y-[110%]"
                  }`}
                >
                  Eight doors in.
                </span>
              </span>
            </h2>
            <p className="lead mt-4 max-w-[52ch] text-[var(--color-ink-700)]">
              We work with foodservice, distributors, and retailers across the country. All channels ship from the same single-site line with full batch traceability.
            </p>
          </div>

          <Link
            href="/quote"
            className="group inline-flex w-fit items-center justify-center gap-1.5 rounded-full border border-[var(--color-ink-900)] px-5 py-2.5 text-xs font-semibold text-[var(--color-ink-900)] transition-all duration-300 hover:bg-[var(--color-ink-900)] hover:text-[var(--color-oat-tan)] hover:scale-102 hover:shadow-md md:px-6 md:py-3 md:text-sm"
          >
            Get a channel-specific quote
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} aria-hidden />
          </Link>
        </div>

        {/* 2 Cards Layout */}
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {/* Wholesale Card */}
          <IndustryCard
            title="Wholesale (HoReCa)"
            subtitle="Custom milk formulations, bulk formats, and consistent delivery schedules built for commercial kitchens."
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

  const handleToggle = (slug: string) => {
    setActiveSlug((prev) => (prev === slug ? "" : slug));
  };

  const activeSector = sectors.find((s) => s.slug === activeSlug) || sectors[0];

  return (
    <div className="edge-light group/card flex flex-col overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-oat-tan)] shadow-sm hover:shadow-2xl hover:shadow-[var(--color-ink-900)]/5 hover:-translate-y-1.5 transition-all duration-500 ease-[var(--ease-out-quart)]">
      {/* Top: Photo of the active sub-category with a sleek vignette */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-ink-100)]">
        {sectors.map((sector) => (
          <Image
            key={sector.slug}
            src={sector.photo}
            alt={sector.name}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className={`object-cover transition-all duration-700 ease-[var(--ease-out-quart)] ${
              sector.slug === activeSlug
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105 pointer-events-none"
            }`}
          />
        ))}
        {/* Soft shadow vignette on image bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink-900)]/20 via-transparent to-transparent pointer-events-none" />

        {activeSector?.extraCost && (
          <span className="absolute right-4 top-4 placeholder-pill border-[var(--color-amber-warm)]/60 bg-[var(--color-oat-tan)]/95 text-[var(--color-amber-warm)] shadow-sm">
            Extra cost · white label
          </span>
        )}
      </div>

      {/* Bottom: Card Title, description and Sector Accordions */}
      <div className="flex flex-1 flex-col p-8 lg:p-10 border-t border-[var(--color-ink-300)]/40">
        <div>
          <span className="eyebrow text-[var(--color-ink-500)] tracking-widest text-[10px]">Segment</span>
          <h3 className="text-2xl font-medium tracking-tight text-[var(--color-ink-900)] mt-1">
            {title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-700)]">
            {subtitle}
          </p>
        </div>

        {/* Sectors accordion list inside card */}
        <div className="mt-8 flex-1 space-y-3.5">
          {sectors.map((sector) => {
            const Icon = sector.icon;
            const isOpen = sector.slug === activeSlug;

            return (
              <div
                key={sector.slug}
                className={`group/item rounded-[var(--radius-md)] border transition-all duration-500 ease-[var(--ease-out-quart)] ${
                  isOpen
                    ? "border-[var(--color-ink-300)] bg-[var(--color-ink-100)]/55 p-4 shadow-sm"
                    : "border-transparent bg-transparent px-4 py-2 hover:bg-[var(--color-ink-100)]/20"
                }`}
              >
                {/* Header / Click trigger */}
                <button
                  type="button"
                  onClick={() => handleToggle(sector.slug)}
                  className="flex w-full items-center justify-between text-left"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "border-[var(--color-amber-warm)] bg-[var(--color-amber-warm)] text-[var(--color-oat-tan)] scale-105"
                          : "border-[var(--color-ink-300)] text-[var(--color-ink-700)] group-hover/item:border-[var(--color-ink-500)] group-hover/item:scale-105"
                      }`}
                    >
                      <Icon aria-hidden className="h-4.5 w-4.5" strokeWidth={1.5} />
                    </span>
                    <div className="flex items-center gap-2">
                      <span className={`font-medium text-sm transition-colors duration-300 ${isOpen ? "text-[var(--color-ink-900)] font-semibold" : "text-[var(--color-ink-800)]"}`}>
                        {sector.name}
                      </span>
                      {isOpen && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-amber-warm)] animate-pulse" />
                      )}
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 text-[var(--color-ink-500)] transition-transform duration-500 ease-[var(--ease-out-quart)] ${
                      isOpen ? "rotate-180 text-[var(--color-amber-warm)]" : "group-hover/item:translate-y-0.5"
                    }`}
                  />
                </button>

                {/* Collapsible Details */}
                <div
                  className={`grid transition-all duration-500 ease-[var(--ease-out-quart)] ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100 mt-4"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-xs text-[var(--color-ink-700)] leading-relaxed">
                      {sector.detail}
                    </p>

                    {/* Bullet reasons */}
                    <ul className="mt-3.5 space-y-2 text-xs text-[var(--color-ink-700)] border-t border-[var(--color-ink-300)]/40 pt-3">
                      {sector.reasons.map((reason, idx) => (
                        <li
                          key={reason}
                          style={{
                            transitionDelay: isOpen ? `${(idx + 1) * 75}ms` : "0ms",
                          }}
                          className={`flex items-start gap-2 transition-all duration-500 ease-[var(--ease-out-quart)] ${
                            isOpen
                              ? "translate-y-0 opacity-100"
                              : "translate-y-2 opacity-0"
                          }`}
                        >
                          <span
                            aria-hidden
                            className="mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full bg-[var(--color-amber-warm)]"
                          />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Quote action link */}
                    <div className="mt-4 flex items-center justify-between pt-1">
                      <Link
                        href={`/quote?persona=${sector.slug}`}
                        className="group/btn inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-ink-900)] transition-colors hover:text-[var(--color-amber-warm)]"
                      >
                        Request {sector.name.toLowerCase()} quote
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          strokeWidth={2}
                        />
                      </Link>
                    </div>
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
