import { useEffect, useReducer, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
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
  readPreferencesRecord,
  writePreferencesRecord,
} from "../../lib/storage";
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

  const handleClearAll = () => {
    dispatch({ type: "clear-all" });
    setShowClearConfirm(false);
  };

  const handleSave = async () => {
    if (saveStatus === "saving" || saveStatus === "success") return;

    setSaveStatus("saving");
    try {
      await savePreferences();
      if (!isMountedRef.current) return;
      // Persist the draft and completion together only after the mock save
      // succeeds. The storage wrapper keeps a session fallback on I/O errors.
      writePreferencesRecord(state, true);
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
    if (!isEditMode) {
      // First-run Skip completes onboarding with an empty draft.
      writePreferencesRecord(createInitialState(), true);
    }
    // Edit-mode Skip discards the draft without touching stored preferences.
    navigate({ to: "/" });
  };

  const anythingSelected = hasAnySelection(state);
  const selectedCount = PREFERENCE_SECTIONS.reduce(
    (total, section) => total + getSectionSummary(state, section.id).count,
    0,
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
