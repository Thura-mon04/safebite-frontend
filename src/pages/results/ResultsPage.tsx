import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Flame, TriangleAlert } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import {
  exceedsCalorieTarget,
  getCalorieSummary,
  getPackageCalories,
  parseServingsPerContainer,
  type CalorieBasis,
} from "@/lib/nutrition";
import {
  hasIntakeEntry,
  localDay,
  readCalorieTarget,
  readFirstScanFeedback,
  readIntakePlan,
  readReminderSubscription,
  saveFirstScanFeedback,
  saveIntakeEntry,
  type IntakePlan,
} from "@/lib/storage";
import { recordReminderIntakeActivity } from "@/services/reminderService.http";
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
import { ExpiryNotice } from "./components/ExpiryNotice";

const CALORIE_BASIS_COPY: Record<CalorieBasis, string> = {
  serving: "တစ်ကြိမ်စာလျှင်",
  "100g": "100 g လျှင်",
  "100ml": "100 ml လျှင်",
  package: "တစ်အထုပ်လျှင်",
};

interface CalorieSummaryProps {
  nutrition: LabelDetails["nutrition"] | undefined;
  calorieTarget: number | null;
  intakePlan: IntakePlan | null;
  servingSize: string | null | undefined;
  servingsPerContainer: string | null | undefined;
}

const formatCalories = (value: number): string =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 20 }).format(value);

const CalorieSummary = ({
  nutrition,
  calorieTarget,
  intakePlan,
  servingSize,
  servingsPerContainer,
}: CalorieSummaryProps) => {
  const { declared, parsed, estimate, partialNutrients } =
    getCalorieSummary(nutrition);
  const kcal = parsed?.value ?? null;
  const basis = parsed?.basis ?? null;
  const estimated = kcal === null && estimate !== null;
  const amount = kcal ?? estimate;
  const overTarget = exceedsCalorieTarget(amount, calorieTarget);
  const servings = parseServingsPerContainer(servingsPerContainer);
  const packTotal = getPackageCalories(parsed, servings);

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
                "N/A"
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
            {amount === null && partialNutrients && (
              <p className="mt-1 text-[12px] leading-5 text-text/80">
                {partialNutrients.source === "total_carbohydrates"
                  ? "Label ပါ ကာဗိုဟိုက်ဒရိတ်မှ ခန့်မှန်းစွမ်းအင်"
                  : partialNutrients.source === "sugars_and_fibre"
                    ? "Label ပါ သကြားနှင့် အမျှင်ဓာတ်မှ ခန့်မှန်းစွမ်းအင်"
                    : partialNutrients.source === "total_sugars"
                      ? "Label ပါ သကြားမှ ခန့်မှန်းစွမ်းအင်"
                      : "Label ပါ အမျှင်ဓာတ်မှ ခန့်မှန်းစွမ်းအင်"}
                {" · ≈ "}
                {formatCalories(partialNutrients.calories)} kcal
                {" · "}အစားအစာတစ်ခုလုံး၏ ကယ်လိုရီ မဟုတ်ပါ။ အခြားစွမ်းအင်ရင်းမြစ်များကြောင့်
                ကွာခြားနိုင်ပါသည်။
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
        {calorieTarget !== null && amount === null && (
          <p className="mt-1 text-[12px] leading-5 text-text/80">
            ကယ်လိုရီပမာဏကို အတည်ပြု၍ မရသေးသောကြောင့် သတ်မှတ်ချက်နှင့် မနှိုင်းယှဉ်နိုင်ပါ။
          </p>
        )}
      </div>
      {overTarget && calorieTarget !== null && amount !== null && (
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
            {formatCalories(calorieTarget)} kcal /{" "}
            {intakePlan === "weekly" ? "week" : "day"}) ထက် များနေပါသည်။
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
  const declaredCalories = getCalorieSummary(label?.nutrition).parsed;
  const [intakePlan] = useState(readIntakePlan);
  const [calorieTarget] = useState(() =>
    readCalorieTarget(intakePlan ?? "daily"),
  );
  const [intakeError, setIntakeError] = useState("");
  const { exitRequested, requestExit, handleExited } = useSheetExit();

  const dismissTo = (to: "/scan" | "/review") =>
    requestExit(() => navigate({ to }));

  const leaveResults = () =>
    requestExit(() => {
      resetScan();
      void navigate({ to: "/", search: {} });
    });

  const alreadySaved = state.scanId ? hasIntakeEntry(state.scanId) : false;
  const canSaveCalories = Boolean(state.scanId && declaredCalories);
  const confirmResults = () => {
    if (state.scanId && declaredCalories) {
      const foodName = label?.productName ?? label?.brand;
      const result = saveIntakeEntry({
        scanId: state.scanId,
        day: localDay(new Date()),
        calories: declaredCalories.value,
        ...(foodName ? { foodName } : {}),
      });
      if (result === "unavailable") {
        setIntakeError("ဤစက်တွင် မှတ်တမ်း မသိမ်းနိုင်ပါ။ ထပ်စမ်းကြည့်ပါ။");
        return;
      }
      if (result === "saved") {
        if (readFirstScanFeedback() === "eligible")
          saveFirstScanFeedback("ready");
        const reminder = readReminderSubscription();
        if (reminder)
          void recordReminderIntakeActivity(reminder.deviceToken).catch(
            () => undefined,
          );
      }
    }
    requestExit(() => {
      resetScan();
      void navigate({ to: "/", search: { view: "progress" } });
    });
  };

  if (!state.file || state.status !== "results") return <EmptyResults />;

  return (
    <>
      <FlowSheet
        title="အချက်အလက်ရလဒ်"
        backTo="/review"
        backLabel="ပြန်စစ်စာမျက်နှာသို့ ပြန်သွားရန်"
        previewUrl={state.previewUrl}
        onBack={() => dismissTo("/review")}
        onHome={leaveResults}
        exitRequested={exitRequested}
        onExited={handleExited}
        footer={
          <div className="space-y-3">
            <p className="text-[13px] leading-5 text-text/80">
              {alreadySaved
                ? "ဤကယ်လိုရီပမာဏကို မှတ်တမ်းတင်ပြီးပါပြီ။"
                : canSaveCalories && declaredCalories
                  ? `အတည်ပြုပါက ${formatCalories(declaredCalories.value)} kcal${declaredCalories.basis ? ` (${CALORIE_BASIS_COPY[declaredCalories.basis]})` : " (Label ပါ ကယ်လိုရီအခြေခံ မသိရှိပါ)"} ကို သင့်ကယ်လိုရီမှတ်တမ်းတွင် ထည့်ပါမည်။ သင်အမှန်တကယ် စားသုံးခဲ့သော ပမာဏနှင့် ကိုက်ညီကြောင်း Label တွင် စစ်ဆေးပါ။`
                  : "Label ပါ ကယ်လိုရီပမာဏ မရရှိသဖြင့် ကယ်လိုရီမှတ်တမ်းတွင် မထည့်နိုင်ပါ။"}
            </p>
            {intakeError && (
              <p role="alert" className="text-[13px] text-danger-text">
                {intakeError}
              </p>
            )}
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
                onClick={confirmResults}
                className="flex-1 items-center justify-center text-center leading-6"
              >
                {canSaveCalories && !alreadySaved ? "မှတ်တမ်းတင်မည်" : "မှတ်တမ်းကြည့်မည်"}
              </Button>
            </div>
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

          {label && <ExpiryNotice label={label} />}

          <AnalysisNotice
            fields={
              state.analysis?.coverage === "partial"
                ? (label?.unreadableFields ?? [])
                : []
            }
            warnings={(label?.warnings ?? []).filter(
              (warning) =>
                label?.expiryStatus !== "expired" ||
                (warning.trim() !==
                  "This product has expired. Do not consume it." &&
                  warning.trim() !== label.expiryAlert?.trim()),
            )}
          />

          {/* Calorie calculation is the step's primary purpose, so it leads
            before the preference checks, which support it. */}
          <CalorieSummary
            nutrition={label?.nutrition}
            calorieTarget={calorieTarget}
            intakePlan={intakePlan}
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
    </>
  );
};
