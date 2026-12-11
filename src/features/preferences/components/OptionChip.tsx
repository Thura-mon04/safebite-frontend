import type { BilingualLabel } from "../../../data/preferencesOptions";

interface OptionChipProps {
  label: BilingualLabel;
  selected: boolean;
  onToggle: () => void;
}

/**
 * Multi-select preference chip.
 * Selected state is communicated by text, border and background — plus
 * `aria-pressed` — never by color alone. Chips intentionally contain no icons.
 */
export const OptionChip = ({ label, selected, onToggle }: OptionChipProps) => {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={`min-h-11 max-w-full rounded-pill border px-3 py-2 text-left transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
        selected
          ? "border-primary bg-soft-green text-primary"
          : "border-border bg-surface text-text hover:bg-background"
      }`}
    >
      <span className="text-[14px] leading-5 font-semibold">
        {label.my}{" "}
        <span
          className={`text-[13px] leading-4.5 font-normal ${selected ? "text-primary" : "text-muted"}`}
          lang="en"
        >
          · {label.en}
        </span>
      </span>
    </button>
  );
};
