interface StickyActionBarProps {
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
export function StickyActionBar({
  saving,
  locked,
  onSkip,
  onSave,
}: StickyActionBarProps) {
  return (
    <div className="border-t border-border bg-surface shadow-[0_-4px_16px_rgba(0,0,0,0.04)]">
      <div
        className="mx-auto flex w-full max-w-[640px] gap-3 px-4 pt-3 sm:px-6"
        style={{ paddingBottom: 'calc(12px + env(safe-area-inset-bottom))' }}
      >
        <button
          type="button"
          onClick={onSkip}
          disabled={locked}
          className="min-h-11 flex-1 rounded-input border border-border bg-surface px-4 text-[14px] leading-[20px] font-semibold text-text hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60"
        >
          ကျော်ရန်{' '}
          <span className="font-normal text-muted" lang="en">
            Skip
          </span>
        </button>

        <button
          type="button"
          onClick={onSave}
          disabled={locked}
          aria-busy={saving}
          className="min-h-11 flex-1 rounded-input bg-primary px-4 text-[14px] leading-[20px] font-semibold text-white hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60"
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
              <span className="font-normal" lang="en">
                Saving…
              </span>
            </span>
          ) : (
            <>
              သိမ်းရန်{' '}
              <span className="font-normal" lang="en">
                Save
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}
