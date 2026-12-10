import { STEPS } from '../content'

export const HowItWorks = () => {
  return (
    <section aria-labelledby="steps-title">
      <h2
        id="steps-title"
        className="px-1 text-[20px] font-bold leading-[28px] text-text"
      >
        ဘယ်လိုအလုပ်လုပ်လဲ
      </h2>

      <ol className="mt-3 rounded-card border border-border bg-surface">
        {STEPS.map((step, i) => (
          <li
            key={step.no}
            className={[
              "relative grid grid-cols-[52px_minmax(0,1fr)] gap-4 px-4 py-4 sm:px-5",
              i !== STEPS.length - 1 ? "border-b border-border" : "",
            ].join(" ")}
          >
            <div className="relative flex justify-center">
              <span
                aria-hidden="true"
                className="relative z-10 flex h-10 w-10 items-center justify-center rounded-pill bg-soft-green text-[16px] font-bold leading-none text-primary"
              >
                {step.no}
              </span>
              {i !== STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-10 -ml-px h-[calc(100%+16px)] w-px bg-border"
                />
              )}
            </div>
            <div className="min-w-0 py-1">
              <h3 className="text-[16px] font-bold leading-[24px] text-text">
                {step.title}
              </h3>
              <p className="mt-1 text-[14px] leading-[22px] text-muted">
                {step.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
