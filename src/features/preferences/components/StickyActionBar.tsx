import { Button } from "@/components/ui/button";

interface StickyActionBarProps {
  isEditMode: boolean;
  saving: boolean;
  locked: boolean;
  onSkip: () => void;
  onSave: () => void;
}

/**
 * Sticky bottom action sheet: Skip (secondary) + Save (primary), side by side.
 * A solid Surface sheet with a rounded top edge separates the actions from the
 * Paper page. Safe-area aware; content padding must account for its height.
 * Both actions are locked while saving to prevent repeated submissions and
 * accidental loss of the in-progress draft.
 */
export const StickyActionBar = ({
  isEditMode,
  saving,
  locked,
  onSkip,
  onSave,
}: StickyActionBarProps) => {
  return (
    <div className="rounded-t-panel border-t border-text/10 bg-surface shadow-[0_-14px_30px_-24px_rgba(38,51,44,0.45)]">
      <div
        className="mx-auto flex w-full max-w-180 gap-3 px-4 pt-3 sm:px-6"
        style={{ paddingBottom: "calc(12px + env(safe-area-inset-bottom))" }}
      >
        <Button
          type="button"
          variant="outline"
          onClick={onSkip}
          disabled={locked}
          aria-label={isEditMode ? "မသိမ်းဘဲ ထွက်မည်" : undefined}
          className="flex-1 border-text/15 bg-surface hover:bg-surface"
        >
          {isEditMode ? "မသိမ်းဘဲ ထွက်" : "ကျော်မည်"}
        </Button>

        <Button
          type="button"
          onClick={onSave}
          disabled={locked}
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
      </div>
    </div>
  );
};
