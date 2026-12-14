import { useId, type CSSProperties, type ReactNode } from "react";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { InfoIcon } from "@/components/icons/InfoIcon";
import { ReplaceIcon } from "@/components/icons/ReplaceIcon";
import { TextIcon } from "@/components/icons/TextIcon";
import { cn } from "@/lib/utils";
import {
  getIngredientStatusCounts,
  type IngredientDisplayStatus,
} from "../ingredientSummary";
import type { ReviewedIngredient } from "../scanState";

interface IngredientStatusSummaryProps {
  ingredients: ReviewedIngredient[];
  variant?: "review" | "results";
}

const STATUS_ORDER: IngredientDisplayStatus[] = [
  "readable",
  "uncertain",
  "edited",
  "manual",
];

const STATUS_LABELS: Record<IngredientDisplayStatus, string> = {
  readable: "ဖတ်နိုင်သည်",
  uncertain: "မသေချာ",
  edited: "ပြင်ထား",
  manual: "ကိုယ်တိုင်ထည့်",
};

const SEGMENT_CLASSES: Record<IngredientDisplayStatus, string> = {
  readable: "bg-primary",
  uncertain: "bg-text/20",
  edited: "bg-primary/45",
  manual: "bg-text/40",
};

const SEGMENT_PATTERNS: Record<IngredientDisplayStatus, CSSProperties> = {
  readable: {},
  uncertain: {
    backgroundImage:
      "repeating-linear-gradient(135deg, transparent 0 2px, rgba(255,255,255,0.7) 2px 4px)",
  },
  edited: {
    backgroundImage:
      "repeating-linear-gradient(135deg, transparent 0 2px, rgba(255,255,255,0.55) 2px 4px)",
  },
  manual: {},
};

const LEGEND_TONES: Record<IngredientDisplayStatus, string> = {
  readable: "text-primary",
  uncertain: "text-text/60",
  edited: "text-primary/70",
  manual: "text-text/60",
};

const renderLegendIcon = (status: IngredientDisplayStatus): ReactNode => {
  switch (status) {
    case "readable":
      return <CheckIcon className="h-3.5 w-3.5" />;
    case "uncertain":
      return <InfoIcon className="mt-0 h-3.5 w-3.5" />;
    case "edited":
      return (
        <span className="inline-flex [&_svg]:h-3.5 [&_svg]:w-3.5">
          <ReplaceIcon />
        </span>
      );
    case "manual":
      return (
        <span className="inline-flex [&_svg]:h-3.5 [&_svg]:w-3.5">
          <TextIcon />
        </span>
      );
  }
};

/**
 * Honest at-a-glance summary of the extracted ingredient list. It is a
 * composition bar, not a confidence score or safety rating: counts are derived
 * only from the review status already shown on the page.
 */
export const IngredientStatusSummary = ({
  ingredients,
  variant = "results",
}: IngredientStatusSummaryProps) => {
  const titleId = useId();
  const counts = getIngredientStatusCounts(ingredients);

  if (counts.total === 0) return null;

  const visibleStatuses = STATUS_ORDER.filter(
    (status) => status !== "manual" || counts.manual > 0,
  );
  const segments = visibleStatuses.filter((status) => counts[status] > 0);
  const summaryLabel = `ပါဝင်ပစ္စည်း ${counts.total} မျိုး၊ ${visibleStatuses
    .map((status) => `${STATUS_LABELS[status]} ${counts[status]}`)
    .join("၊ ")}။`;

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "border-y border-text/10",
        variant === "review" ? "py-4" : "py-4 sm:py-5",
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2
          id={titleId}
          className="text-[13px] leading-5 font-semibold text-text/80"
        >
          ပါဝင်ပစ္စည်း အခြေအနေ
        </h2>
        <p className="shrink-0 text-right">
          <span className="font-en text-[22px] leading-7 font-bold tabular-nums text-primary">
            {counts.total}
          </span>
          <span className="ml-1 text-[12px] leading-4.5 font-semibold text-text/80">
            မျိုး
          </span>
        </p>
      </div>

      <div
        role="img"
        aria-label={summaryLabel}
        className="mt-3 flex h-2.5 overflow-hidden rounded-pill bg-text/10"
      >
        {segments.map((status) => (
          <span
            key={status}
            aria-hidden="true"
            className={cn(
              "block h-full border-r-2 border-surface last:border-r-0",
              SEGMENT_CLASSES[status],
            )}
            style={{
              flexGrow: counts[status],
              flexBasis: 0,
              minWidth: "0.375rem",
              ...SEGMENT_PATTERNS[status],
            }}
          />
        ))}
      </div>

      <ul
        role="list"
        aria-label="ပါဝင်ပစ္စည်း အခြေအနေ အသေးစိတ်"
        className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5"
      >
        {visibleStatuses.map((status) => (
          <li
            key={status}
            className="flex items-center gap-1.5 text-[12px] leading-4.5 whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              className={cn("inline-flex shrink-0", LEGEND_TONES[status])}
            >
              {renderLegendIcon(status)}
            </span>
            <span className="text-text/80">{STATUS_LABELS[status]}</span>
            <span className="font-en font-bold tabular-nums text-text">
              {counts[status]}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};
