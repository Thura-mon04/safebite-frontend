import {
  AnalysisError,
  type AnalysisService,
  type LabelDetails,
} from './analysisService.interface'
import type { ReviewedIngredient } from '../features/scan/scanState'

const getScenario = (): 'success' | 'partial' | 'unreadable' | 'error' => {
  const query = window.location.hash.split('?')[1] ?? ''
  const scenario = new URLSearchParams(query).get('mock')
  if (scenario === 'partial' || scenario === 'unreadable' || scenario === 'error') {
    return scenario
  }
  return 'success'
}

/**
 * Demo-only label fixture. It is rendered with the visible "နမူနာရလဒ်" badge
 * and must never be treated as real product data.
 */
const demoLabel: LabelDetails = {
  productName: 'Demo Snack Label',
  brand: 'SafeBite Demo',
  servingSize: '30 g',
  servingsPerContainer: '1',
  countryOfOrigin: null,
  allergens: [],
  additives: [],
  nutrition: {
    calories: '150 kcal',
    total_fat: '8g',
    saturated_fat: '2g',
    trans_fat: null,
    cholesterol: '5mg',
    sodium: '120mg',
    total_carbohydrates: '18g',
    dietary_fiber: null,
    total_sugars: '3g',
    added_sugars: '2g',
    protein: '3g',
  },
  healthConcerns: [
    {
      severity: 'review',
      message: 'နမူနာရလဒ်တွင် ထပ်မံစစ်ဆေးရန် အချက်တစ်ခု ပါဝင်သည်။',
      evidence: [],
    },
  ],
}

const demoIngredients = (): ReviewedIngredient[] => [
  {
    id: 'demo-ingredient-1',
    value: 'Wheat flour · demo',
    originalValue: 'Wheat flour · demo',
    source: 'extracted',
    status: 'extracted',
  },
  {
    id: 'demo-ingredient-2',
    value: 'Vegetable oil · demo',
    originalValue: 'Vegetable oil · demo',
    source: 'extracted',
    status: 'uncertain',
  },
  {
    id: 'demo-ingredient-3',
    value: 'Salt · demo',
    originalValue: 'Salt · demo',
    source: 'extracted',
    status: 'extracted',
  },
]

export const mockAnalysisService: AnalysisService = {
  analyzeImage: async () => {
    await new Promise((resolve) => window.setTimeout(resolve, 900))
    const scenario = getScenario()

    if (scenario === 'error') throw new AnalysisError('service-error')
    if (scenario === 'unreadable') throw new AnalysisError('unreadable-label')

    const reviewedIngredients = demoIngredients()
    const partial = scenario === 'partial'
    return {
      source: 'mock-demo' as const,
      coverage: partial ? ('partial' as const) : ('complete' as const),
      label: demoLabel,
      originalExtractedText: 'DEMO SAMPLE LABEL — Wheat flour / Vegetable oil / Salt',
      extractedIngredients: reviewedIngredients.map(({ id, originalValue, status }) => ({
        id,
        originalName: originalValue ?? '',
        status: status === 'manual' ? 'uncertain' : status,
      })),
      reviewedIngredients,
    }
  },
}
