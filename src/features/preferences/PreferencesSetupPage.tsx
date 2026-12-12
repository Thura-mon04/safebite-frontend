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

        {(anythingSelected || showClearConfirm) && (
          <div className="mt-5">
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
        <section
          aria-labelledby="preference-sections-title"
          className="mt-7 border-y border-text/10 py-5"
        >
          <div className="flex items-baseline justify-between gap-3">
            <h2
              id="preference-sections-title"
              className="text-[13px] leading-5 font-semibold text-text/80"
            >
              သင့်အစားအစာ profile
            </h2>
            <p className="text-[13px] leading-5 text-muted">၄ အုပ်စု</p>
          </div>
          <p className="mt-1 max-w-[46ch] text-[13px] leading-5 text-muted">
            {isEditMode
              ? "သင့်အတွက် အရေးကြီးတာတွေကို ပြန်ရွေးပြီး သိမ်းနိုင်ပါတယ်။"
              : "သင့်အတွက် အရေးကြီးတာတွေကို ရွေးပါ။ မရွေးထားတဲ့အပိုင်းတွေကို ကျော်နိုင်ပါတယ်။"}
          </p>

          <div className="mt-2">
            {PREFERENCE_SECTIONS.map((section, index) => (
              <AccordionSection
                key={section.id}
                section={section}
                summary={getSectionSummary(state, section.id)}
                number={String(index + 1).padStart(2, "0")}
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
                    dispatch({
                      type: "add-custom",
                      sectionId: section.id,
                      value,
                    })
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
        </section>

        <aside aria-label="သိမ်းဆည်းမှု သတိပြုရန်" className="mt-6 flex gap-3">
          <InfoIcon className="text-primary" />
          <p className="max-w-[62ch] text-[13px] leading-5 text-text/80">
            ရွေးချယ်မှုများကို ဤစက်ပစ္စည်းပေါ်တွင်သာ သိမ်းဆည်းပါသည်။
            အကောင့် မလိုအပ်ပါ။ နောက်မှ ပြန်ပြင်နိုင်ပါသည်။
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

      {showToast && <SuccessToast />}
    </div>
  );
};
