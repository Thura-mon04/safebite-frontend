export type LabelText = string | null

export interface FoodLabelIngredient {
  original_name: string
  myanmar_explanation: LabelText
}

export interface FoodLabelData {
  product_name: LabelText
  brand: LabelText
  serving_size: LabelText
  servings_per_container: LabelText
  nutrition: Record<string, LabelText>
  ingredients: FoodLabelIngredient[]
  additives: string[]
  allergens: string[]
  country_of_origin: LabelText
  health_concerns?: unknown[]
  unreadable_fields: string[]
  warnings: string[]
}
