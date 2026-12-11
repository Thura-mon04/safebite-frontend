import { SoftGreenPanel } from "@/components/layout/SoftGreenPanel";
import { ScanIcon } from "@/components/icons/ScanIcon";

export const AnalysisLoading = () => {
  return (
    <section
      aria-live="polite"
      role="status"
      aria-labelledby="analysis-loading-title"
    >
      <SoftGreenPanel>
        <div className="text-center">
          <div
            aria-hidden="true"
            className="relative mx-auto flex h-28 w-32 items-center justify-center"
          >
            <span className="absolute h-24 w-24 rounded-pill bg-primary/10" />
            <span className="absolute h-20 w-20 animate-pulse rounded-pill border-[8px] border-surface bg-background motion-reduce:animate-none" />
            <span className="relative flex h-10 w-10 items-center justify-center rounded-pill bg-surface text-primary shadow-sm">
              <ScanIcon />
            </span>
            <span className="absolute right-1 top-1 h-3 w-3 animate-bounce rounded-pill bg-food-accent/70 motion-reduce:animate-none" />
          </div>
          <p className="text-[13px] font-semibold leading-5 text-primary">
            ခဏစောင့်ပါ
          </p>
          <h2
            id="analysis-loading-title"
            className="mt-1 text-[20px] font-bold leading-7 text-text"
          >
            Label ကို ဖတ်နေပါတယ်
          </h2>
          <p className="mx-auto mt-2 max-w-[34ch] text-[16px] leading-6.5 text-text/70">
            ပုံထဲက စာသားကို စုစည်းပြီး ပြန်စစ်နိုင်အောင် ပြင်ဆင်နေပါတယ်။
          </p>
        </div>
      </SoftGreenPanel>
    </section>
  );
};
