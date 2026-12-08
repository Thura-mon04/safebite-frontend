import { useId, type ReactNode } from 'react'
import type { PreferenceSection } from '../../../data/preferencesOptions'
import type { SectionSummary } from '../preferencesState'

interface AccordionSectionProps {
  section: PreferenceSection
  summary: SectionSummary
  open: boolean
  onToggle: () => void
  children?: ReactNode
}

/**
 * Expandable preference section.
 * Multiple sections can stay expanded simultaneously; the header shows the
 * selection summary ("Not selected" when empty, otherwise count + names).
 */
export function AccordionSection({
  section,
  summary,
  open,
  onToggle,
  children,
}: AccordionSectionProps) {
  const headerId = useId()
  const panelId = useId()

  return (
    <section className="rounded-card border border-border bg-surface">
      <h2 className="m-0">
        <button
          type="button"
          id={headerId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-11 w-full items-start justify-between gap-3 px-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
        >
          <span className="min-w-0 flex-1">
            <span className="block text-[20px] leading-[28px] font-bold text-text">
              {section.title.my}
            </span>
            <span
              className="block text-[13px] leading-[18px] text-muted"
              lang="en"
            >
              {section.title.en}
            </span>
            <span className="mt-1 block text-[13px] leading-[18px] text-muted">
              {summary.isEmpty ? (
                <>
                  မရွေးရသေးပါ <span aria-hidden="true">·</span>{' '}
                  <span lang="en">Not selected</span>
                </>
              ) : (
                <>
                  {summary.count} ခုရွေးထားသည်{' '}
                  <span aria-hidden="true">·</span> {summary.names.join('၊ ')}
                </>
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
              open ? 'rotate-180' : ''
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
          className="border-t border-border px-4 py-4"
        >
          {children}
        </div>
      )}
    </section>
  )
}
