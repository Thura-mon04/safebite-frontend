import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * SafeBite Badge — restrained status badge (DESIGN-SYSTEM §5: short status,
 * paired with explanatory text). Two justified variants only, matching the
 * existing pills: `default` (Soft Green count badge) and `outline`
 * (neutral "not selected yet" badge). Non-interactive: no hover/focus
 * styling; badges never act as controls.
 */
const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 rounded-pill border border-transparent px-2.5 py-1 text-[12px] leading-4.5 font-semibold whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "bg-soft-green text-primary",
        outline: "border-border bg-surface text-muted",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const Badge = ({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) => {
  return (
    <span
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
};

export { Badge, badgeVariants };
