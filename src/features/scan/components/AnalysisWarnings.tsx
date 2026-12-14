import { InfoIcon } from "@/components/icons/InfoIcon";

/**
 * Backend-provided uncertainty notes. These are informational and must not be
 * turned into a safety verdict or a fabricated confidence score.
 */
export const AnalysisWarnings = ({ warnings }: { warnings: string[] }) => {
  if (warnings.length === 0) return null;

  return (
    <section
      aria-labelledby="analysis-warnings-title"
      className="rounded-card border border-text/10 bg-surface p-4"
    >
      <div className="flex gap-3">
        <InfoIcon className="mt-0.5 size-4 shrink-0 text-primary" />
        <div className="min-w-0">
          <h2
            id="analysis-warnings-title"
            className="text-[13px] leading-5 font-semibold text-text/80"
          >
            စစ်ဆေးမှု မှတ်ချက်များ
          </h2>
          <ul
            role="list"
            className="mt-2 space-y-1.5 text-[13px] leading-5 text-text/80"
          >
            {warnings.map((warning, index) => (
              <li key={`${warning}-${index}`} className="flex gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span className="wrap-break-word">{warning}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
