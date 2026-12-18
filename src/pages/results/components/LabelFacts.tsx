import { InfoIcon } from "@/components/icons/InfoIcon";
import type { LabelDetails } from "@/services/analysisService.interface";

/**
 * Quiet tail block: label-declared facts (country, allergens, additives) and
 * the always-visible informational-only disclaimer share one heading and one
 * border. The disclaimer renders even when no facts were declared, because
 * the safety notice must never be skipped.
 */
export const LabelFacts = ({
  label,
}: {
  label: LabelDetails | null | undefined;
}) => {
  const facts = label
    ? (
        [
          ["ထုတ်လုပ်ရာနိုင်ငံ", label.countryOfOrigin],
          [
            "Label တွင် ဖော်ပြထားသော ဓာတ်မတည့်စေနိုင်သည့် ပစ္စည်းများ",
            label.allergens.join(", "),
          ],
          ["ထည့်သွင်းပစ္စည်းများ", label.additives.join(", ")],
        ] as Array<[string, string | undefined]>
      ).filter(([, value]) => value)
    : [];

  return (
    <section
      {...(facts.length > 0
        ? { "aria-labelledby": "label-facts-title" }
        : { "aria-label": "အချက်အလက် သတိပြုရန်" })}
      className="border-t border-text/10 pt-5"
    >
      {facts.length > 0 && (
        <>
          <h2
            id="label-facts-title"
            className="text-[13px] leading-5 font-semibold text-text/80"
          >
            Label အချက်အလက်များ
          </h2>
          <dl className="mt-2 divide-y divide-text/10">
            {facts.map(([name, value]) => (
              <div
                key={name}
                className="grid grid-cols-2 gap-3 py-2 text-[14px] leading-6"
              >
                <dt className="text-text/80">{name}</dt>
                <dd className="wrap-break-word font-semibold text-text">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </>
      )}
      <div className={`flex gap-3 ${facts.length > 0 ? "mt-4" : ""}`}>
        <InfoIcon className="mt-0.5 size-4 shrink-0 text-primary" />
        <p className="max-w-[62ch] text-[13px] leading-5 text-text/80">
          ဤရလဒ်ကို ဆေးဘက်ဆိုင်ရာ အကြံဉာဏ် သို့မဟုတ် အစားအစာဘေးကင်းကြောင်း
          အတည်ပြုချက်အဖြစ် အသုံးမပြုပါနှင့်။
        </p>
      </div>
    </section>
  );
};
