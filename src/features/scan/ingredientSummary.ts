import type { ReviewedIngredient } from "./scanState";

export type IngredientDisplayStatus =
  | "readable"
  | "uncertain"
  | "edited"
  | "manual";

export interface IngredientStatusCounts {
  readable: number;
  uncertain: number;
  edited: number;
  manual: number;
  total: number;
}

export const INGREDIENT_STATUS_COPY: Record<IngredientDisplayStatus, string> = {
  readable: "ဖတ်နိုင်သည်",
  uncertain: "မသေချာ",
  edited: "သင်ပြင်ထားသည်",
  manual: "ကိုယ်တိုင်ထည့်ထားသည်",
};

export const INGREDIENT_STATUS_ACCENT: Record<IngredientDisplayStatus, string> = {
  readable: "border-l-primary",
  uncertain: "border-l-text/25",
  edited: "border-l-primary/45",
  manual: "border-l-text/40",
};

/**
 * Gives one review label to each ingredient. Edits and manual entries take
 * priority because they describe the user's action, while the remaining items
 * are split by whether the label text was read cleanly.
 */
export const getIngredientDisplayStatus = (
  ingredient: ReviewedIngredient,
): IngredientDisplayStatus => {
  if (ingredient.source === "user-edited") return "edited";
  if (ingredient.source === "manual") return "manual";
  return ingredient.status === "extracted" ? "readable" : "uncertain";
};

export const getIngredientStatusCounts = (
  ingredients: ReviewedIngredient[],
): IngredientStatusCounts => {
  return ingredients.reduce<IngredientStatusCounts>(
    (counts, ingredient) => {
      counts[getIngredientDisplayStatus(ingredient)] += 1;
      counts.total += 1;
      return counts;
    },
    { readable: 0, uncertain: 0, edited: 0, manual: 0, total: 0 },
  );
};
