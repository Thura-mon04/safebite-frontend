import { Link, useNavigate } from "@tanstack/react-router";
import { PAGE_METADATA, usePageMetadata } from "@/lib/pageMetadata";
import { Button } from "@/components/ui/button";
import { ReplaceIcon } from "@/components/icons/ReplaceIcon";
import { useScan } from "./scanContext";
import { AnalysisLoading } from "./components/AnalysisLoading";
import { ScanExitGuard } from "./components/ScanExitGuard";
import { ScanStatus } from "./components/ScanStatus";
import { UploadPanel } from "./components/UploadPanel";
import { ImageQualityTips } from "./components/ImageQualityTips";
import { ScanShell } from "./components/ScanShell";

export const ScanPage = () => {
  usePageMetadata(PAGE_METADATA.scan);
  const navigate = useNavigate();
  const { state, analyze, resetScan, enterManualReview } = useScan();

  if (state.status === "processing") {
    return (
      <ScanShell centerContent>
        <AnalysisLoading />
        <ScanExitGuard />
      </ScanShell>
    );
  }

  const handleAnalyze = async () => {
    if (await analyze()) navigate({ to: "/review" });
  };

  const showPreview = Boolean(state.file && state.previewUrl);

  return (
    <ScanShell centerContent={!showPreview}>
      <ScanExitGuard />
      {state.file && state.previewUrl ? (
        <section
          aria-labelledby="preview-title"
          className="rounded-panel border border-border bg-surface p-5 sm:p-6"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[13px] font-semibold leading-5 text-primary">
                ပုံအဆင်သင့်ဖြစ်ပါပြီ
              </p>
              <h2
                id="preview-title"
                className="mt-1 text-[20px] font-bold leading-7 text-text"
              >
                Label ကို စစ်ဆေးပါ
              </h2>
            </div>
            <Button
              type="button"
              variant="secondary"
              size="icon"
              onClick={resetScan}
              aria-label="ပုံပြန်ရွေးရန်"
              title="ပုံပြန်ရွေးရန်"
              className="shrink-0"
            >
              <ReplaceIcon />
            </Button>
          </div>
          <img
            src={state.previewUrl}
            alt="ရွေးချယ်ထားသော အစားအစာ label ပုံ"
            className="mt-5 max-h-[52vh] w-full rounded-card border border-border bg-subtle object-contain"
          />
          <p className="mt-3 text-[13px] leading-5 text-muted">
            ပုံမှန် label ကို ဖတ်နိုင်မလား စစ်ပြီးမှ ဆက်သွားပါ။
          </p>
          {state.error && <ScanStatus error={state.error} />}
          {state.error === "preferences-rejected" && (
            <Button asChild variant="outline" className="mt-3">
              <Link to="/preferences">ရွေးချယ်မှုများကို ပြင်မည်</Link>
            </Button>
          )}
          {state.error !== "upload-rejected" && state.error !== "preferences-rejected" && (
            <div className="mt-5 flex flex-wrap gap-2">
              <Button
                type="button"
                onClick={() => void handleAnalyze()}
                className="min-h-12 flex-1 text-[15px]"
              >
                {state.error ? "ထပ်စမ်းမည်" : "Ingredients ကို ဖတ်မည်"}
              </Button>
              {state.error === "unreadable-label" && (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    enterManualReview();
                    navigate({ to: "/review" });
                  }}
                  className="min-h-12"
                >
                  စာသားကို ကိုယ်တိုင်ထည့်မည်
                </Button>
              )}
            </div>
          )}
        </section>
      ) : (
        <div className="flex flex-col gap-4">
          <UploadPanel />
          <ImageQualityTips />
        </div>
      )}
    </ScanShell>
  );
};
