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
import { AccordionSection } from "./components/AccordionSection";
import { StickyActionBar } from "./components/StickyActionBar";
import { SuccessToast } from "./components/SuccessToast";
import { SaveErrorAlert } from "./components/SaveErrorAlert";
import { PreferencesHero } from "./components/PreferencesHero";
import { ClearAllControl } from "./components/ClearAllControl";
import { PreferenceOptionsPanel } from "./components/PreferenceOptionsPanel";
import { PAGE_METADATA, usePageMetadata } from "../../lib/pageMetadata";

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
  const [openSections, setOpenSections] = useState<Set<SectionId>>(
    () => new Set<SectionId>(["allergies"]),
  );
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const isMountedRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const toggleSection = (sectionId: SectionId) =>
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) {
        next.delete(sectionId);
      } else {
        next.add(sectionId);
      }
      return next;
    });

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
  const actionsLocked = saveStatus === "saving" || saveStatus === "success";

  return (
    <div className="min-h-dvh bg-background text-text">
      <main
        className={`mx-auto w-full max-w-180 px-4 pt-4 sm:px-6 sm:pt-8 ${
          saveStatus === "error" ? "pb-64" : "pb-44"
        }`}
      >
        <header className="mb-4 flex items-center">
          <img
            src="/logo.svg"
            alt="SafeBite"
            width={144}
            height={40}
            className="h-9 w-auto sm:h-10"
          />
        </header>

        <PreferencesHero isEditMode={isEditMode} />

        {(anythingSelected || showClearConfirm) && (
          <div className="mt-4">
            <ClearAllControl
              anythingSelected={anythingSelected}
              confirming={showClearConfirm}
              onConfirm={handleClearAll}
              onCancel={() => setShowClearConfirm(false)}
              onRequest={() => setShowClearConfirm(true)}
            />
          </div>
        )}

        {/* Four accordion sections, fixed order */}
        <div className="mt-4 overflow-hidden rounded-panel border border-border bg-surface">
          <div className="flex items-start justify-between gap-3 border-b border-border bg-background/70 px-5 py-4">
            <div>
              <p className="text-[14px] leading-5 font-semibold text-text">
                သင့်အစားအစာ profile
              </p>
              <p className="mt-1 text-[13px] leading-5 text-muted">
                {isEditMode
                  ? "သင့်အတွက် အရေးကြီးတာတွေကို ပြန်ရွေးပြီး သိမ်းနိုင်ပါတယ်။"
                  : "သင့်အတွက် အရေးကြီးတာတွေကို ရွေးပါ။ မရွေးထားတဲ့အပိုင်းတွေကို ကျော်နိုင်ပါတယ်။"}
              </p>
            </div>
            <span className="shrink-0 rounded-pill bg-soft-green px-2.5 py-1 text-[12px] leading-4.5 font-semibold text-primary">
              ၄ အုပ်စု
            </span>
          </div>
          {PREFERENCE_SECTIONS.map((section, index) => (
            <AccordionSection
              key={section.id}
              section={section}
              summary={getSectionSummary(state, section.id)}
              open={openSections.has(section.id)}
              isLast={index === PREFERENCE_SECTIONS.length - 1}
              onToggle={() => toggleSection(section.id)}
            >
              <PreferenceOptionsPanel
                section={section}
                state={state}
                onToggle={(optionId) =>
                  dispatch({
                    type: "toggle-option",
                    sectionId: section.id,
                    optionId,
                  })
                }
                onAddCustom={(value) =>
                  dispatch({ type: "add-custom", sectionId: section.id, value })
                }
                onRemoveCustom={(value) =>
                  dispatch({
                    type: "remove-custom",
                    sectionId: section.id,
                    value,
                  })
                }
              />
            </AccordionSection>
          ))}
        </div>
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

      {showToast && <SuccessToast />}
    </div>
  );
};
