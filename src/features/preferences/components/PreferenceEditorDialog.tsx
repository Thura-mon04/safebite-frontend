import type { PreferenceSection, SectionId } from "../../../data/preferencesOptions";
import type { PreferencesState } from "../preferencesState";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PreferenceOptionsPanel } from "./PreferenceOptionsPanel";
import { PreferenceStickerIcon } from "./PreferenceStickerIcon";

interface PreferenceEditorDialogProps {
  section: PreferenceSection | null;
  open: boolean;
  state: PreferencesState;
  onOpenChange: (open: boolean) => void;
  onToggleOption: (sectionId: SectionId, optionId: string) => void;
  onAddCustom: (sectionId: SectionId, value: string) => void;
  onRemoveCustom: (sectionId: SectionId, value: string) => void;
}

/**
 * Focused editor for one preference group.
 *
 * On mobile this is a bottom sheet; from `sm` up it becomes a centered dialog.
 * The page's sticky Save remains the only persistence action — `ပြီးပါပြီ` only
 * closes this editor. Radix supplies the focus trap, Escape handling, scroll
 * lock, and background inertness. Focus restoration is handled by the page
 * after close so it can return to the exact card that opened the sheet.
 */
export const PreferenceEditorDialog = ({
  section,
  open,
  state,
  onOpenChange,
  onToggleOption,
  onAddCustom,
  onRemoveCustom,
}: PreferenceEditorDialogProps) => {
  if (!section) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        aria-modal="true"
        showCloseButton
        onCloseAutoFocus={(event) => event.preventDefault()}
        className="rounded-t-panel sm:rounded-panel bottom-0 flex max-h-[88dvh] w-full max-w-none flex-col gap-0 overflow-hidden rounded-b-none p-0 sm:top-1/2 sm:bottom-auto sm:max-h-[80dvh] sm:max-w-lg"
      >
        <div className="border-text/10 flex items-start gap-3 border-b px-4 py-4 pr-14 sm:px-5">
          <span
            aria-hidden="true"
            className="rounded-input border-text/10 bg-food-accent/20 text-text flex h-11 w-11 shrink-0 -rotate-3 items-center justify-center border shadow-[2px_2px_0_rgba(38,51,44,0.06)]"
          >
            <PreferenceStickerIcon id={section.id} className="h-6 w-6" />
          </span>
          <div className="min-w-0">
            <DialogTitle className="text-[18px] leading-6.5 sm:text-[20px] sm:leading-7">
              {section.title.my}
            </DialogTitle>
            <DialogDescription className="mt-1 text-[13px] leading-5">
              {section.description.my}
            </DialogDescription>
          </div>
        </div>

        <div className="bg-paper/25 min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
          <PreferenceOptionsPanel
            section={section}
            state={state}
            onToggle={(optionId) => onToggleOption(section.id, optionId)}
            onAddCustom={(value) => onAddCustom(section.id, value)}
            onRemoveCustom={(value) => onRemoveCustom(section.id, value)}
          />
        </div>

        <div className="border-text/10 bg-surface border-t px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] sm:px-5 sm:pb-5">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="border-text/15 w-full"
          >
            ပြီးပါပြီ
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
