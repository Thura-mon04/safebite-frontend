import { STEPS } from "../content";

export const HowItWorks = () => {
  return (
    <section aria-labelledby="steps-title">
      <div className="flex items-center justify-between gap-3">
        <h2
          id="steps-title"
          className="text-[20px] font-bold leading-[28px] text-text"
        >
          ဘယ်လို အလုပ်လုပ်လဲ
        </h2>
        <span className="shrink-0 rounded-pill bg-soft-green px-2.5 py-1 text-[12px] font-semibold leading-[18px] text-primary">
          ၃ ဆင့်
        </span>
      </div>

      <ol className="relative mt-5">
        <span
          aria-hidden="true"
          className="absolute bottom-10 left-[23px] top-10 w-px border-l border-dashed border-border"
        />
        {STEPS.map((step) => (
          <li
            key={step.label}
            className="relative flex gap-3 pb-4 last:pb-0 sm:gap-4"
          >
            <span
              aria-hidden="true"
              className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-pill border border-border bg-surface shadow-[0_4px_12px_-6px_rgba(38,51,44,0.25)]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-pill bg-soft-green text-primary">
                {step.icon}
              </span>
              <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-pill border-2 border-background bg-food-accent" />
            </span>

            <div className="relative min-w-0 flex-1 overflow-hidden rounded-card border border-border bg-gradient-to-br from-surface to-soft-green/50 px-4 py-3.5">
              <p className="flex items-center gap-1.5 text-[13px] font-semibold leading-[18px] text-primary">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-pill bg-food-accent"
                />
                {step.label}
              </p>
              <h3 className="mt-1 text-[16px] font-bold leading-[26px] text-text">
                {step.title}
              </h3>
              <p className="mt-0.5 text-[14px] leading-[22px] text-muted">
                {step.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};
