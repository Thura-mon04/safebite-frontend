import { InfoIcon } from "@/components/icons/InfoIcon";

export const ImageQualityTips = () => {
  return (
    <aside
      aria-labelledby="image-tips-title"
      className="flex gap-3 rounded-card border border-border bg-surface px-4 py-3.5"
    >
      <span
        aria-hidden="true"
        className="flex size-7 items-center justify-center rounded-pill bg-soft-green text-primary"
      >
        <InfoIcon className="size-5 mb-px" />
      </span>
      <div className="min-w-0">
        <p
          id="image-tips-title"
          className="text-[14px] leading-5 font-semibold text-text"
        >
          ပုံကောင်းရင် ဖတ်ရလွယ်ပါတယ်
        </p>
        <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[13px] leading-5 text-muted">
          <li>Label စာသားကို အပြည့်မြင်ရအောင် ရိုက်ပါ။</li>
          <li>အလင်းရောင်ကောင်းပြီး မဝါးအောင်ထားပါ။</li>
          <li>Label ကို တည့်တည့်ရိုက်ပါ။</li>
        </ul>
      </div>
    </aside>
  );
};
