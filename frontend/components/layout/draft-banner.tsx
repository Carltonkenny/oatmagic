import { Sparkles } from "lucide-react";

/**
 * DraftBanner — top-of-page honesty banner.
 * Visible on every page so Suhas / the boss can never miss the disclaimer.
 */
export function DraftBanner() {
  return (
    <div className="border-b border-[var(--color-ink-300)] bg-[var(--color-highlight)]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-2 px-6 py-2 text-center text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--color-ink-900)] lg:px-10">
        <Sparkles aria-hidden className="h-3.5 w-3.5" strokeWidth={1.8} />
        Round 2 draft — placeholder copy pending Suhas / brand-team sign-off.
      </div>
    </div>
  );
}
