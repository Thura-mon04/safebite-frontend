import { Link } from '@tanstack/react-router'
import { PAGE_METADATA, usePageMetadata } from '@/lib/pageMetadata'
import { Button } from '@/components/ui/button'
import { BackIcon } from '@/components/icons/BackIcon'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { LeafIcon } from '@/components/icons/LeafIcon'
import { useScan } from '../../features/scan/scanContext'
import { EmptyResults } from './components/EmptyResults'
import { ResultStat } from './components/ResultStat'

const nutritionLabels: Record<string, string> = {
  calories: 'ကယ်လိုရီ',
  total_fat: 'အဆီစုစုပေါင်း',
  saturated_fat: 'ပြည့်ဝဆီ',
  trans_fat: 'ထရန်စ်အဆီ',
  cholesterol: 'ကိုလက်စထရော',
  sodium: 'ဆိုဒီယမ်',
  total_carbohydrates: 'ကာဗိုဟိုက်ဒရိတ်စုစုပေါင်း',
  dietary_fiber: 'အမျှင်ဓာတ်',
  total_sugars: 'သကြားစုစုပေါင်း',
  added_sugars: 'ထည့်သွင်းထားသောသကြား',
  protein: 'ပရိုတင်း',
}

const concernFieldLabels: Record<string, string> = {
  status: 'အခြေအနေ',
  preference: 'ဦးစားပေးမှု',
  preference_key: 'ဦးစားပေးမှု',
  evidence: 'Label အထောက်အထား',
  label_evidence: 'Label အထောက်အထား',
  explanation: 'ရှင်းလင်းချက်',
  myanmar_explanation: 'မြန်မာရှင်းလင်းချက်',
  message_my: 'မြန်မာရှင်းလင်းချက်',
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const formatConcernValue = (value: unknown): string => {
  if (value === null || value === undefined) return 'မရရှိပါ'
  if (typeof value === 'string') {
    if (value === 'needs_review') return 'ပြန်လည်စစ်ဆေးရန်လိုသည်'
    if (value === 'low_salt') return 'အငန်လျှော့'
    return value
  }
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  if (Array.isArray(value)) return value.map(formatConcernValue).join('၊ ')
  if (isRecord(value)) {
    return Object.entries(value)
      .map(([key, item]) => `${concernFieldLabels[key] ?? key}: ${formatConcernValue(item)}`)
      .join('\n')
  }
  return 'မရရှိပါ'
}

const isNeedsReviewConcern = (concern: unknown): boolean =>
  isRecord(concern) && concern.status === 'needs_review'

const availableValue = (value: string | null): string => value ?? 'မရရှိပါ'

const ValueCard = ({ label, value }: { label: string; value: string | null }) => (
  <div className="min-w-0 rounded-[14px] bg-subtle p-3">
    <dt className="text-[12px] leading-[18px] text-muted">{label}</dt>
    <dd className="mt-1 break-words text-[15px] leading-[23px] font-semibold text-text">
      {availableValue(value)}
    </dd>
  </div>
)

const StringListSection = ({
  title,
  values,
}: {
  title: string
  values: string[]
}) => (
  <section className="rounded-[22px] border border-border bg-surface p-5 shadow-[0_6px_18px_rgba(38,51,44,0.04)] sm:p-6">
    <h2 className="text-[18px] leading-[26px] font-bold text-text">{title}</h2>
    {values.length > 0 ? (
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {values.map((value, index) => (
          <li key={`${value}-${index}`} className="break-words rounded-[14px] border border-border bg-background px-3 py-2 text-[14px] leading-[22px] text-text">
            {value}
          </li>
        ))}
      </ul>
    ) : (
      <p className="mt-2 text-[14px] leading-[22px] text-muted">မရရှိပါ</p>
    )}
  </section>
)

export const ResultsPage = () => {
  usePageMetadata(PAGE_METADATA.results)
  const { state, resetScan } = useScan()
  const data = state.foodLabelData
  const concernsToReview = (data?.health_concerns ?? []).filter(isNeedsReviewConcern)
  const uncertainCount = state.reviewedIngredients.filter((ingredient) => ingredient.status === 'uncertain').length
  const editedCount = state.reviewedIngredients.filter((ingredient) => ingredient.source === 'user-edited').length
  const totalCount = state.reviewedIngredients.length

  if (!state.file || state.status !== 'results' || !data) return <EmptyResults />

  return (
    <main className="min-h-dvh bg-background px-4 pb-8 pt-5 sm:px-6 sm:py-10">
      <div className="mx-auto flex w-full max-w-[640px] flex-col gap-4">
        <header className="flex items-center gap-3 px-1">
          <Button asChild variant="ghost" size="icon" className="rounded-pill bg-soft-green text-primary shadow-none hover:bg-primary hover:text-white"><Link to="/review" aria-label="ပြန်စစ်စာမျက်နှာသို့ ပြန်သွားရန်" data-scan-back-link><BackIcon /></Link></Button>
          <div><p className="text-[13px] font-semibold leading-[20px] text-primary">SafeBite</p><h1 className="text-[20px] font-bold leading-[28px] text-text">အချက်အလက်ရလဒ်</h1></div>
        </header>

        <section className="relative overflow-hidden rounded-[28px] border border-[#DCEBE1] bg-[#F0F8F0] p-5 sm:p-6">
          <span aria-hidden="true" className="absolute -right-10 -top-12 h-32 w-32 rounded-pill bg-white/60" />
          <div className="relative flex items-start justify-between gap-4"><div><span className="inline-flex rounded-pill bg-white px-3 py-1 text-[12px] font-semibold leading-[18px] text-primary">ဖတ်ရှုထားသောရလဒ်</span><h2 className="mt-3 text-[24px] font-bold leading-[33px] text-text">{data.product_name ?? 'ထုတ်ကုန်အချက်အလက်'}</h2><p className="mt-2 text-[14px] leading-[22px] text-muted">Label မှ ဖတ်ရှုထားသော အချက်အလက်များကို ပြန်စစ်ပါ။</p></div><span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-pill bg-white text-primary shadow-sm"><CheckIcon /></span></div>
          {state.previewUrl && <img src={state.previewUrl} alt="စစ်ဆေးထားသော အစားအစာ label ပုံ" className="relative mt-5 h-28 w-full rounded-[16px] bg-white object-contain p-2 sm:h-36" />}
        </section>

        <section aria-label="ရလဒ်အကျဉ်းချုပ်" className="grid grid-cols-3 gap-2 rounded-[20px] border border-border bg-surface p-3 shadow-[0_6px_18px_rgba(38,51,44,0.04)] sm:gap-3 sm:p-4">
          <ResultStat value={totalCount} label="ပါဝင်ပစ္စည်း" tone="green" />
          <ResultStat value={uncertainCount} label="မသေချာ" tone="warm" />
          <ResultStat value={editedCount} label="ပြင်ထား" tone="neutral" />
        </section>

        <section className="rounded-[22px] border border-border bg-surface p-5 shadow-[0_6px_18px_rgba(38,51,44,0.04)] sm:p-6">
          <h2 className="text-[18px] leading-[26px] font-bold text-text">ထုတ်ကုန်အချက်အလက်</h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            <ValueCard label="ထုတ်ကုန်အမည်" value={data.product_name} />
            <ValueCard label="အမှတ်တံဆိပ်" value={data.brand} />
            <ValueCard label="စားသုံးပမာဏ" value={data.serving_size} />
            <ValueCard label="ဘူးတစ်ဘူးအတွင်း စားသုံးပမာဏ" value={data.servings_per_container} />
            <ValueCard label="ထုတ်လုပ်သည့်နိုင်ငံ" value={data.country_of_origin} />
          </dl>
        </section>

        <section className="rounded-[22px] border border-border bg-surface p-5 shadow-[0_6px_18px_rgba(38,51,44,0.04)] sm:p-6">
          <h2 className="text-[18px] leading-[26px] font-bold text-text">အာဟာရအချက်အလက်</h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            {Object.entries(data.nutrition).map(([key, value]) => (
              <ValueCard key={key} label={nutritionLabels[key] ?? key} value={value} />
            ))}
          </dl>
        </section>

        <section className="rounded-[22px] border border-border bg-surface p-5 shadow-[0_6px_18px_rgba(38,51,44,0.04)] sm:p-6">
          <div className="flex items-center gap-3"><span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-pill bg-soft-green text-primary"><LeafIcon /></span><div><h2 className="text-[18px] font-bold leading-[26px] text-text">ပါဝင်ပစ္စည်း {totalCount} မျိုး</h2><p className="text-[12px] leading-[18px] text-muted">မူရင်းအမည်နှင့် မြန်မာရှင်းလင်းချက်</p></div></div>
          {state.reviewedIngredients.length > 0 ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {state.reviewedIngredients.map((ingredient, index) => (
                <article key={ingredient.id} className="rounded-[18px] border border-[#DCEBE1] bg-[#F7FBF7] p-4">
                  <div className="flex items-start gap-3"><span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-pill bg-white text-[12px] font-bold text-primary shadow-sm">{String(index + 1).padStart(2, '0')}</span><div className="min-w-0 flex-1"><p className="text-[11px] font-semibold leading-[17px] text-muted">မူရင်းပါဝင်ပစ္စည်းအမည်</p><p className="mt-1 break-words text-[16px] leading-[26px] text-text">{ingredient.originalValue ?? ingredient.value}</p>{ingredient.value !== ingredient.originalValue && <p className="mt-2 text-[13px] leading-[20px] text-muted">သင်ပြင်ထားသည်: {ingredient.value}</p>}<p className="mt-2 rounded-[12px] bg-white px-3 py-2 text-[13px] leading-[20px] text-text"><span className="font-semibold">မြန်မာရှင်းလင်းချက်: </span>{ingredient.myanmarExplanation ?? 'မရရှိပါ'}</p></div></div>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-[14px] leading-[22px] text-muted">မရရှိပါ</p>
          )}
          {state.manualInput && <div className="mt-3 rounded-[15px] border border-food-accent/25 bg-[#FFF9EE] p-3"><p className="text-[13px] font-semibold text-text">ကိုယ်တိုင်ထည့်ထားသောစာသား</p><p className="mt-1 whitespace-pre-wrap text-[14px] leading-[22px] text-text">{state.manualInput}</p></div>}
        </section>

        <StringListSection title="အစားအသောက်ထည့်ပစ္စည်းများ" values={data.additives} />
        <StringListSection title="ဓာတ်မတည့်မှု ဖြစ်စေနိုင်သောပစ္စည်းများ" values={data.allergens} />

        {concernsToReview.length > 0 && (
          <section className="rounded-[18px] border border-danger-border bg-danger-surface px-4 py-4 text-[13px] leading-[21px] text-danger-text" role="status">
            <h2 className="font-semibold text-danger-text">သင့်အစားအစာဦးစားပေးမှုကို ပြန်စစ်ပါ</h2>
            <p className="mt-1">AI ဖတ်ရှုထားသော label အချက်အလက်တွင် ပြန်စစ်ရန်လိုသည့် အကြောင်းအရာတွေ့ရှိပါသည်။</p>
            <div className="mt-3 space-y-2">
              {concernsToReview.map((concern, index) => (
                <article key={index} className="rounded-[14px] border border-danger-border bg-white p-3 text-text">
                  <span className="mb-2 inline-flex rounded-pill border border-danger-border bg-danger-surface px-2.5 py-1 text-[12px] font-semibold text-danger-text">ပြန်လည်စစ်ဆေးရန်လိုသည်</span>
                  <p className="whitespace-pre-wrap break-words">{formatConcernValue(concern)}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {data.unreadable_fields.length > 0 && (
          <section className="rounded-[18px] border border-[#EEDDBD] bg-[#FFF9EE] px-4 py-3.5 text-[13px] leading-[21px] text-muted" role="status">
            <p className="font-semibold text-text">ဖတ်မရသေးသောအချက်အလက်များကို စစ်ဆေးပါ</p>
            <ul className="mt-2 list-inside list-disc">{data.unreadable_fields.map((field, index) => <li key={`${field}-${index}`}>{field}</li>)}</ul>
          </section>
        )}
        {data.warnings.length > 0 && (
          <section className="rounded-[18px] border border-[#EEDDBD] bg-[#FFF9EE] px-4 py-3.5 text-[13px] leading-[21px] text-muted" role="status">
            <p className="font-semibold text-text">သတိပြုရန်</p>
            <ul className="mt-2 list-inside list-disc">{data.warnings.map((warning, index) => <li key={`${warning}-${index}`}>{warning}</li>)}</ul>
          </section>
        )}

        <section className="rounded-[18px] border border-[#EEDDBD] bg-[#FFF9EE] px-4 py-3.5 text-[13px] leading-[21px] text-muted"><p className="font-semibold text-text">အချက်အလက်အတည်ပြုချက်</p><p className="mt-1">ဤအချက်အလက်များသည် label မှ ဖတ်ရှုထားခြင်းဖြစ်ပြီး ဆေးဘက်ဆိုင်ရာအကြံဉာဏ် သို့မဟုတ် အစားအစာဘေးကင်းကြောင်း အာမခံချက် မဟုတ်ပါ။ မသေချာသောအချက်များကို မူရင်း label နှင့် တိုက်ဆိုင်စစ်ဆေးပါ။</p></section>

        <div className="flex gap-3"><Button asChild variant="outline" className="min-h-12 flex-1 items-center justify-center rounded-pill text-center leading-6"><Link to="/review">ပြန်ပြင်မည်</Link></Button><Button asChild size="lg" className="flex-1 items-center justify-center text-center leading-6"><Link to="/scan" onClick={resetScan}>Scan အသစ်</Link></Button></div>
      </div>
    </main>
  )
}
