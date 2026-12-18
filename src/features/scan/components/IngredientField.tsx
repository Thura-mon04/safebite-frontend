import { useId } from "react";
import { InfoIcon } from "@/components/icons/InfoIcon";
import { Input } from "@/components/ui/input";
import {
  getIngredientDisplayStatus,
  INGREDIENT_STATUS_COPY,
} from "../ingredientSummary";
import type { ReviewedIngredient } from "../scanState";

/**
 * One editable ingredient as a flat list row: the name sits directly in the
 * row with no card chrome or numeral, and a status badge appears only when it
 * says something new (uncertain, edited, or manual) — readable is the quiet
 * default. The badge text, not color alone, carries the meaning.
 */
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
  const showBadge = displayStatus !== "readable";
  const descriptionIds = [
    showBadge ? statusId : null,
    changed && ingredient.originalValue ? originalId : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="py-3">
      <div className="flex items-center gap-3">
        <span id={labelId} className="sr-only">
          ပါဝင်ပစ္စည်းအမည် {index + 1}
        </span>
        <Input
          type="text"
          value={ingredient.value}
          onChange={(event) => onChange(ingredient.id, event.target.value)}
          aria-labelledby={labelId}
          aria-describedby={descriptionIds || undefined}
          className="min-w-0 flex-1 border-transparent bg-transparent px-2 py-1.5 hover:border-text/10 focus:border-primary/40 focus:bg-soft-green/20"
        />
        {showBadge && (
          <span
            id={statusId}
            className={`inline-flex max-w-full shrink-0 items-center gap-1 rounded-pill px-2.5 py-1 text-[12px] leading-4.5 font-semibold ${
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
        )}
      </div>
      {changed && ingredient.originalValue && (
        <p
          id={originalId}
          className="mt-1 pl-2 text-[12px] leading-4.5 text-muted"
        >
          မူရင်းအမည် · {ingredient.originalValue}
        </p>
      )}
    </div>
  );
};
