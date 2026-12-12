import { useEffect, useId, useRef } from "react";
import { Button } from "@/components/ui/button";

interface ClearAllControlProps {
  anythingSelected: boolean;
  confirming: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  onRequest: () => void;
}

export const ClearAllControl = ({
  anythingSelected,
  confirming,
  onConfirm,
  onCancel,
  onRequest,
}: ClearAllControlProps) => {
  const titleId = useId();
  const cancelRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wasConfirming = useRef(confirming);

  useEffect(() => {
    if (confirming && !wasConfirming.current) {
      cancelRef.current?.focus();
    } else if (!confirming && wasConfirming.current) {
      triggerRef.current?.focus();
    }
    wasConfirming.current = confirming;
  }, [confirming]);

  if (!anythingSelected && !confirming) return null;

  if (confirming) {
    return (
      <div
        role="group"
        aria-labelledby={titleId}
        className="rounded-card border border-text/15 bg-surface p-4"
      >
        <p
          id={titleId}
          className="text-[14px] leading-5 font-semibold text-text"
        >
          နှစ်သက်မှုအားလုံးကို ဖျက်မည်လား။
        </p>
        <p className="mt-1 text-[13px] leading-4.5 text-muted">
          ရွေးချယ်မှုအားလုံး ပျောက်ဆုံးပါမည်။
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button
            type="button"
            variant="destructive"
            onClick={onConfirm}
            className="rounded-input"
          >
            ဖျက်ရန်
          </Button>
          <Button
            ref={cancelRef}
            type="button"
            variant="outline"
            onClick={onCancel}
            className="rounded-input hover:bg-surface"
          >
            မဖျက်တော့ပါ
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-10 items-center justify-between gap-3">
      <p className="text-[13px] leading-4.5 text-muted">ရွေးထားသောအရာများ</p>
      {anythingSelected && (
        <Button
          ref={triggerRef}
          type="button"
          variant="outline"
          size="icon"
          onClick={onRequest}
          aria-label="ရွေးချယ်မှုအားလုံးကို ဖျက်ရန်"
          title="ရွေးချယ်မှုအားလုံးကို ဖျက်ရန်"
          className="border-text/15 text-muted hover:border-danger-border hover:bg-danger-surface hover:text-danger-text"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            className="h-4.5 w-4.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 7h14M9 7V5.5h6V7m-8 0 .8 12h6.4L15 7M10 10.5v5.5m4-5.5v5.5"
            />
          </svg>
        </Button>
      )}
    </div>
  );
};
