import { Link } from "@tanstack/react-router";
import { PAGE_METADATA, usePageMetadata } from "@/lib/pageMetadata";
import { FlowShell } from "@/components/layout/FlowShell";
import { Button } from "@/components/ui/button";
import { InfoIcon } from "@/components/icons/InfoIcon";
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
      <section aria-labelledby="results-hero-title">
        {state.analysis?.source === "mock-demo" && (
          <p className="inline-flex items-center gap-2 rounded-pill border border-text/15 bg-surface px-3 py-1 text-[12px] leading-4.5 font-semibold text-primary">
            နမူနာရလဒ်
          </p>
        )}
        <h2
          id="results-hero-title"
          className="mt-2 text-[26px] leading-9 font-bold tracking-[-0.02em] text-text"
        >
          {label?.productName ?? "ပြန်စစ်ထားတဲ့ ပါဝင်ပစ္စည်းများ"}
        </h2>
        <p className="mt-2 max-w-[38ch] text-[16px] leading-6.5 text-text/90">
          သင်ပြင်ဆင်ပြီးထားတဲ့ အချက်အလက်ကို အောက်မှာကြည့်နိုင်ပါတယ်။
        </p>

        {state.previewUrl && (
          <img
            src={state.previewUrl}
            alt="စစ်ဆေးထားသော အစားအစာ label ပုံ"
            className="mt-4 h-36 w-full rounded-card border border-text/15 bg-surface object-contain p-2 sm:h-44"
          />
        )}
      </section>

      <section
        aria-label="ရလဒ်အကျဉ်းချုပ်"
        className="grid grid-cols-3 divide-x divide-text/10 border-y border-text/10 py-3"
      >
        <ResultStat value={totalCount} label="စုစုပေါင်း" tone="primary" />
        <ResultStat value={uncertainCount} label="မသေချာ" tone="muted" />
        <ResultStat value={editedCount} label="ပြင်ထား" tone="muted" />
      </section>

      <section aria-labelledby="result-ingredients-title">
        <h2
          id="result-ingredients-title"
          className="text-[13px] leading-5 font-semibold text-text/80"
        >
          ပါဝင်ပစ္စည်း {totalCount} မျိုး
        </h2>
        <p className="mt-1 text-[13px] leading-5 text-muted">
          ဒီ label ထဲမှာ တွေ့ရတဲ့ ပါဝင်ပစ္စည်းအမည်တွေကို အောက်မှာ ပြထားပါတယ်။
        </p>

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
                className={`rounded-card border p-4 ${
                  uncertain
                    ? "border-dashed border-text/25 bg-surface/60"
                    : "border-text/15 bg-surface"
                }`}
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
                      အခြေအနေ · {status}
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

        {state.analysis?.coverage === "partial" && (
          <div
            role="status"
            className="mt-3 flex gap-2.5 border-t border-text/10 pt-3 text-[13px] leading-5 text-text/80"
          >
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>
              ဖတ်မရသေးသောစာသားရှိပါသည်။ အချက်အလက်ကို အတည်ပြုရန် လိုအပ်ပါသည်။
            </span>
          </div>
        )}
      </section>

      {label && <LabelDetails label={label} />}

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
