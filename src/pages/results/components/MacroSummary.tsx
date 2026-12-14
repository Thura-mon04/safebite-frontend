import { useId } from "react";
import type { MacroBreakdown } from "@/lib/nutrition";
import { getMacroBreakdown } from "@/lib/nutrition";
import type { LabelDetails } from "@/services/analysisService.interface";

const MACRO_ROWS: Array<{
  key: keyof MacroBreakdown;
  label: string;
  barClassName: string;
}> = [
  {
    key: "protein",
    label: "ပရိုတင်း",
    barClassName: "bg-primary",
  },
  {
    key: "carbohydrates",
    label: "ကာဗိုဟိုက်ဒရိတ်",
    barClassName: "bg-primary/55",
  },
  {
    key: "fat",
    label: "အဆီ",
    barClassName: "bg-primary/25",
  },
];

const formatGrams = (grams: number): string => {
  const value = Number.isInteger(grams) ? String(grams) : grams.toFixed(1);
  return `${value}g`;
};

/**
 * A relative macro-energy composition from the declared nutrition values.
 * It is not a health score and intentionally has no per-nutrient bars, which
 * would need a reference baseline that the API does not provide.
 */
export const MacroSummary = ({
  nutrition,
}: {
  nutrition: LabelDetails["nutrition"];
}) => {
  const titleId = useId();
  const breakdown = getMacroBreakdown(nutrition);

  if (!breakdown) return null;

  const ariaLabel = `အဓိက အာဟာရအချိုး — ${MACRO_ROWS.map(
    ({ key, label }) => `${label} ${breakdown[key].percent}%`,
  ).join("၊ ")}။`;

  return (
    <section
      aria-labelledby={titleId}
      className="rounded-card border border-primary/15 bg-soft-green/60 p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
        <div>
          <h2
            id={titleId}
            className="text-[13px] leading-5 font-semibold text-primary"
          >
            အဓိက အာဟာရအချိုး
          </h2>
          <p className="mt-1 text-[13px] leading-5 text-text/80">
            Label ပါ ပမာဏများမှ တွက်ချက်ထားသော အချိုးဖြစ်ပါသည်။
          </p>
        </div>
        {nutrition.calories && (
          <p className="inline-flex items-baseline gap-1.5 rounded-pill bg-surface px-3 py-1.5">
            <span className="text-[11px] leading-4 font-semibold text-text/80">
              ကယ်လိုရီ
            </span>
            <span className="font-en text-[14px] leading-5 font-bold text-primary">
              {nutrition.calories}
            </span>
          </p>
        )}
      </div>

      <div
        role="img"
        aria-label={ariaLabel}
        className="mt-4 flex h-3.5 overflow-hidden rounded-pill bg-surface"
      >
        {MACRO_ROWS.filter(
          ({ key }) => breakdown[key].calories > 0,
        ).map(({ key, barClassName }) => (
          <span
            key={key}
            aria-hidden="true"
            className={`block h-full border-r-2 border-surface last:border-r-0 ${barClassName}`}
            style={{
              flexGrow: breakdown[key].calories,
              flexBasis: 0,
              minWidth: "0.375rem",
            }}
          />
        ))}
      </div>

      <ul
        role="list"
        aria-label="အာဟာရအချိုး အသေးစိတ်"
        className="mt-3 flex flex-wrap gap-x-4 gap-y-2"
      >
        {MACRO_ROWS.map(({ key, label, barClassName }) => (
          <li
            key={key}
            className="flex items-center gap-1.5 text-[12px] leading-4.5 whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 shrink-0 rounded-pill ${barClassName}`}
            />
            <span className="text-text/80">{label}</span>
            <span className="font-en font-bold tabular-nums text-text">
              {formatGrams(breakdown[key].grams)}
            </span>
            <span className="text-text/80">· {breakdown[key].percent}%</span>
          </li>
        ))}
      </ul>

      <p className="mt-3 text-[12px] leading-4.5 text-text/80">
        ဤအချိုးသည် ကျန်းမာရေးအဆင့် သို့မဟုတ် အစားအစာဘေးကင်းကြောင်း
        အတည်ပြုချက် မဟုတ်ပါ။
      </p>
    </section>
  );
};
