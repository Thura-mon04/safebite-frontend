import { useEffect, useState } from "react";
import { SoftGreenPanel } from "@/components/layout/SoftGreenPanel";
import { ScanIcon } from "@/components/icons/ScanIcon";
import { StepCheck } from "@/components/icons/StepCheck";

const stages = ["ပုံကို ပြင်ဆင်နေသည်", "Label ကို ဖတ်နေသည်", "အချက်အလက်များကို စုစည်းနေသည်"];

export const AnalysisLoading = () => {
  const [currentStage, setCurrentStage] = useState(0);

  useEffect(() => {
    const firstStep = window.setTimeout(() => setCurrentStage(1), 360);
    const secondStep = window.setTimeout(() => setCurrentStage(2), 720);
    return () => {
      window.clearTimeout(firstStep);
      window.clearTimeout(secondStep);
    };
  }, []);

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
        <div className="relative mt-5 grid gap-2 sm:grid-cols-3">
          {stages.map((stage, index) => {
            const completed = index < currentStage;
            const active = index === currentStage;
            return (
              <div
                key={stage}
                aria-current={active ? "step" : undefined}
                className={`flex items-center gap-2 rounded-card px-3 py-2.5 text-left text-[13px] leading-4.5 ${active ? "bg-surface font-semibold text-primary shadow-sm" : completed ? "bg-surface/70 text-primary" : "bg-surface/80 text-muted"}`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-pill text-[11px] font-bold ${active ? "bg-soft-green text-primary" : completed ? "bg-primary text-white" : "bg-surface text-muted"}`}
                >
                  {completed ? (
                    <StepCheck />
                  ) : active ? (
                    <span className="h-2 w-2 animate-pulse rounded-pill bg-primary motion-reduce:animate-none" />
                  ) : (
                    index + 1
                  )}
                </span>
                <span>{stage}</span>
              </div>
            );
          })}
        </div>
      </SoftGreenPanel>
    </section>
  );
};
