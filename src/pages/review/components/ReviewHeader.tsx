interface ReviewHeaderProps {
  previewUrl: string | null;
  productName: string | null | undefined;
  brand: string | null | undefined;
  servingSize: string | null | undefined;
  servingsPerContainer: string | null | undefined;
}

/**
 * Product context for the review step. It mirrors the Results header so the
 * scan image and label facts do not jump between screens.
 */
export const ReviewHeader = ({
  previewUrl,
  productName,
  brand,
  servingSize,
  servingsPerContainer,
}: ReviewHeaderProps) => {
  const productLine = [productName, brand].filter(Boolean).join(" · ");

  return (
    <section
      aria-labelledby="review-hero-title"
      className="rounded-panel border-primary/15 bg-surface border p-4 sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {previewUrl && (
          <img
            src={previewUrl}
            alt="ပြန်စစ်ရန် ရွေးထားသော အစားအစာ label ပုံ"
            className="rounded-card border-primary/15 bg-soft-green mx-auto h-44 w-full max-w-xs border object-contain p-2 sm:h-40 sm:w-40 sm:shrink-0"
          />
        )}

        <div className="min-w-0">
          <p className="text-primary text-[13px] leading-5 font-semibold">အဆင့် ၂ · ပြန်စစ်ရန်</p>
          <h2
            id="review-hero-title"
            className="text-text mt-2 text-[24px] leading-8 font-bold tracking-[-0.02em] sm:text-[26px] sm:leading-9"
          >
            ဖတ်ထားတာ မှန်ရဲ့လား
          </h2>
          <p className="text-text/90 mt-2 max-w-[38ch] text-[16px] leading-6.5">
            မသေချာတာတွေကို ပြင်ပြီးမှ ရလဒ်ကို ဆက်ကြည့်ပါ။
          </p>

          {(productLine || servingSize || servingsPerContainer) && (
            <p className="text-muted mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[13px] leading-5">
              {productLine && <span className="text-text font-semibold">{productLine}</span>}
              {servingSize && <span>တစ်ကြိမ်စာ · {servingSize}</span>}
              {servingsPerContainer && <span>အကြိမ်ရေ · {servingsPerContainer}</span>}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
