import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { HomeIcon } from "@/components/icons/HomeIcon";
import { ScanIcon } from "@/components/icons/ScanIcon";
import { SlidersIcon } from "@/components/icons/SlidersIcon";
import { cn } from "@/lib/utils";

type NavTabProps = {
  to: "/" | "/preferences";
  active: boolean;
  label: string;
  icon: ReactNode;
};

const NavTab = ({ to, active, label, icon }: NavTabProps) => {
  return (
    <Link
      to={to}
      search={{}}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex min-h-11 min-w-0 items-center justify-center rounded-pill py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        active ? "text-primary" : "text-muted hover:text-text",
      )}
    >
      <span className="[&>svg]:h-5.5 [&>svg]:w-5.5">{icon}</span>
    </Link>
  );
};

/**
 * Three-destination Home navigation: Home, Scan, Settings.
 *
 * The side destinations are icon-only, with an accessible name on each link.
 * Scan is the primary center action: a 48px Primary Green circle with a white
 * barcode-scan icon, kept inside the bar so the pill stays continuous. The bar
 * is a small 264px pill, borderless with a soft shadow, matching the Home paper
 * composition. It only renders on Home so the scan flow keeps its
 * reference-style back path and the preferences form keeps its own sticky
 * save/cancel actions.
 */
export const BottomNav = () => {
  const location = useRouterState({
    select: (state) => state.location,
  });

  return (
    <nav
      lang="en"
      aria-label="Primary navigation"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <div className="pointer-events-auto mx-auto grid w-full max-w-66 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center rounded-pill bg-surface px-1.5 py-1 shadow-[0_6px_18px_-8px_rgba(38,51,44,0.28)]">
        <NavTab
          to="/"
          active={location.pathname === "/" && location.search.view !== "progress"}
          label="Home"
          icon={<HomeIcon />}
        />

        <Link
          to="/scan"
          aria-label="Scan food label"
          className="flex h-12 w-12 items-center justify-center justify-self-center rounded-pill bg-primary text-white shadow-[0_5px_12px_-5px_rgba(40,122,85,0.55)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ScanIcon className="size-5.5" />
        </Link>

        <NavTab
          to="/preferences"
          active={location.pathname === "/preferences"}
          label="Settings"
          icon={<SlidersIcon />}
        />
      </div>
    </nav>
  );
};
