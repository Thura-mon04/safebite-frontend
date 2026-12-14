import { Link, useNavigate } from "@tanstack/react-router";
import { PAGE_METADATA, usePageMetadata } from "@/lib/pageMetadata";
import { FlowShell } from "@/components/layout/FlowShell";
import { Button } from "@/components/ui/button";
import { InfoIcon } from "@/components/icons/InfoIcon";
import { useScan } from "../../features/scan/scanContext";
import { ScanExitGuard } from "../../features/scan/components/ScanExitGuard";
import { IngredientReview } from "../../features/scan/components/IngredientReview";
import { IngredientStatusSummary } from "../../features/scan/components/IngredientStatusSummary";
import { ManualIngredientInput } from "../../features/scan/components/ManualIngredientInput";
import { EmptyReview } from "./components/EmptyReview";
import { ReviewHeader } from "./components/ReviewHeader";

export const ReviewPage = () => {
  usePageMetadata(PAGE_METADATA.review);
  const navigate = useNavigate();
  const { state, updateIngredient, setManualInput, setResults } = useScan();
  const label = state.analysis?.label;

  if (!state.file || !["review", "results"].includes(state.status)) {
    return <EmptyReview />;
  }

  return (
    <FlowShell
      title="ပါဝင်ပစ္စည်းကို ပြန်စစ်မယ်"
      backTo="/scan"
      backLabel="စကင်န်စာမျက်နှာသို့ ပြန်သွားရန်"
    >
      <ScanExitGuard />

      <ReviewHeader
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
            Label အချက်အလက်အချို့ကို မဖတ်နိုင်ပါ။ ဖတ်ရသည့် အချက်အလက်များကို
            ပြန်စစ်နိုင်ပါသည်။
          </span>
        </p>
      )}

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

      <div className="flex gap-3 pt-1">
        <Button
          asChild
          variant="outline"
          className="min-h-12 flex-1 items-center justify-center border-text/15 bg-surface text-center leading-6"
        >
          <Link to="/scan">နောက်သို့</Link>
        </Button>
        <Button
          size="lg"
          onClick={() => {
            setResults();
            navigate({ to: "/results" });
          }}
          className="flex-1 items-center justify-center text-center leading-6"
        >
          ရလဒ်ကြည့်မည်
        </Button>
      </div>
    </FlowShell>
  );
};
