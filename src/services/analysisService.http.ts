import type { PreferencesState } from '../features/preferences/preferencesState'
import { AnalysisError, NUTRITION_FIELDS } from './analysisService.interface'
import type { AnalysisService, LabelDetails } from './analysisService.interface'

const supportedPreferences = new Set([
  'low_sugar', 'low_salt', 'low_fat', 'low_calorie',
  'vegetarian', 'vegan', 'pescatarian', 'halal', 'no_pork', 'no_beef',
  'gluten_free', 'dairy_free', 'lactose_free',
])

const appendPreferences = (form: FormData, preferences: PreferencesState) => {
  const dietaryPreferences = [
    ...preferences.restrictions.selected,
    ...preferences.otherPreferences.selected,
  ].map((id) => id.replaceAll('-', '_'))

  for (const id of new Set(dietaryPreferences)) {
    if (supportedPreferences.has(id)) form.append('dietary_preferences[]', id)
  }

  const allergens = new Set([
    ...preferences.allergies.selected.filter((id) => id !== 'other')
      .map((id) => id === 'milk-dairy' ? 'milk' : id.replaceAll('-', ' ')),
    ...preferences.allergies.custom,
  ].map((value) => value.toLowerCase()))

  if (allergens.size > 20) throw new AnalysisError('preferences-rejected')
  for (const allergen of allergens) form.append('allergens_to_avoid[]', allergen)
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isText = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0

const readTextList = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter(isText) : []

const readLabel = (data: Record<string, unknown>): LabelDetails => {
  if (!isRecord(data.nutrition) || !Array.isArray(data.health_concerns)) {
    throw new AnalysisError('service-error')
  }

  const nutrition = data.nutrition
  const fields = Object.keys(NUTRITION_FIELDS) as (keyof typeof NUTRITION_FIELDS)[]

  return {
    productName: isText(data.product_name) ? data.product_name : null,
    brand: isText(data.brand) ? data.brand : null,
    servingSize: isText(data.serving_size) ? data.serving_size : null,
    servingsPerContainer: isText(data.servings_per_container) ? data.servings_per_container : null,
    countryOfOrigin: isText(data.country_of_origin) ? data.country_of_origin : null,
    allergens: readTextList(data.allergens),
    additives: readTextList(data.additives),
    nutrition: Object.fromEntries(fields.map((field) => [
      field, isText(nutrition[field]) ? nutrition[field] : null,
    ])),
    healthConcerns: data.health_concerns.flatMap((concern: unknown) =>
      isRecord(concern) && concern.status !== 'no_conflict_detected' && isText(concern.message_my)
        ? [{ message: concern.message_my, evidence: readTextList(concern.evidence) }]
        : [],
    ),
  }
}

export const createHttpAnalysisService = (baseUrl: string): AnalysisService => ({
  analyzeImage: async ({ image, preferences, signal }) => {
    const form = new FormData()
    form.append('image', image)
    if (preferences) appendPreferences(form, preferences)

    let response: Response
    try {
      const normalizedBaseUrl = baseUrl.replace(/\/+$/, '')
      const endpoint = normalizedBaseUrl.endsWith('/api')
        ? `${normalizedBaseUrl}/analyze-food-label`
        : `${normalizedBaseUrl}/api/analyze-food-label`
      response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: form,
        signal,
      })
    } catch {
      throw new AnalysisError('network-error')
    }

    if (response.status === 429) throw new AnalysisError('quota-error')
    if (response.status === 413 || response.status === 422) {
      throw new AnalysisError('upload-rejected')
    }
    if (!response.ok) throw new AnalysisError('service-error')

    const body: unknown = await response.json()
    if (!isRecord(body) || body.success !== true || !isRecord(body.data)) {
      throw new AnalysisError('service-error')
    }
    const data = body.data

    if (!Array.isArray(data.ingredients) || !Array.isArray(data.unreadable_fields)) {
      throw new AnalysisError('service-error')
    }

    const reviewedIngredients = data.ingredients.flatMap((ingredient: unknown, index) => {
      if (!isRecord(ingredient) || !isText(ingredient.original_name)) return []
      return [{
        id: `ingredient-${index}`,
        value: ingredient.original_name,
        originalValue: ingredient.original_name,
        myanmarExplanation: isText(ingredient.myanmar_explanation) ? ingredient.myanmar_explanation : null,
        source: 'extracted' as const,
        status: 'extracted' as const,
      }]
    })

    const label = readLabel(data)
    const hasReadableFacts = reviewedIngredients.length > 0
      || [label.productName, label.brand, label.servingSize, label.servingsPerContainer, label.countryOfOrigin].some(isText)
      || Object.values(label.nutrition).some(isText)
      || label.allergens.length > 0
      || label.additives.length > 0

    if (!hasReadableFacts) throw new AnalysisError('unreadable-label')

    const hasUnreadableFields = readTextList(data.unreadable_fields).length > 0
    return {
      source: 'laravel',
      coverage: hasUnreadableFields ? 'partial' : 'complete',
      label,
      originalExtractedText: reviewedIngredients.map((ingredient) => ingredient.originalValue).join('\n'),
      extractedIngredients: reviewedIngredients.map(({ id, originalValue, status }) => ({
        id, originalName: originalValue, status,
      })),
      reviewedIngredients,
    }
  },
})
