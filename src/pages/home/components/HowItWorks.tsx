import { STEPS } from "../content";

/**
 * A compact three-step strip, not a card stack. The numerals carry the sequence
 * and the labels stay short so the strip reads in one glance on mobile.
 */
export const HowItWorks = () => {
  return (
    <section aria-labelledby="steps-title" className="border-text/10 border-y py-5 sm:py-6">
      <h2 id="steps-title" className="text-text/80 text-[13px] leading-5 font-semibold">
        အလုပ်လုပ်ပုံ
      </h2>

      <ol className="mt-3 grid grid-cols-3 gap-3 sm:gap-5">
        {STEPS.map((step, index) => (
          <li key={step.label} className="min-w-0">
            <span
              aria-hidden="true"
              className="font-en text-tomato text-[22px] leading-6 font-bold tabular-nums sm:text-[24px] sm:leading-7"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="text-text mt-1 text-[13px] leading-5 font-semibold sm:text-[14px] sm:leading-6">
              {step.label}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
};
