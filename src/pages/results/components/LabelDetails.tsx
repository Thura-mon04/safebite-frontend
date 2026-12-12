import { AlertCircle, TriangleAlert } from "lucide-react";
import {
  NUTRITION_FIELDS,
  type LabelDetails as Label,
} from "@/services/analysisService.interface";

const concernAppearance = {
  review: {
    title: "ထပ်မံစစ်ဆေးရန်",
    className:
      "border-preference-review-border bg-preference-review-surface text-preference-review-text",
    Icon: TriangleAlert,
  },
  "allergy-match": {
    title: "ရွေးထားသော ဓာတ်မတည့်မှုနှင့် ကိုက်ညီသည်",
    className:
      "border-allergy-match-border bg-allergy-match-surface text-allergy-match-text",
    Icon: AlertCircle,
  },
};

/**
 * Extra label facts, preference notes, and nutrition rows.
 * Each part is a hairline section on the paper canvas, not a nested card.
 */
export const LabelDetails = ({ label }: { label: Label }) => {
  const labelFacts = [
    ["အမှတ်တံဆိပ်", label.brand],
    ["တစ်ကြိမ်စာ ပမာဏ", label.servingSize],
    ["တစ်ထုပ်တွင် ပါဝင်သည့် အကြိမ်ရေ", label.servingsPerContainer],
    ["ထုတ်လုပ်ရာနိုင်ငံ", label.countryOfOrigin],
    [
      "Label တွင် ဖော်ပြထားသော ဓာတ်မတည့်စေနိုင်သည့် ပစ္စည်းများ",
      label.allergens.join(", "),
    ],
    ["ထည့်သွင်းပစ္စည်းများ", label.additives.join(", ")],
  ].filter(([, value]) => value);

  return (
    <>
      {!!labelFacts.length && (
        <section
          aria-labelledby="label-facts-title"
          className="border-t border-text/10 pt-5"
        >
          <h2
            id="label-facts-title"
            className="text-[13px] leading-5 font-semibold text-text/80"
          >
            Label အချက်အလက်များ
          </h2>
          <dl className="mt-2 divide-y divide-text/10">
            {labelFacts.map(([name, value]) => (
              <div
                key={name}
                className="grid grid-cols-2 gap-3 py-2 text-[14px] leading-6"
              >
                <dt className="text-muted">{name}</dt>
                <dd className="wrap-break-word text-text">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {label.healthConcerns.length > 0 && (
        <section
          aria-labelledby="preference-notes-title"
          className="border-t border-text/10 pt-5"
        >
          <h2
            id="preference-notes-title"
            className="text-[13px] leading-5 font-semibold text-text/80"
          >
            သင့်ရွေးချယ်မှုများအတွက် စစ်ဆေးရန်
          </h2>
          <ul role="list" className="mt-3 space-y-2">
            {label.healthConcerns.map(
              ({ severity, message, evidence }, index) => {
                const { title, className, Icon } = concernAppearance[severity];

                return (
                  <li
                    key={index}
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
              },
            )}
          </ul>
        </section>
      )}

      <section
        aria-labelledby="nutrition-title"
        className="border-t border-text/10 pt-5"
      >
        <h2
          id="nutrition-title"
          className="text-[13px] leading-5 font-semibold text-text/80"
        >
          အာဟာရ အချက်အလက်များ
        </h2>
        <dl className="mt-2 divide-y divide-text/10">
          {(
            Object.keys(NUTRITION_FIELDS) as (keyof typeof NUTRITION_FIELDS)[]
          ).map((field) => (
            <div
              key={field}
              className="grid grid-cols-2 gap-3 py-2 text-[14px] leading-6"
            >
              <dt className="text-muted">{NUTRITION_FIELDS[field]}</dt>
              <dd className="wrap-break-word text-text">
                {label.nutrition[field] ?? "Not available"}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
};
