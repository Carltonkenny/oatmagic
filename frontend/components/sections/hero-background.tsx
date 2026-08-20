/**
 * HeroBackground — ambient wash + cream grain + constant-sideways aurora (D2).
 *
 * The aurora adds constant horizontal motion to the BACKGROUND ONLY
 * (not the OatMagic watermark, which stays scroll-driven per interactive plan).
 * Three blurred bands drift sideways on independent cycles (32s / 40s / 50s)
 * with ease-in-out-cubic, so they cross and overlap organically.
 */
export function HeroBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="hero-wash" />
      <div className="hero-aurora">
        <div className="hero-aurora-band hero-aurora-band-1" />
        <div className="hero-aurora-band hero-aurora-band-2" />
        <div className="hero-aurora-band hero-aurora-band-3" />
      </div>
    </div>
  );
}
