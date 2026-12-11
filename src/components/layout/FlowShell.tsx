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
 * Shared back/title header for the Scan → Review → Results flow.
 * The back control is a utility action, so it keeps the approved input radius
 * (the Home preferences pill is a separate, approved header CTA).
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
        variant="ghost"
        size="icon"
        className="shrink-0 bg-soft-green text-primary shadow-none hover:bg-primary hover:text-white"
      >
        <Link to={backTo} aria-label={backLabel} data-scan-back-link>
          <BackIcon />
        </Link>
      </Button>
      <div className="min-w-0">
        <p className="text-[13px] font-semibold leading-[20px] text-primary">
          {eyebrow}
        </p>
        <h1 className="text-balance text-[24px] font-bold leading-[32px] text-text">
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
   * focused single-panel states such as upload and analysis loading; long,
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
    <main className="flex min-h-dvh flex-col bg-background">
      <div
        className={cn(
          "mx-auto flex w-full max-w-180 flex-1 flex-col px-4 pb-8 pt-4 sm:px-6 sm:pb-10 sm:pt-8",
          !centerContent && "gap-5",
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
