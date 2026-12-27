import { useEffect, useReducer, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Check, ChevronRight, Flame } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PREFERENCE_SECTIONS, type SectionId } from "../../data/preferencesOptions";
import {
  createInitialState,
  getSectionSummary,
  preferenceReducer,
  type PreferencesState,
} from "./preferencesState";
import { savePreferences } from "./mockSavePreferences";
import {
  clearSafeBiteData,
  readReminderSubscription,
  readCalorieTarget,
  readIntakePlan,
  readPreferencesRecord,
  saveCalorieTarget,
  saveIntakePlan,
  saveFirstScanFeedback,
  writePreferencesRecord,
} from "../../lib/storage";
import { parseDailyCalorieTarget } from "../../lib/nutrition";
import { StickyActionBar } from "./components/StickyActionBar";
import { SetupStepIndicator } from "./components/SetupStepIndicator";
import { SelectionTally } from "./components/SelectionTally";
import { SuccessToast } from "./components/SuccessToast";
import { SaveErrorAlert } from "./components/SaveErrorAlert";
import { PreferencesHero } from "./components/PreferencesHero";
import { ClearAllControl } from "./components/ClearAllControl";
import { PreferenceEditorDialog } from "./components/PreferenceEditorDialog";
import { PreferenceProfileCard } from "./components/PreferenceProfileCard";
import { PAGE_METADATA, usePageMetadata } from "../../lib/pageMetadata";
import { ReminderSettings } from "./components/ReminderSettings";
import { FeedbackForm } from "./components/FeedbackForm";
import { deleteCurrentReminderSubscription } from "../../services/reminderService.http";

const SAVE_SUCCESS_TOAST_MS = 1600;

const sameList = (a: string[], b: string[]): boolean =>
  a.length === b.length && [...a].sort().join("\u0000") === [...b].sort().join("\u0000");

const isSamePreferences = (a: PreferencesState, b: PreferencesState): boolean =>
  PREFERENCE_SECTIONS.every(
    (section) =>
      sameList(a[section.id].selected, b[section.id].selected) &&
      sameList(a[section.id].custom, b[section.id].custom),
  );

type SaveStatus = "idle" | "saving" | "success" | "error";

/**
 * Preferences Setup Step 1 (DS-02).
 * Preference selections use a Myanmar-first, mobile-first local draft and
 * mocked preference save. Reminder settings use their separate confirmed API.
 */
export const PreferencesSetupPage = () => {
  usePageMetadata(PAGE_METADATA.preferences);
  const navigate = useNavigate();
  // Storage is synchronous, so the draft and mode are resolved before the
  // first render: returning users never see an empty preferences flash.
  const [initialRead] = useState(() => readPreferencesRecord());
  const isEditMode = initialRead.status === "ok" && initialRead.record.onboardingCompleted;
  const [state, dispatch] = useReducer(preferenceReducer, undefined, () =>
    initialRead.status === "ok" ? initialRead.record.preferences : createInitialState(),
  );
  const [intakePlan, setIntakePlan] = useState(() => readIntakePlan());
  const [calorieDraft, setCalorieDraft] = useState(() =>
    String(readCalorieTarget(intakePlan ?? "daily") ?? ""),
  );
  // Mount-time baselines for the edit-mode dirty check: Save stays
  // disabled until the draft differs from what is stored. Captured once
  // as state (refs must not be read during render).
  const [initialPlan] = useState(intakePlan);
  const [initialCalorieDraft] = useState(calorieDraft);
  const calorieTarget = parseDailyCalorieTarget(calorieDraft);
  const calorieRequired = intakePlan !== null && calorieDraft.trim().length === 0;
  const calorieInvalid = calorieDraft.trim().length > 0 && calorieTarget === null;
  const calorieHasError = calorieRequired || calorieInvalid;
  const calorieTargetSectionRef = useRef<HTMLElement | null>(null);
  const [activeSectionId, setActiveSectionId] = useState<SectionId | null>(null);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  // First-run setup is a two-step flow (step 1 = required plan + target +
  // reminders, step 2 = optional preference cards). Edit mode ignores this
  // and keeps the single overview page.
  const [setupStep, setSetupStep] = useState<1 | 2>(1);
  const [planSelectionError, setPlanSelectionError] = useState(false);
  const [shakePlanCards, setShakePlanCards] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [reminderResetSignal, setReminderResetSignal] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const isMountedRef = useRef(false);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const shouldRestoreFocusRef = useRef(false);
  const planShakeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (planShakeTimerRef.current !== null) {
        window.clearTimeout(planShakeTimerRef.current);
      }
    };
  }, []);

  const requireIntakePlan = () => {
    setPlanSelectionError(true);
    setShakePlanCards(false);
    if (planShakeTimerRef.current !== null) {
      window.clearTimeout(planShakeTimerRef.current);
    }
    window.requestAnimationFrame(() => {
      setShakePlanCards(true);
      document.getElementById("intake-plan-daily")?.focus();
    });
    planShakeTimerRef.current = window.setTimeout(() => {
      setShakePlanCards(false);
      planShakeTimerRef.current = null;
    }, 500);
  };

  useEffect(() => {
    if (activeSectionId || !shouldRestoreFocusRef.current) return;

    shouldRestoreFocusRef.current = false;
    const frame = window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [activeSectionId]);

  const handleOpenSection = (sectionId: SectionId, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setActiveSectionId(sectionId);
  };

  const handleEditorOpenChange = (open: boolean) => {
    if (open) return;

    shouldRestoreFocusRef.current = true;
    setActiveSectionId(null);
  };

  const handleClearAll = async (): Promise<boolean> => {
    const reminder = readReminderSubscription();
    if (reminder) {
      try {
        await deleteCurrentReminderSubscription(reminder.deviceToken);
      } catch {
        return false;
      }
    }
    if (!clearSafeBiteData()) return false;
    dispatch({ type: "clear-all" });
    setCalorieDraft("");
    setIntakePlan(null);
    setReminderResetSignal((signal) => signal + 1);
    setShowClearConfirm(false);
    return true;
  };

  const handleSave = async () => {
    if (saveStatus === "saving" || saveStatus === "success") return;
    if (!isEditMode && intakePlan === null) {
      requireIntakePlan();
      return;
    }
    if (calorieHasError) {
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
      if (!isEditMode && initialRead.status === "missing") {
        saveFirstScanFeedback("eligible");
      }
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

  // Programmatic focus lands on the step heading so screen readers
  // announce the new step; :focus-visible keeps the ring for keyboard users.
  const focusStepHeading = (id: string) => {
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.focus();
    });
  };

  const handleContinue = () => {
    if (saveStatus === "saving") return;
    // Step 1 gates: the intake plan and calorie target stay required.
    if (intakePlan === null) {
      requireIntakePlan();
      return;
    }
    if (calorieHasError) {
      document.getElementById("daily-calorie-target")?.focus();
      calorieTargetSectionRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "center",
      });
      return;
    }
    setSetupStep(2);
    focusStepHeading("preference-sections-title");
  };

  const handleBack = () => {
    setSetupStep(1);
    focusStepHeading("intake-plan-title");
  };

  const handleDiscard = () => {
    if (saveStatus === "saving") return;
    // Edit-mode only: first-run has no discard — setup completes through
    // Save. It runs no validation, so an invalid draft can always be
    // thrown away without touching stored preferences.
    navigate({ to: "/" });
  };

  // Preference-only total so the tally always reconciles with the card
  // badges (the calorie target is no longer counted as a selection).
  const selectedCount = PREFERENCE_SECTIONS.reduce(
    (total, section) => total + getSectionSummary(state, section.id).count,
    0,
  );
  const selectedSectionIds = PREFERENCE_SECTIONS.filter(
    (section) => !getSectionSummary(state, section.id).isEmpty,
  ).map((section) => section.id);
  const activeSection = activeSectionId
    ? (PREFERENCE_SECTIONS.find((section) => section.id === activeSectionId) ?? null)
    : null;
  const actionsLocked = saveStatus === "saving" || saveStatus === "success";
  // First-run = step 1 (required) / step 2 (optional); edit mode shows
  // everything on one page.
  const showRequired = isEditMode || setupStep === 1;
  const showOptional = isEditMode || setupStep === 2;
  // Edit mode: Save stays disabled until the draft differs from storage.
  const draftDirty =
    intakePlan !== initialPlan ||
    calorieDraft !== initialCalorieDraft ||
    (initialRead.status === "ok" && !isSamePreferences(state, initialRead.record.preferences));
  const saveDisabled = isEditMode && !draftDirty;

  return (
    <div className="bg-paper text-text min-h-dvh">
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

        {!isEditMode && (
          <div className="mt-4">
            <SetupStepIndicator step={setupStep} />
          </div>
        )}

        {/* First-run keeps the welcome hero (step 1); edit mode gets a
            compact title so the profile starts near the top. */}
        {showRequired && !isEditMode && <PreferencesHero isEditMode={false} />}
        {isEditMode && (
          <section aria-labelledby="preferences-title" className="mt-7">
            <p className="bg-food-accent text-text inline-flex -rotate-1 items-center gap-2 px-3 py-1 text-[12px] leading-4.5 font-semibold shadow-[0_2px_8px_rgba(38,51,44,0.14)]">
              <span aria-hidden="true" className="rounded-pill bg-text/70 h-1.5 w-1.5" />
              သင့် profile ကို ပြင်ဆင်ရန်
            </p>
            <h1
              id="preferences-title"
              className="text-text mt-3 text-[22px] leading-7 font-bold sm:text-[26px] sm:leading-8"
            >
              သင့်အတွက် <span className="bg-food-accent/60 relative inline-block px-1">အရေးကြီးတာကို</span>{" "}
              ရွေးပါ
            </h1>
          </section>
        )}

        {/* Profile section: primary content. First-run shows it on step 2;
            edit mode puts it first so the profile starts near the top. */}
        {showOptional && (
          <section aria-labelledby="preference-sections-title" className="mt-7">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <h2
                id="preference-sections-title"
                tabIndex={-1}
                className="text-text text-[16px] leading-6 font-bold"
              >
                ရွေးချယ်ရန်
              </h2>
              <SelectionTally
                selectedCount={selectedCount}
                selectedSectionIds={selectedSectionIds}
              />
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
        )}

        {/* Intake settings group: plan + calorie target (required content
            on first-run step 1; a secondary group in edit mode). */}
        {showRequired && (
          <section aria-labelledby="intake-settings-title" className="mt-7">
            <h2 id="intake-settings-title" className="text-text text-[16px] leading-6 font-bold">
              စားသုံးမှတ်တမ်း
            </h2>

            <section aria-labelledby="intake-plan-title" className="mt-3">
              <h3
                id="intake-plan-title"
                tabIndex={-1}
                className="text-text text-[16px] leading-6 font-bold"
              >
                ကယ်လိုရီမှတ်တမ်း ပုံစံ
              </h3>
              <div
                role="radiogroup"
                aria-required={!isEditMode}
                aria-invalid={planSelectionError}
                aria-labelledby="intake-plan-title"
                aria-describedby={planSelectionError ? "intake-plan-error" : undefined}
                className="mt-3 grid gap-3 sm:grid-cols-2"
              >
                {(
                  [
                    { value: "daily", title: "နေ့စဉ် စားသုံးမှု", description: "ယနေ့ မှတ်တမ်းတင်ထားသော ကယ်လိုရီ" },
                    { value: "weekly", title: "အပတ်စဉ် စားသုံးမှု", description: "ပြီးခဲ့သည့် ၇ ရက်၏ စုစုပေါင်း" },
                  ] as const
                ).map(({ value, title, description }) => {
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
                        setPlanSelectionError(false);
                        setShakePlanCards(false);
                        setCalorieDraft(String(readCalorieTarget(value) ?? ""));
                        window.requestAnimationFrame(() => {
                          calorieTargetSectionRef.current?.scrollIntoView({
                            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                              ? "auto"
                              : "smooth",
                            block: "center",
                          });
                        });
                      }}
                      className={`group rounded-card focus-visible:outline-primary min-h-28 cursor-pointer border p-4 text-left transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${shakePlanCards ? "animate-intake-plan-shake" : ""} ${selected ? "border-primary bg-soft-green shadow-[0_0_0_2px_rgba(40,122,85,0.10),0_0_18px_rgba(40,122,85,0.23)]" : faded ? "border-text/10 bg-subtle hover:border-food-accent/70 hover:bg-surface shadow-none hover:-translate-y-0.5 hover:shadow-[0_0_14px_rgba(201,144,67,0.20)] active:translate-y-0" : "border-food-accent/45 bg-surface hover:border-food-accent shadow-[0_0_14px_rgba(201,144,67,0.15)] hover:-translate-y-0.5 hover:shadow-[0_0_18px_rgba(201,144,67,0.24)] active:translate-y-0"}`}
                    >
                      <span className="flex items-start justify-between gap-3">
                        <span
                          className={`text-[15px] font-bold ${faded ? "text-muted" : "text-text"}`}
                        >
                          {title}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex size-6 shrink-0 items-center justify-center rounded-full border-2 ${selected ? "border-primary bg-primary text-white" : faded ? "border-text/20 bg-subtle group-hover:border-food-accent text-transparent" : "border-food-accent/65 bg-surface group-hover:border-food-accent text-transparent"}`}
                        >
                          {selected && <Check className="size-3.5 stroke-[3]" />}
                        </span>
                      </span>
                      <span
                        className={`mt-1 block text-[13px] leading-5 ${faded ? "text-muted" : "text-text/80"}`}
                      >
                        {description}
                      </span>
                      <span
                        className={`mt-3 inline-flex items-center gap-1 text-[12px] font-semibold ${selected ? "text-primary" : faded ? "text-muted" : "text-food-accent-ink"}`}
                      >
                        {selected ? "ရွေးချယ်ထားသည်" : "နှိပ်၍ ရွေးချယ်ရန်"}
                        {!selected && <ChevronRight aria-hidden="true" className="size-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
              {planSelectionError && (
                <p
                  id="intake-plan-error"
                  role="alert"
                  className="text-danger-text mt-2 text-[13px] leading-5 font-semibold"
                >
                  နေ့စဉ် သို့မဟုတ် အပတ်စဉ် ပုံစံတစ်ခုကို အရင်ရွေးပါ။
                </p>
              )}
            </section>

            {/* The daily calorie target leads the form: calorie calculation is the
            app's primary purpose and the preference groups support it. */}
            <section
              ref={calorieTargetSectionRef}
              aria-labelledby="daily-calorie-title"
              className="rounded-card border-text/10 bg-surface mt-4 border p-4 sm:p-5"
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="rounded-input border-primary/15 bg-soft-green text-primary flex size-11 shrink-0 items-center justify-center border"
                >
                  <Flame className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3
                    id="daily-calorie-title"
                    className="text-text text-[16px] leading-6 font-bold"
                  >
                    {intakePlan === "weekly" ? "တစ်ပတ်တာ" : "တစ်နေ့တာ"} ကယ်လိုရီ သတ်မှတ်ချက်
                  </h3>
                  <p id="daily-calorie-help" className="text-text/80 mt-1 text-[13px] leading-5">
                    {intakePlan
                      ? "သင်ရွေးချယ်ထားသော ပုံစံအတွက် ကယ်လိုရီသတ်မှတ်ချက်ကို ဖြည့်ပါ။"
                      : "ကယ်လိုရီသတ်မှတ်ချက်ကို ရွေးချယ်နိုင်ပါသည်။"}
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
                    aria-invalid={calorieHasError}
                    aria-describedby={
                      calorieHasError
                        ? "daily-calorie-help daily-calorie-error"
                        : "daily-calorie-help"
                    }
                    disabled={actionsLocked}
                  />
                  <span className="text-muted shrink-0 text-[13px] font-semibold">kcal</span>
                </div>
                {calorieHasError && (
                  <p
                    id="daily-calorie-error"
                    role="alert"
                    className="text-danger-text mt-2 text-[13px] leading-5"
                  >
                    {calorieRequired
                      ? "ရွေးချယ်ထားသော ပုံစံအတွက် ကယ်လိုရီသတ်မှတ်ချက်ကို ဖြည့်ပါ။"
                      : "သုညထက်ကြီးသော ကိန်းပြည့်တစ်ခု ထည့်ပါ။"}
                  </p>
                )}
              </div>
            </section>
          </section>
        )}

        {showRequired && <ReminderSettings key={reminderResetSignal} />}
        <FeedbackForm />

        {/* Clear-all lives in its own quiet destructive row at the bottom
            (edit mode only — first-run has nothing stored yet). */}
        {isEditMode && (
          <div className="mt-7">
            <ClearAllControl
              confirming={showClearConfirm}
              onConfirm={handleClearAll}
              onCancel={() => setShowClearConfirm(false)}
              onRequest={() => setShowClearConfirm(true)}
            />
          </div>
        )}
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
          step={setupStep}
          saving={saveStatus === "saving"}
          locked={actionsLocked}
          saveDisabled={saveDisabled}
          onBack={handleBack}
          onContinue={handleContinue}
          onDiscard={handleDiscard}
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
        onAddCustom={(sectionId, value) => dispatch({ type: "add-custom", sectionId, value })}
        onRemoveCustom={(sectionId, value) => dispatch({ type: "remove-custom", sectionId, value })}
      />

      {showToast && <SuccessToast />}
    </div>
  );
};
