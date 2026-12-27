import { ChevronDown } from "lucide-react";
import { NUTRITION_FIELDS, type LabelDetails } from "@/services/analysisService.interface";

const NUTRITION_GROUPS: Array<{
  title: string;
  fields: Array<keyof typeof NUTRITION_FIELDS>;
}> = [
  {
    title: "အဆီနှင့် ကိုလက်စထရော",
    fields: ["total_fat", "saturated_fat", "trans_fat", "cholesterol"],
  },
  {
    title: "ကာဗိုဟိုက်ဒရိတ်",
    fields: ["total_carbohydrates", "dietary_fiber", "total_sugars", "added_sugars"],
  },
  {
    title: "ပရိုတင်း၊ ဆိုဒီယမ်နှင့် ကယ်လိုရီ",
    fields: ["protein", "sodium", "calories"],
  },
];

/**
 * Full nutrition table behind a disclosure: the row summary keeps the sheet
 * short, and opening it reveals every field with `Not available` for anything
 * the label did not declare — never zero.
 */
export const NutritionDetails = ({ nutrition }: { nutrition: LabelDetails["nutrition"] }) => {
  return (
    <section aria-labelledby="nutrition-title" className="border-text/10 border-t pt-5">
      <details className="group">
        <summary
          id="nutrition-title"
          className="text-text/80 flex cursor-pointer list-none items-center justify-between gap-3 text-[13px] leading-5 font-semibold [&::-webkit-details-marker]:hidden"
        >
          အာဟာရအသေးစိတ် ကြည့်ရန်
          <ChevronDown
            aria-hidden="true"
            className="text-muted size-4 shrink-0 transition-transform group-open:-rotate-180"
          />
        </summary>
        <div className="mt-3">
          <p className="text-text/80 text-[13px] leading-5">
            Label တွင် မဖော်ပြထားသော အချက်များကို N/A ဟု ပြထားပါသည်။
          </p>

          <div className="mt-3 space-y-4">
            {NUTRITION_GROUPS.map(({ title, fields }) => (
              <div key={title}>
                <h3 className="rounded-pill bg-soft-green text-primary inline-flex items-center gap-2 px-3 py-1 text-[12px] leading-4.5 font-semibold">
                  <span
                    aria-hidden="true"
                    className="rounded-pill bg-primary h-1.5 w-1.5 shrink-0"
                  />
                  {title}
                </h3>
                <dl className="divide-text/10 border-primary/15 mt-1 divide-y border-l pl-3">
                  {fields.map((field) => (
                    <div
                      key={field}
                      className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-2 text-[14px] leading-6"
                    >
                      <dt className="text-text/80">{NUTRITION_FIELDS[field]}</dt>
                      <dd className="font-en text-text text-right font-semibold wrap-break-word">
                        {nutrition[field] ?? "N/A"}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </details>
    </section>
  );
};
