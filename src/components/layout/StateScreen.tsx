import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

interface StateScreenProps {
  titleId: string;
  title: string;
  description: string;
  actions?: ReactNode;
  children?: ReactNode;
  icon?: ReactNode;
  code?: string;
  tone?: "neutral" | "danger";
  role?: "status" | "alert";
  ariaLive?: "polite" | "assertive";
  busy?: boolean;
}

/**
 * Shared full-page state composition for empty, not-found, error, and route
 * loading screens. It keeps the Pantry Paper canvas, SafeBite lockup, and
 * centered content rhythm used by the focused scan flow.
 *
 * State meaning is always carried by the heading and body copy; the icon and
 * color are supporting cues only.
 */
export const StateScreen = ({
  titleId,
  title,
  description,
  actions,
  children,
  icon,
  code,
  tone = "neutral",
  role,
  ariaLive,
  busy,
}: StateScreenProps) => {
  return (
    <main className="flex min-h-dvh flex-col bg-paper">
      <div className="mx-auto flex w-full max-w-180 flex-1 flex-col px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-10 sm:px-6 sm:py-10">
        <header className="flex items-center">
          <Link
            to="/"
            aria-label="SafeBite ပင်မစာမျက်နှာ"
            className="-ml-2 flex min-h-11 items-center rounded-input px-2 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <img
              src="/logo.svg"
              alt="SafeBite"
              width={1102}
              height={304}
              className="h-10 w-auto sm:h-11"
            />
          </Link>
        </header>

        <div className="flex flex-1 items-center py-8">
          <section
            aria-labelledby={titleId}
            aria-live={ariaLive}
            aria-busy={busy}
            role={role}
            className="w-full text-center"
          >
            {icon && (
              <span
                aria-hidden="true"
                className={cn(
                  "mx-auto flex h-16 w-16 items-center justify-center rounded-card border border-primary/15 bg-soft-green",
                  tone === "danger" ? "text-danger" : "text-primary",
                )}
              >
                {icon}
              </span>
            )}

            {code && (
              <p
                className={cn(
                  "font-en text-[72px] leading-none font-bold tracking-[-0.02em] tabular-nums",
                  "text-text/85 sm:text-[96px]",
                  icon ? "mt-6" : "mt-0",
                  tone === "danger" ? "text-danger" : "text-text/85",
                )}
              >
                {code}
              </p>
            )}

            <h1
              id={titleId}
              className={cn(
                "text-balance text-[26px] leading-9 font-bold tracking-[-0.02em] text-text",
                code ? "mt-4" : icon ? "mt-5" : "mt-0",
              )}
            >
              {title}
            </h1>
            <p className="mx-auto mt-2 max-w-[34ch] text-[16px] leading-6.5 text-text/90">
              {description}
            </p>

            {children}

            {actions && (
              <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row">
                {actions}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};
