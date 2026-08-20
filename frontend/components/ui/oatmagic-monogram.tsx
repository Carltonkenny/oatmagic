/**
 * OatMagicMonogram — "O" with subtle oat-grain pattern inside.
 * Used in favicon, social avatar, and header corner.
 * SVG, currentColor for color theming.
 */
export function OatMagicMonogram({
  size = 32,
  className = "",
  ariaLabel = "OatMagic monogram",
}: {
  size?: number;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      role="img"
      aria-label={ariaLabel}
      className={className}
    >
      {/* Outer O — bold stroke */}
      <circle
        cx="50"
        cy="50"
        r="38"
        stroke="currentColor"
        strokeWidth="9"
        fill="none"
      />
      {/* Subtle oat-grain inside the counter */}
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.65">
        {/* Central stem */}
        <line x1="50" y1="26" x2="50" y2="74" />
        {/* Six grain strokes — alternating sides for organic feel */}
        <line x1="50" y1="32" x2="42" y2="40" />
        <line x1="50" y1="32" x2="58" y2="40" />
        <line x1="50" y1="44" x2="40" y2="52" />
        <line x1="50" y1="44" x2="60" y2="52" />
        <line x1="50" y1="56" x2="42" y2="64" />
        <line x1="50" y1="56" x2="58" y2="64" />
        {/* Tip dot */}
        <circle cx="50" cy="26" r="1.6" fill="currentColor" />
      </g>
    </svg>
  );
}
