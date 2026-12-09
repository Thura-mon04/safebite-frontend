import type { ScanErrorKind } from '../scanState'

export function ScanStatus({ error }: { error: ScanErrorKind }) {
  const copy = {
    'invalid-image': 'JPG, JPEG သို့မဟုတ် PNG ပုံကိုသာ ရွေးချယ်ပါ။',
    'corrupt-image': 'ဒီပုံကို ဖတ်လို့မရပါ။ အခြားပုံတစ်ပုံကို ရွေးချယ်ပါ။',
    'unreadable-label': 'Label စာသားကို မဖတ်နိုင်ပါ။ ပြန်စမ်းပါ သို့မဟုတ် စာသားကို ကိုယ်တိုင်ထည့်ပါ။',
    'partial-extraction': 'အချက်အလက်အချို့သာ ဖတ်နိုင်ပါသည်။ ဆက်မလုပ်မီ စစ်ဆေးပါ။',
    'service-error': 'ခဏတာ ပြဿနာဖြစ်နေပါသည်။ ထပ်စမ်းကြည့်ပါ။',
  }[error]

  return <p role="alert" className="mt-3 rounded-input border border-red-200 bg-red-50 px-3 py-2 text-[13px] leading-[20px] text-red-700">{copy}</p>
}
