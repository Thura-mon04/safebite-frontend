import { useId, useState } from "react";
import type { CustomEntryConfig } from "../../../data/preferencesOptions";
import { MAX_CUSTOM_ENTRY_LENGTH } from "../preferencesState";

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
export function CustomOtherEntry({
  config,
  entries,
  isDuplicate,
  onAdd,
  onRemove,
}: CustomOtherEntryProps) {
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
      <label
        htmlFor={inputId}
        className="block text-[14px] leading-[20px] font-semibold text-text"
      >
        {config.label.my}
      </label>
      <div className="mt-2 flex flex-wrap gap-2">
        <input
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
          className={`min-h-11 min-w-0 flex-1 rounded-input border bg-surface px-3 text-[16px] leading-[26px] text-text placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 ${error ? "border-red-500 focus-visible:outline-red-600" : "border-border focus-visible:outline-primary"}`}
        />
        <button
          type="button"
          onClick={submit}
          className="min-h-11 rounded-input border border-primary bg-surface px-4 text-[14px] leading-[20px] font-semibold text-primary hover:bg-soft-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          ထည့်ရန်
        </button>
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-2 flex items-start gap-1.5 text-[13px] leading-[18px] font-semibold text-red-700"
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
              <button
                type="button"
                onClick={() => onRemove(entry)}
                aria-label={`ဖယ်ရှားရန် ${entry}`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-pill text-muted hover:bg-subtle hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
