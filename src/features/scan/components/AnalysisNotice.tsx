import { InfoIcon } from "@/components/icons/InfoIcon";

/**
 * One neutral notice for label-data quality: partial coverage and backend
 * warnings share a single Surface card so both sheets show one visual
 * language for "what we could not read". It is informational context, never
 * a safety verdict, and it renders nothing when there is nothing to report.
 */
export const AnalysisNotice = ({
  fields,
  warnings,
}: {
  fields: string[];
  warnings: string[];
}) => {
  if (fields.length === 0 && warnings.length === 0) return null;

  return (
    <section
      role="status"
      aria-labelledby="analysis-notice-title"
      className="rounded-card border border-text/10 bg-surface p-4"
    >
      <div className="flex gap-3">
        <InfoIcon className="mt-0.5 size-4 shrink-0 text-primary" />
        <div className="min-w-0 flex-1">
          <h2
            id="analysis-notice-title"
            className={
              fields.length > 0
                ? "sr-only"
                : "text-[13px] leading-5 font-semibold text-text/80"
            }
          >
            Label စစ်ဆေးမှု မှတ်ချက်များ
          </h2>
          {fields.length > 0 && (
            <>
              <p className="text-[13px] leading-5 text-text/80">
                Label အချက်အလက်အချို့ကို မဖတ်နိုင်ပါ — ဖတ်ရသည့်
                အချက်အလက်များကိုသာ ပြထားပါသည်။
              </p>
              <div className="mt-2">
                <p className="text-[13px] leading-5 font-semibold text-text">
                  မဖတ်နိုင်သော အချက်များ
                </p>
                <ul
                  role="list"
                  className="mt-1 space-y-1 text-[13px] leading-5 text-text/80"
                >
                  {fields.map((field, index) => (
                    <li
                      key={`${field}-${index}`}
                      className="wrap-break-word before:mr-2 before:text-primary before:content-['•']"
                    >
                      {field}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
          {warnings.length > 0 && (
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
          )}
        </div>
      </div>
    </section>
  );
};
