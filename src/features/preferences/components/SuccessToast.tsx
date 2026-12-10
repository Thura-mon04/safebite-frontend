/**
 * Compact bottom-center success toast after a successful (mock) save.
 * `role="status"` + `aria-live="polite"` announce it non-intrusively.
 * Success is communicated by icon + copy — not by color alone.
 */
export const SuccessToast = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-[calc(88px+env(safe-area-inset-bottom))] left-1/2 z-50 flex w-max max-w-[calc(100%_-_2rem)] -translate-x-1/2 items-center rounded-pill border border-primary/15 bg-soft-green px-4 py-2.5 shadow-[0_8px_24px_rgba(38,51,44,0.14)]"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="h-5 w-5 shrink-0 text-primary"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.5 10.5l4 4 7-8"
          />
        </svg>
        <p className="min-w-0 text-[14px] leading-[20px] font-semibold text-text">
          သင့်နှစ်သက်မှုများ သိမ်းဆည်းပြီးပါပြီ
        </p>
      </div>
    </div>
  )
}
