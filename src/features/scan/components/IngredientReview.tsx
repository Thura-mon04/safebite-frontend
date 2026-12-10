import type { ReviewedIngredient } from '../scanState'
import { IngredientField } from './IngredientField'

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
