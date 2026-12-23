import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { DeletePreferencesIcon } from "./PreferenceSummaryIcon";

interface ClearAllControlProps {
  confirming: boolean;
  onConfirm: () => Promise<boolean>;
  onCancel: () => void;
  onRequest: () => void;
}

/**
 * Bottom destructive row: clears every SafeBite item stored on this
 * device. Edit mode only — first-run has nothing stored yet, so the
 * onboarding flow never offers it. Confirmation is a centered Radix
 * modal that requires the exact text `delete`. The row keeps focus
 * after a confirmed clear because the trigger stays rendered.
 */
export const ClearAllControl = ({
  confirming,
  onConfirm,
  onCancel,
  onRequest,
}: ClearAllControlProps) => {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const [confirmationText, setConfirmationText] = useState("");
  const [clearError, setClearError] = useState(false);
  const [clearing, setClearing] = useState(false);

  const confirmedReset = () => {
    setConfirmationText("");
    setClearError(false);
  };

  const handleConfirm = async () => {
    if (confirmationText !== "delete" || clearing) return;
    setClearing(true);
    try {
      if (!await onConfirm()) {
        setClearError(true);
        return;
      }
      confirmedReset();
    } catch {
      setClearError(true);
    } finally {
      setClearing(false);
    }
  };

  const handleRequest = () => {
    confirmedReset();
    onRequest();
  };

  const handleCancel = () => {
    confirmedReset();
    onCancel();
  };

  return (
    <>
      <div className="flex items-center gap-3 rounded-card border border-text/10 bg-surface px-3 py-3 sm:px-4">
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 -rotate-3 items-center justify-center rounded-input border border-danger-border/70 bg-danger-surface text-danger-text shadow-[2px_2px_0_rgba(38,51,44,0.06)]"
        >
          <DeletePreferencesIcon className="h-5 w-5" />
        </span>
        <p className="min-w-0 flex-1 text-[13px] leading-5 text-text/75">
          ဤစက်တွင် သိမ်းထားသော SafeBite အချက်အလက်အားလုံး
        </p>
        <Button
          ref={triggerRef}
          type="button"
          variant="ghost"
          onClick={handleRequest}
          aria-label="SafeBite အတွင်းသိမ်းထားသမျှကို ဖျက်မည်"
          title="SafeBite အတွင်းသိမ်းထားသမျှကို ဖျက်မည်"
          className="min-h-11 whitespace-nowrap rounded-pill px-3 text-[13px] font-semibold text-danger-text hover:bg-danger-surface"
        >
          ဖျက်မည်
        </Button>
      </div>

      <Dialog
        open={confirming}
        onOpenChange={(open) => {
          if (!open && !clearing) handleCancel();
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
                SafeBite အတွင်းသိမ်းထားသမျှကို ဖျက်မည်လား။
              </DialogTitle>
              <DialogDescription className="mt-1 text-[13px] leading-5">
                နှစ်သက်မှုများ၊ ကယ်လိုရီသတ်မှတ်ချက်များ၊ ရွေးထားသောကာလနှင့်
                စားသုံးမှုမှတ်တမ်းများနှင့် ချိတ်ထားသော အီးမေးလ်သတိပေးချက်ကို
                ဤစက်မှ အပြီးဖျက်ပါမည်။
              </DialogDescription>
            </div>
          </div>

          <div className="mt-5 space-y-2">
            <Label htmlFor="clear-all-confirmation">
              အတည်ပြုရန် <span className="font-en">delete</span> ဟု ရိုက်ထည့်ပါ
            </Label>
            <Input
              id="clear-all-confirmation"
              type="text"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              value={confirmationText}
              onChange={(event) => {
                setConfirmationText(event.target.value);
                setClearError(false);
              }}
              placeholder="delete"
              aria-invalid={clearError}
              aria-describedby={clearError ? "clear-all-error" : undefined}
            />
            {clearError && (
              <p id="clear-all-error" role="alert" className="text-[13px] text-danger-text">
                SafeBite data မဖျက်ရသေးပါ။ သတိပေးချက်ချိတ်ဆက်မှု သို့မဟုတ် စက်သိမ်းဆည်းမှုကို စစ်ဆေးပြီး ထပ်စမ်းပါ။
              </p>
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <Button
              type="button"
              variant="destructive"
              onClick={handleConfirm}
              disabled={confirmationText !== "delete" || clearing}
              className="rounded-input"
            >
              {clearing ? "ဖျက်နေသည်…" : "အားလုံးဖျက်မည်"}
            </Button>
            <Button
              ref={cancelRef}
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={clearing}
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
