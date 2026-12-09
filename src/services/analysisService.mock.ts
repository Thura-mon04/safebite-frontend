import type { AnalysisService } from './analysisService.interface'
import type { ReviewedIngredient } from '../features/scan/scanState'

const getScenario = (): 'success' | 'partial' | 'unreadable' | 'error' => {
  const query = window.location.hash.split('?')[1] ?? ''
  const scenario = new URLSearchParams(query).get('mock')
  if (scenario === 'partial' || scenario === 'unreadable' || scenario === 'error') {
    return scenario
  }
  return 'success'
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

    if (scenario === 'error') throw new Error('mock-service-error')
    if (scenario === 'unreadable') throw new Error('mock-unreadable-label')

    const reviewedIngredients = demoIngredients()
    const partial = scenario === 'partial'
    return {
      source: 'mock-demo' as const,
      coverage: partial ? ('partial' as const) : ('complete' as const),
      originalExtractedText: 'DEMO SAMPLE LABEL — Wheat flour / Vegetable oil / Salt',
      extractedIngredients: reviewedIngredients.map(({ id, originalValue, status }) => ({
        id,
        originalName: originalValue ?? '',
        status: status === 'manual' ? 'uncertain' : status,
      })),
      reviewedIngredients,
      uncertainFragments: partial ? ['[နမူနာ မသေချာသောစာသား]'] : [],
    }
  },
}
