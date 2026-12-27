import { TriangleAlert } from "lucide-react";
import { InfoIcon } from "@/components/icons/InfoIcon";
import type { LabelDetails } from "@/services/analysisService.interface";

export const ExpiryNotice = ({ label }: { label: LabelDetails }) => {
  const expired = label.expiryStatus === "expired";
  const unknown = label.expiryStatus === "unknown";

  return (
    <section
      aria-labelledby="expiry-notice-title"
      className={`rounded-card border p-4 ${
        expired
          ? "border-preference-review-border bg-preference-review-surface text-preference-review-text"
          : "border-text/10 bg-surface text-text"
      }`}
    >
      <div className="flex items-start gap-3">
        {expired ? (
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
        ) : (
          <InfoIcon className="text-primary mt-0.5 size-4 shrink-0" />
        )}
        <div className="min-w-0 space-y-2 text-[14px] leading-6">
          <h2 id="expiry-notice-title" className="font-bold">
            {expired ? "သက်တမ်းကုန်ဆုံးနေပါသည် — မစားသုံးပါနှင့်" : "သက်တမ်းကုန်ဆုံးရက်"}
          </h2>
          {expired && label.expiryAlert && <p className="wrap-break-word">{label.expiryAlert}</p>}
          {unknown && <p>သက်တမ်းကုန်ဆုံးရက်ကို မသတ်မှတ်နိုင်ပါ။ ထုပ်ပိုးမှုတွင် စစ်ဆေးပါ။</p>}
          {!expired && !unknown && <p>ဖော်ပြထားသောရက်သည် အစားအစာ ဘေးကင်းကြောင်း အာမခံချက် မဟုတ်ပါ။</p>}
          {label.expiryDateText && (
            <p className="wrap-break-word">Label တွင် ဖတ်ရသည့်စာသား · {label.expiryDateText}</p>
          )}
          {label.expiryDate && (
            <p>
              သတ်မှတ်ထားသောရက် ·{" "}
              <time className="font-en" dateTime={label.expiryDate}>
                {label.expiryDate}
              </time>
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
