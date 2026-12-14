interface ReviewHeaderProps {
  previewUrl: string | null;
  productName: string | null | undefined;
  brand: string | null | undefined;
  servingSize: string | null | undefined;
  servingsPerContainer: string | null | undefined;
  isDemo: boolean;
}

/**
 * Product context for the review step. It mirrors the Results header so the
 * scan image, demo state, and label facts do not jump between screens.
 */
export const ReviewHeader = ({
  previewUrl,
  productName,
  brand,
  servingSize,
  servingsPerContainer,
  isDemo,
}: ReviewHeaderProps) => {
  const productLine = [productName, brand].filter(Boolean).join(" · ");

  return (
    <section
      aria-labelledby="review-hero-title"
      className="rounded-panel border border-primary/15 bg-surface p-4 sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {previewUrl && (
          <img
            src={previewUrl}
            alt="ပြန်စစ်ရန် ရွေးထားသော အစားအစာ label ပုံ"
            className="mx-auto h-44 w-full max-w-xs rounded-card border border-primary/15 bg-soft-green object-contain p-2 sm:h-40 sm:w-40 sm:shrink-0"
          />
        )}

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[13px] leading-5 font-semibold text-primary">
              အဆင့် ၂ · ပြန်စစ်ရန်
            </p>
            {isDemo && (
              <p className="inline-flex items-center rounded-pill border border-text/15 bg-soft-green px-3 py-1 text-[12px] leading-4.5 font-semibold text-primary">
                နမူနာရလဒ်
              </p>
            )}
          </div>
          <h2
            id="review-hero-title"
            className="mt-2 text-[24px] leading-8 font-bold tracking-[-0.02em] text-text sm:text-[26px] sm:leading-9"
          >
            ဖတ်ထားတာ မှန်ရဲ့လား
          </h2>
          <p className="mt-2 max-w-[38ch] text-[16px] leading-6.5 text-text/90">
            မသေချာတာတွေကို ပြင်ပြီးမှ ရလဒ်ကို ဆက်ကြည့်ပါ။
          </p>

          {(productLine || servingSize || servingsPerContainer) && (
            <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[13px] leading-5 text-muted">
              {productLine && (
                <span className="font-semibold text-text">{productLine}</span>
              )}
              {servingSize && <span>တစ်ကြိမ်စာ · {servingSize}</span>}
              {servingsPerContainer && (
                <span>အကြိမ်ရေ · {servingsPerContainer}</span>
              )}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
