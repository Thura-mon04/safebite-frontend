import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SoftGreenPanelProps {
  children: ReactNode;
  className?: string;
}

/**
 * Flat soft-green surface for flow heroes and empty states.
 *
 * It mirrors the current Home direction: one calm surface, no gradient wash
 * and no blurred glow. Green stays an accent and never communicates
 * ingredient or safety status.
 */
export const SoftGreenPanel = ({
  children,
  className,
}: SoftGreenPanelProps) => {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-panel bg-soft-green p-5 sm:p-6",
        className,
      )}
    >
      {children}
    </div>
  );
};
