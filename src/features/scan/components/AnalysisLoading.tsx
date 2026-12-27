import { ScanIcon } from "@/components/icons/ScanIcon";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Analysis loading state on the paper canvas.
 *
 * The named stages stay honest: no percentage, countdown, or fake ingredient
 * data. The scan illustration is decorative (aria-hidden): a Soft Green stage
 * around the ScanIcon with a Primary Green beam sweeping across the barcode,
 * static under reduced motion. The skeleton rows are decorative placeholders
 * only, so assistive technology hears the real status text, not the shapes.
 */
export const AnalysisLoading = () => {
  return (
    <section
      aria-live="polite"
      role="status"
      aria-labelledby="analysis-loading-title"
      className="text-center"
    >
      <div
        aria-hidden="true"
        className="rounded-pill border-primary/15 bg-soft-green text-primary relative mx-auto flex h-20 w-20 items-center justify-center overflow-hidden border"
      >
        <ScanIcon className="h-7 w-7" />
        <span className="animate-scan-beam from-primary/0 via-primary/30 to-primary/0 absolute inset-x-0 top-0 h-1/4 bg-linear-to-b motion-reduce:hidden" />
      </div>

      <p className="text-primary mt-4 text-[13px] leading-5 font-semibold">ခဏစောင့်ပါ</p>
      <h2 id="analysis-loading-title" className="text-text mt-1 text-[22px] leading-8 font-bold">
        Label ကို ဖတ်နေပါတယ်
      </h2>
      <p className="text-text/90 mx-auto mt-2 max-w-[34ch] text-[16px] leading-6.5">
        ပုံထဲက စာသားကို စုစည်းပြီး ပြန်စစ်နိုင်အောင် ပြင်ဆင်နေပါတယ်။
      </p>

      {/*
       * Placeholders follow the real result shapes: a label photo, a product
       * line, then hairline ingredient rows. They use a warm text tint instead
       * of `bg-subtle`, which reads as cold grey on the Paper canvas.
       */}
      <div aria-hidden="true" className="mx-auto mt-8 w-full max-w-sm">
        <div className="flex items-center gap-3">
          <Skeleton className="rounded-card bg-text/10 h-16 w-16 shrink-0" />
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="rounded-pill bg-text/10 h-3.5 w-3/5" />
            <Skeleton className="rounded-pill bg-text/10 h-3 w-2/5" />
            <Skeleton className="rounded-pill bg-text/10 h-3 w-1/3" />
          </div>
        </div>

        <div className="border-text/10 mt-6 space-y-3 border-t pt-4">
          {[0, 1, 2].map((row) => (
            <div key={row} className="flex items-start gap-3">
              <Skeleton className="rounded-pill bg-text/10 mt-0.5 h-6 w-6 shrink-0" />
              <div className="min-w-0 flex-1 space-y-1.5">
                <Skeleton className="rounded-pill bg-text/10 h-3 w-2/5" />
                <Skeleton className="rounded-pill bg-text/10 h-2.5 w-3/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
