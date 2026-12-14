import type { LabelDetails } from "@/services/analysisService.interface";

/** Country and label-declared lists that are not part of the product header. */
export const LabelFacts = ({ label }: { label: LabelDetails }) => {
  const facts = [
    ["ထုတ်လုပ်ရာနိုင်ငံ", label.countryOfOrigin],
    [
      "Label တွင် ဖော်ပြထားသော ဓာတ်မတည့်စေနိုင်သည့် ပစ္စည်းများ",
      label.allergens.join(", "),
    ],
    ["ထည့်သွင်းပစ္စည်းများ", label.additives.join(", ")],
  ].filter(([, value]) => value);

  if (facts.length === 0) return null;

  return (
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
        {facts.map(([name, value]) => (
          <div
            key={name}
            className="grid grid-cols-2 gap-3 py-2 text-[14px] leading-6"
          >
            <dt className="text-text/80">{name}</dt>
            <dd className="wrap-break-word font-semibold text-text">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
