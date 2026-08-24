/**
 * BangerLine — a single punchy one-liner that fills the space between
 * ProductRange and BottleMotion. Picks a real HoReCa peak moment (Friday
 * night rush) and says the boring-oat-milk promise in operator-voice.
 *
 * Editorial styling: centred, "Friday night rush" in serif italic for
 * emphasis, thin rule above + below for editorial sophistication. No
 * icons, no metrics, no proof points — just the line.
 */
export function BangerLine() {
  return (
    <section
      aria-labelledby="banger-headline"
      className="bg-[var(--color-oat-tan)] border-y border-[var(--color-ink-300)]/50"
    >
      <div className="relative mx-auto flex max-w-[1280px] flex-col items-center px-6 py-14 text-center sm:py-16 lg:py-20">
        {/* Thin rule above */}
        <span
          aria-hidden="true"
          className="mb-8 block h-px w-16 bg-[var(--color-ink-700)]/40 sm:mb-10"
        />

        <span className="eyebrow mb-5 text-[var(--color-ink-500)]">Why HoReCa buyers choose us</span>

        <h2
          id="banger-headline"
          className="max-w-[24ch] text-balance font-medium tracking-tight text-[var(--color-ink-900)] text-2xl sm:text-3xl lg:text-4xl xl:text-5xl"
          style={{ lineHeight: 1.12 }}
        >
          The oat milk that doesn&rsquo;t flinch during the{" "}
          <span className="serif-italic">Friday night rush</span>.
        </h2>

        {/* Thin rule below */}
        <span
          aria-hidden="true"
          className="mt-8 block h-px w-16 bg-[var(--color-ink-700)]/40 sm:mt-10"
        />
      </div>
    </section>
  );
}