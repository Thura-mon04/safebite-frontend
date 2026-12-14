import { ScanIcon } from "@/components/icons/ScanIcon";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Analysis loading state on the paper canvas.
 *
 * The named stages stay honest: no percentage, countdown, or fake ingredient
 * data. The skeleton rows are decorative placeholders only (`aria-hidden`), so
 * assistive technology hears the real status text, not the shapes.
 */
export const AnalysisLoading = () => {
  return (
    <section
      aria-live="polite"
      role="status"
      aria-labelledby="analysis-loading-title"
      className="text-center"
    >
      <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-pulse rounded-pill border-2 border-primary/25 motion-reduce:animate-none"
        />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-pill border border-text/15 bg-surface text-primary">
          <ScanIcon className="h-6 w-6" />
        </span>
      </div>

      <p className="mt-4 text-[13px] leading-5 font-semibold text-primary">
        ခဏစောင့်ပါ
      </p>
      <h2
        id="analysis-loading-title"
        className="mt-1 text-[22px] leading-8 font-bold text-text"
      >
        Label ကို ဖတ်နေပါတယ်
      </h2>
      <p className="mx-auto mt-2 max-w-[34ch] text-[16px] leading-6.5 text-text/90">
        ပုံထဲက စာသားကို စုစည်းပြီး ပြန်စစ်နိုင်အောင် ပြင်ဆင်နေပါတယ်။
      </p>

      {/*
       * Placeholders follow the real result shapes: a label photo, a product
       * line, then hairline ingredient rows. They use a warm text tint instead
       * of `bg-subtle`, which reads as cold grey on the Paper canvas.
       */}
      <div aria-hidden="true" className="mx-auto mt-8 w-full max-w-sm">
        <div className="flex items-center gap-3">
          <Skeleton className="h-16 w-16 shrink-0 rounded-card bg-text/10" />
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-3.5 w-3/5 rounded-pill bg-text/10" />
            <Skeleton className="h-3 w-2/5 rounded-pill bg-text/10" />
            <Skeleton className="h-3 w-1/3 rounded-pill bg-text/10" />
          </div>
        </div>

        <div className="mt-6 space-y-3 border-t border-text/10 pt-4">
          {[0, 1, 2].map((row) => (
            <div key={row} className="flex items-start gap-3">
              <Skeleton className="mt-0.5 h-6 w-6 shrink-0 rounded-pill bg-text/10" />
              <div className="min-w-0 flex-1 space-y-1.5">
                <Skeleton className="h-3 w-2/5 rounded-pill bg-text/10" />
                <Skeleton className="h-2.5 w-3/5 rounded-pill bg-text/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
