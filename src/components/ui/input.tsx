import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * SafeBite Input — matches existing form surfaces (CustomOtherEntry,
 * IngredientReview): 44px minimum, 8px input radius, Surface background,
 * Border outline, 16px/26 text (prevents iOS focus zoom), and the shared
 * green focus outline. `aria-invalid` uses approved danger tokens for form
 * validation errors (C-2 allows form validation; never food-safety).
 */
const Input = ({ className, type, ...props }: React.ComponentProps<"input">) => {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "min-h-11 w-full min-w-0 rounded-input border border-border bg-surface px-3 text-[16px] leading-[26px] text-text placeholder:text-muted focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-danger aria-invalid:focus-visible:outline-danger",
        className
      )}
      {...props}
    />
  )
}

export { Input }
