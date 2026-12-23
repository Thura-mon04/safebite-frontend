import { cn } from "@/lib/utils";
import {
  PREFERENCE_SECTIONS,
  type SectionId,
} from "../../../data/preferencesOptions";
import { PantryBasketIcon } from "./PreferenceSummaryIcon";

interface SelectionTallyProps {
  selectedCount: number;
  selectedSectionIds: SectionId[];
}

/**
 * Inline selection tally for the profile section header: pantry-basket
 * icon, preference-only count (reconciles with the per-card badges — the
 * calorie target is not counted here), and four group-progress segments
 * with a group count from `sm` up. The clear-all action lives in its own
 * bottom row instead (edit mode only).
 */
export const SelectionTally = ({
  selectedCount,
  selectedSectionIds,
}: SelectionTallyProps) => {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex shrink-0 items-center gap-1.5">
        <span
          aria-hidden="true"
          className="flex h-6 w-6 items-center justify-center rounded-input border border-text/10 bg-food-accent/20 text-text"
        >
          <PantryBasketIcon className="h-3.5 w-3.5" />
        </span>
        <span
          className={cn(
            "whitespace-nowrap text-[12px] leading-4 font-semibold",
            selectedCount > 0 ? "text-primary" : "text-muted",
          )}
        >
          {selectedCount > 0 ? `ရွေးထားသည် ${selectedCount} ခု` : "မရွေးရသေးပါ"}
        </span>
      </span>

      <span className="hidden min-w-0 items-center gap-2 sm:flex">
        <span aria-hidden="true" className="flex shrink-0 items-center gap-1">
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
      </span>
    </div>
  );
};
