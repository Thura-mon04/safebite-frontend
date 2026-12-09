import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Slot } from "radix-ui";

/**
 * SafeBite shared Button — shadcn/ui (New York) structure, customized to the
 * SafeBite design system from a Phase 2 source audit of Home, Preferences,
 * Scan, Review, and Results.
 *
 * Audit-derived decisions:
 * - Radius: `rounded-pill` is the product's CTA and icon-button identity
 *   (Home hero, Review/Results actions, back/replace icons). Compact panel
 *   actions override with `rounded-input` (DESIGN-SYSTEM §4 compact controls).
 * - Focus: `outline-2 outline-offset-2 outline-primary` — the focus pattern
 *   used by every existing SafeBite control.
 * - Disabled: `opacity-60 cursor-not-allowed` (StickyActionBar).
 * - Typography: Myanmar-first inherited font; 14px/20 semibold at 44px,
 *   bold at 48px (existing CTA weight).
 * - Motion: background/border/color/transform/translate over 150ms; the
 *   default variant lifts like the existing pill CTAs.
 * - Destructive: approved danger tokens (C-1) for system errors and
 *   destructive-action feedback ONLY — never food-safety judgments (C-2).
 *   Error communication must pair color with icon + text.
 *
 * Radius overrides for compact panel buttons: add `className="rounded-input"`
 * (tailwind-merge keeps the override).
 */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center cursor-pointer justify-center gap-2 rounded-pill text-[14px] leading-[20px] transition-[background-color,border-color,color,transform,translate] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-white shadow-[0_8px_16px_rgba(40,122,85,0.18)] hover:-translate-y-0.5",
        secondary: "border border-primary/25 bg-soft-green text-primary",
        outline: "border border-border bg-surface text-text hover:bg-subtle",
        ghost: "text-muted hover:bg-subtle hover:text-text",
        destructive: "bg-danger text-destructive-foreground hover:bg-danger/90",
      },
      size: {
        default: "min-h-11 px-4 font-semibold",
        lg: "min-h-12 px-4 font-bold",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
