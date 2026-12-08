interface ClearAllControlProps {
  anythingSelected: boolean
  confirming: boolean
  onConfirm: () => void
  onCancel: () => void
  onRequest: () => void
}

export function ClearAllControl({
  anythingSelected,
  confirming,
  onConfirm,
  onCancel,
  onRequest,
}: ClearAllControlProps) {
  if (!anythingSelected && !confirming) return null

  if (confirming) {
    return (
      <div role="group" aria-label="Clear all preferences confirmation" className="rounded-card border border-primary/20 bg-soft-green p-4">
        <p className="text-[14px] leading-[20px] font-semibold text-text">နှစ်သက်မှုအားလုံးကို ဖျက်မည်လား။</p>
        <p className="text-[13px] leading-[18px] text-muted">ရွေးချယ်မှုအားလုံးကို ဖျက်မည်လား။</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={onConfirm} className="min-h-11 rounded-input bg-primary px-4 text-[14px] leading-[20px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            ဖျက်ရန်
          </button>
          <button type="button" onClick={onCancel} className="min-h-11 rounded-input border border-border bg-surface px-4 text-[14px] leading-[20px] font-semibold text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            မဖျက်တော့ပါ
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-10 items-center justify-between gap-3 px-1">
      <p className="text-[13px] leading-[18px] text-muted">ရွေးထားသောအရာများ</p>
      {anythingSelected && (
        <button
          type="button"
          onClick={onRequest}
          aria-label="ရွေးချယ်မှုအားလုံးကို ဖျက်ရန်"
          title="ရွေးချယ်မှုအားလုံးကို ဖျက်ရန်"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-pill border border-border bg-surface text-muted transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4.5 w-4.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 7h14M9 7V5.5h6V7m-8 0 .8 12h6.4L15 7M10 10.5v5.5m4-5.5v5.5" />
          </svg>
        </button>
      )}
    </div>
  )
}
