import Link from "next/link";
import { MessageCircle } from "lucide-react";

import { whatsappUrl, DEFAULT_WHATSAPP_PHONE } from "@/lib/whatsapp";

/**
 * StickyCTA — mobile bottom bar per research/04 §2.
 * Mobile only; primary = WhatsApp, secondary = Request a quote.
 * Hidden via `lg:hidden` so it does not appear on desktop.
 */
export function StickyCta() {
  const waLink = whatsappUrl(
    DEFAULT_WHATSAPP_PHONE,
    "Hi OatMagic team — I'd like to discuss a bulk oat-milk enquiry."
  );

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-ink-300)] bg-[var(--color-oat-tan)]/95 px-3 py-3 backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2">
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-transparent bg-[var(--color-green-quiet)] text-sm font-medium text-[var(--color-oat-tan)]"
        >
          <MessageCircle aria-hidden className="h-4 w-4" strokeWidth={1.8} />
          WhatsApp
        </a>
        <Link
          href="/quote"
          className="inline-flex h-12 flex-1 items-center justify-center rounded-full border border-transparent bg-[var(--color-amber-warm)] text-sm font-medium text-[var(--color-ink-900)]"
        >
          Request a quote
        </Link>
      </div>
    </div>
  );
}
