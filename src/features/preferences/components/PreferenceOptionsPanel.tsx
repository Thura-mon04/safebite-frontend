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
        <aside className="mt-5 rounded-input border border-primary/15 bg-soft-green/45 p-4">
          <div className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-pill bg-surface text-primary"
            >
              <InfoIcon className="mt-0 h-4 w-4 text-primary" />
            </span>
            <div>
              <p className="text-[14px] leading-5 font-semibold text-text">
                အထူးသတိပြုရန်
              </p>
              <p className="mt-2 text-[13px] leading-5 text-text">
                {section.disclaimer.my}
              </p>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
};
