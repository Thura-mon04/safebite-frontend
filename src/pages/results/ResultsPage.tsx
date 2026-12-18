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
  INGREDIENT_STATUS_COPY,
} from "../../features/scan/ingredientSummary";
import { AnalysisNotice } from "../../features/scan/components/AnalysisNotice";
import { IngredientStatusSummary } from "../../features/scan/components/IngredientStatusSummary";
import { EmptyResults } from "./components/EmptyResults";
import { LabelFacts } from "./components/LabelFacts";
import { MacroSummary } from "./components/MacroSummary";
import { NutritionDetails } from "./components/NutritionDetails";
import { PreferenceCheck } from "./components/PreferenceCheck";
import { ResultHeader } from "./components/ResultHeader";

/**
 * The API preserves the original label string, including units and basis.
 * Compare only a single interpretable calorie amount; never pick one of
 * multiple columns. A plain number in the API's calories field denotes food
 * Calories (kcal). The basis is captured only when the label states it —
 * it is never inferred from surrounding context.
 */
type CalorieBasis = "serving" | "100g" | "100ml" | "package";

interface ParsedCalorie {
  value: number;
  basis: CalorieBasis | null;
}

const parseCalorieAmount = (
  raw: string | null | undefined,
): ParsedCalorie | null => {
  if (!raw) return null;

  const match = raw
    .trim()
    .match(
      /^(?:calories\s*:?\s*)?((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)\s*(?:kcal|calories?)?(?:\s*(?:per\s+|\/\s*)(serving|100\s*g|100\s*ml|package|container))?$/iu,
    );
  if (!match) return null;
  const value = Number(match[1].replace(/,/g, ""));
  if (!Number.isFinite(value) || value < 0) return null;

  const rawBasis = (match[2] ?? "").toLowerCase().replace(/\s+/g, "");
  const basis: CalorieBasis | null =
    rawBasis === "serving"
      ? "serving"
      : rawBasis === "100g"
        ? "100g"
        : rawBasis === "100ml"
          ? "100ml"
          : rawBasis === "package" || rawBasis === "container"
            ? "package"
            : null;
  return { value, basis };
};

/** Leading whole number only ("8", "8 servings"); anything else is unknown. */
const parseServingsPerContainer = (
  raw: string | null | undefined,
): number | null => {
  const match = raw?.trim().match(/^(\d+)\b/);
  if (!match) return null;
  const value = Number(match[1]);
  return Number.isSafeInteger(value) && value > 0 ? value : null;
};

const CALORIE_BASIS_COPY: Record<CalorieBasis, string> = {
  serving: "တစ်ကြိမ်စာလျှင်",
  "100g": "100 g လျှင်",
  "100ml": "100 ml လျှင်",
  package: "တစ်အထုပ်လျှင်",
};

const getCalorieSummary = (
  nutrition: LabelDetails["nutrition"] | undefined,
) => {
  const declared = nutrition?.calories?.trim() || null;
  const parsed = parseCalorieAmount(declared);
  // Preserve the label's missing value. A separate 4/4/9 estimate is only
  // possible when all three numeric macro quantities are present.
  const macros = !declared && nutrition ? getMacroBreakdown(nutrition) : null;
  const macroTotal = macros
    ? macros.protein.calories +
      macros.carbohydrates.calories +
      macros.fat.calories
    : null;
  const estimate =
    macroTotal !== null && Number.isFinite(macroTotal)
      ? Number(macroTotal.toFixed(2))
      : null;
  return { declared, parsed, estimate };
};

const exceedsCalorieTarget = (
  kcal: number | null,
  target: number | null,
): boolean =>
  kcal !== null &&
  Number.isFinite(kcal) &&
  target !== null &&
  Number.isSafeInteger(target) &&
  target > 0 &&
  kcal > target;

interface CalorieSummaryProps {
  nutrition: LabelDetails["nutrition"] | undefined;
  dailyCalorieTarget: number | null;
  servingSize: string | null | undefined;
  servingsPerContainer: string | null | undefined;
}

const formatCalories = (value: number): string =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 20 }).format(value);

const CalorieSummary = ({
  nutrition,
  dailyCalorieTarget,
  servingSize,
  servingsPerContainer,
}: CalorieSummaryProps) => {
  const { declared, parsed, estimate } = getCalorieSummary(nutrition);
  const kcal = parsed?.value ?? null;
  const basis = parsed?.basis ?? null;
  const estimated = kcal === null && estimate !== null;
  const amount = kcal ?? estimate;
  const overTarget = exceedsCalorieTarget(amount, dailyCalorieTarget);
  const servings = parseServingsPerContainer(servingsPerContainer);
  // Whole-pack total is arithmetic on label figures, shown only when the
  // label explicitly states a per-serving basis and a servings count.
  const packTotal =
    basis === "serving" && kcal !== null && servings !== null
      ? Number((kcal * servings).toFixed(2))
      : null;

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
            <h2
              id="calorie-summary-title"
              className="text-[14px] leading-6 font-bold text-text"
            >
              ကယ်လိုရီ
            </h2>
            <p className="mt-1 font-en text-[24px] leading-8 font-bold wrap-break-word tabular-nums text-text">
              {kcal !== null ? (
                <>
                  {formatCalories(kcal)}{" "}
                  <span className="text-[14px] font-semibold">kcal</span>
                </>
              ) : estimated && estimate !== null ? (
                <>
                  ≈ {formatCalories(estimate)}{" "}
                  <span className="text-[14px] font-semibold">kcal</span>
                </>
              ) : (
                "Not available"
              )}
            </p>
            {basis !== null ? (
              <p className="mt-1 text-[12px] leading-5 text-text/80">
                {CALORIE_BASIS_COPY[basis]}
                {basis === "serving" && servingSize && (
                  <>
                    {" · "}
                    <span className="font-en">{servingSize}</span>
                  </>
                )}
              </p>
            ) : (
              kcal !== null &&
              declared && (
                <p className="mt-1 text-[12px] leading-5 text-text/80">
                  Label တွင် ဖော်ပြထားသည် ·{" "}
                  <span className="font-en">{declared}</span>
                </p>
              )
            )}
            {estimated && estimate !== null && (
              <p className="mt-1 text-[12px] leading-5 text-text/80">
                ပရိုတင်း၊ ကာဗိုဟိုက်ဒရိတ်နှင့်အဆီတို့မှ တွက်ထားသော ခန့်မှန်းတန်ဖိုး
              </p>
            )}
          </div>
        </div>
        {packTotal !== null && servings !== null && kcal !== null && (
          <div className="mt-3 border-t border-primary/15 pt-3">
            <p className="text-[13px] leading-5 text-text/80">
              တစ်အထုပ်{" "}
              <span className="font-en">
                ({servings} × {formatCalories(kcal)})
              </span>{" "}
              · စုစုပေါင်း{" "}
              <span className="font-en font-semibold text-text">
                {formatCalories(packTotal)} kcal
              </span>
            </p>
            <p className="mt-0.5 text-[12px] leading-5 text-text/80">
              Label ပါ ကိန်းဂဏန်းများမှ တွက်ချက်ထားခြင်း
            </p>
          </div>
        )}
        <p className="mt-3 text-[12px] leading-5 text-text/80">
          ဒါဟာ Label ပါ ပမာဏသာဖြစ်ပြီး တစ်နေ့စုစုပေါင်း ကယ်လိုရီ မဟုတ်ပါ။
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
            {estimated
              ? "ခန့်မှန်းကယ်လိုရီ သတ်မှတ်ချက်ထက် ကျော်နေပါသည်"
              : "ကယ်လိုရီ သတ်မှတ်ချက်ထက် ကျော်နေပါသည်"}
          </AlertTitle>
          <AlertDescription className="leading-6">
            {estimated ? "ခန့်မှန်းပမာဏ" : "ယခု Label ပါ ပမာဏ"} ({estimated && "≈ "}
            {formatCalories(amount)} kcal) သည် သတ်မှတ်ချက် (
            {formatCalories(dailyCalorieTarget)} kcal) ထက် များနေပါသည်။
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

        <AnalysisNotice
          fields={
            state.analysis?.coverage === "partial"
              ? (label?.unreadableFields ?? [])
              : []
          }
          warnings={label?.warnings ?? []}
        />

        {/* Calorie calculation is the step's primary purpose, so it leads
            before the preference checks, which support it. */}
        <CalorieSummary
          nutrition={label?.nutrition}
          dailyCalorieTarget={dailyCalorieTarget}
          servingSize={label?.servingSize}
          servingsPerContainer={label?.servingsPerContainer}
        />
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

          <div className="mt-2 divide-y divide-text/10 border-t border-text/10">
            {state.reviewedIngredients.map((ingredient) => {
              const status = getIngredientDisplayStatus(ingredient);
              const uncertain = status === "uncertain";
              return (
                <div
                  key={ingredient.id}
                  className="flex items-start gap-3 py-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[16px] leading-6.5 wrap-break-word text-text">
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
                        <p className="mt-1.5 text-[14px] leading-6 wrap-break-word text-text/80">
                          {ingredient.myanmarExplanation}
                        </p>
                      )}
                  </div>
                  {status !== "readable" && (
                    <span
                      className={`inline-flex max-w-full shrink-0 items-center gap-1 rounded-pill px-2.5 py-1 text-[12px] leading-4.5 font-semibold ${
                        uncertain
                          ? "border border-text/20 bg-surface text-text"
                          : "border border-primary/20 bg-soft-green text-primary"
                      }`}
                    >
                      {uncertain && (
                        <InfoIcon className="mt-0 h-3.5 w-3.5 text-current" />
                      )}
                      {INGREDIENT_STATUS_COPY[status]}
                    </span>
                  )}
                </div>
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

        <LabelFacts label={label} />
      </motion.div>
    </FlowSheet>
  );
};
