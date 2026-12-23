import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { BackIcon } from "@/components/icons/BackIcon";
import { HomeIcon } from "@/components/icons/HomeIcon";
import { Button } from "@/components/ui/button";

type FlowSheetBackTo = "/scan" | "/review";

interface FlowSheetProps {
  title: string;
  backTo: FlowSheetBackTo;
  backLabel: string;
  eyebrow?: string;
  /** Captured label photo shown on the dark backdrop above the sheet. */
  previewUrl?: string | null;
  /** Sticky action bar rendered at the bottom of the sheet. */
  footer?: ReactNode;
  /** Called when the header back control is activated. */
  onBack: () => void;
  /**
   * Optional header Home control (Results only), rendered opposite the back
   * control so navigation stays in the header and the footer holds only the
   * step's paired actions. Review leaves it unset.
   */
  onHome?: () => void;
  /**
   * While true the sheet slides down and `onExited` fires once the animation
   * finishes (immediately under reduced motion), so the caller can delay its
   * navigation until the sheet is gone.
   */
  exitRequested?: boolean;
  onExited: () => void;
  children: ReactNode;
}

/**
 * Full-height bottom sheet for the Review and Results steps. The captured
 * label stays visible on the dark backdrop above the sheet — the same
 * composition as ScanPreview — while the white panel carries the step header,
 * a scrollable content region, and the sticky action bar.
 *
 * The sheet springs up on entry and slides down before a dismiss navigation,
 * so route changes read as a native sheet dismissal. `prefers-reduced-motion`
 * collapses the slide to an instant state change and notifies the caller
 * right away.
 */
export const FlowSheet = ({
  title,
  backTo,
  backLabel,
  eyebrow = "SafeBite",
  previewUrl,
  footer,
  onBack,
  onHome,
  exitRequested = false,
  onExited,
  children,
}: FlowSheetProps) => {
  const reduceMotion = useReducedMotion();
  const notifiedRef = useRef(false);

  // Reduced motion has no slide to wait for, so the dismissal is handed back
  // in the same tick; otherwise `onAnimationComplete` reports the exit.
  useEffect(() => {
    if (!exitRequested || !reduceMotion || notifiedRef.current) return;
    notifiedRef.current = true;
    onExited();
  }, [exitRequested, reduceMotion, onExited]);

  const exiting = exitRequested && !reduceMotion;

  const handleExitComplete = () => {
    // Entry animations report completion too; only an exit may notify.
    if (!exiting || notifiedRef.current) return;
    notifiedRef.current = true;
    onExited();
  };

  const handleBack = (event: MouseEvent<HTMLAnchorElement>) => {
    // Dismissal runs through the exit animation instead of an instant route
    // change; the href stays for middle-click and copy-link behavior.
    event.preventDefault();
    onBack();
  };

  return (
    // `reducedMotion="user"` reaches every motion child of the sheet — the
    // entry/exit slide and the content crossfades inside the pages — so
    // transforms drop out under `prefers-reduced-motion` without each page
    // having to opt in.
    <MotionConfig reducedMotion="user">
      <main className="flex h-dvh flex-col bg-text text-white">
        <div className="mx-auto flex h-full w-full max-w-180 flex-col">
          {/* Label photo peeking above the sheet keeps the scanned product in
              context on the backdrop; it is decorative because ReviewHeader and
              ResultHeader already expose the same image with real alt text. */}
          <div
            aria-hidden="true"
            className="flex h-28 shrink-0 items-center justify-center px-6 pt-[max(0.5rem,env(safe-area-inset-top))] sm:h-36"
          >
            {previewUrl && (
              <img
                src={previewUrl}
                alt=""
                className="max-h-full w-auto max-w-[60%] rounded-[20px] border border-white/15 object-contain shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]"
              />
            )}
          </div>

          <motion.section
            initial={reduceMotion ? false : { y: "100%" }}
            animate={{ y: exiting ? "100%" : 0 }}
            transition={{
              type: "spring",
              stiffness: 380,
              damping: 38,
              mass: 0.9,
            }}
            onAnimationComplete={handleExitComplete}
            className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-t-panel bg-surface text-text shadow-[0_-20px_50px_-30px_rgba(0,0,0,0.6)]"
          >
            <div
              aria-hidden="true"
              className="mx-auto mt-3 h-1 w-10 shrink-0 rounded-pill bg-border"
            />

            <header className="shrink-0 border-b border-text/10 px-4 pt-3 pb-3 sm:px-6">
              <div className="flex items-center gap-3">
                <Button
                  asChild
                  variant="outline"
                  size="icon"
                  className="shrink-0 border-text/15 bg-surface text-text hover:bg-surface"
                >
                  <Link
                    to={backTo}
                    aria-label={backLabel}
                    data-scan-back-link
                    onClick={handleBack}
                  >
                    <BackIcon />
                  </Link>
                </Button>
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] leading-4.5 font-semibold text-text/60">
                    {eyebrow}
                  </p>
                  <h1 className="text-balance text-[22px] leading-8 font-bold text-text sm:text-[24px] sm:leading-[32px]">
                    {title}
                  </h1>
                </div>
                {onHome && (
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="ပင်မစာမျက်နှာသို့ သွားရန်"
                    onClick={onHome}
                    className="shrink-0 border-text/15 bg-surface text-text hover:bg-surface"
                  >
                    <HomeIcon />
                  </Button>
                )}
              </div>
            </header>

            <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-contain px-4 pt-4 pb-6 sm:px-6">
              {children}
            </div>

            {footer && (
              <footer className="shrink-0 border-t border-text/10 bg-surface px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
                {footer}
              </footer>
            )}
          </motion.section>
        </div>
      </main>
    </MotionConfig>
  );
};
