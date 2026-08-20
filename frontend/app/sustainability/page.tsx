/**
 * /sustainability — D2.3: brief paragraph, real-feeling, no certs/CTAs.
 * User will write the final copy; this is a starting scaffold.
 */
export default function Sustainability() {
  return (
    <main
      id="main"
      className="mx-auto max-w-[1280px] px-6 pb-20 pt-28 lg:px-12 lg:pt-32"
    >
      <span className="eyebrow">Sustainability</span>
      <h1 className="display-mega mt-4 max-w-[18ch] text-[var(--color-ink-900)]">
        How we care for what we make.
      </h1>

      <div className="mt-12 max-w-[68ch] space-y-6 text-[17px] leading-relaxed text-[var(--color-ink-700)]">
        <p>
          Oat milk starts with oats. We work with one named farm partner,
          trace every incoming batch to a single delivery, and run the line
          ourselves — no co-packing, no shared facilities. When something
          goes wrong we know within hours, not weeks.
        </p>
        <p>
          The glass bottle is intentional. It keeps the milk tasting the way
          it should for nine months at ambient, it returns to the recycler
          instead of the landfill, and it sits on a shelf without looking
          like every other carton on the row.
        </p>
        <p>
          Our job on the supply side is to be the boring, dependable part of
          your day. The café that opens at six, the distributor who stocks
          forty cities, the hotel that runs a thousand covers — they don't
          need a sustainability story. They need a supplier who doesn't let
          them down. That's the part we can control.
        </p>
      </div>

      <p className="mt-12 max-w-[60ch] text-xs text-[var(--color-ink-500)]">
        Certifications, audit data, and a full sustainability disclosure will be published here. We only share claims backed by verified audits and operational records.
      </p>
    </main>
  );
}
