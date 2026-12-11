import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SoftGreenPanelProps {
  children: ReactNode;
  className?: string;
}

/**
 * Home-style soft-green surface for flow heroes and empty states.
 *
 * The white top wash keeps it airy; the warm and green glows are purely
 * decorative (aria-hidden) and never communicate ingredient or safety status.
 */
export const SoftGreenPanel = ({
  children,
  className,
}: SoftGreenPanelProps) => {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-panel bg-soft-green p-5 sm:p-6",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,var(--color-surface),transparent)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-pill bg-food-accent/15 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-12 h-40 w-40 rounded-pill bg-primary/10 blur-3xl"
      />
      <div className="relative">{children}</div>
    </div>
  );
};
