import type {
  ExtractedIngredient,
  ReviewedIngredient,
  ScanErrorKind,
} from '../features/scan/scanState'

export interface AnalysisResult {
  source: 'mock-demo'
  coverage: 'complete' | 'partial' | 'unreadable'
  originalExtractedText: string
  extractedIngredients: ExtractedIngredient[]
  reviewedIngredients: ReviewedIngredient[]
  uncertainFragments: string[]
}

export interface AnalysisInput {
  image: File
  reviewedIngredients?: ReviewedIngredient[]
  manualText?: string
}

export interface AnalysisService {
  analyzeImage(input: AnalysisInput): Promise<AnalysisResult>
}

export type AnalysisFailure = Extract<
  ScanErrorKind,
  'unreadable-label' | 'service-error'
>
