import { useNavigate } from "@tanstack/react-router";
import { PAGE_METADATA, usePageMetadata } from "@/lib/pageMetadata";
import { useScan } from "./scanContext";
import { AnalysisLoading } from "./components/AnalysisLoading";
import { CameraView } from "./components/CameraView";
import { ScanExitGuard } from "./components/ScanExitGuard";
import { ScanPreview } from "./components/ScanPreview";
import { ScanShell } from "./components/ScanShell";

export const ScanPage = () => {
  usePageMetadata(PAGE_METADATA.scan);
  const navigate = useNavigate();
  const { state, analyze, resetScan, enterManualReview, selectImage } =
    useScan();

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

  const handleManualReview = () => {
    enterManualReview();
    navigate({ to: "/review" });
  };

  if (state.file && state.previewUrl) {
    return (
      <>
        <ScanPreview
          previewUrl={state.previewUrl}
          error={state.error}
          onAnalyze={() => void handleAnalyze()}
          onReplace={resetScan}
          onManualReview={handleManualReview}
        />
        <ScanExitGuard />
      </>
    );
  }

  return (
    <>
      <CameraView onCapture={selectImage} scanError={state.error} />
      <ScanExitGuard />
    </>
  );
};
