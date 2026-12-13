import type { BilingualLabel } from "../../../data/preferencesOptions";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { cn } from "@/lib/utils";

interface OptionChipProps {
  label: BilingualLabel;
  selected: boolean;
  onToggle: () => void;
}

/**
 * Multi-select preference chip.
 *
 * Selected state is communicated by the soft-green fill, Primary Green border,
 * a check icon, and `aria-pressed` — never by color alone. Chips intentionally
 * contain no other icons.
 */
export const OptionChip = ({ label, selected, onToggle }: OptionChipProps) => {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={cn(
        "inline-flex max-w-full min-h-11 items-center gap-1.5 rounded-pill border px-3.5 py-2 text-left transition-[background-color,border-color,box-shadow,transform] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        selected
          ? "border-primary bg-soft-green text-primary shadow-[0_4px_10px_-8px_rgba(40,122,85,0.55)]"
          : "border-text/15 bg-surface text-text hover:border-text/30",
      )}
    >
      {selected && <CheckIcon className="h-3.5 w-3.5 shrink-0" />}
      <span className="text-[14px] leading-5 font-semibold">
        {label.my}{" "}
        <span
          className={cn(
            "text-[13px] leading-4.5 font-normal",
            selected ? "text-primary" : "text-muted",
          )}
          lang="en"
        >
          · {label.en}
        </span>
      </span>
    </button>
  );
};
