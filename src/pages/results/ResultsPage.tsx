import { Link } from "@tanstack/react-router";
import { PAGE_METADATA, usePageMetadata } from "@/lib/pageMetadata";
import { FlowShell } from "@/components/layout/FlowShell";
import { Button } from "@/components/ui/button";
import { InfoIcon } from "@/components/icons/InfoIcon";
import { useScan } from "../../features/scan/scanContext";
import {
  getIngredientDisplayStatus,
  INGREDIENT_STATUS_ACCENT,
  INGREDIENT_STATUS_COPY,
} from "../../features/scan/ingredientSummary";
import { IngredientStatusSummary } from "../../features/scan/components/IngredientStatusSummary";
import { EmptyResults } from "./components/EmptyResults";
import { LabelFacts } from "./components/LabelFacts";
import { MacroSummary } from "./components/MacroSummary";
import { NutritionDetails } from "./components/NutritionDetails";
import { PreferenceCheck } from "./components/PreferenceCheck";
import { ResultHeader } from "./components/ResultHeader";

export const ResultsPage = () => {
  usePageMetadata(PAGE_METADATA.results);
  const { state, resetScan } = useScan();
  const label = state.analysis?.label;

  if (!state.file || state.status !== "results") return <EmptyResults />;

  return (
    <FlowShell
      title="အချက်အလက်ရလဒ်"
      backTo="/review"
      backLabel="ပြန်စစ်စာမျက်နှာသို့ ပြန်သွားရန်"
    >
      <ResultHeader
        previewUrl={state.previewUrl}
        productName={label?.productName}
        brand={label?.brand}
        servingSize={label?.servingSize}
        servingsPerContainer={label?.servingsPerContainer}
        isDemo={state.analysis?.source === "mock-demo"}
      />

      {state.analysis?.coverage === "partial" && (
        <p
          role="status"
          className="flex gap-2.5 border-y border-text/10 py-3 text-[13px] leading-5 text-text/80"
        >
          <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <span>
            ဖတ်မရသေးသောစာသားရှိပါသည်။ အချက်အလက်ကို အတည်ပြုရန် လိုအပ်ပါသည်။
          </span>
        </p>
      )}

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

      <aside aria-label="အချက်အလက် သတိပြုရန်" className="flex gap-3">
        <InfoIcon className="text-primary" />
        <p className="max-w-[62ch] text-[13px] leading-5 text-text/80">
          ဤရလဒ်ကို ဆေးဘက်ဆိုင်ရာ အကြံဉာဏ် သို့မဟုတ် အစားအစာဘေးကင်းကြောင်း
          အတည်ပြုချက်အဖြစ် အသုံးမပြုပါနှင့်။
        </p>
      </aside>

      <div className="flex gap-3 pt-1">
        <Button
          asChild
          variant="outline"
          className="min-h-12 flex-1 items-center justify-center border-text/15 bg-surface text-center leading-6"
        >
          <Link to="/review">ပြန်ပြင်မည်</Link>
        </Button>
        <Button
          asChild
          size="lg"
          className="flex-1 items-center justify-center text-center leading-6"
        >
          <Link to="/scan" onClick={resetScan}>
            Scan အသစ်
          </Link>
        </Button>
      </div>
    </FlowShell>
  );
};
