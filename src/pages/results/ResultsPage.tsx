import { useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { PAGE_METADATA, usePageMetadata } from "@/lib/pageMetadata";
import { FlowSheet } from "@/components/layout/FlowSheet";
import { useSheetExit } from "@/components/layout/useSheetExit";
import { Button } from "@/components/ui/button";
import { InfoIcon } from "@/components/icons/InfoIcon";
import { useScan } from "../../features/scan/scanContext";
import {
  getIngredientDisplayStatus,
  INGREDIENT_STATUS_ACCENT,
  INGREDIENT_STATUS_COPY,
} from "../../features/scan/ingredientSummary";
import { AnalysisWarnings } from "../../features/scan/components/AnalysisWarnings";
import { IngredientStatusSummary } from "../../features/scan/components/IngredientStatusSummary";
import { PartialCoverageNotice } from "../../features/scan/components/PartialCoverageNotice";
import { EmptyResults } from "./components/EmptyResults";
import { LabelFacts } from "./components/LabelFacts";
import { MacroSummary } from "./components/MacroSummary";
import { NutritionDetails } from "./components/NutritionDetails";
import { PreferenceCheck } from "./components/PreferenceCheck";
import { ResultHeader } from "./components/ResultHeader";

/**
 * Results step, presented as the same animated bottom sheet as Review. It
 * rises over the label photo as the review sheet hands off, and dismissal
 * slides back down before the route change so the flow reads as one native
 * stack. Without a finished scan the full-page empty state stays the
 * fallback.
 */
export const ResultsPage = () => {
  usePageMetadata(PAGE_METADATA.results);
  const navigate = useNavigate();
  const { state, resetScan } = useScan();
  const label = state.analysis?.label;
  const { exitRequested, requestExit, handleExited } = useSheetExit();

  const dismissTo = (to: "/scan" | "/review") =>
    requestExit(() => navigate({ to }));

  if (!state.file || state.status !== "results") return <EmptyResults />;

  return (
    <FlowSheet
      title="အချက်အလက်ရလဒ်"
      backTo="/review"
      backLabel="ပြန်စစ်စာမျက်နှာသို့ ပြန်သွားရန်"
      previewUrl={state.previewUrl}
      onBack={() => dismissTo("/review")}
      exitRequested={exitRequested}
      onExited={handleExited}
      footer={
        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => dismissTo("/review")}
            className="min-h-12 flex-1 items-center justify-center border-text/15 bg-surface text-center leading-6"
          >
            ပြန်ပြင်မည်
          </Button>
          <Button
            type="button"
            size="lg"
            onClick={() =>
              // The scan is only cleared once the sheet has finished sliding
              // away, so the label photo stays on the backdrop throughout the
              // dismissal.
              requestExit(() => {
                resetScan();
                navigate({ to: "/scan" });
              })
            }
            className="flex-1 items-center justify-center text-center leading-6"
          >
            Scan အသစ်
          </Button>
        </div>
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="flex flex-col gap-6"
      >
        <ResultHeader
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

        {label && <PreferenceCheck concerns={label.healthConcerns} />}
        {label && <MacroSummary nutrition={label.nutrition} />}
        {label && <NutritionDetails nutrition={label.nutrition} />}

        <IngredientStatusSummary
          ingredients={state.reviewedIngredients}
          variant="results"
        />

        <section aria-labelledby="result-ingredients-title">
          <h2
            id="result-ingredients-title"
            className="text-[13px] leading-5 font-semibold text-text/80"
          >
            ပါဝင်ပစ္စည်းများ
          </h2>
          <p className="mt-1 text-[13px] leading-5 text-text/80">
            ဒီ label ထဲမှာ တွေ့ရတဲ့ ပါဝင်ပစ္စည်းအမည်တွေကို အောက်မှာ ပြထားပါတယ်။
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {state.reviewedIngredients.map((ingredient, index) => {
              const status = getIngredientDisplayStatus(ingredient);
              const uncertain = status === "uncertain";
              const accent = INGREDIENT_STATUS_ACCENT[status];
              return (
                <article
                  key={ingredient.id}
                  className={`rounded-card border border-l-4 p-4 ${
                    uncertain
                      ? "border-dashed border-text/25 bg-surface/60"
                      : "border-text/15 bg-surface"
                  } ${accent}`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="font-en w-6 shrink-0 pt-0.5 text-[13px] leading-5 font-bold tabular-nums text-tomato"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12px] leading-4.5 font-semibold text-muted">
                        ပါဝင်ပစ္စည်းအမည်
                      </p>
                      <p className="mt-1 text-[16px] leading-6.5 wrap-break-word text-text">
                        {ingredient.value || "မထည့်ရသေးပါ"}
                      </p>
                      {ingredient.source === "user-edited" &&
                        ingredient.originalValue && (
                          <p className="mt-1 text-[13px] leading-5 wrap-break-word text-muted">
                            မူရင်းအမည် · {ingredient.originalValue}
                          </p>
                        )}
                      {ingredient.source === "extracted" &&
                        ingredient.myanmarExplanation && (
                          <p className="mt-1 text-[14px] leading-6 wrap-break-word text-text/80">
                            {ingredient.myanmarExplanation}
                          </p>
                        )}
                      <span
                        className={`mt-2 inline-flex max-w-full items-center gap-1 rounded-pill px-2.5 py-1 text-[12px] leading-4.5 font-semibold ${
                          uncertain
                            ? "border border-text/20 bg-surface text-text"
                            : "border border-primary/20 bg-soft-green text-primary"
                        }`}
                      >
                        {uncertain && (
                          <InfoIcon className="mt-0 h-3.5 w-3.5 text-current" />
                        )}
                        အခြေအနေ · {INGREDIENT_STATUS_COPY[status]}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {state.manualInput && (
            <div className="mt-3 rounded-card border border-text/15 bg-surface p-3">
              <p className="text-[13px] font-semibold text-text">
                ကိုယ်တိုင်ထည့်ထားသောစာသား
              </p>
              <p className="mt-1 text-[14px] leading-5.5 whitespace-pre-wrap text-text">
                {state.manualInput}
              </p>
            </div>
          )}
        </section>

        {label && <LabelFacts label={label} />}

        <aside
          aria-label="အချက်အလက် သတိပြုရန်"
          className="flex gap-3"
        >
          <InfoIcon className="text-primary" />
          <p className="max-w-[62ch] text-[13px] leading-5 text-text/80">
            ဤရလဒ်ကို ဆေးဘက်ဆိုင်ရာ အကြံဉာဏ် သို့မဟုတ် အစားအစာဘေးကင်းကြောင်း
            အတည်ပြုချက်အဖြစ် အသုံးမပြုပါနှင့်။
          </p>
        </aside>
      </motion.div>
    </FlowSheet>
  );
};
