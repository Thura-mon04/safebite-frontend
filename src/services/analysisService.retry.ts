import { AnalysisError } from "./analysisService.interface";
import type { AnalysisInput, AnalysisResult, AnalysisService } from "./analysisService.interface";

const MAX_RETRIES = 5;
const INITIAL_DELAY_MS = 500;

const waitForRetry = (delay: number, signal?: AbortSignal): Promise<void> =>
  new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason);
      return;
    }

    const timer = globalThis.setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, delay);
    const onAbort = () => {
      globalThis.clearTimeout(timer);
      signal?.removeEventListener("abort", onAbort);
      reject(signal?.reason);
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });

/** Keep one analysis pending through at most five transient-failure retries. */
export const analyzeWithRetries = async (
  service: AnalysisService,
  input: AnalysisInput,
): Promise<AnalysisResult> => {
  for (let retry = 0; ; retry += 1) {
    input.signal?.throwIfAborted();
    try {
      return await service.analyzeImage(input);
    } catch (error) {
      if (
        input.signal?.aborted ||
        !(error instanceof AnalysisError) ||
        !error.retryable ||
        retry >= MAX_RETRIES
      ) {
        throw error;
      }
      await waitForRetry(INITIAL_DELAY_MS * 2 ** retry, input.signal);
    }
  }
};
