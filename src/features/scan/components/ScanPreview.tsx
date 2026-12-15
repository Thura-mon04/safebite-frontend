import { Link } from "@tanstack/react-router";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { BackIcon } from "@/components/icons/BackIcon";
import { ReplaceIcon } from "@/components/icons/ReplaceIcon";
import type { ScanErrorKind } from "../scanState";
import { ScanStatus } from "./ScanStatus";

interface ScanPreviewProps {
  previewUrl: string;
  error: ScanErrorKind | null;
  /** True while the analysis request is in flight but the sheet has not taken over yet. */
  busy: boolean;
  onAnalyze: () => void;
  onReplace: () => void;
  onManualReview: () => void;
}

/**
 * Photo-first review step. The captured label stays large on the dark surface
 * while the white bottom sheet carries the single next action, matching the
 * focused scan flow instead of adding another card page.
 */
export const ScanPreview = ({
  previewUrl,
  error,
  busy,
  onAnalyze,
  onReplace,
  onManualReview,
}: ScanPreviewProps) => {
  const canAnalyze =
    error !== "upload-rejected" && error !== "preferences-rejected";

  const reduceMotion = useMotionValue(0);
  useEffect(() => {
    // motion's useReducedMotion() reads the preference only once at mount
    // (its source carries a TODO for live updates), so subscribe here. The
    // flag enters the transform below as a MotionValue input, which keeps
    // style.scale a MotionValue at all times — swapping between a MotionValue
    // and a static number would leave motion's inline transform behind and
    // the photo would stay shrunk after the preference changes.
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => reduceMotion.set(query.matches ? 1 : 0);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, [reduceMotion]);

  const { scrollYProgress, scrollYLength } = useScroll();
  // Scroll-linked zoom: scrolling down shrinks the photo to 90% of its size
  // and scrolling back to the top restores it. Progress is normalized across
  // whatever scroll range the viewport leaves, so the full range is reached
  // on any device instead of stalling part-way. motion's progress() returns
  // 1 for a zero-length range, which would report a page that cannot scroll
  // as "fully scrolled" and leave the photo shrunk at rest — so gate on the
  // measured range: no scrollable range means the photo stays at 100%.
  const scale = useTransform<number, number>(
    [scrollYProgress, scrollYLength, reduceMotion],
    ([progress, length, reduce]) =>
      reduce || length === 0 ? 1 : 1 - progress * 0.1,
  );

  return (
    <main className="min-h-dvh bg-text text-white">
      <div className="relative mx-auto flex min-h-dvh w-full max-w-[560px] flex-col">
        {/* The control row sticks to the top while the page scrolls, so back,
            the status pill, and replace stay reachable over the photo. Opaque
            `bg-text` matches the surface below, so it is invisible at rest and
            content passes cleanly behind it once pinned. */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 bg-text px-4 pt-[max(1rem,env(safe-area-inset-top))]">
          <Link
            to="/"
            data-scan-back-link
            aria-label="ပင်မစာမျက်နှာသို့ ပြန်သွားရန်"
            className="flex h-11 w-11 items-center justify-center rounded-input border border-white/30 bg-text/75 text-white transition-colors hover:bg-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <BackIcon />
          </Link>

          <p className="rounded-pill bg-text/75 px-3 py-1.5 text-[13px] font-semibold leading-5 text-white">
            Label စစ်ဆေးရန်
          </p>

          <button
            type="button"
            onClick={onReplace}
            aria-label="ပုံပြန်ရွေးရန်"
            className="flex h-11 w-11 items-center justify-center rounded-input border border-white/30 bg-text/75 text-white transition-colors hover:bg-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ReplaceIcon />
          </button>
        </header>

        {/* The header now occupies flow space, so the old `pt-24` overlay
            clearance becomes ordinary padding. */}
        <div className="flex min-h-[14rem] flex-1 items-center justify-center px-4 pt-4 pb-6">
          <motion.img
            src={previewUrl}
            alt="ရွေးချယ်ထားသော အစားအစာ label ပုံ"
            style={{ scale }}
            className="max-h-[56vh] w-auto max-w-full rounded-[20px] border border-white/15 object-contain shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)] sm:max-h-[58vh]"
          />
        </div>

        <section
          aria-labelledby="preview-title"
          className="relative z-10 rounded-t-panel bg-surface px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 text-text sm:px-7"
        >
          <div
            aria-hidden="true"
            className="mx-auto h-1 w-10 rounded-pill bg-border"
          />

          <p className="mt-4 text-[13px] font-semibold leading-5 text-primary">
            ပုံအဆင်သင့်ဖြစ်ပါပြီ
          </p>
          <h2
            id="preview-title"
            className="mt-1 text-[24px] font-bold leading-8 text-text"
          >
            Label ကို စစ်ဆေးပါ
          </h2>
          <p className="mt-2 text-[14px] leading-5.5 text-muted">
            ပုံမှန် label ကို ဖတ်နိုင်မလား စစ်ပြီးမှ ဆက်သွားပါ။
          </p>

          {error && <ScanStatus error={error} />}
          {error === "preferences-rejected" && (
            <Button asChild variant="outline" className="mt-3">
              <Link to="/preferences">ရွေးချယ်မှုများကို ပြင်မည်</Link>
            </Button>
          )}

          {canAnalyze && (
            <div className="mt-5 flex flex-col gap-2">
              <Button
                type="button"
                size="lg"
                onClick={onAnalyze}
                disabled={busy}
                aria-busy={busy}
                className="w-full"
              >
                {busy
                  ? "Label ကို ဖတ်နေပါတယ်…"
                  : error
                    ? "ထပ်စမ်းမည်"
                    : "Ingredients ကို ဖတ်မည်"}
              </Button>
              {error === "unreadable-label" && (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={onManualReview}
                  className="w-full"
                >
                  စာသားကို ကိုယ်တိုင်ထည့်မည်
                </Button>
              )}
            </div>
          )}

          <Button
            type="button"
            variant="ghost"
            onClick={onReplace}
            className="mt-2 w-full"
          >
            ပုံပြန်ရွေးမည်
          </Button>
        </section>
      </div>
    </main>
  );
};
