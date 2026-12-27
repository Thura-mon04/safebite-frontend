import { useEffect, useReducer, useRef, type ReactNode } from "react";
import { validateAndPrepareImage } from "../../lib/image";
import { readPreferencesRecord } from "../../lib/storage";
import { apiBaseUrl } from "../../config/api";
import { AnalysisError } from "../../services/analysisService.interface";
import { createHttpAnalysisService } from "../../services/analysisService.http";
import { analyzeWithRetries } from "../../services/analysisService.retry";
import type { ScanErrorKind } from "./scanState";
import { createInitialScanState, scanReducer } from "./scanState";
import { ScanContext, type ScanContextValue } from "./scanContext";

const analysisService = apiBaseUrl ? createHttpAnalysisService(apiBaseUrl) : null;

export const ScanProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(scanReducer, undefined, createInitialScanState);
  const activeAnalysis = useRef<AbortController | null>(null);

  useEffect(() => () => activeAnalysis.current?.abort(), []);

  useEffect(() => {
    return () => {
      if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
    };
  }, [state.previewUrl]);

  const selectImage = async (file: File): Promise<boolean> => {
    try {
      const prepared = await validateAndPrepareImage(file);
      if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
      dispatch({ type: "image-ready", ...prepared, scanId: crypto.randomUUID() });
      return true;
    } catch (error) {
      const kind: ScanErrorKind =
        error instanceof Error && error.message === "corrupt-image"
          ? "corrupt-image"
          : "invalid-image";
      dispatch({ type: "analysis-error", error: kind });
      return false;
    }
  };

  const startAnalysis = (): boolean => {
    const file = state.file;
    if (!file || activeAnalysis.current) return false;
    if (!analysisService) {
      dispatch({ type: "analysis-error", error: "configuration-error" });
      return false;
    }
    if (!navigator.onLine) {
      // Offline detection feeds the network-error path directly (T6.3):
      // skip the request that cannot succeed and surface the same error
      // the fetch would have produced.
      dispatch({ type: "analysis-error", error: "network-error" });
      return false;
    }

    const request = new AbortController();
    activeAnalysis.current = request;
    const stored = readPreferencesRecord();
    const preferences = stored.status === "ok" ? stored.record.preferences : undefined;

    // Dispatched before returning so the caller can navigate to the review
    // sheet in the same tick and the loading state is already active there.
    dispatch({ type: "processing" });

    void (async () => {
      try {
        const result = await analyzeWithRetries(analysisService, {
          image: file,
          preferences,
          signal: request.signal,
        });
        if (request.signal.aborted) return;
        dispatch({ type: "analysis-success", result });
      } catch (error) {
        if (!request.signal.aborted) {
          dispatch({
            type: "analysis-error",
            error: error instanceof AnalysisError ? error.kind : "service-error",
          });
        }
      } finally {
        if (activeAnalysis.current === request) activeAnalysis.current = null;
      }
    })();

    return true;
  };

  const resetScan = () => {
    activeAnalysis.current?.abort();
    activeAnalysis.current = null;
    if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
    dispatch({ type: "reset" });
  };

  const value: ScanContextValue = {
    state,
    selectImage,
    startAnalysis,
    updateIngredient: (id, value) => dispatch({ type: "update-ingredient", id, value }),
    setManualInput: (value) => dispatch({ type: "set-manual-input", value }),
    enterManualReview: () => dispatch({ type: "manual-review" }),
    setResults: () => dispatch({ type: "set-results" }),
    resetScan,
  };

  return <ScanContext.Provider value={value}>{children}</ScanContext.Provider>;
};
