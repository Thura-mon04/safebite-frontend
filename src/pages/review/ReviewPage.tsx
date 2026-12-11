import { Link, useNavigate } from '@tanstack/react-router'
import { PAGE_METADATA, usePageMetadata } from '@/lib/pageMetadata'
import { Button } from '@/components/ui/button'
import { BackIcon } from '@/components/icons/BackIcon'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { TextIcon } from '@/components/icons/TextIcon'
import { useScan } from '../../features/scan/scanContext'
import { ScanExitGuard } from '../../features/scan/components/ScanExitGuard'
import { IngredientReview } from '../../features/scan/components/IngredientReview'
import { ManualIngredientInput } from '../../features/scan/components/ManualIngredientInput'
import { EmptyReview } from './components/EmptyReview'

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
          <div className="flex items-center gap-3"><span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-pill bg-subtle text-muted"><TextIcon /></span><div><p className="text-[14px] font-bold leading-[21px] text-text">ထုတ်ကုန်အချက်အလက်</p><p className="text-[12px] leading-[18px] text-muted">Label ပေါ်ရှိ ဖတ်ရှုထားသော အချက်အလက်</p></div></div>
          <dl className="mt-4 grid gap-3 rounded-[14px] bg-subtle p-3 text-[14px] leading-[22px] sm:grid-cols-2">
            <div><dt className="text-[12px] text-muted">ထုတ်ကုန်အမည်</dt><dd className="break-words font-semibold text-text">{state.foodLabelData?.product_name ?? 'မရရှိပါ'}</dd></div>
            <div><dt className="text-[12px] text-muted">အမှတ်တံဆိပ်</dt><dd className="break-words font-semibold text-text">{state.foodLabelData?.brand ?? 'မရရှိပါ'}</dd></div>
          </dl>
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
