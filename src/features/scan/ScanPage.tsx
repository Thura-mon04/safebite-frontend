import { useNavigate } from '@tanstack/react-router'
import { PAGE_METADATA, usePageMetadata } from '@/lib/pageMetadata'
import { Button } from '@/components/ui/button'
import { ReplaceIcon } from '@/components/icons/ReplaceIcon'
import { useScan } from './scanContext'
import { AnalysisLoading } from './components/AnalysisLoading'
import { ScanExitGuard } from './components/ScanExitGuard'
import { ScanStatus } from './components/ScanStatus'
import { UploadPanel } from './components/UploadPanel'
import { ImageQualityTips } from './components/ImageQualityTips'
import { ScanShell } from './components/ScanShell'

export const ScanPage = () => {
  usePageMetadata(PAGE_METADATA.scan)
  const navigate = useNavigate()
  const { state, analyze, resetScan, enterManualReview } = useScan()

  if (state.status === 'processing') {
    return <ScanShell><AnalysisLoading /><ScanExitGuard /></ScanShell>
  }

  const handleAnalyze = async () => {
    if (await analyze()) navigate({ to: '/review' })
  }

  return (
    <ScanShell>
      <ScanExitGuard />
      {state.file && state.previewUrl ? (
        <section className="rounded-panel border border-border bg-surface p-5 shadow-sm sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[13px] font-semibold text-primary">ပုံအဆင်သင့်ပါပြီ</p>
              <h2 className="mt-1 text-[24px] leading-[32px] font-bold text-text">Label ကို စစ်ဆေးပါ</h2>
            </div>
            <Button type="button" variant="outline" size="icon" onClick={resetScan} aria-label="ပုံပြန်ရွေးရန်" title="ပုံပြန်ရွေးရန်" className="shadow-sm text-muted hover:text-primary"><ReplaceIcon /></Button>
          </div>
          <img src={state.previewUrl} alt="ရွေးချယ်ထားသော အစားအစာ label ပုံ" className="mt-5 max-h-[52vh] w-full rounded-card bg-subtle object-contain" />
          <p className="mt-3 text-[13px] leading-[20px] text-muted">ပုံမှန် label ကို ဖတ်နိုင်မလား စစ်ပြီးမှ ဆက်သွားပါ။</p>
          {state.error && <ScanStatus error={state.error} />}
          {state.error && (state.error === 'unreadable-label' || state.error === 'service-error') && (
            <div className="mt-3 flex flex-wrap gap-2">
              <Button type="button" variant="outline" onClick={() => void handleAnalyze()} className="rounded-pill px-3 hover:bg-surface">ထပ်စမ်းမည်</Button>
              <Button type="button" variant="outline" onClick={() => { enterManualReview(); navigate({ to: '/review' }) }} className="rounded-pill border-primary/25 bg-soft-green px-3 text-primary hover:bg-soft-green">စာသားကို ကိုယ်တိုင်ထည့်မည်</Button>
            </div>
          )}
          <Button type="button" onClick={() => void handleAnalyze()} className="mt-5 min-h-12 w-full text-[15px] hover:bg-primary/90 shadow-none hover:translate-y-0">Ingredients ကို ဖတ်မည်</Button>
        </section>
      ) : (
        <>
          <UploadPanel />
          <ImageQualityTips />
        </>
      )}
    </ScanShell>
  )
}
