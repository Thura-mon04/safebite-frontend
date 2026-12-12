import type { ReviewedIngredient } from "../scanState";
import { IngredientField } from "./IngredientField";

interface IngredientReviewProps {
  ingredients: ReviewedIngredient[];
  onChange: (id: string, value: string) => void;
}

/**
 * Editable ingredient list on the paper canvas. Each row is a white field
 * separated by space, not a nested card, so the page keeps one flat rhythm.
 */
export const IngredientReview = ({
  ingredients,
  onChange,
}: IngredientReviewProps) => {
  return (
    <section
      aria-labelledby="ingredients-title"
      className="border-t border-text/10 pt-5"
    >
      <h2
        id="ingredients-title"
        className="text-[13px] leading-5 font-semibold text-text/80"
      >
        ပါဝင်ပစ္စည်းများ
      </h2>
      <p className="mt-1 text-[13px] leading-5 text-muted">
        မသေချာတာရှိရင် ပြင်ဆင်နိုင်ပါတယ်။ သင်ပြင်ထားတာကို မဖျက်ပါ။
      </p>
      <div className="mt-4 space-y-3">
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
