import type { PreferenceSection } from "../../../data/preferencesOptions";
import {
  isDuplicateCustomEntry,
  type PreferencesState,
} from "../preferencesState";
import { InfoIcon } from "@/components/icons/InfoIcon";
import { CustomOtherEntry } from "./CustomOtherEntry";
import { OptionChip } from "./OptionChip";

interface PreferenceOptionsPanelProps {
  section: PreferenceSection;
  state: PreferencesState;
  onToggle: (optionId: string) => void;
  onAddCustom: (value: string) => void;
  onRemoveCustom: (value: string) => void;
}

export const PreferenceOptionsPanel = ({
  section,
  state,
  onToggle,
  onAddCustom,
  onRemoveCustom,
}: PreferenceOptionsPanelProps) => {
  const selection = state[section.id];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {section.options.map((option) => (
          <OptionChip
            key={option.id}
            label={option.label}
            selected={selection.selected.includes(option.id)}
            onToggle={() => onToggle(option.id)}
          />
        ))}
      </div>
      {section.allowCustomOther &&
        section.customEntry &&
        selection.selected.includes("other") && (
          <CustomOtherEntry
            config={section.customEntry}
            entries={selection.custom}
            isDuplicate={(value) =>
              isDuplicateCustomEntry(section.id, value, state)
            }
            onAdd={onAddCustom}
            onRemove={onRemoveCustom}
          />
        )}
      {section.disclaimer && (
        <aside className="mt-4 flex gap-2.5 rounded-card border border-text/10 bg-surface p-3">
          <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-text/60" />
          <div className="min-w-0">
            <p className="text-[13px] leading-5 font-semibold text-text">
              အထူးသတိပြုရန်
            </p>
            <p className="mt-1 text-[13px] leading-5 text-text/80">
              {section.disclaimer.my}
            </p>
          </div>
        </aside>
      )}
    </div>
  );
};
