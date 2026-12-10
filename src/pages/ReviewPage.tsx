import { Link, useNavigate } from '@tanstack/react-router'
import { useScan } from '../features/scan/scanContext'
import { IngredientReview } from '../features/scan/components/IngredientReview'
import { ManualIngredientInput } from '../features/scan/components/ManualIngredientInput'
import { ScanExitGuard } from '../features/scan/components/ScanExitGuard'
import { Button } from '@/components/ui/button'
import { PAGE_METADATA, usePageMetadata } from '@/lib/pageMetadata'

export const ReviewPage = () => {
  usePageMetadata(PAGE_METADATA.review)
  const navigate = useNavigate()
  const { state, updateIngredient, setManualInput, setResults } = useScan()

  if (!state.file || state.status !== 'review') {
    return <EmptyReview />
  }

  return (
    <main className="min-h-dvh bg-background px-4 pb-8 pt-5 sm:px-6 sm:py-10">
      <ScanExitGuard />
      <div className="mx-auto flex w-full max-w-[640px] flex-col gap-4">
        <header className="flex items-center gap-3 px-1">
          <Button asChild variant="ghost" size="icon" className="rounded-pill bg-soft-green text-primary shadow-none hover:bg-primary hover:text-white"><Link to="/scan" aria-label="စကင်န်စာမျက်နှာသို့ ပြန်သွားရန်" data-scan-back-link><BackIcon /></Link></Button>
          <div><p className="text-[13px] font-semibold leading-[20px] text-primary">SafeBite</p><h1 className="text-[20px] font-bold leading-[28px] text-text">ပါဝင်ပစ္စည်းကို ပြန်စစ်မယ်</h1></div>
        </header>
        <section className="relative overflow-hidden rounded-[28px] border border-[#DCEBE1] bg-[#F0F8F0] p-5 sm:p-6">
          <span aria-hidden="true" className="absolute -right-10 -top-12 h-32 w-32 rounded-pill bg-white/60" />
          <div className="relative flex items-start justify-between gap-4"><div><p className="text-[13px] font-semibold leading-[20px] text-primary">အဆင့် ၂ · ပြန်စစ်ရန်</p><h2 className="mt-1 text-[24px] font-bold leading-[33px] text-text">ဖတ်ထားတာ မှန်ရဲ့လား</h2><p className="mt-2 text-[14px] leading-[22px] text-muted">မသေချာတာတွေကို ပြင်ပြီးမှ ရလဒ်ကို ဆက်ကြည့်ပါ။</p></div><span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-pill bg-white text-primary shadow-sm"><CheckIcon /></span></div>
          {state.previewUrl && <img src={state.previewUrl} alt="ပြန်စစ်ရန် ရွေးထားသော အစားအစာ label ပုံ" className="relative mt-5 h-32 w-full rounded-[18px] bg-white object-contain p-2 sm:h-40" />}
        </section>
        <section className="rounded-[20px] border border-border bg-surface p-5 shadow-[0_6px_18px_rgba(38,51,44,0.04)] sm:p-6">
          <div className="flex items-center gap-3"><span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-pill bg-subtle text-muted"><TextIcon /></span><div><p className="text-[14px] font-bold leading-[21px] text-text">မူရင်းဖတ်ထားသောစာသား</p><p className="text-[12px] leading-[18px] text-muted">မူရင်းစာသားကို မပြောင်းဘဲ သိမ်းထားပါတယ်။</p></div></div>
          <pre className="mt-4 max-h-44 overflow-auto whitespace-pre-wrap break-words rounded-[14px] bg-subtle px-3 py-3 font-my text-[14px] leading-[24px] text-text">{state.originalExtractedText || 'မူရင်းစာသား မရရှိပါ။ ကိုယ်တိုင်ထည့်သွင်းနိုင်ပါတယ်။'}</pre>
        </section>
        <IngredientReview ingredients={state.reviewedIngredients} onChange={updateIngredient} />
        <ManualIngredientInput value={state.manualInput} onChange={setManualInput} />
        <div className="flex gap-3">
          <Button asChild variant="outline" className="min-h-12 flex-1 items-center justify-center rounded-pill text-center leading-6"><Link to="/scan">နောက်သို့</Link></Button>
          <Button size="lg" onClick={() => { setResults(); navigate({ to: '/results' }) }} className="flex-1 items-center justify-center text-center leading-6">ရလဒ်ကြည့်မည်</Button>
        </div>
      </div>
    </main>
  )
}

const EmptyReview = () => {
  return (
    <main className="min-h-dvh bg-background px-4 pb-8 pt-6 sm:px-6 sm:py-10">
      <div className="mx-auto flex w-full max-w-[640px] flex-col gap-6">
        <header className="flex items-center gap-3 px-1"><span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-soft-green text-[17px] font-bold text-primary">S</span><div><p className="text-[15px] font-bold leading-[22px] text-primary">SafeBite</p><p className="text-[12px] leading-[18px] text-muted">ပါဝင်ပစ္စည်းကို ပြန်စစ်ရန်</p></div></header>
        <section className="relative overflow-hidden rounded-[28px] border border-[#DCEBE1] bg-[#F0F8F0] px-5 py-10 text-center shadow-[0_12px_28px_rgba(40,122,85,0.07)] sm:px-8 sm:py-12">
          <span aria-hidden="true" className="absolute -right-16 -top-16 h-40 w-40 rounded-pill bg-white/60" /><span aria-hidden="true" className="absolute -bottom-20 -left-16 h-40 w-40 rounded-pill bg-[#E2F0D8]/70" />
          <div className="relative"><span className="mx-auto flex h-16 w-16 items-center justify-center rounded-pill bg-white text-primary shadow-sm"><TextIcon /></span><h1 className="mt-5 text-[24px] font-bold leading-[34px] text-text">ပြန်စစ်ရန် ပုံမရှိသေးပါ</h1><p className="mx-auto mt-2 max-w-[330px] text-[14px] leading-[22px] text-muted">အစားအစာ label ပုံကို အရင်ရွေးပြီး ဖတ်ထားတဲ့စာသားကို ပြန်စစ်နိုင်ပါတယ်။</p><Button asChild size="lg" className="mt-6 px-6 text-[15px]"><Link to="/scan">ပုံရွေးပြီး စစ်မယ်</Link></Button></div>
        </section>
      </div>
    </main>
  )
}

const BackIcon = () => { return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m6-6-6 6 6 6" /></svg> }
const CheckIcon = () => { return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="m5 12 4 4L19 6" /></svg> }
const TextIcon = () => { return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 4h12M6 8h12M6 12h8M6 16h10M6 20h6" /></svg> }
