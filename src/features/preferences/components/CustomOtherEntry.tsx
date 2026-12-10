import { useId, useState } from "react";
import type { CustomEntryConfig } from "../../../data/preferencesOptions";
import { MAX_CUSTOM_ENTRY_LENGTH } from "../preferencesState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface CustomOtherEntryProps {
  config: CustomEntryConfig;
  entries: string[];
  isDuplicate: (value: string) => boolean;
  onAdd: (value: string) => void;
  onRemove: (value: string) => void;
}

/**
 * Inline custom entry for sections with an "Other" option.
 * - Enter or the Add button submits.
 * - Case-insensitive duplicate prevention (custom entries + predefined labels).
 * - Custom entries are stored separately from predefined options and can be
 *   removed immediately, without confirmation.
 */
export const CustomOtherEntry = ({
  config,
  entries,
  isDuplicate,
  onAdd,
  onRemove,
}: CustomOtherEntryProps) => {
  const inputId = useId();
  const errorId = useId();
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = () => {
    const value = draft.trim();

    if (!value) {
      setError("စာသားမထည့်ရသေးပါ။");
      return;
    }
    if (value.length > MAX_CUSTOM_ENTRY_LENGTH) {
      setError(`စာလုံးအရေအတွက် ${MAX_CUSTOM_ENTRY_LENGTH} အထိသာဖြစ်ပါသည်။`);
      return;
    }
    if (isDuplicate(value)) {
      setError("ဤအမည်ကို ယခင်ကတည်းကရွေးထားပြီးဖြစ်သည်။");
      return;
    }

    onAdd(value);
    setDraft("");
    setError(null);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submit();
    }
  };

  return (
    <div className="mt-4 rounded-input border border-border bg-background p-3">
      <Label htmlFor={inputId}>{config.label.my}</Label>
      <div className="mt-2 flex flex-wrap gap-2">
        <Input
          id={inputId}
          type="text"
          value={draft}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => {
            setDraft(event.target.value);
            if (error) setError(null);
          }}
          onKeyDown={handleKeyDown}
          maxLength={MAX_CUSTOM_ENTRY_LENGTH}
          placeholder={config.placeholder.my}
          className="flex-1"
        />
        <Button
          type="button"
          variant="secondary"
          onClick={submit}
          className="rounded-input border-primary bg-surface hover:bg-soft-green"
        >
          ထည့်ရန်
        </Button>
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-2 flex items-start gap-1.5 text-[13px] leading-[18px] font-semibold text-danger-text"
        >
          <span>{error}</span>
        </p>
      )}

      {entries.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {entries.map((entry) => (
            <li
              key={entry}
              className="flex min-h-11 items-center gap-1 rounded-pill border border-border bg-surface py-1 pr-1 pl-3"
            >
              <span className="text-[14px] leading-[20px] text-text">
                {entry}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => onRemove(entry)}
                aria-label={`ဖယ်ရှားရန် ${entry}`}
                className="rounded-pill"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-4 w-4"
                >
                  <path strokeLinecap="round" d="M5.5 5.5l9 9M14.5 5.5l-9 9" />
                </svg>
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
