import { createContext, useContext } from "react";
import type { ScanState } from "./scanState";

export interface ScanContextValue {
  state: ScanState;
  selectImage: (file: File) => Promise<boolean>;
  /**
   * Starts the analysis request synchronously and reports whether it began.
   * Returning false means no request is running (missing file, an analysis
   * already in flight, or a missing API configuration), so callers can stay
   * on the scan step and show the error there. Completion and failures are
   * reported through `state.status`.
   */
  startAnalysis: () => boolean;
  updateIngredient: (id: string, value: string) => void;
  setManualInput: (value: string) => void;
  enterManualReview: () => void;
  setResults: () => void;
  resetScan: () => void;
}

export const ScanContext = createContext<ScanContextValue | null>(null);

export const useScan = (): ScanContextValue => {
  const context = useContext(ScanContext);
  if (!context) throw new Error("useScan must be used inside ScanProvider");
  return context;
};
