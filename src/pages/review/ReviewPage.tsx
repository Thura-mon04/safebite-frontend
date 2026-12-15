import { useEffect, useRef } from "react";
import { useNavigate, useRouter } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { PAGE_METADATA, usePageMetadata } from "@/lib/pageMetadata";
import { FlowSheet } from "@/components/layout/FlowSheet";
import { useSheetExit } from "@/components/layout/useSheetExit";
import { Button } from "@/components/ui/button";
import { useScan } from "../../features/scan/scanContext";
import { AnalysisLoading } from "../../features/scan/components/AnalysisLoading";
import { AnalysisWarnings } from "../../features/scan/components/AnalysisWarnings";
import { ScanExitGuard } from "../../features/scan/components/ScanExitGuard";
import { IngredientReview } from "../../features/scan/components/IngredientReview";
import { IngredientStatusSummary } from "../../features/scan/components/IngredientStatusSummary";
import { ManualIngredientInput } from "../../features/scan/components/ManualIngredientInput";
import { PartialCoverageNotice } from "../../features/scan/components/PartialCoverageNotice";
import { EmptyReview } from "./components/EmptyReview";
import { ReviewHeader } from "./components/ReviewHeader";

/** Statuses that belong inside the review sheet rather than the empty page. */
const SHEET_STATUSES = ["processing", "review", "results", "error"];

/**
 * Review step, presented as the animated bottom sheet. It owns every phase of
 * the analysis hand-off: `processing` shows the honest loading state inside
 * the sheet, a finished analysis crossfades to the editable ingredient list,
 * and a failure slides the sheet back down to the scan step, which owns the
 * error UI. Without a scan there is no sheet — the full-page empty state
 * stays the fallback.
 */
export const ReviewPage = () => {
  usePageMetadata(PAGE_METADATA.review);
  const navigate = useNavigate();
  const router = useRouter();
  const { state, updateIngredient, setManualInput, setResults } = useScan();
  const label = state.analysis?.label;
  const { exitRequested, requestExit, handleExited } = useSheetExit();

  const dismissTo = (to: "/scan" | "/review") =>
    requestExit(() => navigate({ to }));

  // Analysis failures return to the scan step, which owns every error state.
  // If the sheet was already visible the dismissal animates first; if the
  // failure raced the route change the hand-back is immediate, because a sheet
  // that has not started rising cannot be missed.
  const prevStatusRef = useRef(state.status);
  const errorHandledRef = useRef(false);
  useEffect(() => {
    const prev = prevStatusRef.current;
    prevStatusRef.current = state.status;
    if (
      state.status !== "error" ||
      errorHandledRef.current ||
      !state.file
    ) {
      return;
    }
    errorHandledRef.current = true;
    const sheetWasUp = ["processing", "review", "results"].includes(prev);
    if (sheetWasUp) {
      requestExit(() => navigate({ to: "/scan", replace: true }));
    } else {
      navigate({ to: "/scan", replace: true });
    }
  }, [state.status, state.file, navigate, requestExit]);

  // Warm the results chunk so "ရလဒ်ကြည့်မည်" can present the next sheet
  // without the route pending page appearing in between.
  useEffect(() => {
    void router.preloadRoute({ to: "/results" });
  }, [router]);

  if (!state.file || !SHEET_STATUSES.includes(state.status)) {
    return <EmptyReview />;
  }

  const loading = state.status === "processing" || state.status === "error";
  const showFooter = state.status !== "processing";

  return (
    <>
      <ScanExitGuard />
      <FlowSheet
        title="ပါဝင်ပစ္စည်းကို ပြန်စစ်မယ်"
        backTo="/scan"
        backLabel="စကင်န်စာမျက်နှာသို့ ပြန်သွားရန်"
        previewUrl={state.previewUrl}
        onBack={() => dismissTo("/scan")}
        exitRequested={exitRequested}
        onExited={handleExited}
        footer={
          showFooter ? (
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                disabled={state.status === "error"}
                onClick={() => dismissTo("/scan")}
                className="min-h-12 flex-1 items-center justify-center border-text/15 bg-surface text-center leading-6"
              >
                နောက်သို့
              </Button>
              <Button
                type="button"
                size="lg"
                disabled={state.status === "error"}
                onClick={() => {
                  // Forward action keeps the flow moving: the review sheet
                  // hands straight over and the results sheet plays its own
                  // rise, so only one sheet is ever in motion.
                  setResults();
                  navigate({ to: "/results" });
                }}
                className="flex-1 items-center justify-center text-center leading-6"
              >
                ရလဒ်ကြည့်မည်
              </Button>
            </div>
          ) : undefined
        }
      >
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="flex min-h-full flex-col items-center justify-center"
            >
              <AnalysisLoading />
            </motion.div>
          ) : (
            <motion.div
              key="review"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="flex flex-col gap-6"
            >
              <ReviewHeader
                previewUrl={state.previewUrl}
                productName={label?.productName}
                brand={label?.brand}
                servingSize={label?.servingSize}
                servingsPerContainer={label?.servingsPerContainer}
              />

              {state.analysis?.coverage === "partial" && (
                <PartialCoverageNotice fields={label?.unreadableFields ?? []} />
              )}

              <AnalysisWarnings warnings={label?.warnings ?? []} />

              <section
                aria-labelledby="original-text-title"
                className="rounded-card border border-primary/15 bg-surface p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2
                      id="original-text-title"
                      className="text-[13px] leading-5 font-semibold text-text/80"
                    >
                      မူရင်းပါဝင်ပစ္စည်းအမည်များ
                    </h2>
                    <p className="mt-1 text-[13px] leading-5 text-muted">
                      မူရင်းစာသားကို မပြောင်းဘဲ သိမ်းထားပါတယ်။
                    </p>
                  </div>
                  <span className="shrink-0 rounded-pill bg-soft-green px-2.5 py-1 text-[11px] leading-4 font-semibold text-primary">
                    မူရင်း
                  </span>
                </div>
                <pre className="mt-3 max-h-44 overflow-auto rounded-input border border-primary/10 bg-soft-green/40 px-3 py-3 font-my text-[14px] leading-6 whitespace-pre-wrap wrap-break-word text-text">
                  {state.originalExtractedText ||
                    "မူရင်းစာသား မရရှိပါ။ ကိုယ်တိုင်ထည့်သွင်းနိုင်ပါတယ်။"}
                </pre>
              </section>

              <IngredientStatusSummary
                ingredients={state.reviewedIngredients}
                variant="review"
              />

              <IngredientReview
                ingredients={state.reviewedIngredients}
                onChange={updateIngredient}
              />
              <ManualIngredientInput
                value={state.manualInput}
                onChange={setManualInput}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </FlowSheet>
    </>
  );
};
