import { useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import {
  PREFERENCE_SECTIONS,
  type SectionId,
} from "../../../data/preferencesOptions";
import {
  DeletePreferencesIcon,
  PantryBasketIcon,
} from "./PreferenceSummaryIcon";

interface ClearAllControlProps {
  anythingSelected: boolean;
  selectedCount: number;
  selectedSectionIds: SectionId[];
  confirming: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  onRequest: () => void;
}

/**
 * Persistent preference tally + clear-all control.
 *
 * The tally card is always rendered in the same slot (including the empty
 * state), so adding a first preference never pushes the profile cards down.
 * Clear-all confirmation is a modal, so confirming or cancelling does not move
 * the page either. The container receives focus after a confirmed clear because
 * the clear trigger no longer exists in the empty state.
 */
export const ClearAllControl = ({
  anythingSelected,
  selectedCount,
  selectedSectionIds,
  confirming,
  onConfirm,
  onCancel,
  onRequest,
}: ClearAllControlProps) => {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const confirmedRef = useRef(false);

  const handleConfirm = () => {
    confirmedRef.current = true;
    onConfirm();
  };

  return (
    <>
      <div
        ref={summaryRef}
        tabIndex={-1}
        className="flex min-h-[66px] items-center gap-3 rounded-card border border-text/10 bg-surface px-3 py-2.5 shadow-[0_10px_24px_-24px_rgba(38,51,44,0.4)] focus:outline-2 focus:outline-offset-2 focus:outline-primary sm:px-4"
      >
        <span
          aria-hidden="true"
          className={cn(
            "flex h-10 w-10 shrink-0 -rotate-3 items-center justify-center rounded-input border border-text/10 shadow-[2px_2px_0_rgba(38,51,44,0.06)] transition-colors",
            anythingSelected
              ? "bg-food-accent/20 text-text"
              : "bg-subtle text-text/55",
          )}
        >
          <PantryBasketIcon className="h-5 w-5" />
        </span>

        <div className="min-w-0 flex-1 sm:flex-none">
          <p className="text-[11px] leading-4 font-semibold text-text/80">
            ရွေးထားသည်
          </p>
          <p className="mt-0.5 flex items-baseline gap-1">
            <span
              className={cn(
                "font-en text-[20px] leading-6 font-bold tabular-nums",
                anythingSelected ? "text-primary" : "text-muted",
              )}
            >
              {selectedCount}
            </span>
            <span className="text-[12px] leading-4 font-semibold text-text/75">
              ခု
            </span>
          </p>
        </div>

        <div className="hidden min-w-0 flex-1 items-center justify-center gap-2 sm:flex">
          <span
            aria-hidden="true"
            className="flex shrink-0 items-center gap-1"
          >
            {PREFERENCE_SECTIONS.map((section) => (
              <span
                key={section.id}
                className={cn(
                  "h-1.5 w-6 rounded-pill",
                  selectedSectionIds.includes(section.id)
                    ? "bg-primary/70"
                    : "bg-text/10",
                )}
              />
            ))}
          </span>
          <span className="whitespace-nowrap text-[11px] leading-4 font-semibold text-muted">
            အုပ်စု{" "}
            <span className="font-en tabular-nums">
              {selectedSectionIds.length}
            </span>
            {" / "}
            <span className="font-en tabular-nums">
              {PREFERENCE_SECTIONS.length}
            </span>
          </span>
        </div>

        {anythingSelected && (
          <span
            aria-hidden="true"
            className="hidden h-8 shrink-0 border-l border-dashed border-text/15 sm:block"
          />
        )}

        {anythingSelected ? (
          <Button
            ref={triggerRef}
            type="button"
            variant="ghost"
            onClick={onRequest}
            aria-label="ရွေးချယ်မှုအားလုံးကို ဖျက်မည်"
            title="ရွေးချယ်မှုအားလုံးကို ဖျက်မည်"
            className="min-h-11 whitespace-nowrap rounded-pill px-2 text-text/75 hover:bg-danger-surface hover:text-danger-text"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-input border border-danger-border/70 bg-danger-surface text-danger-text"
            >
              <DeletePreferencesIcon className="h-4.5 w-4.5" />
            </span>
            <span className="text-[12px] leading-4 font-semibold">
              ဖျက်မည်
            </span>
          </Button>
        ) : (
          <p className="shrink-0 whitespace-nowrap text-[12px] leading-4.5 font-semibold text-muted">
            မရွေးရသေးပါ
          </p>
        )}
      </div>

      <Dialog
        open={confirming}
        onOpenChange={(open) => {
          if (!open) onCancel();
        }}
      >
        <DialogContent
          showCloseButton
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            cancelRef.current?.focus();
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            if (confirmedRef.current) {
              confirmedRef.current = false;
              summaryRef.current?.focus();
              return;
            }
            triggerRef.current?.focus();
          }}
          className="top-1/2 bottom-auto max-w-sm -translate-y-1/2"
        >
          <div className="flex items-start gap-3 pr-10">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-input border border-danger-border bg-danger-surface text-danger-text"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10 6.5v4M10 13.5h.01"
                />
                <circle cx="10" cy="10" r="7.25" />
              </svg>
            </span>
            <div className="min-w-0">
              <DialogTitle className="text-[18px] leading-6.5">
                နှစ်သက်မှုအားလုံးကို ဖျက်မည်လား။
              </DialogTitle>
              <DialogDescription className="mt-1 text-[13px] leading-5">
                ရွေးချယ်မှုအားလုံး ပျောက်ဆုံးပါမည်။
              </DialogDescription>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <Button
              type="button"
              variant="destructive"
              onClick={handleConfirm}
              className="rounded-input"
            >
              ဖျက်ရန်
            </Button>
            <Button
              ref={cancelRef}
              type="button"
              variant="outline"
              onClick={onCancel}
              className="rounded-input"
            >
              မဖျက်တော့ပါ
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
