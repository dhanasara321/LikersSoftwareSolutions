import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { Loader2, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "signal" | "outlineDark" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  asChild?: boolean;
  icon?: LucideIcon;
};

const base =
  "group inline-flex select-none items-center justify-center gap-2.5 rounded-[2px] border text-[13px] font-medium leading-none tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:pointer-events-none disabled:opacity-50 active:translate-y-px";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-ink bg-ink text-paper hover:border-signal hover:bg-signal",
  secondary:
    "border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper",
  signal:
    "border-signal bg-signal text-paper hover:border-paper hover:bg-paper hover:text-ink",
  outlineDark:
    "border-paper/30 bg-transparent text-paper hover:border-paper hover:bg-paper hover:text-ink",
  ghost:
    "border-transparent bg-transparent px-0 text-ink hover:text-signal",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-[11px] uppercase tracking-[0.12em]",
  md: "h-12 px-6",
  lg: "h-14 px-7 text-sm",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      asChild = false,
      icon: Icon,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    const classes = buttonClasses({ variant, size, className });

    if (asChild) {
      return (
        <Slot ref={ref} className={classes} {...props}>
          {children}
        </Slot>
      );
    }

    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {children}
        {!loading && Icon && (
          <Icon
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        )}
      </button>
    );
  },
);

Button.displayName = "Button";
