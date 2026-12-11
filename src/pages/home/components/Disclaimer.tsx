import { InfoIcon } from "@/components/icons/InfoIcon";

export const Disclaimer = () => {
  return (
    <aside className="flex gap-3 rounded-card border border-border bg-subtle px-4 py-3.5">
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-pill bg-surface/80 [&_svg]:mt-0"
      >
        <InfoIcon />
      </span>
      <p className="text-[13px] leading-[20px] text-text/70">
        SafeBite က label ပေါ်မှာ ဖတ်လို့ရတဲ့ အချက်အလက်ကိုသာ ပြပါတယ်။ ဆေးပညာဆိုင်ရာ အကြံပြုချက်
        ဒါမှမဟုတ် အစားအစာ လုံခြုံမှု အာမခံချက် မဟုတ်ပါ။
      </p>
    </aside>
  );
};
