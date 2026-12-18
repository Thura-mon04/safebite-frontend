import type { ReviewedIngredient } from "../scanState";
import { IngredientField } from "./IngredientField";

interface IngredientReviewProps {
  ingredients: ReviewedIngredient[];
  onChange: (id: string, value: string) => void;
}

/**
 * Editable ingredient list on the paper canvas as flat rows with hairline
 * dividers — no boxes, numerals, or repeated labels — so the list reads as
 * one quiet column. The same rows carry over to Results.
 */
export const IngredientReview = ({
  ingredients,
  onChange,
}: IngredientReviewProps) => {
  return (
    <section aria-labelledby="ingredients-title">
      <h2
        id="ingredients-title"
        className="text-[13px] leading-5 font-semibold text-text/80"
      >
        ပါဝင်ပစ္စည်းများ
      </h2>
      <p className="mt-1 text-[13px] leading-5 text-muted">
        မသေချာတာရှိရင် ဒီနေရာမှာ ပြင်နိုင်ပါတယ်။
      </p>
      <div className="mt-2 divide-y divide-text/10 border-t border-text/10">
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
