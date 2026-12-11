import type { PreferencesState } from './preferencesState'

export interface ScanPreferences {
  dietaryPreferences: string[]
  allergensToAvoid: string[]
}

const SUPPORTED_DIETARY_PREFERENCES = new Set([
  'low_salt',
  'low_sugar',
  'low_fat',
  'low_calorie',
  'vegetarian',
  'vegan',
  'pescatarian',
  'halal',
  'no_pork',
  'no_beef',
  'gluten_free',
  'dairy_free',
  'lactose_free',
])

const toBackendPreferenceId = (id: string): string => id.replace(/-/g, '_')

const selectedValues = (
  selected: string[],
  custom: string[],
  excludedIds: string[] = [],
): string[] => [...new Set([
  ...selected
    .filter((id) => !excludedIds.includes(id))
    .map(toBackendPreferenceId),
  ...custom,
])]

const supportedDietarySelections = (selected: string[]): string[] =>
  selected
    .map(toBackendPreferenceId)
    .filter((id) => SUPPORTED_DIETARY_PREFERENCES.has(id))

export const toScanPreferences = (preferences: PreferencesState): ScanPreferences => ({
  dietaryPreferences: [
    ...new Set([
      ...supportedDietarySelections(preferences.restrictions.selected),
      ...supportedDietarySelections(preferences.otherPreferences.selected),
    ]),
  ],
  allergensToAvoid: selectedValues(
    preferences.allergies.selected,
    preferences.allergies.custom,
    ['other'],
  ),
})
