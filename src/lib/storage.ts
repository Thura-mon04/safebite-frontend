import { parseDailyCalorieTarget } from "./nutrition";
import { PREFERENCE_SECTIONS, type PreferenceSection } from "../data/preferencesOptions";
import {
  createInitialState,
  MAX_CUSTOM_ENTRY_LENGTH,
  type PreferencesState,
  type SectionSelection,
} from "../features/preferences/preferencesState";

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

export const PREFERENCES_STORAGE_KEY = "safebite.preferences";
export const PREFERENCES_SCHEMA_VERSION = 1;

export interface StoredPreferencesV1 {
  version: typeof PREFERENCES_SCHEMA_VERSION;
  onboardingCompleted: boolean;
  preferences: PreferencesState;
}

export type PreferencesReadResult =
  | { status: "ok"; record: StoredPreferencesV1 }
  | { status: "missing" }
  | { status: "invalid"; reason: "parse" | "shape" | "version" }
  | { status: "unavailable" };

export interface PreferencesWriteResult {
  /**
   * True when the record reached Local Storage. False means only the
   * session-level fallback holds it (data will not survive a reload).
   */
  persisted: boolean;
}

let sessionRecord: StoredPreferencesV1 | null = null;
let useSessionFallback = false;

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null && !Array.isArray(value);
};

const normalize = (value: string): string => {
  return value.trim().toLowerCase();
};

const sanitizeSelected = (section: PreferenceSection, value: unknown): string[] => {
  if (!Array.isArray(value)) return [];

  const knownIds = new Set(section.options.map((option) => option.id));
  const selected: string[] = [];

  for (const item of value) {
    if (typeof item !== "string") continue;
    if (!knownIds.has(item) || selected.includes(item)) continue;
    selected.push(item);
  }

  // The exclusive option cannot coexist with any other selection.
  if (section.exclusiveOptionId && selected.includes(section.exclusiveOptionId)) {
    return [section.exclusiveOptionId];
  }

  return selected;
};

const sanitizeCustom = (section: PreferenceSection, value: unknown): string[] => {
  if (!section.allowCustomOther || !Array.isArray(value)) return [];

  const predefinedLabels = new Set(
    section.options.flatMap((option) => [normalize(option.label.my), normalize(option.label.en)]),
  );
  const custom: string[] = [];
  const seen = new Set<string>();

  for (const item of value) {
    if (typeof item !== "string") continue;
    const entry = item.trim();
    if (!entry || entry.length > MAX_CUSTOM_ENTRY_LENGTH) continue;

    const key = normalize(entry);
    if (seen.has(key) || predefinedLabels.has(key)) continue;

    seen.add(key);
    custom.push(entry);
  }

  return custom;
};

const sanitizeSection = (section: PreferenceSection, value: unknown): SectionSelection => {
  if (!isRecord(value)) return { selected: [], custom: [] };

  return {
    selected: sanitizeSelected(section, value.selected),
    custom: sanitizeCustom(section, value.custom),
  };
};

/** Coerce untrusted stored data into a valid preferences draft. */
export const sanitizePreferences = (value: unknown): PreferencesState => {
  const preferences = createInitialState();
  if (!isRecord(value)) return preferences;

  for (const section of PREFERENCE_SECTIONS) {
    preferences[section.id] = sanitizeSection(section, value[section.id]);
  }

  return preferences;
};

/** Validate and parse one raw stored record. Never throws. */
export const parseStoredPreferences = (raw: string): PreferencesReadResult => {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { status: "invalid", reason: "parse" };
  }

  if (!isRecord(parsed)) {
    return { status: "invalid", reason: "shape" };
  }

  if (parsed.version !== PREFERENCES_SCHEMA_VERSION) {
    return { status: "invalid", reason: "version" };
  }

  return {
    status: "ok",
    record: {
      version: PREFERENCES_SCHEMA_VERSION,
      onboardingCompleted: parsed.onboardingCompleted === true,
      preferences: sanitizePreferences(parsed.preferences),
    },
  };
};

const readSessionFallback = (): PreferencesReadResult => {
  return sessionRecord ? { status: "ok", record: sessionRecord } : { status: "unavailable" };
};

/** Read the validated record from Local Storage or the session fallback. */
export const readPreferencesRecord = (): PreferencesReadResult => {
  if (useSessionFallback) return readSessionFallback();
  if (typeof window === "undefined") return { status: "missing" };

  let raw: string | null;
  try {
    raw = window.localStorage.getItem(PREFERENCES_STORAGE_KEY);
  } catch {
    useSessionFallback = true;
    return readSessionFallback();
  }

  if (raw === null) return { status: "missing" };
  return parseStoredPreferences(raw);
};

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
  };

  sessionRecord = record;

  if (typeof window === "undefined") {
    useSessionFallback = true;
    return { persisted: false };
  }

  try {
    const existingRaw = window.localStorage.getItem(PREFERENCES_STORAGE_KEY);
    if (existingRaw !== null) {
      const existing = parseStoredPreferences(existingRaw);
      if (existing.status === "invalid" && existing.reason === "version") {
        // Never replace a record written by a newer app version. Keep the
        // current session usable without deleting data we cannot understand.
        useSessionFallback = true;
        return { persisted: false };
      }
    }

    window.localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(record));
    useSessionFallback = false;
    return { persisted: true };
  } catch {
    useSessionFallback = true;
    return { persisted: false };
  }
};

/** True only when a valid completed record is readable. */
export const isOnboardingComplete = (): boolean => {
  const result = readPreferencesRecord();
  return result.status === "ok" && result.record.onboardingCompleted;
};

// Preserve the existing daily key and store weekly targets separately.
const DAILY_CALORIE_TARGET_KEY = "safebite.dailyCalorieTarget";
const WEEKLY_CALORIE_TARGET_KEY = "safebite.weeklyCalorieTarget";
const calorieTargetKey = (plan: IntakePlan): string =>
  plan === "weekly" ? WEEKLY_CALORIE_TARGET_KEY : DAILY_CALORIE_TARGET_KEY;
const calorieSessionFallback: Record<IntakePlan, number | null | undefined> = {
  daily: undefined,
  weekly: undefined,
};

export const readCalorieTarget = (plan: IntakePlan = "daily"): number | null => {
  if (calorieSessionFallback[plan] !== undefined) return calorieSessionFallback[plan] ?? null;
  if (typeof window === "undefined") return null;
  try {
    return parseDailyCalorieTarget(window.localStorage.getItem(calorieTargetKey(plan)) ?? "");
  } catch {
    return null;
  }
};

export const saveCalorieTarget = (value: number | null, plan: IntakePlan = "daily"): void => {
  if (typeof window === "undefined") {
    calorieSessionFallback[plan] = value;
    return;
  }
  try {
    if (value === null) window.localStorage.removeItem(calorieTargetKey(plan));
    else window.localStorage.setItem(calorieTargetKey(plan), String(value));
    calorieSessionFallback[plan] = undefined;
  } catch {
    calorieSessionFallback[plan] = value;
  }
};

// Backwards-compatible names for existing callers.
export const readDailyCalorieTarget = (): number | null => readCalorieTarget("daily");
export const saveDailyCalorieTarget = (value: number | null): void =>
  saveCalorieTarget(value, "daily");

const INTAKE_STORAGE_KEY = "safebite.dailyIntake";
const INTAKE_SCHEMA_VERSION = 1;
const INTAKE_PLAN_KEY = "safebite.intakePlan";
const FIRST_SCAN_FEEDBACK_KEY = "safebite.firstScanFeedback";
type FirstScanFeedbackState = "eligible" | "ready" | "shown";
let firstScanFeedbackFallback: FirstScanFeedbackState | null = null;

export const readFirstScanFeedback = (): FirstScanFeedbackState | null => {
  if (firstScanFeedbackFallback !== null) return firstScanFeedbackFallback;
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(FIRST_SCAN_FEEDBACK_KEY);
    return value === "eligible" || value === "ready" || value === "shown" ? value : null;
  } catch {
    return null;
  }
};

export const saveFirstScanFeedback = (value: FirstScanFeedbackState): void => {
  firstScanFeedbackFallback = value;
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(FIRST_SCAN_FEEDBACK_KEY, value);
    firstScanFeedbackFallback = null;
  } catch {
    // Keep the one-time state for this session if storage is unavailable.
  }
};

export type IntakePlan = "daily" | "weekly";

export const readIntakePlan = (): IntakePlan | null => {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(INTAKE_PLAN_KEY);
    return value === "daily" || value === "weekly" ? value : null;
  } catch {
    return null;
  }
};

export const saveIntakePlan = (plan: IntakePlan | null): boolean => {
  if (typeof window === "undefined") return false;
  try {
    if (plan === null) window.localStorage.removeItem(INTAKE_PLAN_KEY);
    else window.localStorage.setItem(INTAKE_PLAN_KEY, plan);
    return true;
  } catch {
    return false;
  }
};

const REMINDER_SUBSCRIPTION_KEY = "safebite.reminderSubscription";
const REMINDER_SUBSCRIPTION_VERSION = 1;

export interface StoredReminderSubscription {
  version: typeof REMINDER_SUBSCRIPTION_VERSION;
  deviceToken: string;
  channel?: "email" | "telegram";
  email: string;
  timezone: string;
  verificationStatus: "pending" | "verified";
  enabled: boolean;
  otpExpiresAt?: number;
  resendAvailableAt?: number;
}

const isReminderVerificationStatus = (
  value: unknown,
): value is StoredReminderSubscription["verificationStatus"] =>
  value === "pending" || value === "verified";

export const readReminderSubscription = (): StoredReminderSubscription | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(REMINDER_SUBSCRIPTION_KEY);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    if (
      !isRecord(parsed) ||
      parsed.version !== REMINDER_SUBSCRIPTION_VERSION ||
      typeof parsed.deviceToken !== "string" ||
      parsed.deviceToken.length === 0 ||
      (parsed.channel !== undefined &&
        parsed.channel !== "email" &&
        parsed.channel !== "telegram") ||
      typeof parsed.email !== "string" ||
      typeof parsed.timezone !== "string" ||
      !isReminderVerificationStatus(parsed.verificationStatus) ||
      typeof parsed.enabled !== "boolean" ||
      (parsed.otpExpiresAt !== undefined &&
        (typeof parsed.otpExpiresAt !== "number" || !Number.isFinite(parsed.otpExpiresAt))) ||
      (parsed.resendAvailableAt !== undefined &&
        (typeof parsed.resendAvailableAt !== "number" ||
          !Number.isFinite(parsed.resendAvailableAt)))
    )
      return null;

    return parsed as unknown as StoredReminderSubscription;
  } catch {
    return null;
  }
};

export const saveReminderSubscription = (
  subscription: Omit<StoredReminderSubscription, "version">,
): boolean => {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(
      REMINDER_SUBSCRIPTION_KEY,
      JSON.stringify({ version: REMINDER_SUBSCRIPTION_VERSION, ...subscription }),
    );
    return true;
  } catch {
    return false;
  }
};

export const clearReminderSubscription = (): boolean => {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.removeItem(REMINDER_SUBSCRIPTION_KEY);
    return true;
  } catch {
    return false;
  }
};

export interface DailyIntakeEntry {
  scanId: string;
  day: string;
  calories: number;
  foodName?: string;
}

interface StoredIntake {
  version: typeof INTAKE_SCHEMA_VERSION;
  entries: DailyIntakeEntry[];
}

export const localDay = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const readIntake = (): StoredIntake | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(INTAKE_STORAGE_KEY);
    if (raw === null) return { version: INTAKE_SCHEMA_VERSION, entries: [] };
    const parsed: unknown = JSON.parse(raw);
    if (
      !isRecord(parsed) ||
      parsed.version !== INTAKE_SCHEMA_VERSION ||
      !Array.isArray(parsed.entries)
    )
      return null;
    if (
      !parsed.entries.every(
        (entry: unknown) =>
          isRecord(entry) &&
          typeof entry.scanId === "string" &&
          entry.scanId.length > 0 &&
          typeof entry.day === "string" &&
          /^\d{4}-\d{2}-\d{2}$/.test(entry.day) &&
          typeof entry.calories === "number" &&
          Number.isFinite(entry.calories) &&
          entry.calories >= 0 &&
          (entry.foodName === undefined || typeof entry.foodName === "string"),
      )
    )
      return null;
    return parsed as unknown as StoredIntake;
  } catch {
    return null;
  }
};

export const hasIntakeEntry = (scanId: string): boolean =>
  readIntake()?.entries.some((entry) => entry.scanId === scanId) ?? false;

export const saveIntakeEntry = (entry: DailyIntakeEntry): "saved" | "duplicate" | "unavailable" => {
  const record = readIntake();
  if (
    !record ||
    !entry.scanId ||
    !/^\d{4}-\d{2}-\d{2}$/.test(entry.day) ||
    !Number.isFinite(entry.calories) ||
    entry.calories < 0
  )
    return "unavailable";
  if (record.entries.some((item) => item.scanId === entry.scanId)) return "duplicate";
  try {
    window.localStorage.setItem(
      INTAKE_STORAGE_KEY,
      JSON.stringify({ ...record, entries: [...record.entries, entry] }),
    );
    return "saved";
  } catch {
    return "unavailable";
  }
};

export const getDailyIntake = (day: string): number | null => {
  const record = readIntake();
  if (!record) return null;
  return (
    Math.round(
      record.entries
        .filter((entry) => entry.day === day)
        .reduce((total, entry) => total + entry.calories, 0) * 100,
    ) / 100
  );
};

export const getIntakeEntries = (startDay: string, endDay: string): DailyIntakeEntry[] | null => {
  const record = readIntake();
  if (!record) return null;
  return record.entries
    .filter((entry) => entry.day >= startDay && entry.day <= endDay)
    .sort(
      (left, right) => right.day.localeCompare(left.day) || left.scanId.localeCompare(right.scanId),
    );
};

export const getRecentLocalDays = (count: number, now = new Date()): string[] =>
  Array.from({ length: count }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (count - index - 1));
    return localDay(date);
  });

export const getIntakeForDays = (days: string[]): Record<string, number> | null => {
  const record = readIntake();
  if (!record) return null;
  const totals = Object.fromEntries(days.map((day) => [day, 0]));
  for (const entry of record.entries) {
    if (entry.day in totals) totals[entry.day] += entry.calories;
  }
  return Object.fromEntries(
    Object.entries(totals).map(([day, calories]) => [day, Math.round(calories * 100) / 100]),
  );
};

const SAFE_BITE_STORAGE_KEYS = [
  PREFERENCES_STORAGE_KEY,
  DAILY_CALORIE_TARGET_KEY,
  WEEKLY_CALORIE_TARGET_KEY,
  INTAKE_PLAN_KEY,
  INTAKE_STORAGE_KEY,
  REMINDER_SUBSCRIPTION_KEY,
  FIRST_SCAN_FEEDBACK_KEY,
] as const;

/** True when any SafeBite-owned browser data exists on this device. */
export const hasStoredSafeBiteData = (): boolean => {
  if (
    sessionRecord !== null ||
    calorieSessionFallback.daily !== undefined ||
    calorieSessionFallback.weekly !== undefined ||
    firstScanFeedbackFallback !== null
  )
    return true;
  if (typeof window === "undefined") return false;
  try {
    return SAFE_BITE_STORAGE_KEYS.some((key) => window.localStorage.getItem(key) !== null);
  } catch {
    return false;
  }
};

/** Delete all SafeBite-owned browser data. Never touches other origin keys. */
export const clearSafeBiteData = (): boolean => {
  if (typeof window === "undefined") return false;
  try {
    for (const key of SAFE_BITE_STORAGE_KEYS) window.localStorage.removeItem(key);
    sessionRecord = null;
    useSessionFallback = false;
    calorieSessionFallback.daily = undefined;
    calorieSessionFallback.weekly = undefined;
    firstScanFeedbackFallback = null;
    return true;
  } catch {
    return false;
  }
};
