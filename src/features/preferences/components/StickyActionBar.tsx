import { Button } from "@/components/ui/button"

interface StickyActionBarProps {
  isEditMode: boolean
  saving: boolean
  locked: boolean
  onSkip: () => void
  onSave: () => void
}

/**
 * Sticky bottom action bar: Skip (secondary) + Save (primary), side by side.
 * Solid background, safe-area aware, and content padding must account for it.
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
    <div className="rounded-t-card border-t border-border bg-surface shadow-[0_-4px_16px_rgba(0,0,0,0.04)]">
      <div
        className="mx-auto flex w-full max-w-180 gap-3 px-4 pt-3 sm:px-6"
        style={{ paddingBottom: 'calc(12px + env(safe-area-inset-bottom))' }}
      >
        <Button
          type="button"
          variant="outline"
          onClick={onSkip}
          disabled={locked}
          aria-label={isEditMode ? 'မသိမ်းဘဲ ထွက်မည်' : undefined}
          className="rounded-input flex-1"
        >
          {isEditMode ? 'မသိမ်းဘဲ ထွက်' : 'ကျော်မည်'}
        </Button>

        <Button
          type="button"
          onClick={onSave}
          disabled={locked}
          aria-busy={saving}
          className="rounded-input flex-1 shadow-none hover:translate-y-0 hover:bg-primary/90"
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
            <>
              သိမ်းမည်
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
