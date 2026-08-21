/**
 * /about — D2.3: brief real-feeling story about a real team.
 * No fabricated founding dates or claims. Suhas replaces with real facts.
 */
export default function About() {
  return (
    <main
      id="main"
      className="mx-auto max-w-[1280px] px-6 pb-20 pt-28 lg:px-12 lg:pt-32"
    >
      <span className="eyebrow">About</span>
      <h1 className="display-mega mt-4 max-w-[18ch] text-[var(--color-ink-900)]">
        A small team that takes the boring parts seriously.
      </h1>

      <div className="mt-12 grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6 text-[17px] leading-relaxed text-[var(--color-ink-700)]">
          <p>
            OatMagic is a small operations team with deep experience across
            food manufacturing, dairy alternatives, and HoReCa supply.
            We've worked the factory floor, the café counter, and the
            distributor warehouse. We started OatMagic because Indian HoReCa
            buyers kept telling us the same thing: every oat milk supplier
            they tried either couldn't commit to spec data, or couldn't
            commit to lead times, or couldn't commit to certification. We
            built a supplier that commits to all three.
          </p>
          <p id="manufacturing">
            We run one manufacturing line, in one site, with one
            decision-making chain. From oat intake to finished carton, every
            batch is traceable to a single shift and a single person. When
            something goes right, we know why. When something goes wrong,
            we know that too — usually within the hour.
          </p>
          <p>
            Our job is not to be the loudest oat milk in India. Our job is
            to be the one that doesn't let you down on a Tuesday morning
            when the café opens in ninety minutes and you're out of barista
            oat. That's the only metric we optimize for.
          </p>
        </div>

        <aside className="space-y-4 rounded-[var(--radius-md)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] p-6 text-sm text-[var(--color-ink-700)]">
          <div>
            <div className="eyebrow text-[var(--color-ink-500)]">Where</div>
            <div className="mt-1">One site. Single line. Bangalore, Karnataka.</div>
          </div>
          <div>
            <div className="eyebrow text-[var(--color-ink-500)]">Reach</div>
            <div className="mt-1">Pan-India dispatch from one warehouse.</div>
          </div>
        </aside>
      </div>
    </main>
  );
}
