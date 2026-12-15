import { useEffect } from "react";
import { useNavigate, useRouter } from "@tanstack/react-router";
import { PAGE_METADATA, usePageMetadata } from "@/lib/pageMetadata";
import { useScan } from "./scanContext";
import { CameraView } from "./components/CameraView";
import { ScanExitGuard } from "./components/ScanExitGuard";
import { ScanPreview } from "./components/ScanPreview";

/**
 * Scan step. Starting the analysis hands off to the review sheet right away:
 * `startAnalysis` flips the state to `processing` synchronously and the route
 * change follows in the same tick, so the review sheet owns the loading
 * phase. This step keeps showing the photo preview (with a busy action) for
 * the moment before the sheet arrives, and it is where configuration errors
 * surface because analysis never starts for them.
 */
export const ScanPage = () => {
  usePageMetadata(PAGE_METADATA.scan);
  const navigate = useNavigate();
  const router = useRouter();
  const { state, startAnalysis, resetScan, enterManualReview, selectImage } =
    useScan();

  // Warm the review chunk while the user is still on this step so the sheet
  // can slide up immediately instead of waiting behind the route pending page.
  useEffect(() => {
    void router.preloadRoute({ to: "/review" });
  }, [router]);

  const handleAnalyze = () => {
    if (startAnalysis()) navigate({ to: "/review" });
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
          busy={state.status === "processing"}
          onAnalyze={handleAnalyze}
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
