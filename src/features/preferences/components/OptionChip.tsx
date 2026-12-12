import type { BilingualLabel } from "../../../data/preferencesOptions";
import { cn } from "@/lib/utils";

interface OptionChipProps {
  label: BilingualLabel;
  selected: boolean;
  onToggle: () => void;
}

/**
 * Multi-select preference chip on the paper canvas.
 * Selected state is communicated by text, border and background — plus
 * `aria-pressed` — never by color alone. Chips intentionally contain no icons.
 */
export const OptionChip = ({ label, selected, onToggle }: OptionChipProps) => {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={cn(
        "max-w-full min-h-11 rounded-pill border px-3.5 py-2 text-left transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        selected
          ? "border-primary bg-primary text-white"
          : "border-text/15 bg-surface text-text hover:border-text/30",
      )}
    >
      <span className="text-[14px] leading-5 font-semibold">
        {label.my}{" "}
        <span
          className={cn(
            "text-[13px] leading-4.5 font-normal",
            selected ? "text-white/80" : "text-muted",
          )}
          lang="en"
        >
          · {label.en}
        </span>
      </span>
    </button>
  );
};
