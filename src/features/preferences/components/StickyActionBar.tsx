import { Button } from "@/components/ui/button";

interface StickyActionBarProps {
  isEditMode: boolean;
  /** First-run step the bar belongs to (ignored in edit mode). */
  step: 1 | 2;
  saving: boolean;
  locked: boolean;
  /** Edit mode: Save stays disabled until the draft differs from storage. */
  saveDisabled?: boolean;
  onBack?: () => void;
  onContinue?: () => void;
  onDiscard?: () => void;
  onSave: () => void;
}

/**
 * Sticky bottom action sheet, step-aware:
 * - First-run step 1: a single primary ဆက်ရန် (gated by the required
 *   plan + calorie target) — setup cannot be skipped.
 * - First-run step 2: နောက်သို့ (secondary, keeps the draft) beside
 *   သိမ်းမည် (primary) — nothing here is required, so no dead buttons.
 * - Edit mode: ထွက်မည် (discard) beside သိမ်းမည်, with Save disabled until
 *   the draft differs from what is stored (no-op saves are hidden).
 * A solid Surface sheet with a rounded top edge separates the actions
 * from the Paper page. Safe-area aware; content padding must account
 * for its height. All actions are locked while saving to prevent
 * repeated submissions and accidental loss of the in-progress draft.
 */
export const StickyActionBar = ({
  isEditMode,
  step,
  saving,
  locked,
  saveDisabled,
  onBack,
  onContinue,
  onDiscard,
  onSave,
}: StickyActionBarProps) => {
  return (
    <div className="rounded-t-panel border-t border-text/10 bg-surface shadow-[0_-14px_30px_-24px_rgba(38,51,44,0.45)]">
      <div
        className="mx-auto flex w-full max-w-180 gap-3 px-4 pt-3 sm:px-6"
        style={{ paddingBottom: "calc(12px + env(safe-area-inset-bottom))" }}
      >
        {isEditMode && (
          <Button
            type="button"
            variant="outline"
            onClick={onDiscard}
            disabled={locked}
            aria-label="ထွက်မည်"
            className="flex-1 border-text/15 bg-surface hover:bg-surface"
          >
            ထွက်မည်
          </Button>
        )}
        {!isEditMode && step === 2 && (
          <Button
            type="button"
            variant="outline"
            onClick={onBack}
            disabled={locked}
            className="flex-1 border-text/15 bg-surface hover:bg-surface"
          >
            နောက်သို့
          </Button>
        )}

        {!isEditMode && step === 1 ? (
          <Button
            type="button"
            onClick={onContinue}
            disabled={locked}
            className="flex-1 shadow-none hover:translate-y-0 hover:bg-primary/90"
          >
            ဆက်ရန်
          </Button>
        ) : (
          <Button
            type="button"
            onClick={onSave}
            disabled={locked || (saveDisabled ?? false)}
            aria-busy={saving}
            className="flex-1 shadow-none hover:translate-y-0 hover:bg-primary/90"
          >
            {saving ? (
              <span className="flex items-center justify-center gap-2">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4 animate-spin motion-reduce:animate-none"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="3"
                    className="opacity-25"
                  />
                  <path
                    d="M12 2a10 10 0 0 1 10 10"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
                သိမ်းနေသည်…
              </span>
            ) : (
              <>သိမ်းမည်</>
            )}
          </Button>
        )}
      </div>
    </div>
  );
};
