import { useBlocker } from '@tanstack/react-router'
import { useScan } from '../scanContext'
import { hasUnfinishedScan } from '../scanState'

const SCAN_PATHS = new Set(['/scan', '/review', '/results'])

export function ScanExitGuard() {
  const { state, resetScan } = useScan()
  const blocker = useBlocker({
    shouldBlockFn: ({ next }) =>
      hasUnfinishedScan(state) && !SCAN_PATHS.has(next.fullPath),
    withResolver: true,
    enableBeforeUnload: hasUnfinishedScan(state),
  })

  if (blocker.status !== 'blocked') return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-text/25 p-4 sm:items-center">
      <div role="dialog" aria-modal="true" aria-labelledby="exit-scan-title" className="w-full max-w-sm rounded-panel bg-surface p-5 shadow-2xl">
        <h2 id="exit-scan-title" className="text-[20px] leading-[28px] font-bold text-text">စစ်ဆေးမှုကို ထွက်မလား။</h2>
        <p className="mt-2 text-[14px] leading-[22px] text-muted">မပြီးသေးသော ပုံနှင့် ပြင်ဆင်ချက်များ ပျောက်ဆုံးပါမည်။</p>
        <div className="mt-5 flex gap-3">
          <button type="button" onClick={blocker.reset} className="min-h-11 flex-1 rounded-input border border-border bg-surface px-3 text-[14px] font-semibold text-text focus-visible:outline-2 focus-visible:outline-primary">ဆက်နေမည်</button>
          <button type="button" onClick={() => { resetScan(); blocker.proceed?.() }} className="min-h-11 flex-1 rounded-input bg-primary px-3 text-[14px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-primary">ထွက်မည်</button>
        </div>
      </div>
    </div>
  )
}
