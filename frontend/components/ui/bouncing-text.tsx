import type { ElementType, ReactNode } from "react";

interface BouncingTextProps {
  /** The string to render letter-by-letter. */
  text: string;
  /** Tag to render as. Defaults to h1. */
  as?: ElementType;
  /** Pass-through className for the outer wrapper. */
  className?: string;
  /** Delay between each letter starting its bounce, in ms. Default 50ms. */
  staggerMs?: number;
  /** Vertical travel of each bounce, in px. Default 4px. */
  amplitude?: number;
  /** Duration of one bounce cycle, in seconds. Default 2.6s. */
  duration?: number;
}

/**
 * BouncingText — renders text as individual letters, each with a subtle
 * vertical "bounce" animation. Uses a staggered delay so letters ripple
 * instead of moving in unison.
 *
 * Server Component. No JS state. The site's global `prefers-reduced-motion`
 * rule disables the animation for users who opt out.
 *
 * Accessibility: bouncing letters are aria-hidden; the full text is exposed
 * to screen readers via a visually-hidden span so it still reads as one word.
 */
export function BouncingText({
  text,
  as: Tag = "h1",
  className = "",
  staggerMs = 50,
  amplitude = 4,
  duration = 2.6,
}: BouncingTextProps) {
  const letters = Array.from(text);
  const items: ReactNode[] = letters.map((letter, i) => (
    <span
      key={i}
      aria-hidden="true"
      className="bouncing-letter"
      style={{
        animationDelay: `${i * staggerMs}ms`,
        ["--bounce-amp" as string]: `${amplitude}px`,
        ["--bounce-dur" as string]: `${duration}s`,
      }}
    >
      {letter === " " ? " " : letter}
    </span>
  ));

  return (
    <Tag className={className} aria-label={text}>
      {items}
    </Tag>
  );
}