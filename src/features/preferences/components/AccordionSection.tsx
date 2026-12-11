import { useId, type ReactNode } from "react";
import type { PreferenceSection } from "../../../data/preferencesOptions";
import type { SectionSummary } from "../preferencesState";

interface AccordionSectionProps {
  section: PreferenceSection;
  summary: SectionSummary;
  open: boolean;
  onToggle: () => void;
  isLast?: boolean;
  children?: ReactNode;
}

/**
 * Expandable preference section.
 * Multiple sections can stay expanded simultaneously; the header shows the
 * selection summary ("Not selected" when empty, otherwise count + names).
 */
export const AccordionSection = ({
  section,
  summary,
  open,
  onToggle,
  isLast = false,
  children,
}: AccordionSectionProps) => {
  const headerId = useId();
  const panelId = useId();

  return (
    <section
      className={`overflow-hidden bg-surface transition-colors motion-reduce:transition-none ${open ? "border-l-2 border-l-primary bg-soft-green/10" : ""} ${isLast ? "" : "border-b border-border"}`}
    >
      <h2 className="m-0">
        <button
          type="button"
          id={headerId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className={`flex min-h-11 w-full items-start justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary ${open ? "bg-soft-green/35" : "hover:bg-background"}`}
        >
          <span className="min-w-0 flex-1">
            <span className="block text-[18px] leading-6.5 font-bold text-text sm:text-[20px] sm:leading-7">
              {section.title.my}
            </span>
            <span className="mt-1 block text-[13px] leading-5 text-muted">
              {section.description.my}
            </span>
            <span className="mt-2 block min-h-11 max-w-full text-[13px] leading-4.5">
              {summary.isEmpty ? (
                <span className="inline-flex rounded-pill border border-border bg-surface px-2.5 py-1 text-muted">
                  မရွေးရသေးပါ
                </span>
              ) : (
                <span className="flex max-w-full items-start gap-2">
                  <span className="shrink-0 rounded-pill bg-soft-green px-2.5 py-1 font-semibold text-primary">
                    {summary.count} ခု
                  </span>
                  <span
                    className="min-w-0 line-clamp-2 pt-1 text-muted"
                    title={summary.names.join("၊ ")}
                  >
                    {summary.names.join("၊ ")}
                  </span>
                </span>
              )}
            </span>
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className={`mt-1 h-5 w-5 shrink-0 text-muted transition-transform duration-200 motion-reduce:transition-none ${
              open ? "rotate-180" : ""
            }`}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 7.5l5 5 5-5"
            />
          </svg>
        </button>
      </h2>
      {open && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={headerId}
          className="border-t border-border bg-background/55 px-5 py-5"
        >
          {children}
        </div>
      )}
    </section>
  );
};
