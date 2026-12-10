import { useId } from 'react'
import type { ReviewedIngredient } from '../scanState'
import { Input } from '@/components/ui/input'

interface IngredientReviewProps {
  ingredients: ReviewedIngredient[]
  onChange: (id: string, value: string) => void
}

export const IngredientReview = ({ ingredients, onChange }: IngredientReviewProps) => {
  return (
    <section className="rounded-[22px] border border-[#DCEBE1] bg-surface p-5 shadow-[0_6px_18px_rgba(38,51,44,0.04)] sm:p-6">
      <div>
        <p className="text-[13px] font-semibold text-primary">သင်ပြင်နိုင်ပါတယ်</p>
        <h2 className="mt-1 text-[22px] leading-[30px] font-bold text-text">ပါဝင်ပစ္စည်းများ</h2>
        <p className="mt-2 text-[14px] leading-[22px] text-muted">မသေချာတာရှိရင် ပြင်ဆင်နိုင်ပါတယ်။ သင်ပြင်ထားတာကို မဖျက်ပါ။</p>
      </div>
      <div className="mt-5 space-y-3">
        {ingredients.map((ingredient, index) => (
          <IngredientField
            key={ingredient.id}
            ingredient={ingredient}
            index={index}
            onChange={onChange}
          />
        ))}
      </div>
    </section>
  )
}

const IngredientField = ({
  ingredient,
  index,
  onChange,
}: {
  ingredient: ReviewedIngredient
  index: number
  onChange: (id: string, value: string) => void
}) => {
  const labelId = useId()
  const statusId = useId()
  const originalId = useId()
  const changed = ingredient.source === 'user-edited'
  const descriptionIds = [
    statusId,
    changed && ingredient.originalValue ? originalId : null,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <label className="block rounded-[16px] border border-border bg-background p-3">
      <span className="flex items-center justify-between gap-2 text-[13px] leading-[20px] text-muted">
        <span className="sr-only" id={labelId}>
          ပါဝင်ပစ္စည်း {index + 1}
        </span>
        <span id={statusId}>
          {ingredient.status === 'uncertain' ? 'မသေချာသေးပါ' : 'ဖတ်ထားသောစာသား'}
        </span>
        {changed && <span className="rounded-pill bg-soft-green px-2 py-0.5 text-primary">ပြင်ထားသည်</span>}
      </span>
      <Input
        type="text"
        value={ingredient.value}
        onChange={(event) => onChange(ingredient.id, event.target.value)}
        aria-labelledby={labelId}
        aria-describedby={descriptionIds || undefined}
        className="mt-2"
      />
      {changed && ingredient.originalValue && <span id={originalId} className="mt-1 block text-[12px] leading-[18px] text-muted">မူရင်း: {ingredient.originalValue}</span>}
    </label>
  )
}
