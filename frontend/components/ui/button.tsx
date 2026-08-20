"use client";

import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * OatMagic Button — Heavy-motion variant (R2.0).
 *
 * - Shimmer sweep on hover (CSS, .shimmer-wrap::before)
 * - Ripple on click (JS — radial expand from click point)
 * - Deep-ink on amber (WCAG AA 5.79:1)
 * - Pill-radius
 * - Hover lift, active press, focus halo
 */
const buttonVariants = cva(
  [
    "relative overflow-hidden",
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "font-medium tracking-tight",
    "transition-[background-color,color,transform,border-color,box-shadow] duration-250",
    "ease-[cubic-bezier(0.22,1,0.36,1)]",
    "disabled:pointer-events-none disabled:opacity-50",
    "hover:-translate-y-[1px] active:translate-y-[1px]",
    "[&_svg]:size-4 [&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--color-amber-warm)] text-[var(--color-ink-900)] hover:bg-[var(--color-amber-warm-600)] hover:text-[var(--color-ink-900)] border border-transparent shadow-[0_1px_2px_rgba(11,19,16,0.04),0_4px_12px_rgba(255,91,31,0.18)]",
        secondary:
          "bg-transparent text-[var(--color-ink-900)] border border-[var(--color-ink-300)] hover:bg-[var(--color-ink-100)] hover:border-[var(--color-ink-700)]",
        ghost:
          "bg-transparent text-[var(--color-ink-900)] border border-transparent hover:bg-[var(--color-ink-100)]",
        whatsapp:
          "bg-[var(--color-green-quiet)] text-[var(--color-oat-tan)] hover:opacity-90 border border-transparent",
        inverse:
          "bg-[var(--color-ink-900)] text-[var(--color-oat-tan)] hover:bg-[var(--color-ink-700)] border border-transparent",
      },
      size: {
        sm: "h-9 px-4 text-sm rounded-full",
        md: "h-11 px-5 text-[0.9375rem] rounded-full",
        lg: "h-14 px-7 text-base rounded-full",
        xl: "h-16 px-8 text-lg rounded-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, onClick, ...props }, ref) => {
    const innerRef = React.useRef<HTMLElement | null>(null);

    const setRefs = React.useCallback(
      (node: HTMLElement | null) => {
        innerRef.current = node;
        if (typeof ref === "function") ref(node as HTMLButtonElement | null);
        else if (ref) (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node as HTMLButtonElement | null;
      },
      [ref]
    );

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      const target = innerRef.current;
      if (target) {
        const rect = target.getBoundingClientRect();
        const ripple = document.createElement("span");
        ripple.className = "ripple";
        const size = Math.max(rect.width, rect.height) * 0.6;
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        target.appendChild(ripple);
        setTimeout(() => ripple.remove(), 700);
      }
      onClick?.(e);
    };

    const composedClassName = cn(buttonVariants({ variant, size, className }));
    const composedOnClick = handleClick;

    if (asChild) {
      return (
        <Slot
          ref={setRefs as React.Ref<HTMLButtonElement>}
          className={composedClassName}
          onClick={composedOnClick}
          {...props}
        >
          <span className="shimmer-wrap" aria-hidden />
          <Slottable>{children}</Slottable>
        </Slot>
      );
    }

    return (
      <button
        ref={setRefs}
        className={composedClassName}
        onClick={composedOnClick}
        {...props}
      >
        <span className="shimmer-wrap" aria-hidden />
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
