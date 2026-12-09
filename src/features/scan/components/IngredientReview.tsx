import type { ReviewedIngredient } from '../scanState'

interface IngredientReviewProps {
  ingredients: ReviewedIngredient[]
  onChange: (id: string, value: string) => void
}

export function IngredientReview({ ingredients, onChange }: IngredientReviewProps) {
  return (
    <section className="rounded-[22px] border border-[#DCEBE1] bg-surface p-5 shadow-[0_6px_18px_rgba(38,51,44,0.04)] sm:p-6">
      <div>
        <p className="text-[13px] font-semibold text-primary">သင်ပြင်နိုင်ပါတယ်</p>
        <h2 className="mt-1 text-[22px] leading-[30px] font-bold text-text">ပါဝင်ပစ္စည်းများ</h2>
        <p className="mt-2 text-[14px] leading-[22px] text-muted">မသေချာတာရှိရင် ပြင်ဆင်နိုင်ပါတယ်။ သင်ပြင်ထားတာကို မဖျက်ပါ။</p>
      </div>
      <div className="mt-5 space-y-3">
        {ingredients.map((ingredient) => {
          const changed = ingredient.source === 'user-edited'
          return (
            <label key={ingredient.id} className="block rounded-[16px] border border-border bg-background p-3">
              <span className="flex items-center justify-between gap-2 text-[13px] leading-[20px] text-muted">
                <span>{ingredient.status === 'uncertain' ? 'မသေချာသေးပါ' : 'ဖတ်ထားသောစာသား'}</span>
                {changed && <span className="rounded-pill bg-soft-green px-2 py-0.5 text-primary">ပြင်ထားသည်</span>}
              </span>
              <input type="text" value={ingredient.value} onChange={(event) => onChange(ingredient.id, event.target.value)} className="mt-2 min-h-11 w-full rounded-input border border-border bg-surface px-3 text-[16px] leading-[26px] text-text focus-visible:outline-2 focus-visible:outline-primary" />
              {changed && ingredient.originalValue && <span className="mt-1 block text-[12px] leading-[18px] text-muted">မူရင်း: {ingredient.originalValue}</span>}
            </label>
          )
        })}
      </div>
    </section>
  )
}
