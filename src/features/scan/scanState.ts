import type { FoodLabelData } from '../../services/foodLabelTypes'

export type ScanStatus =
  | 'idle'
  | 'image-selected'
  | 'processing'
  | 'review'
  | 'results'
  | 'error'

export type ScanErrorKind =
  | 'invalid-image'
  | 'file-too-large'
  | 'api-config'
  | 'validation-error'
  | 'rate-limit'
  | 'analysis-failure'
  | 'backend-config'
  | 'network-error'
  | 'corrupt-image'
  | 'unreadable-label'
  | 'partial-extraction'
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
  file: File | null
  previewUrl: string | null
  originalExtractedText: string
  extractedIngredients: ExtractedIngredient[]
  reviewedIngredients: ReviewedIngredient[]
  manualInput: string
  uncertainFragments: string[]
  error: ScanErrorKind | null
  errorDetails: string[]
  retryAfter: string | null
  foodLabelData: FoodLabelData | null
  hasUnsavedChanges: boolean
}

export const createInitialScanState = (): ScanState => ({
  status: 'idle',
  file: null,
  previewUrl: null,
  originalExtractedText: '',
  extractedIngredients: [],
  reviewedIngredients: [],
  manualInput: '',
  uncertainFragments: [],
  error: null,
  errorDetails: [],
  retryAfter: null,
  foodLabelData: null,
  hasUnsavedChanges: false,
})

export type ScanAction =
  | { type: 'image-ready'; file: File; previewUrl: string }
  | { type: 'processing' }
  | {
      type: 'analysis-success'
      originalExtractedText: string
      extractedIngredients: ExtractedIngredient[]
      reviewedIngredients: ReviewedIngredient[]
      uncertainFragments: string[]
      foodLabelData: FoodLabelData
<<<<<<< Updated upstream
    }
  | { type: 'analysis-error'; error: ScanErrorKind; errorDetails?: string[]; retryAfter?: string | null }
=======
    }
  | {
      type: 'analysis-error'
      error: ScanErrorKind
      errorDetails?: string[]
      retryAfter?: string | null
    }
>>>>>>> Stashed changes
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
        file: action.file,
        previewUrl: action.previewUrl,
      }
    case 'processing':
<<<<<<< Updated upstream
      return { ...state, status: 'processing', error: null, errorDetails: [], retryAfter: null }
=======
      return {
        ...state,
        status: 'processing',
        error: null,
        errorDetails: [],
        retryAfter: null,
      }
>>>>>>> Stashed changes
    case 'analysis-success':
      return {
        ...state,
        status: 'review',
        originalExtractedText: action.originalExtractedText,
        extractedIngredients: action.extractedIngredients,
        reviewedIngredients: action.reviewedIngredients,
        uncertainFragments: action.uncertainFragments,
        foodLabelData: action.foodLabelData,
        error: null,
        errorDetails: [],
        retryAfter: null,
        hasUnsavedChanges: false,
      }
    case 'analysis-error':
      return {
        ...state,
        status: 'error',
        error: action.error,
        errorDetails: action.errorDetails ?? [],
        retryAfter: action.retryAfter ?? null,
      }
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
      return { ...state, error: null, errorDetails: [], retryAfter: null, status: 'image-selected' }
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
