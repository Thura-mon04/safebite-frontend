import { createContext, useContext } from 'react'
import type { ScanState } from './scanState'

export interface ScanContextValue {
  state: ScanState
  selectImage: (file: File) => Promise<boolean>
  analyze: () => Promise<boolean>
  updateIngredient: (id: string, value: string) => void
  setManualInput: (value: string) => void
  enterManualReview: () => void
  setResults: () => void
  resetScan: () => void
}

export const ScanContext = createContext<ScanContextValue | null>(null)

export const useScan = (): ScanContextValue => {
  const context = useContext(ScanContext)
  if (!context) throw new Error('useScan must be used inside ScanProvider')
  return context
}
