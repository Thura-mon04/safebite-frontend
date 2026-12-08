import { useId, useState } from 'react'
import type { CustomEntryConfig } from '../../../data/preferencesOptions'
import { MAX_CUSTOM_ENTRY_LENGTH } from '../preferencesState'

interface CustomOtherEntryProps {
  config: CustomEntryConfig
  entries: string[]
  isDuplicate: (value: string) => boolean
  onAdd: (value: string) => void
  onRemove: (value: string) => void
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
  const inputId = useId()
  const [draft, setDraft] = useState('')
  const [error, setError] = useState<string | null>(null)

  const submit = () => {
    const value = draft.trim()

    if (!value) {
      setError('စာသားမထည့်ရသေးပါ။ · Please enter text.')
      return
    }
    if (value.length > MAX_CUSTOM_ENTRY_LENGTH) {
      setError(
        `စာလုံးအရေအတွက် ${MAX_CUSTOM_ENTRY_LENGTH} အထိသာဖြစ်ပါသည်။ · Up to ${MAX_CUSTOM_ENTRY_LENGTH} characters.`,
      )
      return
    }
    if (isDuplicate(value)) {
      setError('ဤအမည်ကို ယခင်ကတည်းကရွေးထားပြီးဖြစ်သည်။ · This item already exists.')
      return
    }

    onAdd(value)
    setDraft('')
    setError(null)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      submit()
    }
  }

  return (
    <div className="mt-4 rounded-input border border-border bg-background p-3">
      <label
        htmlFor={inputId}
        className="block text-[14px] leading-[20px] font-semibold text-text"
      >
        {config.label.my}{' '}
        <span className="font-normal text-muted" lang="en">
          {config.label.en}
        </span>
      </label>
      <div className="mt-2 flex flex-wrap gap-2">
        <input
          id={inputId}
          type="text"
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value)
            if (error) setError(null)
          }}
          onKeyDown={handleKeyDown}
          maxLength={MAX_CUSTOM_ENTRY_LENGTH}
          placeholder={`${config.placeholder.my} · ${config.placeholder.en}`}
          className="min-h-11 min-w-0 flex-1 rounded-input border border-border bg-surface px-3 text-[16px] leading-[26px] text-text placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
        <button
          type="button"
          onClick={submit}
          className="min-h-11 rounded-input border border-primary bg-surface px-4 text-[14px] leading-[20px] font-semibold text-primary hover:bg-soft-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          ထည့်ရန်{' '}
          <span className="font-normal" lang="en">
            Add
          </span>
        </button>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-2 flex items-start gap-1.5 text-[13px] leading-[18px] font-semibold text-text"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="mt-0.5 h-4 w-4 shrink-0"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10 7.5v3M10 13.5h.01M8.7 3.4L2.3 14.5A1.5 1.5 0 003.6 16.8h12.8a1.5 1.5 0 001.3-2.3L11.3 3.4a1.5 1.5 0 00-2.6 0z"
            />
          </svg>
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
                  <path
                    strokeLinecap="round"
                    d="M5.5 5.5l9 9M14.5 5.5l-9 9"
                  />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
