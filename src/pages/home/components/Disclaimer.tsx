import { InfoIcon } from "@/components/icons/InfoIcon";

export const Disclaimer = () => {
  return (
    <aside
      aria-label="အချက်အလက် သတိပြုရန်"
      className="flex gap-3 pb-1"
    >
      <InfoIcon className="text-primary" />
      <p className="max-w-[62ch] text-[13px] leading-5 text-text/80">
        SafeBite က label ပေါ်မှာ ဖတ်လို့ရတဲ့ အချက်အလက်နှင့် ကယ်လိုရီပမာဏကိုသာ ပြပါတယ်။
        ဆေးပညာဆိုင်ရာ အကြံပြုချက် ဒါမှမဟုတ် အစားအစာ လုံခြုံမှု
        အာမခံချက် မဟုတ်ပါ။
      </p>
    </aside>
  );
};
