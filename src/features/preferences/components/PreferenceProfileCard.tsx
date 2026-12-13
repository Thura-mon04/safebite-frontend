import type { PreferenceSection } from "../../../data/preferencesOptions";
import type { SectionSummary } from "../preferencesState";
import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { cn } from "@/lib/utils";
import { PreferenceStickerIcon } from "./PreferenceStickerIcon";

interface PreferenceProfileCardProps {
  section: PreferenceSection;
  summary: SectionSummary;
  onOpen: (trigger: HTMLButtonElement) => void;
}

/**
 * Summary card for one fixed preference group.
 *
 * The whole card is a single button: it opens the focused editor instead of
 * expanding an accordion in place. Selected names are shown as a short preview
 * with a remaining-count suffix, so the page stays scannable.
 */
export const PreferenceProfileCard = ({
  section,
  summary,
  onOpen,
}: PreferenceProfileCardProps) => {
  const preview = formatPreview(summary);

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={(event) => onOpen(event.currentTarget)}
      className={cn(
        "group flex h-full w-full min-h-[142px] flex-col rounded-card border bg-surface p-4 text-left shadow-[0_10px_24px_-24px_rgba(38,51,44,0.4)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-text/20 hover:shadow-[0_18px_34px_-26px_rgba(38,51,44,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:min-h-[154px] sm:p-5",
        summary.isEmpty ? "border-text/10" : "border-primary/20",
      )}
    >
      <span className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 -rotate-3 items-center justify-center rounded-input border border-text/10 bg-food-accent/20 text-text shadow-[2px_2px_0_rgba(38,51,44,0.06)] transition-transform duration-200 group-hover:rotate-0 motion-reduce:rotate-0"
        >
          <PreferenceStickerIcon id={section.id} className="h-6 w-6" />
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex min-w-0 items-start justify-between gap-x-2">
            <span className="block text-[16px] leading-6 font-bold text-text sm:text-[17px] sm:leading-6.5">
              {section.title.my}
            </span>
            {!summary.isEmpty && (
              <span className="mt-0.5 shrink-0 rounded-pill border border-primary/15 bg-soft-green px-2.5 py-0.5 text-[12px] leading-4.5 font-semibold text-primary">
                {summary.count} ခု
              </span>
            )}
          </span>

          <span
            className={cn(
              "mt-1 block truncate text-[13px] leading-5",
              summary.isEmpty ? "text-muted" : "text-text/75",
            )}
          >
            {preview}
          </span>
        </span>
      </span>

      <span className="mt-auto flex items-center justify-end gap-2 pt-4">
        <span className="text-[13px] leading-5 font-semibold text-primary">
          {summary.isEmpty ? "ရွေးမည်" : "ပြင်မည်"}
        </span>
        <ArrowIcon />
      </span>
    </button>
  );
};

const formatPreview = (summary: SectionSummary): string => {
  if (summary.isEmpty) return "မရွေးရသေးပါ";

  const firstTwo = summary.names.slice(0, 2).join("၊ ");
  if (summary.names.length <= 2) return firstTwo;

  return `${firstTwo} +${summary.names.length - 2}`;
};
