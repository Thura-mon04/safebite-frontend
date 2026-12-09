import { Link, useNavigate } from '@tanstack/react-router'
import { useScan } from './scanContext'
import { AnalysisLoading } from './components/AnalysisLoading'
import { ImageQualityTips } from './components/ImageQualityTips'
import { ScanExitGuard } from './components/ScanExitGuard'
import { ScanStatus } from './components/ScanStatus'
import { UploadPanel } from './components/UploadPanel'

export function ScanPage() {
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
              <p className="text-[13px] font-semibold text-food-accent">ပုံအဆင်သင့်ပါပြီ</p>
              <h1 className="mt-1 text-[24px] leading-[32px] font-bold text-text">Label ကို စစ်ဆေးပါ</h1>
            </div>
            <button type="button" onClick={resetScan} aria-label="ပုံပြန်ရွေးရန်" title="ပုံပြန်ရွေးရန်" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-pill border border-border bg-surface text-muted shadow-sm transition-colors hover:bg-subtle hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"><ReplaceIcon /></button>
          </div>
          <img src={state.previewUrl} alt="ရွေးချယ်ထားသော အစားအစာ label ပုံ" className="mt-5 max-h-[52vh] w-full rounded-card bg-subtle object-contain" />
          <p className="mt-3 text-[13px] leading-[20px] text-muted">ပုံမှန် label ကို ဖတ်နိုင်မလား စစ်ပြီးမှ ဆက်သွားပါ။</p>
          {state.error && <ScanStatus error={state.error} />}
          {state.error && (state.error === 'unreadable-label' || state.error === 'service-error') && (
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={() => void handleAnalyze()} className="min-h-11 rounded-input border border-border bg-surface px-3 text-[14px] font-semibold text-text">ထပ်စမ်းမည်</button>
              <button type="button" onClick={() => { enterManualReview(); navigate({ to: '/review' }) }} className="min-h-11 rounded-input border border-primary/25 bg-soft-green px-3 text-[14px] font-semibold text-primary">စာသားကို ကိုယ်တိုင်ထည့်မည်</button>
            </div>
          )}
          <button type="button" onClick={() => void handleAnalyze()} className="mt-5 min-h-12 w-full rounded-input bg-primary px-4 text-[15px] font-semibold text-white hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">Ingredients ကို ဖတ်မည်</button>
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

function ScanShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-dvh bg-background px-4 pb-8 pt-5 sm:px-6 sm:py-10">
      <div className="mx-auto flex w-full max-w-[640px] flex-col gap-4">
        <header className="flex items-center gap-3 px-1">
          <Link to="/" aria-label="ပင်မစာမျက်နှာသို့ ပြန်သွားရန်" className="flex h-11 w-11 items-center justify-center rounded-pill border border-border bg-surface text-muted shadow-sm transition-colors hover:bg-subtle focus-visible:outline-2 focus-visible:outline-primary">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="m15 18-6-6 6-6" /></svg>
          </Link>
          <div>
            <p className="text-[13px] font-semibold leading-[20px] text-primary">SafeBite</p>
            <h1 className="text-[20px] font-bold leading-[28px] text-text">အစားအစာကို စစ်ဆေးမယ်</h1>
          </div>
        </header>
        {children}
      </div>
    </main>
  )
}

function ReplaceIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M20 11a8 8 0 0 0-14.8-4L3 10m0 0V5m0 5h5M4 13a8 8 0 0 0 14.8 4L21 14m0 0v5m0-5h-5" /></svg>
}
