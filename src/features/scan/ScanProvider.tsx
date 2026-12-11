import { useEffect, useReducer, useRef, type ReactNode } from 'react'
import { ImageValidationError, validateAndPrepareImage } from '../../lib/image'
import { AnalysisRequestError, analyzeFoodLabel } from '../../services/analysisService.http'
<<<<<<< Updated upstream
import { readPreferencesRecord } from '../../lib/storage'
import { toScanPreferences } from '../preferences/scanPreferences'
=======
>>>>>>> Stashed changes
import type { ScanErrorKind } from './scanState'
import { createInitialScanState, scanReducer } from './scanState'
import { ScanContext, type ScanContextValue } from './scanContext'

export const ScanProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(scanReducer, undefined, createInitialScanState)
  const requestInFlight = useRef(false)

  useEffect(() => {
    return () => {
      if (state.previewUrl) URL.revokeObjectURL(state.previewUrl)
    }
  }, [state.previewUrl])

  const selectImage = async (file: File): Promise<boolean> => {
    try {
      const prepared = await validateAndPrepareImage(file)
      if (state.previewUrl) URL.revokeObjectURL(state.previewUrl)
      dispatch({ type: 'image-ready', ...prepared })
      return true
    } catch (error) {
      const kind: ScanErrorKind = error instanceof ImageValidationError
        ? error.kind
        : 'invalid-image'
      dispatch({ type: 'analysis-error', error: kind })
      return false
    }
  }

  const analyze = async (): Promise<boolean> => {
    if (!state.file || requestInFlight.current || state.status === 'processing') return false
    requestInFlight.current = true
    dispatch({ type: 'processing' })
    try {
<<<<<<< Updated upstream
      const preferencesRecord = readPreferencesRecord()
      const preferences = preferencesRecord.status === 'ok'
        ? toScanPreferences(preferencesRecord.record.preferences)
        : { dietaryPreferences: [], allergensToAvoid: [] }
      const foodLabelData = await analyzeFoodLabel(state.file, preferences)
=======
      const foodLabelData = await analyzeFoodLabel(state.file)
>>>>>>> Stashed changes
      const reviewedIngredients = foodLabelData.ingredients.map((ingredient, index) => ({
        id: `backend-ingredient-${index}`,
        value: ingredient.original_name,
        originalValue: ingredient.original_name,
        myanmarExplanation: ingredient.myanmar_explanation,
        source: 'extracted' as const,
        status: 'extracted' as const,
      }))
      const extractedIngredients = reviewedIngredients.map((ingredient) => ({
        id: ingredient.id,
        originalName: ingredient.originalValue ?? ingredient.value,
        status: 'extracted' as const,
      }))
      dispatch({
        type: 'analysis-success',
        originalExtractedText: '',
        extractedIngredients,
        reviewedIngredients,
        uncertainFragments: foodLabelData.unreadable_fields,
        foodLabelData,
      })
      return true
    } catch (error) {
      if (error instanceof AnalysisRequestError) {
        dispatch({
          type: 'analysis-error',
          error: error.kind,
          errorDetails: error.details,
          retryAfter: error.retryAfter,
        })
      } else {
        dispatch({ type: 'analysis-error', error: 'service-error' })
      }
      return false
    } finally {
      requestInFlight.current = false
    }
  }

  const resetScan = () => {
    if (state.previewUrl) URL.revokeObjectURL(state.previewUrl)
    dispatch({ type: 'reset' })
  }

  const value: ScanContextValue = {
    state,
    selectImage,
    analyze,
    updateIngredient: (id, value) => dispatch({ type: 'update-ingredient', id, value }),
    setManualInput: (value) => dispatch({ type: 'set-manual-input', value }),
    enterManualReview: () => dispatch({ type: 'manual-review' }),
    setResults: () => dispatch({ type: 'set-results' }),
    resetScan,
  }

  return <ScanContext.Provider value={value}>{children}</ScanContext.Provider>
}
