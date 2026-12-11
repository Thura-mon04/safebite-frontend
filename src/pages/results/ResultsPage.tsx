import { Link } from "@tanstack/react-router";
import { PAGE_METADATA, usePageMetadata } from "@/lib/pageMetadata";
import { FlowShell } from "@/components/layout/FlowShell";
import { SoftGreenPanel } from "@/components/layout/SoftGreenPanel";
import { Button } from "@/components/ui/button";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { InfoIcon } from "@/components/icons/InfoIcon";
import { LeafIcon } from "@/components/icons/LeafIcon";
import { useScan } from "../../features/scan/scanContext";
import { EmptyResults } from "./components/EmptyResults";
import { LabelDetails } from "./components/LabelDetails";
import { ResultStat } from "./components/ResultStat";

export const ResultsPage = () => {
  usePageMetadata(PAGE_METADATA.results);
  const { state, resetScan } = useScan();
  const uncertainCount = state.reviewedIngredients.filter(
    (ingredient) => ingredient.status === "uncertain",
  ).length;
  const editedCount = state.reviewedIngredients.filter(
    (ingredient) => ingredient.source === "user-edited",
  ).length;
  const totalCount = state.reviewedIngredients.length;
  const label = state.analysis?.label;

  if (!state.file || state.status !== "results") return <EmptyResults />;

  return (
    <FlowShell
      title="အချက်အလက်ရလဒ်"
      backTo="/review"
      backLabel="ပြန်စစ်စာမျက်နှာသို့ ပြန်သွားရန်"
    >
      <div className="flex flex-col gap-4">
        <section aria-labelledby="results-hero-title">
          <SoftGreenPanel>
            <div className="flex items-start justify-between gap-4">
              <div>
                {state.analysis?.source === "mock-demo" && (
                  <span className="inline-flex rounded-pill bg-surface px-3 py-1 text-[12px] font-semibold leading-4.5 text-primary">
                    နမူနာရလဒ်
                  </span>
                )}
                <h2
                  id="results-hero-title"
                  className="mt-3 text-[20px] font-bold leading-7 text-text"
                >
                  {label?.productName ?? "ပြန်စစ်ထားတဲ့ ပါဝင်ပစ္စည်းများ"}
                </h2>
                <p className="mt-2 max-w-[34ch] text-[16px] leading-6.5 text-text/70">
                  သင်ပြင်ဆင်ပြီးထားတဲ့ အချက်အလက်ကို အောက်မှာကြည့်နိုင်ပါတယ်။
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
                alt="စစ်ဆေးထားသော အစားအစာ label ပုံ"
                className="relative mt-5 h-28 w-full rounded-card border border-border bg-surface object-contain p-2 sm:h-36"
              />
            )}
          </SoftGreenPanel>
        </section>

        <section
          aria-label="ရလဒ်အကျဉ်းချုပ်"
          className="grid grid-cols-3 gap-2 rounded-card border border-border bg-surface p-3 sm:gap-3 sm:p-4"
        >
          <ResultStat value={totalCount} label="စုစုပေါင်း" tone="green" />
          <ResultStat value={uncertainCount} label="မသေချာ" tone="subtle" />
          <ResultStat value={editedCount} label="ပြင်ထား" tone="background" />
        </section>

        <section
          aria-labelledby="result-ingredients-title"
          className="rounded-card border border-border bg-surface p-5 sm:p-6"
        >
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-pill bg-soft-green text-primary"
            >
              <LeafIcon />
            </span>
            <div>
              <h2
                id="result-ingredients-title"
                className="text-[20px] font-bold leading-7 text-text"
              >
                ပါဝင်ပစ္စည်း {totalCount} မျိုး
              </h2>
              <p className="text-[12px] leading-4.5 text-muted">
                ဒီ label ထဲမှာ တွေ့ရတဲ့ ပါဝင်ပစ္စည်းအမည်တွေကို အောက်မှာ ပြထားပါတယ်။
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {state.reviewedIngredients.map((ingredient, index) => {
              const uncertain = ingredient.status === "uncertain";
              const status =
                ingredient.source === "user-edited"
                  ? "သင်ပြင်ထားသည်"
                  : ingredient.source === "manual"
                    ? "ကိုယ်တိုင်ထည့်ထားသည်"
                    : uncertain
                      ? "မသေချာ"
                      : "ဖတ်နိုင်သည်";
              return (
                <article
                  key={ingredient.id}
                  className={`rounded-card border p-4 ${uncertain ? "border-dashed border-border bg-subtle/60" : "border-border bg-surface"}`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 pt-1 shrink-0 items-center justify-center rounded-pill bg-soft-green text-sm font-bold text-primary"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12px] font-semibold leading-4.5 text-muted">
                        ပါဝင်ပစ္စည်းအမည်
                      </p>
                      <p className="mt-1 wrap-break-word text-[16px] leading-6.5 text-text">
                        {ingredient.value || "မထည့်ရသေးပါ"}
                      </p>
                      {ingredient.source === "user-edited" && ingredient.originalValue && (
                        <p className="mt-1 wrap-break-word text-[13px] leading-5 text-muted">
                          မူရင်းအမည် · {ingredient.originalValue}
                        </p>
                      )}
                      {ingredient.source === "extracted" && ingredient.myanmarExplanation && (
                        <p className="mt-1 wrap-break-word text-[14px] leading-6 text-text/70">
                          {ingredient.myanmarExplanation}
                        </p>
                      )}
                      <span
                        className={`mt-2 inline-flex max-w-full items-center gap-1 rounded-pill px-2.5 py-1 text-center text-[12px] font-semibold leading-4.5 ${uncertain ? "border border-border bg-surface text-text" : "bg-soft-green text-primary"}`}
                      >
                        {uncertain && (
                          <InfoIcon className="mt-0 h-3.5 w-3.5 text-current" />
                        )}
                        အခြေအနေ · {status}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {state.manualInput && (
            <div className="mt-3 rounded-card border border-border bg-subtle p-3">
              <p className="text-[13px] font-semibold text-text">
                ကိုယ်တိုင်ထည့်ထားသောစာသား
              </p>
              <p className="mt-1 whitespace-pre-wrap text-[14px] leading-5.5 text-text">
                {state.manualInput}
              </p>
            </div>
          )}
          {state.analysis?.coverage === "partial" && (
            <div
              role="status"
              className="mt-3 flex gap-2 rounded-card border border-border bg-subtle p-3 text-[13px] leading-5 text-text/70"
            >
              <InfoIcon />
              <span>ဖတ်မရသေးသောစာသားရှိပါသည်။ အချက်အလက်ကို အတည်ပြုရန် လိုအပ်ပါသည်။</span>
            </div>
          )}
        </section>

        {label && <LabelDetails label={label} />}

        <aside className="flex gap-3 rounded-card border border-border bg-subtle px-4 py-3.5">
          <span
            aria-hidden="true"
            className="flex size-7 items-center shrink-0 justify-center rounded-pill bg-surface/80"
          >
            <InfoIcon className="size-5 mb-px" />
          </span>
          <div>
            <p className="text-[14px] font-semibold leading-5 text-text">
              အချက်အလက်အတွက်သာ
            </p>
            <p className="mt-1 text-[13px] leading-5.25 text-text/70">
              ဤရလဒ်ကို ဆေးဘက်ဆိုင်ရာ အကြံဉာဏ် သို့မဟုတ် အစားအစာဘေးကင်းကြောင်း အတည်ပြုချက်အဖြစ် အသုံးမပြုပါနှင့်။
            </p>
          </div>
        </aside>

        <div className="flex gap-3">
          <Button
            asChild
            variant="outline"
            className="min-h-12 flex-1 items-center justify-center text-center leading-6"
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
      </div>
    </FlowShell>
  );
};
