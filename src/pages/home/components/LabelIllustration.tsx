import { ScanCorners } from "./ScanCorners";

export const LabelIllustration = () => {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex h-[204px] w-full max-w-[280px] items-center justify-center sm:h-[248px]"
    >
      {/* Warm halo behind the label card */}
      <span className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-pill bg-food-accent/10 blur-2xl" />

      <div className="relative w-[214px] -rotate-3 sm:w-[232px]">
        <ScanCorners />

        <div className="relative overflow-hidden rounded-card border border-border bg-surface px-4 py-3.5 shadow-[0_18px_36px_-24px_rgba(38,51,44,0.45)]">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-pill bg-food-accent" />
            <p
              lang="en"
              className="font-en text-[11px] font-bold leading-[16px] text-text"
            >
              Ingredients:
            </p>
          </div>
          <p
            lang="en"
            className="mt-1 font-en text-[11px] leading-[18px] text-muted"
          >
            Wheat flour, sugar,{" "}
            <mark className="rounded-[4px] bg-food-accent/20 px-1 font-semibold text-text">
              palm oil
            </mark>
            , soy lecithin, salt, sodium bicarbonate.
          </p>
          <div className="mt-2.5 space-y-1.5">
            <span className="block h-1.5 w-full rounded-pill bg-subtle" />
            <span className="block h-1.5 w-3/4 rounded-pill bg-subtle" />
          </div>

          <span className="absolute inset-x-0 top-[46%] h-0.5 animate-pulse bg-primary/40 motion-reduce:animate-none" />
        </div>
      </div>

      {/* Floating translation card — original name kept beside the Myanmar */}
      <div className="absolute bottom-0 right-0 rotate-2 rounded-card border border-border bg-surface px-3 py-2 shadow-[0_12px_26px_-18px_rgba(38,51,44,0.4)] sm:bottom-3 sm:-right-1">
        <p
          lang="en"
          className="flex items-center gap-1.5 font-en text-[12px] font-semibold leading-[16px] text-text"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-pill bg-food-accent"
          />
          Palm oil
        </p>
        <p className="mt-0.5 text-[12px] leading-[18px] text-primary">
          စားအုန်းဆီ
        </p>
      </div>
    </div>
  );
};
