interface SaveErrorAlertProps {
  onRetry: () => void
}

/**
 * Save error alert: icon + bilingual explanation + Retry action.
 * Every selection and custom entry is preserved when this is shown.
 * Distinguished by structure, icon and copy — not by color alone
 * (semantic danger colors remain pending design review, Q1).
 */
export function SaveErrorAlert({ onRetry }: SaveErrorAlertProps) {
  return (
    <div
      role="alert"
      className="rounded-card border border-border bg-surface p-4 shadow-lg"
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-pill border border-border bg-subtle"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-5 w-5 text-text"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10 6.5v4M10 13.5h.01"
            />
            <circle cx="10" cy="10" r="7.25" />
          </svg>
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[14px] leading-[20px] font-semibold text-text">
            မသိမ်းနိုင်ပါ{' '}
            <span className="font-normal text-muted" lang="en">
              Couldn&apos;t save
            </span>
          </p>
          <p className="mt-1 text-[14px] leading-[20px] text-text">
            သင့်ရွေးချယ်မှုအားလုံးကိုမဖျက်ပါ။ ထပ်စမ်းကြည့်ပါ။
          </p>
          <p className="text-[13px] leading-[18px] text-muted" lang="en">
            Your selections were kept. Please try again.
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 min-h-11 rounded-input border border-border bg-surface px-4 text-[14px] leading-[20px] font-semibold text-text hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            ထပ်စမ်းရန်{' '}
            <span className="font-normal text-muted" lang="en">
              Retry
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
