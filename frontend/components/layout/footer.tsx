import Link from "next/link";
import { Linkedin, MessageCircle, Mail, Phone } from "lucide-react";

import { SALES_EMAIL, whatsappUrl, DEFAULT_WHATSAPP_PHONE } from "@/lib/whatsapp";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Products",
    links: [
      { label: "Original Unsweetened", href: "/products/original-unsweetened" },
      { label: "Coffee Blend", href: "/products/coffee" },
      { label: "All SKUs", href: "/products" },
      { label: "Spec sheets", href: "/bulk#spec-sheets" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Manufacturing", href: "/about#manufacturing" },
      { label: "Quality &amp; certs", href: "/quality" },
      { label: "Sustainability", href: "/sustainability" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "FAQ", href: "/bulk#faq" },
      { label: "Spec sheet library", href: "/bulk#spec-sheets" },
      { label: "Lab reports", href: "/quality" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Cookies", href: "/cookies" },
    ],
  },
];

const CERTS = ["[ Cert placeholder ]", "[ Cert placeholder ]", "[ Cert placeholder ]", "[ Cert placeholder ]", "[ Cert placeholder ]"];

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-ink-300)] bg-[var(--color-ink-100)]">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_repeat(5,minmax(0,1fr))]">
          {/* Brand block */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="wordmark text-3xl text-[var(--color-ink-900)]">
              OatMagic<span className="accent">.</span>
            </Link>
            <p className="max-w-[34ch] text-sm text-[var(--color-ink-700)]">
              Bulk oat milk engineered for foodservice, retail, and private
              label across India.
            </p>

            <ul role="list" className="mt-4 space-y-2 text-sm text-[var(--color-ink-700)]">
              <li className="flex items-center gap-2">
                <Phone aria-hidden className="h-4 w-4 text-[var(--color-ink-500)]" strokeWidth={1.5} />
                <span>+91 96632 51106</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail aria-hidden className="h-4 w-4 text-[var(--color-ink-500)]" strokeWidth={1.5} />
                <a href={`mailto:${SALES_EMAIL}`} className="hover:text-[var(--color-ink-900)]">
                  {SALES_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle
                  aria-hidden
                  className="h-4 w-4 text-[var(--color-green-quiet)]"
                  strokeWidth={1.5}
                />
                <a
                  href={whatsappUrl(DEFAULT_WHATSAPP_PHONE, "Hi OatMagic team.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--color-ink-900)]"
                >
                  WhatsApp us
                </a>
              </li>
            </ul>

            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OatMagic on LinkedIn"
              className="mt-2 inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] text-[var(--color-ink-700)] hover:border-[var(--color-ink-700)] hover:text-[var(--color-ink-900)]"
            >
              <Linkedin aria-hidden className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>

          {/* Nav columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="eyebrow text-[var(--color-ink-500)]">{col.title}</h3>
              <ul role="list" className="mt-4 space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[var(--color-ink-700)] transition-colors hover:text-[var(--color-ink-900)]"
                      dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal & Copyright */}
        <div className="mt-14 flex flex-col gap-6 border-t border-[var(--color-ink-300)] pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-xs text-[var(--color-ink-500)]">
            © {new Date().getFullYear()} OatMagic. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
