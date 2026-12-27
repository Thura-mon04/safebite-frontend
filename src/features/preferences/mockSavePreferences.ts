/**
 * Mock save operation for Preferences Setup Step 1 (frontend-only task).
 *
 * - No backend endpoint, payload, or API contract is assumed or invented (D6).
 * - This function intentionally takes NO arguments: the future Laravel save
 *   contract is TBD, so no request shape is fabricated here.
 *
 * Behavior (decision A5):
 * - Default: succeeds after a short simulated delay.
 * - Error-testing mode: open the screen with `mockSaveError=1` in the hash
 *   URL (e.g. `/#/preferences?mockSaveError=1`) to make Save fail
 *   deterministically. Remove the parameter to return to the success path.
 */

const SIMULATED_DELAY_MS = 800;

export const isErrorTestingMode = (): boolean => {
  if (typeof window === "undefined") return false;

  const hash = window.location.hash;
  const query = hash.includes("?")
    ? hash.slice(hash.indexOf("?") + 1)
    : window.location.search.replace(/^\?/, "");

  return new URLSearchParams(query).get("mockSaveError") === "1";
};

export const savePreferences = (): Promise<{ ok: true }> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isErrorTestingMode()) {
        reject(new Error("mock-save-failed"));
        return;
      }
      resolve({ ok: true });
    }, SIMULATED_DELAY_MS);
  });
};
