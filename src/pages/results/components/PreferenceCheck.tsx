import { AlertCircle, TriangleAlert } from "lucide-react";
import type { LabelDetails } from "@/services/analysisService.interface";

const concernAppearance = {
  review: {
    className:
      "border-preference-review-border bg-preference-review-surface text-preference-review-text",
    Icon: TriangleAlert,
  },
  "allergy-match": {
    className:
      "border-allergy-match-border bg-allergy-match-surface text-allergy-match-text",
    Icon: AlertCircle,
  },
};

/**
 * Actual preference checks returned by the analysis. This deliberately avoids
 * a general "fit / not fit" verdict; it only surfaces the selected preference
 * that matched or needs review.
 */
export const PreferenceCheck = ({
  concerns,
}: {
  concerns: LabelDetails["healthConcerns"];
}) => {
  if (concerns.length === 0) return null;

  return (
    <section aria-labelledby="preference-check-title">
      <h2
        id="preference-check-title"
        className="text-[13px] leading-5 font-semibold text-text/80"
      >
        သင့်ရွေးချယ်မှုများအတွက်
      </h2>
      <ul role="list" className="mt-3 space-y-2">
        {concerns.map(({ severity, status, preferenceKey, message, evidence }, index) => {
          const { className, Icon } = concernAppearance[severity];
          const title = severity === "allergy-match"
            ? "ရွေးထားသော ဓာတ်မတည့်မှုနှင့် ကိုက်ညီသည်"
            : status === "unable_to_assess"
              ? "အချက်အလက်မလုံလောက်၍ စစ်ဆေးမရပါ"
              : "ထပ်မံစစ်ဆေးရန်";

          return (
            <li
              key={`${preferenceKey ?? severity}-${index}`}
              className={`flex items-start gap-2 rounded-card border px-3 py-2 text-[14px] leading-6 ${className}`}
            >
              <Icon aria-hidden="true" className="mt-1 size-4 shrink-0" />
              <div className="min-w-0 wrap-break-word">
                <p className="font-bold">{title}</p>
                <p>{message}</p>
                {evidence.length > 0 && (
                  <p className="mt-1">{evidence.join(" · ")}</p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
