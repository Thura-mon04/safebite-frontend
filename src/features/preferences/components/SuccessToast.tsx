/**
 * Bottom-center success toast after a successful (mock) save.
 * `role="status"` + `aria-live="polite"` announce it non-intrusively.
 * Success is communicated by icon + copy — not by color alone.
 */
export function SuccessToast() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-28 left-1/2 z-50 w-[calc(100%_-_2rem)] max-w-sm -translate-x-1/2 rounded-card border border-border bg-soft-green px-4 py-3 shadow-lg"
    >
      <div className="flex items-start gap-2">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="mt-0.5 h-5 w-5 shrink-0 text-primary"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.5 10.5l4 4 7-8"
          />
        </svg>
        <div className="min-w-0">
          <p className="text-[14px] leading-[20px] font-semibold text-text">
            သင့်နှစ်သက်မှုများ သိမ်းဆည်းပြီးပါပြီ
          </p>
          <p className="text-[13px] leading-[18px] text-text" lang="en">
            Preferences saved
          </p>
        </div>
      </div>
    </div>
  )
}
