import { cn } from "@/lib/utils";

interface SetupStepIndicatorProps {
  step: 1 | 2;
}

/**
 * First-run progress cue: "အဆင့် 1 / 2" with two segment bars. Readable
 * text (not aria-hidden) so assistive tech can read the position; the
 * focused step heading carries the announcement on each step change,
 * so no live region is needed here.
 */
export const SetupStepIndicator = ({ step }: SetupStepIndicatorProps) => {
  return (
    <div className="flex items-center gap-2.5">
      <span className="text-[12px] leading-4 font-semibold text-text/75">
        အဆင့်{" "}
        <span className="font-en tabular-nums">{step}</span>
        <span aria-hidden="true"> / 2</span>
        <span className="sr-only"> / 2</span>
      </span>
      <span aria-hidden="true" className="flex gap-1.5">
        {[1, 2].map((index) => (
          <span
            key={index}
            className={cn(
              "h-1.5 w-8 rounded-pill transition-colors",
              index <= step ? "bg-primary/70" : "bg-text/10",
            )}
          />
        ))}
      </span>
    </div>
  );
};
