import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { AlertCircle } from "lucide-react"

/**
 * SafeBite Alert — matches SaveErrorAlert: Surface + Border + 16px radius,
 * `role="alert"`, 14px/20 text, icon + title + explanation structure
 * (DESIGN-SYSTEM §5).
 *
 * Variants:
 * - `default`: neutral surface (existing error-card look, structure and
 *   copy distinguish it — not color alone).
 * - `destructive`: approved danger surface/border/text (C-1). Reserved for
 *   system errors and destructive-action feedback — NEVER food-safety
 *   verdicts (C-2). A destructive Alert always renders an icon so error
 *   communication is icon + text, never color alone (C-2).
 *
 * `icon` accepts any node (decorative — the wrapper is aria-hidden); pass a
 * custom icon to match existing pill-wrapped icons. The default variant has
 * no icon unless one is provided.
 */
const alertVariants = cva(
  "relative flex w-full items-start gap-3 rounded-card border border-border px-4 py-3 text-[14px] leading-[20px]",
  {
    variants: {
      variant: {
        default: "bg-surface text-text",
        destructive: "bg-danger-surface border-danger-border text-danger-text",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

const Alert = ({
  className,
  variant,
  icon,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof alertVariants> & {
    icon?: React.ReactNode
  }) => {
  // Destructive alerts ALWAYS carry an icon (C-2: icon + text, never color
  // alone) — an explicit null/undefined icon falls back to the default.
  const resolvedIcon =
    variant === "destructive" && (icon === undefined || icon === null) ? (
      <AlertCircle aria-hidden="true" className="h-4 w-4" />
    ) : (
      icon
    )

  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    >
      {resolvedIcon && (
        <span
          data-slot="alert-icon"
          aria-hidden="true"
          className="mt-0.5 flex shrink-0 items-center justify-center"
        >
          {resolvedIcon}
        </span>
      )}
      <div data-slot="alert-body" className="min-w-0 flex-1">
        {children}
      </div>
    </div>
  )
}

const AlertTitle = ({ className, ...props }: React.ComponentProps<"div">) => {
  return (
    <div
      data-slot="alert-title"
      className={cn("text-[14px] leading-[20px] font-semibold", className)}
      {...props}
    />
  )
}

const AlertDescription = ({
  className,
  ...props
}: React.ComponentProps<"div">) => {
  return (
    <div
      data-slot="alert-description"
      className={cn("mt-1 text-[14px] leading-[20px]", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription }
