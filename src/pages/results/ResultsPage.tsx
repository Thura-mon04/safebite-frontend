import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Flame, TriangleAlert } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { getMacroBreakdown } from "@/lib/nutrition";
import { readDailyCalorieTarget } from "@/features/preferences/PreferencesSetupPage";
import type { LabelDetails } from "@/services/analysisService.interface";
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
 * The API preserves the original label string, including units. Compare only
 * a single interpretable calorie amount; never pick one of multiple columns.
 * A plain number in the API's calories field denotes food Calories (kcal).
 */
const parseCalorieAmount = (raw: string | null | undefined): number | null => {
  if (!raw) return null;

  const match = raw.trim().match(
    /^(?:calories\s*:?\s*)?((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)\s*(?:kcal|calories?)?(?:\s*(?:per\s+|\/\s*)(?:serving|100\s*g|100\s*ml|package|container))?$/iu,
  );
  if (!match) return null;
  const value = Number(match[1].replace(/,/g, ""));
  return Number.isFinite(value) && value >= 0 ? value : null;
};

const getCalorieSummary = (
  nutrition: LabelDetails["nutrition"] | undefined,
) => {
  const declared = nutrition?.calories?.trim() || null;
  const kcal = parseCalorieAmount(declared);
  // Preserve the label's missing value. A separate 4/4/9 estimate is only
  // possible when all three numeric macro quantities are present.
  const macros = !declared && nutrition ? getMacroBreakdown(nutrition) : null;
  const macroTotal = macros
    ? macros.protein.calories + macros.carbohydrates.calories + macros.fat.calories
    : null;
  const estimate = macroTotal !== null && Number.isFinite(macroTotal)
    ? Number(macroTotal.toFixed(2))
    : null;
  return { declared, kcal, estimate };
};

const exceedsCalorieTarget = (
  kcal: number | null,
  target: number | null,
): boolean =>
  kcal !== null && Number.isFinite(kcal) &&
  target !== null && Number.isSafeInteger(target) && target > 0 &&
  kcal > target;

interface CalorieSummaryProps {
  nutrition: LabelDetails["nutrition"] | undefined;
  dailyCalorieTarget: number | null;
}

const formatCalories = (value: number): string =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 20 }).format(value);

const CalorieSummary = ({
  nutrition,
  dailyCalorieTarget,
}: CalorieSummaryProps) => {
  const { declared, kcal, estimate } = getCalorieSummary(nutrition);
  const estimated = kcal === null && estimate !== null;
  const amount = kcal ?? estimate;
  const overTarget = exceedsCalorieTarget(amount, dailyCalorieTarget);

  return (
    <section aria-labelledby="calorie-summary-title" className="space-y-3">
      <div className="rounded-card border border-primary/15 bg-soft-green/60 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-input bg-surface text-primary"
          >
            <Flame className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="calorie-summary-title" className="text-[14px] leading-6 font-bold text-text">
              ကယ်လိုရီ
            </h2>
            <p className="mt-1 font-en text-[24px] leading-8 font-bold wrap-break-word tabular-nums text-text">
              {kcal !== null
                ? <>{formatCalories(kcal)} <span className="text-[14px] font-semibold">kcal</span></>
                : declared ?? "Not available"}
            </p>
            {kcal !== null && declared && (
              <p className="mt-1 text-[12px] leading-5 text-text/80">
                Label တွင် ဖော်ပြထားသည် · <span className="font-en">{declared}</span>
              </p>
            )}
            {estimated && estimate !== null && (
              <div className="mt-2">
                <p className="text-[13px] leading-5 text-text/80">
                  ပရိုတင်း၊ ကာဗိုဟိုက်ဒရိတ်နှင့် အဆီတို့မှ တွက်ထားသော ခန့်မှန်းတန်ဖိုး
                </p>
                <p className="mt-1 font-en text-[20px] leading-7 font-bold text-text">
                  ≈ {formatCalories(estimate)} kcal
                </p>
              </div>
            )}
          </div>
        </div>
        <p className="mt-3 text-[12px] leading-5 text-text/80">
          Label ပါ ပမာဏကိုသာ ပြထားခြင်းဖြစ်ပြီး တစ်နေ့တာ စားသုံးပြီးသော စုစုပေါင်း ကယ်လိုရီ မဟုတ်ပါ။
        </p>
        {dailyCalorieTarget !== null && amount === null && (
          <p className="mt-1 text-[12px] leading-5 text-text/80">
            ကယ်လိုရီပမာဏကို အတည်ပြု၍ မရသေးသောကြောင့် သတ်မှတ်ချက်နှင့် မနှိုင်းယှဉ်နိုင်ပါ။
          </p>
        )}
      </div>
      {overTarget && dailyCalorieTarget !== null && amount !== null && (
        <Alert
          icon={<TriangleAlert className="size-4" />}
          className="border-preference-review-border bg-preference-review-surface text-preference-review-text"
        >
          <AlertTitle>
            {estimated ? "ခန့်မှန်းကယ်လိုရီ သတ်မှတ်ချက်ထက် ကျော်နေပါသည်" : "ကယ်လိုရီ သတ်မှတ်ချက်ထက် ကျော်နေပါသည်"}
          </AlertTitle>
          <AlertDescription className="leading-6">
            {estimated ? "Label မှ တွက်ထားသော ခန့်မှန်းပမာဏ" : "ယခု Label ပါ ပမာဏ"} ({estimated && "≈ "}{formatCalories(amount)} kcal) သည်
            သင်ထည့်ထားသော တစ်နေ့တာ သတ်မှတ်ချက် ({formatCalories(dailyCalorieTarget)} kcal) ထက် များနေပါသည်။
            ဤနှိုင်းယှဉ်မှုသည် စားသုံးပြီးသော တစ်နေ့တာပမာဏကို မတွက်ပါ။
          </AlertDescription>
        </Alert>
      )}
    </section>
  );
};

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
  const [dailyCalorieTarget] = useState(readDailyCalorieTarget);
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
        <CalorieSummary
          nutrition={label?.nutrition}
          dailyCalorieTarget={dailyCalorieTarget}
        />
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
