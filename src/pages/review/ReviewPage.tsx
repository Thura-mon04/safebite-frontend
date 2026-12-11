import { Link, useNavigate } from "@tanstack/react-router";
import { PAGE_METADATA, usePageMetadata } from "@/lib/pageMetadata";
import { FlowShell } from "@/components/layout/FlowShell";
import { SoftGreenPanel } from "@/components/layout/SoftGreenPanel";
import { Button } from "@/components/ui/button";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { TextIcon } from "@/components/icons/TextIcon";
import { useScan } from "../../features/scan/scanContext";
import { ScanExitGuard } from "../../features/scan/components/ScanExitGuard";
import { IngredientReview } from "../../features/scan/components/IngredientReview";
import { ManualIngredientInput } from "../../features/scan/components/ManualIngredientInput";
import { EmptyReview } from "./components/EmptyReview";

export const ReviewPage = () => {
  usePageMetadata(PAGE_METADATA.review);
  const navigate = useNavigate();
  const { state, updateIngredient, setManualInput, setResults } = useScan();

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
      <div className="flex flex-col gap-4">
        <section aria-labelledby="review-hero-title">
          <SoftGreenPanel>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[13px] font-semibold leading-5 text-primary">
                  အဆင့် ၂ · ပြန်စစ်ရန်
                </p>
                <h2
                  id="review-hero-title"
                  className="mt-1 text-[20px] font-bold leading-7 text-text"
                >
                  ဖတ်ထားတာ မှန်ရဲ့လား
                </h2>
                <p className="mt-2 max-w-[34ch] text-[16px] leading-6.5 text-text/70">
                  မသေချာတာတွေကို ပြင်ပြီးမှ ရလဒ်ကို ဆက်ကြည့်ပါ။
                </p>
              </div>
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-pill bg-surface text-primary shadow-sm"
              >
                <CheckIcon />
              </span>
            </div>
            {state.previewUrl && (
              <img
                src={state.previewUrl}
                alt="ပြန်စစ်ရန် ရွေးထားသော အစားအစာ label ပုံ"
                className="relative mt-5 h-32 w-full rounded-card border border-border bg-surface object-contain p-2 sm:h-40"
              />
            )}
          </SoftGreenPanel>
        </section>

        {state.analysis?.coverage === "partial" && (
          <p role="status" className="rounded-card border border-border bg-subtle p-3 text-[14px] leading-6 text-text">
            Label အချက်အလက်အချို့ကို မဖတ်နိုင်ပါ။ ဖတ်ရသည့် အချက်အလက်များကို ပြန်စစ်နိုင်ပါသည်။
          </p>
        )}
        <section
          aria-labelledby="original-text-title"
          className="rounded-card border border-border bg-surface p-5 sm:p-6"
        >
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-pill bg-soft-green text-primary"
            >
              <TextIcon />
            </span>
            <div>
              <h2
                id="original-text-title"
                className="text-[16px] font-bold leading-6.5 text-text"
              >
                မူရင်းပါဝင်ပစ္စည်းအမည်များ
              </h2>
              <p className="text-[12px] leading-4.5 text-muted">
                မူရင်းစာသားကို မပြောင်းဘဲ သိမ်းထားပါတယ်။
              </p>
            </div>
          </div>
          <pre className="mt-4 max-h-44 overflow-auto whitespace-pre-wrap wrap-break-word rounded-input bg-subtle px-3 py-3 font-my text-[14px] leading-[24px] text-text">
            {state.originalExtractedText || "မူရင်းစာသား မရရှိပါ။ ကိုယ်တိုင်ထည့်သွင်းနိုင်ပါတယ်။"}
          </pre>
        </section>

        <IngredientReview
          ingredients={state.reviewedIngredients}
          onChange={updateIngredient}
        />
        <ManualIngredientInput
          value={state.manualInput}
          onChange={setManualInput}
        />
        <div className="flex gap-3">
          <Button
            asChild
            variant="outline"
            className="min-h-12 flex-1 items-center justify-center text-center leading-6"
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
      </div>
    </FlowShell>
  );
};
