import { Link, useRouterState } from "@tanstack/react-router";
import { ScanIcon } from "@/components/icons/ScanIcon";
import { cn } from "@/lib/utils";

type NavTabProps = {
  to: "/" | "/preferences";
  active: boolean;
  label: string;
};

const NavTab = ({ to, active, label }: NavTabProps) => {
  return (
    <Link
      to={to}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex min-h-16 min-w-0 flex-col items-center justify-center gap-1 rounded-pill px-2 text-[13px] font-semibold leading-[18px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        active ? "text-text" : "text-muted hover:text-text",
      )}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={cn(
          "h-1.5 w-1.5 rounded-pill",
          active ? "bg-primary" : "bg-transparent",
        )}
      />
    </Link>
  );
};

/**
 * Three-destination Home navigation: Home, Scan, Settings.
 *
 * The side destinations are text-only, with a small dot marking the active
 * page. Scan is the primary center action: a large Primary Green circle with
 * a white scan icon and an accessible name. It stays inside the bar so the
 * outline remains continuous. The bar only renders on Home so the scan flow
 * keeps its reference-style back path and the preferences form keeps its own
 * sticky save/cancel actions.
 */
export const BottomNav = () => {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  return (
    <nav
      lang="en"
      aria-label="Primary navigation"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <div className="pointer-events-auto mx-auto grid w-full max-w-[380px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1 rounded-pill border border-border bg-surface p-1.5 shadow-[0_18px_40px_-22px_rgba(38,51,44,0.35)]">
        <NavTab to="/" active={pathname === "/"} label="Home" />

        <Link
          to="/scan"
          aria-label="Scan food label"
          className="flex h-16 w-16 items-center justify-center justify-self-center rounded-pill bg-primary text-white shadow-[0_6px_14px_-10px_rgba(40,122,85,0.55)] transition-shadow hover:shadow-[0_8px_18px_-10px_rgba(40,122,85,0.65)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ScanIcon className="h-6 w-6" />
        </Link>

        <NavTab
          to="/preferences"
          active={pathname === "/preferences"}
          label="Settings"
        />
      </div>
    </nav>
  );
};
