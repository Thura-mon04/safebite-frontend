import { Link, useNavigate } from '@tanstack/react-router'
import { useScan } from './scanContext'
import { AnalysisLoading } from './components/AnalysisLoading'
import { ImageQualityTips } from './components/ImageQualityTips'
import { ScanExitGuard } from './components/ScanExitGuard'
import { ScanStatus } from './components/ScanStatus'
import { UploadPanel } from './components/UploadPanel'
import { Button } from '@/components/ui/button'
import { PAGE_METADATA, usePageMetadata } from '@/lib/pageMetadata'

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

const ScanShell = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="min-h-dvh bg-background px-4 pb-8 pt-5 sm:px-6 sm:py-10">
      <div className="mx-auto flex w-full max-w-[640px] flex-col gap-4">
        <header className="flex items-center gap-3 px-1">
          <Button asChild variant="ghost" size="icon" className="rounded-pill bg-soft-green text-primary shadow-none hover:bg-primary hover:text-white">
            <Link to="/" aria-label="ပင်မစာမျက်နှာသို့ ပြန်သွားရန်" data-scan-back-link>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m6-6-6 6 6 6" /></svg>
            </Link>
          </Button>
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

const ReplaceIcon = () => {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M20 11a8 8 0 0 0-14.8-4L3 10m0 0V5m0 5h5M4 13a8 8 0 0 0 14.8 4L21 14m0 0v5m0-5h-5" /></svg>
}
