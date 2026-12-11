import * as React from "react";
import { cn } from "@/lib/utils";
import { Label as LabelPrimitive } from "radix-ui";

/**
 * SafeBite Label — Radix Label primitive (renders a native <label>, so
 * `htmlFor` associates it with form controls). Typography matches the
 * existing form labels: 14px/20 semibold in Text color.
 */
const Label = ({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) => {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "block text-[14px] leading-5 font-semibold text-text",
        className,
      )}
      {...props}
    />
  );
};

export { Label };
