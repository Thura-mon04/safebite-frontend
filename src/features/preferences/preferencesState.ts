import {
  PREFERENCE_SECTIONS,
  type PreferenceSection,
  type SectionId,
} from "../../data/preferencesOptions.ts";

/**
 * Preferences draft state — pure reducer logic (no React imports here so the
 * rules can be verified independently).
 *
 * Shape:
 *   { [sectionId]: { selected: optionId[], custom: string[] } }
 */

export const MAX_CUSTOM_ENTRY_LENGTH = 80;

/** Selections held by one section: predefined option ids + custom entries. */
export interface SectionSelection {
  selected: string[];
  custom: string[];
}

/** Full draft state keyed by the four fixed section ids. */
export type PreferencesState = Record<SectionId, SectionSelection>;

/** Header summary: count + selected names (Myanmar labels + custom entries). */
export interface SectionSummary {
  count: number;
  names: string[];
  isEmpty: boolean;
}

/** Every state transition allowed by the Preferences Setup screen. */
export type PreferencesAction =
  | { type: "toggle-option"; sectionId: SectionId; optionId: string }
  | { type: "add-custom"; sectionId: SectionId; value: string }
  | { type: "remove-custom"; sectionId: SectionId; value: string }
  | { type: "clear-all" };

export const createInitialState = (): PreferencesState => {
  return {
    allergies: { selected: [], custom: [] },
    restrictions: { selected: [], custom: [] },
    otherPreferences: { selected: [], custom: [] },
    healthConditions: { selected: [], custom: [] },
  };
};

export const INITIAL_PREFERENCE_STATE: PreferencesState = createInitialState();

const getSection = (sectionId: SectionId): PreferenceSection => {
  const section = PREFERENCE_SECTIONS.find((item) => item.id === sectionId);
  if (!section) {
    throw new Error(`Unknown preference section: ${sectionId}`);
  }
  return section;
};

const normalize = (value: string): string => {
  return value.trim().toLowerCase();
};

/**
 * Case-insensitive duplicate check against:
 * 1) existing custom entries of the same section, and
 * 2) predefined labels (both languages) of the same section.
 */
export const isDuplicateCustomEntry = (
  sectionId: SectionId,
  value: string,
  state: PreferencesState,
): boolean => {
  const normalized = normalize(value);
  if (!normalized) return false;

  const current = state[sectionId];
  if (current.custom.some((entry) => normalize(entry) === normalized)) {
    return true;
  }

  const section = getSection(sectionId);
  return section.options.some(
    (option) =>
      normalize(option.label.my) === normalized || normalize(option.label.en) === normalized,
  );
};

export const preferenceReducer = (
  state: PreferencesState,
  action: PreferencesAction,
): PreferencesState => {
  switch (action.type) {
    case "toggle-option": {
      const section = getSection(action.sectionId);
      const current = state[action.sectionId];
      const wasSelected = current.selected.includes(action.optionId);

      let selected = wasSelected
        ? current.selected.filter((id) => id !== action.optionId)
        : [...current.selected, action.optionId];

      // The exclusive option ("No Preference") cannot coexist with any other
      // selection in its section — in either direction.
      if (section.exclusiveOptionId) {
        if (action.optionId === section.exclusiveOptionId && !wasSelected) {
          selected = [section.exclusiveOptionId];
        } else if (selected.includes(section.exclusiveOptionId)) {
          selected = selected.filter((id) => id !== section.exclusiveOptionId);
        }
      }

      return { ...state, [action.sectionId]: { ...current, selected } };
    }

    case "add-custom": {
      const value = typeof action.value === "string" ? action.value.trim() : "";
      if (!value) return state;
      if (value.length > MAX_CUSTOM_ENTRY_LENGTH) return state;
      if (isDuplicateCustomEntry(action.sectionId, value, state)) return state;

      const current = state[action.sectionId];
      return {
        ...state,
        [action.sectionId]: {
          ...current,
          custom: [...current.custom, value],
        },
      };
    }

    case "remove-custom": {
      const current = state[action.sectionId];
      return {
        ...state,
        [action.sectionId]: {
          ...current,
          custom: current.custom.filter((entry) => entry !== action.value),
        },
      };
    }

    case "clear-all":
      return createInitialState();

    default:
      return state;
  }
};

/** Summary used by section headers: count + selected names (Myanmar labels + custom entries). */
export const getSectionSummary = (
  state: PreferencesState,
  sectionId: SectionId,
): SectionSummary => {
  const section = getSection(sectionId);
  const { selected, custom } = state[sectionId];

  const names = [
    ...section.options
      .filter((option) => selected.includes(option.id))
      .map((option) => option.label.my),
    ...custom,
  ];

  return {
    count: names.length,
    names,
    isEmpty: names.length === 0,
  };
};

export const hasAnySelection = (state: PreferencesState): boolean => {
  return PREFERENCE_SECTIONS.some((section) => getSectionSummary(state, section.id).count > 0);
};
