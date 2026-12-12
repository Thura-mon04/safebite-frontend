import { STEPS } from "../content";

/**
 * A compact three-step strip, not a card stack. The numerals carry the sequence
 * and the labels stay short so the strip reads in one glance on mobile.
 */
export const HowItWorks = () => {
  return (
    <section
      aria-labelledby="steps-title"
      className="border-y border-text/10 py-5 sm:py-6"
    >
      <h2
        id="steps-title"
        className="text-[13px] font-semibold leading-5 text-text/80"
      >
        အလုပ်လုပ်ပုံ
      </h2>

      <ol className="mt-3 grid grid-cols-3 gap-3 sm:gap-5">
        {STEPS.map((step, index) => (
          <li key={step.label} className="min-w-0">
            <span
              aria-hidden="true"
              className="font-en text-[22px] font-bold leading-6 tabular-nums text-tomato sm:text-[24px] sm:leading-7"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="mt-1 text-[13px] font-semibold leading-5 text-text sm:text-[14px] sm:leading-6">
              {step.label}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
};
