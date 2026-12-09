import { Link } from '@tanstack/react-router'
import { useScan } from '../features/scan/scanContext'

export function ResultsPage() {
  const { state, resetScan } = useScan()
  const uncertainCount = state.reviewedIngredients.filter((ingredient) => ingredient.status === 'uncertain').length
  const editedCount = state.reviewedIngredients.filter((ingredient) => ingredient.source === 'user-edited').length
  const totalCount = state.reviewedIngredients.length

  if (!state.file || state.status !== 'results') return <EmptyResults />

  return (
    <main className="min-h-dvh bg-background px-4 pb-8 pt-5 sm:px-6 sm:py-10">
      <div className="mx-auto flex w-full max-w-[640px] flex-col gap-4">
        <header className="flex items-center gap-3 px-1">
          <Link to="/review" aria-label="Review page သို့ ပြန်သွားရန်" className="flex h-11 w-11 items-center justify-center rounded-pill border border-border bg-surface text-muted shadow-sm transition-colors hover:bg-subtle focus-visible:outline-2 focus-visible:outline-primary"><BackIcon /></Link>
          <div><p className="text-[13px] font-semibold leading-[20px] text-primary">SafeBite</p><h1 className="text-[20px] font-bold leading-[28px] text-text">အချက်အလက်ရလဒ်</h1></div>
        </header>

        <section className="relative overflow-hidden rounded-[28px] border border-[#DCEBE1] bg-[#F0F8F0] p-5 sm:p-6">
          <span aria-hidden="true" className="absolute -right-10 -top-12 h-32 w-32 rounded-pill bg-white/60" />
          <div className="relative flex items-start justify-between gap-4"><div><span className="inline-flex rounded-pill bg-white px-3 py-1 text-[12px] font-semibold leading-[18px] text-primary">နမူနာရလဒ်</span><h2 className="mt-3 text-[24px] font-bold leading-[33px] text-text">ပြန်စစ်ထားတဲ့<br />ပါဝင်ပစ္စည်းများ</h2><p className="mt-2 text-[14px] leading-[22px] text-muted">သင်ပြင်ဆင်ပြီးထားတဲ့ အချက်အလက်ကို အောက်မှာကြည့်နိုင်ပါတယ်။</p></div><span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-pill bg-white text-primary shadow-sm"><CheckIcon /></span></div>
          {state.previewUrl && <img src={state.previewUrl} alt="စစ်ဆေးထားသော အစားအစာ label ပုံ" className="relative mt-5 h-28 w-full rounded-[16px] bg-white object-contain p-2 sm:h-36" />}
        </section>

        <section aria-label="ရလဒ်အကျဉ်းချုပ်" className="grid grid-cols-3 gap-2 rounded-[20px] border border-border bg-surface p-3 shadow-[0_6px_18px_rgba(38,51,44,0.04)] sm:gap-3 sm:p-4">
          <ResultStat value={totalCount} label="စုစုပေါင်း" tone="green" />
          <ResultStat value={uncertainCount} label="မသေချာ" tone="warm" />
          <ResultStat value={editedCount} label="ပြင်ထား" tone="neutral" />
        </section>

        <section className="rounded-[22px] border border-border bg-surface p-5 shadow-[0_6px_18px_rgba(38,51,44,0.04)] sm:p-6">
          <div className="flex items-center justify-between gap-3"><div className="flex items-center gap-3"><span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-pill bg-soft-green text-primary"><LeafIcon /></span><div><h2 className="text-[18px] font-bold leading-[26px] text-text">ပါဝင်ပစ္စည်း {totalCount} မျိုး</h2><p className="text-[12px] leading-[18px] text-muted">ဒီ label ထဲမှာ တွေ့ရတာ</p></div></div><span className="rounded-pill bg-subtle px-2.5 py-1 text-[12px] font-semibold text-muted">နမူနာဒေတာ</span></div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {state.reviewedIngredients.map((ingredient, index) => <article key={ingredient.id} className={`rounded-[18px] border p-4 ${ingredient.status === 'uncertain' ? 'border-[#EEDDBD] bg-[#FFF9EE]' : 'border-[#DCEBE1] bg-[#F7FBF7]'}`}><div className="flex items-start gap-3"><span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-pill bg-white text-[12px] font-bold text-primary shadow-sm">{String(index + 1).padStart(2, '0')}</span><div className="min-w-0 flex-1"><p className="text-[11px] font-semibold leading-[17px] text-muted">ပါဝင်ပစ္စည်းအမည်</p><p className="mt-1 break-words text-[16px] leading-[26px] text-text">{ingredient.value || 'မထည့်ရသေးပါ'}</p><span className="mt-2 inline-flex rounded-pill bg-white px-2.5 py-1 text-[11px] font-semibold leading-[17px] text-muted shadow-sm">အခြေအနေ · {ingredient.source === 'user-edited' ? 'သင်ပြင်ထားသည်' : ingredient.source === 'manual' ? 'ကိုယ်တိုင်ထည့်ထားသည်' : ingredient.status === 'uncertain' ? 'မသေချာသေးပါ — ထပ်စစ်ရန်' : 'ဖတ်နိုင်သည်'}</span></div></div></article>)}
          </div>
          {state.manualInput && <div className="mt-3 rounded-[15px] border border-food-accent/25 bg-[#FFF9EE] p-3"><p className="text-[13px] font-semibold text-text">ကိုယ်တိုင်ထည့်ထားသောစာသား</p><p className="mt-1 whitespace-pre-wrap text-[14px] leading-[22px] text-text">{state.manualInput}</p></div>}
          {state.uncertainFragments.length > 0 && <div className="mt-3 flex gap-2 rounded-[15px] border border-[#EEDDBD] bg-[#FFF9EE] p-3 text-[13px] leading-[20px] text-muted"><span aria-hidden="true" className="font-bold text-food-accent">!</span><span>ဖတ်မရသေးသောစာသားရှိပါသည်။ အချက်အလက်ကို အတည်ပြုရန် လိုအပ်ပါသည်။</span></div>}
        </section>

        <section className="rounded-[18px] border border-[#EEDDBD] bg-[#FFF9EE] px-4 py-3.5 text-[13px] leading-[21px] text-muted"><p className="font-semibold text-text">လုံခြုံမှုအခြေအနေကို မသတ်မှတ်ရသေးပါ</p><p className="mt-1">ဒီ demo မှာ ingredient အမည်တွေကိုသာ ပြထားပြီး ပမာဏ၊ ကျန်းမာရေးအကျိုးသက်ရောက်မှုနဲ့ အစားအစာဘေးကင်းမှုကို မသုံးသပ်ထားပါ။</p></section>

        <div className="flex gap-3"><Link to="/review" className="inline-flex min-h-12 flex-1 items-center justify-center rounded-pill border border-border bg-surface px-4 text-[14px] font-semibold text-text transition-colors hover:bg-subtle focus-visible:outline-2 focus-visible:outline-primary">ပြန်ပြင်မည်</Link><Link to="/scan" onClick={resetScan} className="inline-flex min-h-12 flex-1 items-center justify-center rounded-pill bg-primary px-4 text-[14px] font-bold text-white shadow-[0_8px_16px_rgba(40,122,85,0.18)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">Scan အသစ်</Link></div>
      </div>
    </main>
  )
}

function EmptyResults() {
  return (
    <main className="min-h-dvh bg-background px-4 pb-8 pt-6 sm:px-6 sm:py-10">
      <div className="mx-auto flex w-full max-w-[640px] flex-col gap-6">
        <header className="flex items-center gap-3 px-1"><span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-soft-green text-[17px] font-bold text-primary">S</span><div><p className="text-[15px] font-bold leading-[22px] text-primary">SafeBite</p><p className="text-[12px] leading-[18px] text-muted">အစားအစာ label ကို နားလည်ဖို့</p></div></header>
        <section className="relative overflow-hidden rounded-[28px] border border-[#DCEBE1] bg-[#F0F8F0] px-5 py-10 text-center shadow-[0_12px_28px_rgba(40,122,85,0.07)] sm:px-8 sm:py-12">
          <span aria-hidden="true" className="absolute -right-16 -top-16 h-40 w-40 rounded-pill bg-white/60" /><span aria-hidden="true" className="absolute -bottom-20 -left-16 h-40 w-40 rounded-pill bg-[#E2F0D8]/70" />
          <div className="relative"><span className="mx-auto flex h-16 w-16 items-center justify-center rounded-pill bg-white text-primary shadow-sm"><LeafIcon /></span><h1 className="mt-5 text-[24px] font-bold leading-[34px] text-text">ရလဒ်မရှိသေးပါ</h1><p className="mx-auto mt-2 max-w-[320px] text-[14px] leading-[22px] text-muted">အစားအစာ label ပုံတစ်ပုံရွေးပြီး ပါဝင်ပစ္စည်းတွေကို စစ်ဆေးကြည့်ပါ။</p><Link to="/scan" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-primary px-6 text-[15px] font-bold text-white shadow-[0_8px_16px_rgba(40,122,85,0.18)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"><ImageIcon /> ပုံရွေးပြီး စစ်မယ်</Link></div>
        </section>
      </div>
    </main>
  )
}
function ResultStat({ value, label, tone }: { value: number; label: string; tone: 'green' | 'warm' | 'neutral' }) { const surface = tone === 'green' ? 'bg-soft-green text-primary' : tone === 'warm' ? 'bg-[#FFF9EE] text-food-accent' : 'bg-subtle text-muted'; return <div className={`rounded-[14px] px-2 py-2.5 text-center ${surface}`}><p className="text-[20px] font-bold leading-[26px]">{value}</p><p className="mt-0.5 text-[11px] font-semibold leading-[17px]">{label}</p></div> }
function BackIcon() { return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="m15 18-6-6 6-6" /></svg> }
function CheckIcon() { return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="m5 12 4 4L19 6" /></svg> }
function LeafIcon() { return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 4C11 4 6 7 5 14c-.3 2.3 1.2 4 3.5 3.5C15.5 16.5 19 11 19 4Z"/><path strokeLinecap="round" d="M5 20c2-4 5-6 9-8" /></svg> }
function ImageIcon() { return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path strokeLinecap="round" strokeLinejoin="round" d="m4 17 4.5-4 3 2.5 2-2 6.5 5.5" /></svg> }
