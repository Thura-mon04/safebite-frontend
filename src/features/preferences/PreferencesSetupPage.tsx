import { useEffect, useReducer, useRef, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { PREFERENCE_SECTIONS, type SectionId } from '../../data/preferencesOptions'
import {
  createInitialState,
  getSectionSummary,
  hasAnySelection,
  preferenceReducer,
} from './preferencesState'
import { savePreferences } from './mockSavePreferences'
import { AccordionSection } from './components/AccordionSection'
import { StickyActionBar } from './components/StickyActionBar'
import { SuccessToast } from './components/SuccessToast'
import { SaveErrorAlert } from './components/SaveErrorAlert'
import { PreferencesHero } from './components/PreferencesHero'
import { ClearAllControl } from './components/ClearAllControl'
import { PreferenceOptionsPanel } from './components/PreferenceOptionsPanel'

const SAVE_SUCCESS_TOAST_MS = 1600

type SaveStatus = 'idle' | 'saving' | 'success' | 'error'

/**
 * Preferences Setup Step 1 (DS-02).
 * Myanmar-first, mobile-first, local draft state only — saving is mocked
 * (see mockSavePreferences.ts).
 */
export function PreferencesSetupPage() {
  const navigate = useNavigate()
  const [state, dispatch] = useReducer(
    preferenceReducer,
    undefined,
    createInitialState,
  )
  const [openSections, setOpenSections] = useState<Set<SectionId>>(
    () => new Set<SectionId>(['allergies']),
  )
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle')
  const [showClearConfirm, setShowClearConfirm] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const isMountedRef = useRef(false)

  useEffect(() => {
    isMountedRef.current = true
    return () => {
      isMountedRef.current = false
    }
  }, [])

  const toggleSection = (sectionId: SectionId) =>
    setOpenSections((prev) => {
      const next = new Set(prev)
      if (next.has(sectionId)) {
        next.delete(sectionId)
      } else {
        next.add(sectionId)
      }
      return next
    })

  const handleClearAll = () => {
    dispatch({ type: 'clear-all' })
    setShowClearConfirm(false)
  }

  const handleSave = async () => {
    if (saveStatus === 'saving' || saveStatus === 'success') return

    setSaveStatus('saving')
    try {
      await savePreferences()
      if (!isMountedRef.current) return
      setSaveStatus('success')
      setShowToast(true)
      window.setTimeout(() => {
        if (!isMountedRef.current) return
        setShowToast(false)
        navigate({ to: '/' })
      }, SAVE_SUCCESS_TOAST_MS)
    } catch {
      if (!isMountedRef.current) return
      // Every selection and custom entry stays untouched on failure.
      setSaveStatus('error')
    }
  }

  const handleSkip = () => {
    if (saveStatus === 'saving') return
    navigate({ to: '/' })
  }

  const anythingSelected = hasAnySelection(state)
  const actionsLocked =
    saveStatus === 'saving' || saveStatus === 'success'

  return (
    <div className="min-h-dvh bg-background text-text">
      <main
        className={`mx-auto w-full max-w-[640px] px-4 pt-6 sm:px-6 lg:px-8 ${
          saveStatus === 'error' ? 'pb-64' : 'pb-44'
        }`}
      >
        <PreferencesHero />

        <div className="mt-4 min-h-10">
          <ClearAllControl anythingSelected={anythingSelected} confirming={showClearConfirm} onConfirm={handleClearAll} onCancel={() => setShowClearConfirm(false)} onRequest={() => setShowClearConfirm(true)} />
        </div>

        {/* Four accordion sections, fixed order */}
        <div className="mt-4 flex flex-col gap-3">
          {PREFERENCE_SECTIONS.map((section) => (
            <AccordionSection
              key={section.id}
              section={section}
              summary={getSectionSummary(state, section.id)}
              open={openSections.has(section.id)}
              onToggle={() => toggleSection(section.id)}
            >
              <PreferenceOptionsPanel
                section={section}
                state={state}
                onToggle={(optionId) => dispatch({ type: 'toggle-option', sectionId: section.id, optionId })}
                onAddCustom={(value) => dispatch({ type: 'add-custom', sectionId: section.id, value })}
                onRemoveCustom={(value) => dispatch({ type: 'remove-custom', sectionId: section.id, value })}
              />
            </AccordionSection>
          ))}
        </div>
      </main>

      {/* Sticky bottom actions + save error (always reachable on mobile) */}
      <div className="fixed inset-x-0 bottom-0 z-40">
        {saveStatus === 'error' && (
          <div className="mx-auto w-full max-w-[640px] px-4 pb-2 sm:px-6">
            <SaveErrorAlert onRetry={handleSave} />
          </div>
        )}
        <StickyActionBar
          saving={saveStatus === 'saving'}
          locked={actionsLocked}
          onSkip={handleSkip}
          onSave={handleSave}
        />
      </div>

      {showToast && <SuccessToast />}
    </div>
  )
}
