import {
  PREFERENCE_SECTIONS,
  type PreferenceSection,
} from '../data/preferencesOptions'
import {
  createInitialState,
  MAX_CUSTOM_ENTRY_LENGTH,
  type PreferencesState,
  type SectionSelection,
} from '../features/preferences/preferencesState'

/**
 * Versioned Local Storage boundary for preferences and first-run onboarding.
 *
 * One record holds the schema version, onboarding completion, and all four
 * preference sections so a Save or first-run Skip writes them together. This
 * module is the only application code that touches `window.localStorage`.
 *
 * Failure handling:
 * - Missing or unreadable data falls back to a first-run state.
 * - Invalid JSON, unknown schema versions, and invalid sections never throw.
 * - Read/write exceptions switch to a session-level in-memory record so the
 *   onboarding guard cannot redirect a user in a loop after Save or Skip.
 */

export const PREFERENCES_STORAGE_KEY = 'safebite.preferences'
export const PREFERENCES_SCHEMA_VERSION = 1

export interface StoredPreferencesV1 {
  version: typeof PREFERENCES_SCHEMA_VERSION
  onboardingCompleted: boolean
  preferences: PreferencesState
}

export type PreferencesReadResult =
  | { status: 'ok'; record: StoredPreferencesV1 }
  | { status: 'missing' }
  | { status: 'invalid'; reason: 'parse' | 'shape' | 'version' }
  | { status: 'unavailable' }

export interface PreferencesWriteResult {
  /**
   * True when the record reached Local Storage. False means only the
   * session-level fallback holds it (data will not survive a reload).
   */
  persisted: boolean
}

let sessionRecord: StoredPreferencesV1 | null = null
let useSessionFallback = false

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

const normalize = (value: string): string => {
  return value.trim().toLowerCase()
}

const sanitizeSelected = (
  section: PreferenceSection,
  value: unknown,
): string[] => {
  if (!Array.isArray(value)) return []

  const knownIds = new Set(section.options.map((option) => option.id))
  const selected: string[] = []

  for (const item of value) {
    if (typeof item !== 'string') continue
    if (!knownIds.has(item) || selected.includes(item)) continue
    selected.push(item)
  }

  // The exclusive option cannot coexist with any other selection.
  if (section.exclusiveOptionId && selected.includes(section.exclusiveOptionId)) {
    return [section.exclusiveOptionId]
  }

  return selected
}

const sanitizeCustom = (section: PreferenceSection, value: unknown): string[] => {
  if (!section.allowCustomOther || !Array.isArray(value)) return []

  const predefinedLabels = new Set(
    section.options.flatMap((option) => [
      normalize(option.label.my),
      normalize(option.label.en),
    ]),
  )
  const custom: string[] = []
  const seen = new Set<string>()

  for (const item of value) {
    if (typeof item !== 'string') continue
    const entry = item.trim()
    if (!entry || entry.length > MAX_CUSTOM_ENTRY_LENGTH) continue

    const key = normalize(entry)
    if (seen.has(key) || predefinedLabels.has(key)) continue

    seen.add(key)
    custom.push(entry)
  }

  return custom
}

const sanitizeSection = (
  section: PreferenceSection,
  value: unknown,
): SectionSelection => {
  if (!isRecord(value)) return { selected: [], custom: [] }

  return {
    selected: sanitizeSelected(section, value.selected),
    custom: sanitizeCustom(section, value.custom),
  }
}

/** Coerce untrusted stored data into a valid preferences draft. */
export const sanitizePreferences = (value: unknown): PreferencesState => {
  const preferences = createInitialState()
  if (!isRecord(value)) return preferences

  for (const section of PREFERENCE_SECTIONS) {
    preferences[section.id] = sanitizeSection(section, value[section.id])
  }

  return preferences
}

/** Validate and parse one raw stored record. Never throws. */
export const parseStoredPreferences = (raw: string): PreferencesReadResult => {
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return { status: 'invalid', reason: 'parse' }
  }

  if (!isRecord(parsed)) {
    return { status: 'invalid', reason: 'shape' }
  }

  if (parsed.version !== PREFERENCES_SCHEMA_VERSION) {
    return { status: 'invalid', reason: 'version' }
  }

  return {
    status: 'ok',
    record: {
      version: PREFERENCES_SCHEMA_VERSION,
      onboardingCompleted: parsed.onboardingCompleted === true,
      preferences: sanitizePreferences(parsed.preferences),
    },
  }
}

const readSessionFallback = (): PreferencesReadResult => {
  return sessionRecord
    ? { status: 'ok', record: sessionRecord }
    : { status: 'unavailable' }
}

/** Read the validated record from Local Storage or the session fallback. */
export const readPreferencesRecord = (): PreferencesReadResult => {
  if (useSessionFallback) return readSessionFallback()
  if (typeof window === 'undefined') return { status: 'missing' }

  let raw: string | null
  try {
    raw = window.localStorage.getItem(PREFERENCES_STORAGE_KEY)
  } catch {
    useSessionFallback = true
    return readSessionFallback()
  }

  if (raw === null) return { status: 'missing' }
  return parseStoredPreferences(raw)
}

/**
 * Write preferences and onboarding completion as one record. Never throws:
 * an exception stores the record in the session fallback instead.
 */
export const writePreferencesRecord = (
  preferences: PreferencesState,
  onboardingCompleted: boolean,
): PreferencesWriteResult => {
  const record: StoredPreferencesV1 = {
    version: PREFERENCES_SCHEMA_VERSION,
    onboardingCompleted,
    preferences: sanitizePreferences(preferences),
  }

  sessionRecord = record

  if (typeof window === 'undefined') {
    useSessionFallback = true
    return { persisted: false }
  }

  try {
    const existingRaw = window.localStorage.getItem(PREFERENCES_STORAGE_KEY)
    if (existingRaw !== null) {
      const existing = parseStoredPreferences(existingRaw)
      if (existing.status === 'invalid' && existing.reason === 'version') {
        // Never replace a record written by a newer app version. Keep the
        // current session usable without deleting data we cannot understand.
        useSessionFallback = true
        return { persisted: false }
      }
    }

    window.localStorage.setItem(
      PREFERENCES_STORAGE_KEY,
      JSON.stringify(record),
    )
    useSessionFallback = false
    return { persisted: true }
  } catch {
    useSessionFallback = true
    return { persisted: false }
  }
}

/** True only when a valid completed record is readable. */
export const isOnboardingComplete = (): boolean => {
  const result = readPreferencesRecord()
  return result.status === 'ok' && result.record.onboardingCompleted
}
