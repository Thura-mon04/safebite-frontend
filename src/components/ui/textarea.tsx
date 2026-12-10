import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * SafeBite Textarea — matches ManualIngredientInput exactly: Background
 * surface (distinct from the white Input surface), 8px input radius,
 * 16px/26 text, resize-y, and the shared green focus outline. `aria-invalid`
 * uses approved danger tokens for form validation errors (C-2).
 */
const Textarea = ({
  className,
  ...props
}: React.ComponentProps<"textarea">) => {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex w-full rounded-input border border-border bg-background px-3 py-3 text-[16px] leading-[26px] text-text resize-y placeholder:text-muted focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-danger aria-invalid:focus-visible:outline-danger",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
