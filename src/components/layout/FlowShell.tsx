import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BackIcon } from "@/components/icons/BackIcon";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FlowBackTo = "/" | "/scan" | "/review";

interface FlowHeaderProps {
  title: string;
  backTo: FlowBackTo;
  backLabel: string;
  eyebrow?: string;
}

/**
 * Shared back/title header for the Scan → Review → Results flow, on the same
 * Pantry Paper canvas as Home. The back control is a quiet white square; the
 * eyebrow stays small so the page title leads.
 */
export const FlowHeader = ({
  title,
  backTo,
  backLabel,
  eyebrow = "SafeBite",
}: FlowHeaderProps) => {
  return (
    <header className="flex items-center gap-3">
      <Button
        asChild
        variant="outline"
        size="icon"
        className="shrink-0 border-text/15 bg-surface text-text hover:bg-surface"
      >
        <Link to={backTo} aria-label={backLabel} data-scan-back-link>
          <BackIcon />
        </Link>
      </Button>
      <div className="min-w-0">
        <p className="text-[12px] leading-4.5 font-semibold text-text/60">
          {eyebrow}
        </p>
        <h1 className="text-balance text-[22px] leading-8 font-bold text-text sm:text-[24px] sm:leading-[32px]">
          {title}
        </h1>
      </div>
    </header>
  );
};

interface FlowShellProps extends FlowHeaderProps {
  children: ReactNode;
  /**
   * Vertically centers the content in the space below the header. Use this for
   * focused single-panel states such as camera errors and analysis loading; long,
   * scrollable flow pages keep the default top alignment.
   */
  centerContent?: boolean;
}

/** Keeps every inner-flow page on the same width and rhythm as Home. */
export const FlowShell = ({
  title,
  backTo,
  backLabel,
  eyebrow,
  children,
  centerContent = false,
}: FlowShellProps) => {
  return (
    <main className="flex min-h-dvh flex-col bg-paper">
      <div
        className={cn(
          "mx-auto flex w-full max-w-180 flex-1 flex-col px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-10 sm:px-6 sm:pt-8 sm:pb-12",
          !centerContent && "gap-6",
        )}
      >
        <FlowHeader
          title={title}
          backTo={backTo}
          backLabel={backLabel}
          eyebrow={eyebrow}
        />
        {centerContent ? (
          <div className="flex flex-1 items-center py-6">
            <div className="w-full">{children}</div>
          </div>
        ) : (
          children
        )}
      </div>
    </main>
  );
};
