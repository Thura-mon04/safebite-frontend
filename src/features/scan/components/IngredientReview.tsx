import type { ReviewedIngredient } from "../scanState";
import { IngredientField } from "./IngredientField";

interface IngredientReviewProps {
  ingredients: ReviewedIngredient[];
  onChange: (id: string, value: string) => void;
}

export const IngredientReview = ({
  ingredients,
  onChange,
}: IngredientReviewProps) => {
  return (
    <section
      aria-labelledby="ingredients-title"
      className="rounded-card border border-border bg-surface p-5 sm:p-6"
    >
      <div>
        <p className="text-[13px] font-semibold text-primary">သင်ပြင်နိုင်ပါတယ်</p>
        <h2
          id="ingredients-title"
          className="mt-1 text-[20px] leading-7 font-bold text-text"
        >
          ပါဝင်ပစ္စည်းများ
        </h2>
        <p className="mt-2 text-[14px] leading-5.5 text-muted">
          မသေချာတာရှိရင် ပြင်ဆင်နိုင်ပါတယ်။ သင်ပြင်ထားတာကို မဖျက်ပါ။
        </p>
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
  );
};
