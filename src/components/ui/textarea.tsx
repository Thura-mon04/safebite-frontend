import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * SafeBite Textarea — matches ManualIngredientInput exactly: Background
 * surface (distinct from the white Input surface), 8px input radius,
 * 16px/26 text, resize-y, and the shared green focus outline. `aria-invalid`
 * uses approved danger tokens for form validation errors (C-2).
 */
const Textarea = ({ className, ...props }: React.ComponentProps<"textarea">) => {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "rounded-input border-border bg-background text-text placeholder:text-muted focus-visible:border-primary focus-visible:outline-primary aria-invalid:border-danger aria-invalid:focus-visible:outline-danger flex w-full resize-y border px-3 py-3 text-[16px] leading-6.5 focus-visible:outline-0 disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
};

export { Textarea };
