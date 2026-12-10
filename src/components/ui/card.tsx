import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * SafeBite Card — Surface background, Border outline, 16px radius
 * (DESIGN-SYSTEM §5). A pure container: no built-in padding or shadow, so
 * screens keep their own layout (existing cards use p-4, shadow-lg, or
 * rounded-panel overrides via className). CardTitle/CardDescription match
 * the existing card header typography (14px/20 semibold title,
 * 13px/20 muted description).
 */
const Card = ({ className, ...props }: React.ComponentProps<"div">) => {
  return (
    <div
      data-slot="card"
      className={cn(
        "rounded-card border border-border bg-surface text-text",
        className,
      )}
      {...props}
    />
  )
}

const CardTitle = ({ className, ...props }: React.ComponentProps<"div">) => {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "text-[14px] leading-[20px] font-semibold text-text",
        className,
      )}
      {...props}
    />
  )
}

const CardDescription = ({
  className,
  ...props
}: React.ComponentProps<"div">) => {
  return (
    <div
      data-slot="card-description"
      className={cn("text-[13px] leading-[20px] text-muted", className)}
      {...props}
    />
  )
}

export { Card, CardTitle, CardDescription }
