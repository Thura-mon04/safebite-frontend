interface ResultHeaderProps {
  previewUrl: string | null;
  productName: string | null | undefined;
  brand: string | null | undefined;
  servingSize: string | null | undefined;
  servingsPerContainer: string | null | undefined;
  isDemo: boolean;
}

/**
 * Product-first result header. One scan image only; this is not a product
 * gallery or a shop card.
 */
export const ResultHeader = ({
  previewUrl,
  productName,
  brand,
  servingSize,
  servingsPerContainer,
  isDemo,
}: ResultHeaderProps) => {
  return (
    <section
      aria-labelledby="results-product-title"
      className="rounded-panel border border-primary/15 bg-surface p-4 sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {previewUrl && (
          <img
            src={previewUrl}
            alt="စစ်ဆေးထားသော အစားအစာ label ပုံ"
            className="mx-auto h-44 w-full max-w-xs rounded-card border border-primary/15 bg-soft-green object-contain p-2 sm:h-40 sm:w-40 sm:shrink-0"
          />
        )}

        <div className="min-w-0">
          {isDemo && (
            <p className="inline-flex items-center rounded-pill border border-text/15 bg-soft-green px-3 py-1 text-[12px] leading-4.5 font-semibold text-primary">
              နမူနာရလဒ်
            </p>
          )}
          <h2
            id="results-product-title"
            className="mt-2 text-[24px] leading-8 font-bold tracking-[-0.02em] wrap-break-word text-text sm:text-[26px] sm:leading-9"
          >
            {productName ?? "ပြန်စစ်ထားတဲ့ ပါဝင်ပစ္စည်းများ"}
          </h2>
          {brand && (
            <p className="mt-1 text-[14px] leading-6 wrap-break-word text-muted">
              {brand}
            </p>
          )}

          {(servingSize || servingsPerContainer) && (
            <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
              {servingSize && (
                <div>
                  <dt className="text-[12px] leading-4.5 text-muted">
                    တစ်ကြိမ်စာ
                  </dt>
                  <dd className="font-en text-[13px] leading-5 font-semibold text-text">
                    {servingSize}
                  </dd>
                </div>
              )}
              {servingsPerContainer && (
                <div>
                  <dt className="text-[12px] leading-4.5 text-muted">
                    အကြိမ်ရေ
                  </dt>
                  <dd className="font-en text-[13px] leading-5 font-semibold text-text">
                    {servingsPerContainer}
                  </dd>
                </div>
              )}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
};
