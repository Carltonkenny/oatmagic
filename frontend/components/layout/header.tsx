"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { OatMagicMonogram } from "@/components/ui/oatmagic-monogram";
import { whatsappUrl, DEFAULT_WHATSAPP_PHONE } from "@/lib/whatsapp";

const NAV = [
  { label: "Products", href: "/products" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * Header — Floating glassmorphic pill nav (R2.0).
 * - Floats at top, centered
 * - Glassmorphic: backdrop-blur + translucent cream tint + hairline border
 * - On scroll past 80px: contracts (slightly smaller) and gains a stronger shadow
 * - Mobile: drawer slides out from right
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waLink = whatsappUrl(
    DEFAULT_WHATSAPP_PHONE,
    "Hi OatMagic team — I'd like to discuss a bulk oat-milk enquiry."
  );

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 mx-auto flex w-fit max-w-[calc(100%-2rem)] justify-center px-4 lg:top-6">
        <nav
          aria-label="Primary"
          className={`flex items-center gap-2 rounded-full border border-[var(--color-ink-300)]/60 bg-[var(--color-oat-tan)]/75 px-3 py-2 backdrop-blur-xl transition-all duration-300 lg:gap-3 lg:px-4 ${
            scrolled
              ? "shadow-[0_8px_32px_rgba(11,19,16,0.10)] bg-[var(--color-oat-tan)]/90"
              : "shadow-[0_2px_8px_rgba(11,19,16,0.04)]"
          }`}
        >
          {/* Logo + monogram */}
          <Link
            href="/"
            aria-label="OatMagic home"
            className="flex items-center gap-2 rounded-full px-2 py-1 transition-colors hover:bg-[var(--color-ink-100)]"
          >
            <OatMagicMonogram
              size={28}
              className="text-[var(--color-ink-900)]"
              ariaLabel=""
            />
            <span
              className="wordmark hidden text-[var(--color-ink-900)] sm:inline"
              style={{ fontSize: "1.125rem", letterSpacing: "-0.04em" }}
            >
              OatMagic<span className="accent">.</span>
            </span>
          </Link>

          {/* Vertical separator (desktop) */}
          <span
            aria-hidden
            className="hidden h-5 w-px bg-[var(--color-ink-300)]/70 lg:inline-block"
          />

          {/* Nav links (desktop) */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full px-3 py-1.5 text-sm text-[var(--color-ink-700)] transition-colors hover:bg-[var(--color-ink-100)] hover:text-[var(--color-ink-900)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA buttons (desktop) */}
          <div className="hidden items-center gap-2 lg:flex">
            <Button asChild variant="ghost" size="sm">
              <a href={waLink} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </Button>
            <Button asChild size="sm">
              <Link href="/quote">Request a quote</Link>
            </Button>
          </div>

          {/* Mobile menu trigger */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-ink-700)] transition-colors hover:bg-[var(--color-ink-100)] lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden />
            ) : (
              <Menu className="h-5 w-5" aria-hidden />
            )}
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      {menuOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close menu backdrop"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-[var(--color-ink-900)]/30 backdrop-blur-sm"
          />
          <div className="absolute inset-y-0 right-0 w-[min(320px,90%)] overflow-y-auto bg-[var(--color-oat-tan)] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2"
              >
                <OatMagicMonogram
                  size={32}
                  className="text-[var(--color-ink-900)]"
                  ariaLabel=""
                />
                <span
                  className="wordmark"
                  style={{ fontSize: "1.25rem", letterSpacing: "-0.04em" }}
                >
                  OatMagic<span className="accent">.</span>
                </span>
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-ink-700)] hover:bg-[var(--color-ink-100)]"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <ul className="mt-8 space-y-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-[var(--radius-md)] px-3 py-3 text-base text-[var(--color-ink-900)] transition-colors hover:bg-[var(--color-ink-100)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-2">
              <Button asChild variant="ghost" size="md" className="w-full">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                >
                  WhatsApp
                </a>
              </Button>
              <Button asChild size="md" className="w-full">
                <Link href="/quote" onClick={() => setMenuOpen(false)}>
                  Request a quote
                </Link>
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
