import { InfoIcon } from "@/components/icons/InfoIcon";
import type { ScanErrorKind } from "../scanState";

/**
 * Compact inline status for the current scan error.
 *
 * Uses the approved danger tokens (C-1) for system errors and pairs the color
 * with the shared InfoIcon + text (C-2). It intentionally stays an inline block
 * in the camera fallback and preview sheet: the shared Alert's card geometry and
 * icon slot would change this screen's established layout, so only the tokens
 * and the icon rule are applied here.
 */
export const ScanStatus = ({ error }: { error: ScanErrorKind }) => {
  const copy = {
    "invalid-image": "JPG, JPEG သို့မဟုတ် PNG ပုံကိုသာ ရွေးချယ်ပါ။",
    "corrupt-image": "ဒီပုံကို ဖတ်လို့မရပါ။ အခြားပုံတစ်ပုံကို ရွေးချယ်ပါ။",
    "unreadable-label": "Label စာသားကို မဖတ်နိုင်ပါ။ ပြန်စမ်းပါ သို့မဟုတ် စာသားကို ကိုယ်တိုင်ထည့်ပါ။",
    "network-error": "စစ်ဆေးပေးသည့် ဝန်ဆောင်မှုကို ချိတ်ဆက်၍ မရပါ။ ချိတ်ဆက်မှုကို စစ်ပြီး ထပ်စမ်းပါ။",
    "quota-error": "ယာယီ အသုံးပြုမှု ကန့်သတ်ချက် ပြည့်သွားပါပြီ။ ခဏစောင့်ပြီးမှ ထပ်စမ်းပါ။",
    "upload-rejected": "ဒီပုံကို လက်မခံနိုင်ပါ။ JPG၊ JPEG သို့မဟုတ် PNG ပုံဖိုင်တစ်ခု ရွေးပါ။",
    "preferences-rejected": "ဓာတ်မတည့်သည့် အစားအစာများကို ၂၀ မျိုးအထိသာ ပေးပို့နိုင်ပါသည်။ ရွေးချယ်မှုကို ပြင်ပါ။",
    "configuration-error": "စစ်ဆေးမှု ဝန်ဆောင်မှု လိပ်စာ မသတ်မှတ်ထားပါ။ ဆက်တင်ကို စစ်ဆေးပါ။",
    "service-error": "ခဏတာ ပြဿနာဖြစ်နေပါသည်။ ထပ်စမ်းကြည့်ပါ။",
  }[error];

  return (
    <p
      role="alert"
      className="mt-3 flex items-start gap-2 rounded-input border border-danger-border bg-surface px-3 py-2 text-[13px] leading-5 text-danger-text"
    >
      <InfoIcon className="h-4 w-4 text-current" />
      <span className="min-w-0">{copy}</span>
    </p>
  );
};
