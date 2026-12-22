import { useEffect, useReducer, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Check, ChevronRight, Flame } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  PREFERENCE_SECTIONS,
  type SectionId,
} from "../../data/preferencesOptions";
import {
  createInitialState,
  getSectionSummary,
  hasAnySelection,
  preferenceReducer,
} from "./preferencesState";
import { savePreferences } from "./mockSavePreferences";
import {
  clearSafeBiteData,
  hasStoredSafeBiteData,
  readCalorieTarget,
  readIntakePlan,
  readPreferencesRecord,
  saveCalorieTarget,
  saveIntakePlan,
  writePreferencesRecord,
} from "../../lib/storage";
import { parseDailyCalorieTarget } from "../../lib/nutrition";
import { StickyActionBar } from "./components/StickyActionBar";
import { SuccessToast } from "./components/SuccessToast";
import { SaveErrorAlert } from "./components/SaveErrorAlert";
import { PreferencesHero } from "./components/PreferencesHero";
import { ClearAllControl } from "./components/ClearAllControl";
import { PreferenceEditorDialog } from "./components/PreferenceEditorDialog";
import { PreferenceProfileCard } from "./components/PreferenceProfileCard";
import { PAGE_METADATA, usePageMetadata } from "../../lib/pageMetadata";
import { InfoIcon } from "../../components/icons/InfoIcon";

const SAVE_SUCCESS_TOAST_MS = 1600;

type SaveStatus = "idle" | "saving" | "success" | "error";

/**
 * Preferences Setup Step 1 (DS-02).
 * Myanmar-first, mobile-first, local draft state only — saving is mocked
 * (see mockSavePreferences.ts).
 */
export const PreferencesSetupPage = () => {
  usePageMetadata(PAGE_METADATA.preferences);
  const navigate = useNavigate();
  // Storage is synchronous, so the draft and mode are resolved before the
  // first render: returning users never see an empty preferences flash.
  const [initialRead] = useState(() => readPreferencesRecord());
  const isEditMode =
    initialRead.status === "ok" && initialRead.record.onboardingCompleted;
  const [state, dispatch] = useReducer(preferenceReducer, undefined, () =>
    initialRead.status === "ok"
      ? initialRead.record.preferences
      : createInitialState(),
  );
  const [intakePlan, setIntakePlan] = useState(() => readIntakePlan());
  const [calorieDraft, setCalorieDraft] = useState(() =>
    String(readCalorieTarget(intakePlan ?? "daily") ?? ""),
  );
  const calorieTarget = parseDailyCalorieTarget(calorieDraft);
  const calorieInvalid =
    calorieDraft.trim().length > 0 && calorieTarget === null;
  const [activeSectionId, setActiveSectionId] = useState<SectionId | null>(
    null,
  );
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const isMountedRef = useRef(false);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const shouldRestoreFocusRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (activeSectionId || !shouldRestoreFocusRef.current) return;

    shouldRestoreFocusRef.current = false;
    const frame = window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [activeSectionId]);

  const handleOpenSection = (
    sectionId: SectionId,
    trigger: HTMLButtonElement,
  ) => {
    lastTriggerRef.current = trigger;
    setActiveSectionId(sectionId);
  };

  const handleEditorOpenChange = (open: boolean) => {
    if (open) return;

    shouldRestoreFocusRef.current = true;
    setActiveSectionId(null);
  };

  const handleClearAll = (): boolean => {
    if (!clearSafeBiteData()) return false;
    dispatch({ type: "clear-all" });
    setCalorieDraft("");
    setIntakePlan(null);
    setShowClearConfirm(false);
    return true;
  };

  const handleSave = async () => {
    if (saveStatus === "saving" || saveStatus === "success") return;
    if (!isEditMode && intakePlan === null) {
      document.getElementById("intake-plan-daily")?.focus();
      return;
    }
    if (calorieInvalid) {
      document.getElementById("daily-calorie-target")?.focus();
      return;
    }

    setSaveStatus("saving");
    try {
      await savePreferences();
      if (!isMountedRef.current) return;
      // Persist the draft and completion together only after the mock save
      // succeeds. The storage wrapper keeps a session fallback on I/O errors.
      writePreferencesRecord(state, true);
      saveCalorieTarget(calorieTarget, intakePlan ?? "daily");
      if (intakePlan === null) {
        saveCalorieTarget(null, "daily");
        saveCalorieTarget(null, "weekly");
      }
      saveIntakePlan(intakePlan);
      setSaveStatus("success");
      setShowToast(true);
      window.setTimeout(() => {
        if (!isMountedRef.current) return;
        setShowToast(false);
        navigate({ to: "/" });
      }, SAVE_SUCCESS_TOAST_MS);
    } catch {
      if (!isMountedRef.current) return;
      // Every selection and custom entry stays untouched on failure.
      setSaveStatus("error");
    }
  };

  const handleSkip = () => {
    if (saveStatus === "saving") return;
    if (!isEditMode && intakePlan === null) {
      document.getElementById("intake-plan-daily")?.focus();
      return;
    }
    if (!isEditMode) {
      // First-run Skip completes onboarding with an empty draft.
      writePreferencesRecord(createInitialState(), true);
      saveCalorieTarget(null, intakePlan ?? "daily");
      saveIntakePlan(intakePlan);
    }
    // Edit-mode Skip discards the draft without touching stored preferences.
    navigate({ to: "/" });
  };

  const anythingSelected = hasAnySelection(state) || calorieDraft.trim().length > 0 || intakePlan !== null || hasStoredSafeBiteData();
  const selectedCount = PREFERENCE_SECTIONS.reduce(
    (total, section) => total + getSectionSummary(state, section.id).count,
    calorieTarget === null ? 0 : 1,
  );
  const selectedSectionIds = PREFERENCE_SECTIONS.filter(
    (section) => !getSectionSummary(state, section.id).isEmpty,
  ).map((section) => section.id);
  const activeSection = activeSectionId
    ? (PREFERENCE_SECTIONS.find((section) => section.id === activeSectionId) ??
      null)
    : null;
  const actionsLocked = saveStatus === "saving" || saveStatus === "success";

  return (
    <div className="min-h-dvh bg-paper text-text">
      <main
        className={`mx-auto w-full max-w-180 px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-6 sm:pt-8 ${
          saveStatus === "error" ? "pb-64" : "pb-44"
        }`}
      >
        <header className="flex items-center">
          <img
            src="/logo.svg"
            alt="SafeBite"
            width={1102}
            height={304}
            className="h-10 w-auto sm:h-11"
          />
        </header>

        <PreferencesHero isEditMode={isEditMode} />

        <section aria-labelledby="intake-plan-title" className="mt-5">
          <h2 id="intake-plan-title" className="text-[16px] leading-6 font-bold text-text">
            ကယ်လိုရီမှတ်တမ်း ပုံစံ
          </h2>
          <p id="intake-plan-help" className="mt-1 text-[13px] leading-5 text-text/80">
            သင့်တော်သော ကြည့်ရှုချိန်ကို ရွေးပါ။ Scan ပြီးတိုင်း မှတ်တမ်းထည့်မထည့် အတည်ပြုနိုင်ပါသည်။
          </p>
          <div role="radiogroup" aria-required={!isEditMode} aria-labelledby="intake-plan-title" aria-describedby="intake-plan-help" className="mt-3 grid gap-3 sm:grid-cols-2">
            {([
              { value: "daily", title: "နေ့စဉ် စားသုံးမှု", description: "ယနေ့ မှတ်တမ်းတင်ထားသော ကယ်လိုရီ" },
              { value: "weekly", title: "အပတ်စဉ် စားသုံးမှု", description: "ပြီးခဲ့သည့် ၇ ရက်၏ စုစုပေါင်း" },
            ] as const).map(({ value, title, description }) => {
              const selected = intakePlan === value;
              const faded = intakePlan !== null && !selected;

              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  id={`intake-plan-${value}`}
                  disabled={actionsLocked}
                  onClick={() => {
                    if (selected) return;
                    setIntakePlan(value);
                    setCalorieDraft(String(readCalorieTarget(value) ?? ""));
                  }}
                  className={`group min-h-28 cursor-pointer rounded-card border p-4 text-left transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60 ${selected ? "border-primary bg-soft-green shadow-[0_0_0_2px_rgba(40,122,85,0.10),0_0_18px_rgba(40,122,85,0.23)]" : faded ? "border-text/10 bg-subtle shadow-none hover:-translate-y-0.5 hover:border-food-accent/70 hover:bg-surface hover:shadow-[0_0_14px_rgba(201,144,67,0.20)] active:translate-y-0" : "border-food-accent/45 bg-surface shadow-[0_0_14px_rgba(201,144,67,0.15)] hover:-translate-y-0.5 hover:border-food-accent hover:shadow-[0_0_18px_rgba(201,144,67,0.24)] active:translate-y-0"}`}
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className={`text-[15px] font-bold ${faded ? "text-muted" : "text-text"}`}>{title}</span>
                    <span aria-hidden="true" className={`flex size-6 shrink-0 items-center justify-center rounded-full border-2 ${selected ? "border-primary bg-primary text-white" : faded ? "border-text/20 bg-subtle text-transparent group-hover:border-food-accent" : "border-food-accent/65 bg-surface text-transparent group-hover:border-food-accent"}`}>
                      {selected && <Check className="size-3.5 stroke-[3]" />}
                    </span>
                  </span>
                  <span className={`mt-1 block text-[13px] leading-5 ${faded ? "text-muted" : "text-text/80"}`}>{description}</span>
                  <span className={`mt-3 inline-flex items-center gap-1 text-[12px] font-semibold ${selected ? "text-primary" : faded ? "text-muted" : "text-food-accent-ink"}`}>
                    {selected ? "ရွေးချယ်ထားသည်" : "နှိပ်၍ ရွေးချယ်ရန်"}
                    {!selected && <ChevronRight aria-hidden="true" className="size-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* The daily calorie target leads the form: calorie calculation is the
            app's primary purpose and the preference groups support it. */}
        <section
          aria-labelledby="daily-calorie-title"
          className="mt-5 rounded-card border border-text/10 bg-surface p-4 sm:p-5"
        >
          <div className="flex items-start gap-3">
            <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-input border border-primary/15 bg-soft-green text-primary">
              <Flame className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 id="daily-calorie-title" className="text-[16px] leading-6 font-bold text-text">
                {intakePlan === "weekly" ? "တစ်ပတ်တာ" : "တစ်နေ့တာ"} ကယ်လိုရီ သတ်မှတ်ချက်
              </h2>
              <p id="daily-calorie-help" className="mt-1 text-[13px] leading-5 text-text/80">
                မိမိသတ်မှတ်လိုသော ပမာဏကို ထည့်ပါ။ မသတ်မှတ်လိုပါက အလွတ်ထားနိုင်ပါသည်။
              </p>
            </div>
          </div>
          <div className="mt-4">
            <Label htmlFor="daily-calorie-target">
              သတ်မှတ်ချက် (kcal / {intakePlan === "weekly" ? "week" : "day"})
            </Label>
            <div className="mt-2 flex items-center gap-3">
              <Input
                id="daily-calorie-target"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                value={calorieDraft}
                onChange={(event) => setCalorieDraft(event.target.value)}
                placeholder="ပမာဏ ထည့်ပါ"
                aria-invalid={calorieInvalid}
                aria-describedby={calorieInvalid ? "daily-calorie-help daily-calorie-error" : "daily-calorie-help"}
                disabled={actionsLocked}
              />
              <span className="shrink-0 text-[13px] font-semibold text-muted">kcal</span>
            </div>
            {calorieInvalid && (
              <p id="daily-calorie-error" role="alert" className="mt-2 text-[13px] leading-5 text-danger-text">
                သုညထက်ကြီးသော ကိန်းပြည့်တစ်ခု ထည့်ပါ။
              </p>
            )}
          </div>
        </section>

        <div className="mt-5">
          <ClearAllControl
            anythingSelected={anythingSelected}
            selectedCount={selectedCount}
            selectedSectionIds={selectedSectionIds}
            confirming={showClearConfirm}
            onConfirm={handleClearAll}
            onCancel={() => setShowClearConfirm(false)}
            onRequest={() => setShowClearConfirm(true)}
          />
        </div>

        {/* Four always-visible profile cards, fixed order */}
        <section aria-labelledby="preference-sections-title" className="mt-7">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h2
              id="preference-sections-title"
              className="text-[16px] leading-6 font-bold text-text"
            >
              ရွေးချယ်ရန်
            </h2>
            <p className="text-[13px] leading-5 text-text/80">
              ၄ အုပ်စု · မရွေးလည်း ရပါတယ်
            </p>
          </div>

          <div className="mt-3 grid items-stretch gap-3 sm:grid-cols-2">
            {PREFERENCE_SECTIONS.map((section) => (
              <PreferenceProfileCard
                key={section.id}
                section={section}
                summary={getSectionSummary(state, section.id)}
                onOpen={(trigger) => handleOpenSection(section.id, trigger)}
              />
            ))}
          </div>
        </section>

        <aside
          aria-label="သိမ်းဆည်းမှု သတိပြုရန်"
          className="mt-6 flex gap-2.5 px-1"
        >
          <InfoIcon className="mt-0.5 h-4 w-4 text-text/60" />
          <p className="max-w-[62ch] text-[13px] leading-5 text-text/80">
            ရွေးချယ်မှုများကို ဤစက်ပစ္စည်းပေါ်တွင်သာ သိမ်းထားပါသည်။
          </p>
        </aside>
      </main>

      {/* Sticky bottom actions + save error (always reachable on mobile) */}
      <div className="fixed inset-x-0 bottom-0 z-40">
        {saveStatus === "error" && (
          <div className="mx-auto w-full max-w-180 px-4 pb-2 sm:px-6">
            <SaveErrorAlert onRetry={handleSave} />
          </div>
        )}
        <StickyActionBar
          isEditMode={isEditMode}
          saving={saveStatus === "saving"}
          locked={actionsLocked}
          onSkip={handleSkip}
          onSave={handleSave}
        />
      </div>

      <PreferenceEditorDialog
        section={activeSection}
        open={activeSection !== null}
        state={state}
        onOpenChange={handleEditorOpenChange}
        onToggleOption={(sectionId, optionId) =>
          dispatch({ type: "toggle-option", sectionId, optionId })
        }
        onAddCustom={(sectionId, value) =>
          dispatch({ type: "add-custom", sectionId, value })
        }
        onRemoveCustom={(sectionId, value) =>
          dispatch({ type: "remove-custom", sectionId, value })
        }
      />

      {showToast && <SuccessToast />}
    </div>
  );
};
