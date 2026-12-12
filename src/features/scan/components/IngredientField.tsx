import { useId } from "react";
import type { ReviewedIngredient } from "../scanState";
import { Input } from "@/components/ui/input";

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
  const changed = ingredient.source === "user-edited";
  const descriptionIds = [
    statusId,
    changed && ingredient.originalValue ? originalId : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className="block rounded-card border border-text/15 bg-surface p-3">
      <span className="flex items-center justify-between gap-2 text-[13px] leading-5 text-muted">
        <span className="sr-only" id={labelId}>
          ပါဝင်ပစ္စည်း {index + 1}
        </span>
        <span id={statusId}>
          {ingredient.status === "uncertain" ? "မသေချာသေးပါ" : "ဖတ်ထားသောစာသား"}
        </span>
        {changed && (
          <span className="rounded-pill border border-primary/20 bg-soft-green px-2 py-0.5 text-[12px] leading-4.5 font-semibold text-primary">
            ပြင်ထားသည်
          </span>
        )}
      </span>
      <Input
        type="text"
        value={ingredient.value}
        onChange={(event) => onChange(ingredient.id, event.target.value)}
        aria-labelledby={labelId}
        aria-describedby={descriptionIds || undefined}
        className="mt-2"
      />
      {changed && ingredient.originalValue && (
        <span
          id={originalId}
          className="mt-1 block text-[12px] leading-4.5 text-muted"
        >
          မူရင်း: {ingredient.originalValue}
        </span>
      )}
    </label>
  );
};
