import { useEffect, useReducer, type ReactNode } from 'react'
import { validateAndPrepareImage } from '../../lib/image'
import { mockAnalysisService } from '../../services/analysisService.mock'
import type { ScanErrorKind } from './scanState'
import { createInitialScanState, scanReducer } from './scanState'
import { ScanContext, type ScanContextValue } from './scanContext'

export const ScanProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(scanReducer, undefined, createInitialScanState)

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
      const kind: ScanErrorKind =
        error instanceof Error && error.message === 'corrupt-image'
          ? 'corrupt-image'
          : 'invalid-image'
      dispatch({ type: 'analysis-error', error: kind })
      return false
    }
  }

  const analyze = async (): Promise<boolean> => {
    if (!state.file) return false
    dispatch({ type: 'processing' })
    try {
      const result = await mockAnalysisService.analyzeImage({ image: state.file })
      dispatch({ type: 'analysis-success', ...result })
      return true
    } catch (error) {
      dispatch({ type: 'analysis-error', error: error instanceof Error && error.message === 'mock-unreadable-label' ? 'unreadable-label' : 'service-error' })
      return false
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
