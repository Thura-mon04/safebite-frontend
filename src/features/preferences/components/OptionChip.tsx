import type { BilingualLabel } from '../../../data/preferencesOptions'

interface OptionChipProps {
  label: BilingualLabel
  selected: boolean
  onToggle: () => void
}

/**
 * Multi-select preference chip.
 * Selected state is communicated by text, border and background — plus
 * `aria-pressed` — never by color alone. No icons on chips (approved spec).
 */
export function OptionChip({ label, selected, onToggle }: OptionChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={`min-h-11 rounded-pill border px-4 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
        selected
          ? 'border-primary bg-soft-green text-primary'
          : 'border-border bg-surface text-text hover:bg-background'
      }`}
    >
      <span className="block text-[14px] leading-[20px] font-semibold">
        {label.my}
      </span>
      <span
        className={`block text-[13px] leading-[18px] font-normal ${
          selected ? 'text-primary' : 'text-muted'
        }`}
        lang="en"
      >
        {label.en}
      </span>
    </button>
  )
}
