import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * SafeBite Skeleton — neutral loading placeholder. Uses `bg-subtle` (the
 * SafeBite muted SURFACE) — never `bg-muted`, which means secondary TEXT.
 * Decorative (`aria-hidden`): loading meaning is carried by the named,
 * honest loading status next to it (DESIGN-SYSTEM §5 Loading). The
 * reduced-motion guard in index.css stops the pulse animation.
 */
const Skeleton = ({ className, ...props }: React.ComponentProps<"div">) => {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn("rounded-input bg-subtle animate-pulse", className)}
      {...props}
    />
  );
};

export { Skeleton };
