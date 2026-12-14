import { useId } from "react";
import { InfoIcon } from "@/components/icons/InfoIcon";
import { Input } from "@/components/ui/input";
import {
  getIngredientDisplayStatus,
  INGREDIENT_STATUS_ACCENT,
  INGREDIENT_STATUS_COPY,
} from "../ingredientSummary";
import type { ReviewedIngredient } from "../scanState";

export const IngredientField = ({
  ingredient,
  index,
  onChange,
}: {
  ingredient: ReviewedIngredient;
  index: number;
  onChange: (id: string, value: string) => void;
}) => {
  const labelId = useId();
  const statusId = useId();
  const originalId = useId();
  const displayStatus = getIngredientDisplayStatus(ingredient);
  const uncertain = displayStatus === "uncertain";
  const changed = ingredient.source === "user-edited";
  const descriptionIds = [
    statusId,
    changed && ingredient.originalValue ? originalId : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label
      className={`block rounded-card border border-l-4 p-4 transition-colors hover:border-primary/30 focus-within:border-primary/40 focus-within:bg-soft-green/20 ${
        uncertain
          ? "border-dashed border-text/25 bg-surface/60"
          : "border-text/15 bg-surface"
      } ${INGREDIENT_STATUS_ACCENT[displayStatus]}`}
    >
      <span className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="font-en w-6 shrink-0 pt-0.5 text-[13px] leading-5 font-bold tabular-nums text-tomato"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center justify-between gap-2">
            <span
              id={labelId}
              className="text-[13px] leading-5 font-semibold text-text"
            >
              ပါဝင်ပစ္စည်းအမည်
              <span className="sr-only"> {index + 1}</span>
            </span>
            <span
              id={statusId}
              className={`inline-flex max-w-full items-center gap-1 rounded-pill px-2.5 py-1 text-[12px] leading-4.5 font-semibold ${
                uncertain
                  ? "border border-text/20 bg-surface text-text"
                  : "border border-primary/20 bg-soft-green text-primary"
              }`}
            >
              {uncertain && (
                <InfoIcon className="mt-0 h-3.5 w-3.5 text-current" />
              )}
              {INGREDIENT_STATUS_COPY[displayStatus]}
            </span>
          </span>
          <Input
            type="text"
            value={ingredient.value}
            onChange={(event) => onChange(ingredient.id, event.target.value)}
            aria-labelledby={labelId}
            aria-describedby={descriptionIds || undefined}
            className="mt-2.5 border-text/15 bg-surface"
          />
          {changed && ingredient.originalValue && (
            <span
              id={originalId}
              className="mt-1 block text-[12px] leading-4.5 text-muted"
            >
              မူရင်းအမည် · {ingredient.originalValue}
            </span>
          )}
        </span>
      </span>
    </label>
  );
};
