import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Separator — shadcn primitive, themed to OatMagic tokens.
 * Used both as a plain hairline rule and as the editorial section divider
 * (with a centered amber diamond).
 */
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
  variant?: "default" | "editorial";
}) {
  // editorial = hairlines + centered amber diamond (per upgrade #7)
  if (variant === "editorial") {
    return (
      <div
        role="separator"
        aria-orientation={orientation}
        aria-hidden={decorative || undefined}
        className={cn(
          "flex w-full items-center justify-center gap-4 py-2",
          className
        )}
        {...props}
      >
        <span className="h-px flex-1 bg-[var(--color-ink-300)]" />
        <span
          aria-hidden
          className="inline-block h-1.5 w-1.5 rotate-45 bg-[var(--color-amber-warm)]"
        />
        <span className="h-px flex-1 bg-[var(--color-ink-300)]" />
      </div>
    );
  }

  return (
    <div
      role="separator"
      aria-orientation={orientation}
      aria-hidden={decorative || undefined}
      className={cn(
        "shrink-0 bg-[var(--color-ink-300)]",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        className
      )}
      {...props}
    />
  );
}

export { Separator };
