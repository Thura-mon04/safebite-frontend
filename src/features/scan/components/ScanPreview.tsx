import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { BackIcon } from "@/components/icons/BackIcon";
import { ReplaceIcon } from "@/components/icons/ReplaceIcon";
import type { ScanErrorKind } from "../scanState";
import { ScanStatus } from "./ScanStatus";

interface ScanPreviewProps {
  previewUrl: string;
  error: ScanErrorKind | null;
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
  onAnalyze,
  onReplace,
  onManualReview,
}: ScanPreviewProps) => {
  const canAnalyze =
    error !== "upload-rejected" && error !== "preferences-rejected";

  return (
    <main className="min-h-dvh bg-text text-white">
      <div className="relative mx-auto flex min-h-dvh w-full max-w-[560px] flex-col">
        <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-3 px-4 pt-[max(1rem,env(safe-area-inset-top))]">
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

        <div className="flex min-h-[14rem] flex-1 items-center justify-center px-4 pb-6 pt-24">
          <img
            src={previewUrl}
            alt="ရွေးချယ်ထားသော အစားအစာ label ပုံ"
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
                className="w-full"
              >
                {error ? "ထပ်စမ်းမည်" : "Ingredients ကို ဖတ်မည်"}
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
