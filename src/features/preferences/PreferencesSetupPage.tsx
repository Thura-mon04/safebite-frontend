import { useEffect, useReducer, useRef, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { PREFERENCE_SECTIONS, type SectionId } from '../../data/preferencesOptions'
import {
  createInitialState,
  getSectionSummary,
  hasAnySelection,
  isDuplicateCustomEntry,
  preferenceReducer,
} from './preferencesState'
import { savePreferences } from './mockSavePreferences'
import { AccordionSection } from './components/AccordionSection'
import { OptionChip } from './components/OptionChip'
import { CustomOtherEntry } from './components/CustomOtherEntry'
import { StickyActionBar } from './components/StickyActionBar'
import { SuccessToast } from './components/SuccessToast'
import { SaveErrorAlert } from './components/SaveErrorAlert'

const SAVE_SUCCESS_TOAST_MS = 1600

type SaveStatus = 'idle' | 'saving' | 'success' | 'error'

/**
 * Preferences Setup Step 1 (DS-02).
 * Bilingual (Myanmar primary / English secondary), mobile-first, local draft
 * state only — saving is mocked (see mockSavePreferences.ts).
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
        className={`mx-auto w-full max-w-[640px] px-4 pt-8 sm:px-6 lg:px-8 ${
          saveStatus === 'error' ? 'pb-64' : 'pb-44'
        }`}
      >
        <header>
          <h1 className="text-[24px] leading-[32px]">
            သင့်အစားအသောက်နှစ်သက်မှုများ
          </h1>
          <p className="mt-1 text-[14px] leading-[20px] text-muted" lang="en">
            Your Food Preferences
          </p>
          <p className="mt-4 text-[16px] leading-[26px]">
            SafeBite အား ပိုမိုသင့်တော်သော အကြောင်းအရာရှင်းလင်းချက်များ
            ပေးနိုင်ရန် သင့်အစားအစာနှစ်သက်မှုများကို ရွေးချယ်ပါ။
          </p>
          <p className="mt-1 text-[14px] leading-[20px] text-muted" lang="en">
            Choose your food preferences to help SafeBite provide more relevant
            ingredient information.
          </p>
          <p className="mt-3 text-[13px] leading-[18px] text-muted">
            အကော့ဒ်မလိုအပ်ပါ{' '}
            <span aria-hidden="true">·</span>{' '}
            <span lang="en">No account needed</span>
          </p>
        </header>

        {/* Clear All — two-step inline confirmation (no accidental data loss) */}
        <div className="mt-6">
          {showClearConfirm ? (
            <div
              role="group"
              aria-label="Clear all preferences confirmation"
              className="rounded-card border border-border bg-surface p-3"
            >
              <p className="text-[14px] leading-[20px] font-semibold">
                နှစ်သက်မှုအားလုံးကို ဖျက်မည်လား။
              </p>
              <p className="text-[13px] leading-[18px] text-muted" lang="en">
                Clear all preferences?
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="min-h-11 rounded-input border border-border bg-surface px-4 text-[14px] leading-[20px] font-semibold text-text hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  ဖျက်ရန်{' '}
                  <span className="font-normal text-muted" lang="en">
                    Clear
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowClearConfirm(false)}
                  className="min-h-11 rounded-input border border-border bg-surface px-4 text-[14px] leading-[20px] font-semibold text-text hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  မဖျက်တော့ပါ{' '}
                  <span className="font-normal text-muted" lang="en">
                    Cancel
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[13px] leading-[18px] text-muted">
                ရွေးချယ်မှုအားလုံး{' '}
                <span lang="en">All preferences</span>
              </p>
              <button
                type="button"
                onClick={() => setShowClearConfirm(true)}
                disabled={!anythingSelected}
                className="min-h-11 rounded-input px-3 text-[14px] leading-[20px] font-semibold text-text underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:text-muted disabled:no-underline"
              >
                အားလုံးဖျက်ရန်{' '}
                <span className="font-normal text-muted" lang="en">
                  Clear All
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Four accordion sections, fixed order */}
        <div className="mt-4 flex flex-col gap-4">
          {PREFERENCE_SECTIONS.map((section) => (
            <AccordionSection
              key={section.id}
              section={section}
              summary={getSectionSummary(state, section.id)}
              open={openSections.has(section.id)}
              onToggle={() => toggleSection(section.id)}
            >
              <div className="flex flex-wrap gap-2">
                {section.options.map((option) => (
                  <OptionChip
                    key={option.id}
                    label={option.label}
                    selected={state[section.id].selected.includes(option.id)}
                    onToggle={() =>
                      dispatch({
                        type: 'toggle-option',
                        sectionId: section.id,
                        optionId: option.id,
                      })
                    }
                  />
                ))}
              </div>

              {section.allowCustomOther &&
                section.customEntry &&
                state[section.id].selected.includes('other') && (
                  <CustomOtherEntry
                    config={section.customEntry}
                    entries={state[section.id].custom}
                    isDuplicate={(value) =>
                      isDuplicateCustomEntry(section.id, value, state)
                    }
                    onAdd={(value) =>
                      dispatch({
                        type: 'add-custom',
                        sectionId: section.id,
                        value,
                      })
                    }
                    onRemove={(value) =>
                      dispatch({
                        type: 'remove-custom',
                        sectionId: section.id,
                        value,
                      })
                    }
                  />
                )}

              {section.disclaimer && (
                <div className="mt-4 rounded-input border border-border bg-subtle p-3">
                  <p className="text-[13px] leading-[18px] font-semibold text-text">
                    အထူးသတိပြုရန်{' '}
                    <span className="font-normal" lang="en">
                      Please note
                    </span>
                  </p>
                  <p className="mt-1 text-[13px] leading-[18px] text-text">
                    {section.disclaimer.my}
                  </p>
                  <p className="mt-1 text-[13px] leading-[18px] text-text" lang="en">
                    {section.disclaimer.en}
                  </p>
                </div>
              )}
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
