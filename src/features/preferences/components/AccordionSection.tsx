import { useId, type ReactNode } from "react";
import type { PreferenceSection } from "../../../data/preferencesOptions";
import type { SectionSummary } from "../preferencesState";
import { cn } from "@/lib/utils";

interface AccordionSectionProps {
  section: PreferenceSection;
  summary: SectionSummary;
  /** Two-digit step number shown in tomato, as on the Home step strip. */
  number: string;
  open: boolean;
  onToggle: () => void;
  isLast?: boolean;
  children?: ReactNode;
}

/**
 * Expandable preference row on the paper canvas.
 * Multiple sections can stay expanded at once; each row is separated by a
 * hairline instead of a card border. The header shows the selection summary
 * ("မရွေးရသေးပါ" when empty, otherwise count + names).
 */
export const AccordionSection = ({
  section,
  summary,
  number,
  open,
  onToggle,
  isLast = false,
  children,
}: AccordionSectionProps) => {
  const headerId = useId();
  const panelId = useId();

  return (
    <section className={cn(!isLast && "border-b border-text/10")}>
      <h2 className="m-0">
        <button
          type="button"
          id={headerId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-11 w-full items-start justify-between gap-3 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="flex min-w-0 flex-1 items-start gap-3">
            <span
              aria-hidden="true"
              className="font-en w-6 shrink-0 text-[15px] leading-6.5 font-bold tabular-nums text-tomato"
            >
              {number}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[18px] leading-6.5 font-bold text-text sm:text-[20px] sm:leading-7">
                {section.title.my}
              </span>
              <span className="mt-1 block text-[13px] leading-5 text-muted">
                {section.description.my}
              </span>
              <span className="mt-1.5 block text-[13px] leading-5">
                {summary.isEmpty ? (
                  <span className="text-muted">မရွေးရသေးပါ</span>
                ) : (
                  <span className="line-clamp-2 text-text/80">
                    <span className="font-semibold text-primary">
                      {summary.count} ခု
                    </span>
                    <span className="text-muted"> · </span>
                    {summary.names.join("၊ ")}
                  </span>
                )}
              </span>
            </span>
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className={cn(
              "mt-1 h-5 w-5 shrink-0 text-muted transition-transform duration-200 motion-reduce:transition-none",
              open && "rotate-180",
            )}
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
          className="pb-5 pl-9"
        >
          {children}
        </div>
      )}
    </section>
  );
};
