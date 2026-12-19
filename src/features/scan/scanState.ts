import type { AnalysisResult } from '../../services/analysisService.interface'

export type ScanStatus =
  | 'idle'
  | 'image-selected'
  | 'processing'
  | 'review'
  | 'results'
  | 'error'

export type ScanErrorKind =
  | 'invalid-image'
  | 'corrupt-image'
  | 'unreadable-label'
  | 'network-error'
  | 'quota-error'
  | 'upload-rejected'
  | 'preferences-rejected'
  | 'configuration-error'
  | 'service-error'

export type IngredientReviewStatus =
  | 'extracted'
  | 'uncertain'
  | 'unreadable'
  | 'manual'

export interface ExtractedIngredient {
  id: string
  originalName: string
  status: 'extracted' | 'uncertain' | 'unreadable'
}

export interface ReviewedIngredient {
  id: string
  value: string
  source: 'extracted' | 'user-edited' | 'manual'
  originalValue?: string
  myanmarExplanation?: string | null
  status: IngredientReviewStatus
}

export interface ScanState {
  status: ScanStatus
  scanId: string | null
  analysis: Pick<AnalysisResult, 'coverage' | 'label'> | null
  file: File | null
  previewUrl: string | null
  originalExtractedText: string
  extractedIngredients: ExtractedIngredient[]
  reviewedIngredients: ReviewedIngredient[]
  manualInput: string
  error: ScanErrorKind | null
  hasUnsavedChanges: boolean
}

export const createInitialScanState = (): ScanState => ({
  status: 'idle',
  scanId: null,
  analysis: null,
  file: null,
  previewUrl: null,
  originalExtractedText: '',
  extractedIngredients: [],
  reviewedIngredients: [],
  manualInput: '',
  error: null,
  hasUnsavedChanges: false,
})

export type ScanAction =
  | { type: 'image-ready'; file: File; previewUrl: string; scanId: string }
  | { type: 'processing' }
  | { type: 'analysis-success'; result: AnalysisResult }
  | { type: 'analysis-error'; error: ScanErrorKind }
  | { type: 'manual-review' }
  | { type: 'update-ingredient'; id: string; value: string }
  | { type: 'set-manual-input'; value: string }
  | { type: 'set-results' }
  | { type: 'clear-error' }
  | { type: 'reset' }

export const scanReducer = (
  state: ScanState,
  action: ScanAction,
): ScanState => {
  switch (action.type) {
    case 'image-ready':
      return {
        ...createInitialScanState(),
        status: 'image-selected',
        scanId: action.scanId,
        file: action.file,
        previewUrl: action.previewUrl,
      }
    case 'processing':
      return { ...state, status: 'processing', error: null }
    case 'analysis-success': {
      const { coverage, label, originalExtractedText, extractedIngredients, reviewedIngredients } = action.result
      return {
        ...state,
        status: 'review',
        analysis: { coverage, label },
        originalExtractedText,
        extractedIngredients,
        reviewedIngredients,
        error: null,
        hasUnsavedChanges: false,
      }
    }
    case 'analysis-error':
      return { ...state, status: 'error', error: action.error }
    case 'manual-review':
      return { ...state, status: 'review', error: null, hasUnsavedChanges: true }
    case 'update-ingredient':
      return {
        ...state,
        reviewedIngredients: state.reviewedIngredients.map((ingredient) => {
          if (ingredient.id !== action.id) return ingredient
          return {
            ...ingredient,
            value: action.value,
            source:
              action.value === ingredient.originalValue
                ? 'extracted'
                : 'user-edited',
          }
        }),
        hasUnsavedChanges: true,
      }
    case 'set-manual-input':
      return { ...state, manualInput: action.value, hasUnsavedChanges: true }
    case 'set-results':
      return { ...state, status: 'results', hasUnsavedChanges: false }
    case 'clear-error':
      return { ...state, error: null, status: 'image-selected' }
    case 'reset':
      return createInitialScanState()
    default:
      return state
  }
}

export const hasUnfinishedScan = (state: ScanState): boolean =>
  Boolean(
    state.file ||
      state.originalExtractedText ||
      state.manualInput ||
      state.hasUnsavedChanges ||
      state.status === 'processing',
  )
