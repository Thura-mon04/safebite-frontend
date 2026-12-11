import { InfoIcon } from '@/components/icons/InfoIcon'
import type { ScanErrorKind } from '../scanState'

/**
 * Compact inline status for the current scan error.
 *
 * Uses the approved danger tokens (C-1) for system errors and pairs the color
 * with the shared InfoIcon + text (C-2). It intentionally stays an inline block
 * inside the preview panel: the shared Alert's card geometry and icon slot
 * would change this screen's established layout, so only the tokens and the
 * icon rule are applied here.
 */
export const ScanStatus = ({ error }: { error: ScanErrorKind }) => {
  const copy = {
    'invalid-image': 'JPG, JPEG သို့မဟုတ် PNG ပုံကိုသာ ရွေးချယ်ပါ။',
    'corrupt-image': 'ဒီပုံကို ဖတ်လို့မရပါ။ အခြားပုံတစ်ပုံကို ရွေးချယ်ပါ။',
    'unreadable-label': 'Label စာသားကို မဖတ်နိုင်ပါ။ ပြန်စမ်းပါ သို့မဟုတ် စာသားကို ကိုယ်တိုင်ထည့်ပါ။',
    'partial-extraction': 'အချက်အလက်အချို့သာ ဖတ်နိုင်ပါသည်။ ဆက်မလုပ်မီ စစ်ဆေးပါ။',
    'service-error': 'ခဏတာ ပြဿနာဖြစ်နေပါသည်။ ထပ်စမ်းကြည့်ပါ။',
  }[error]

  return (
    <p
      role="alert"
      className="mt-3 flex items-start gap-2 rounded-input border border-danger-border bg-danger-surface px-3 py-2 text-[13px] leading-[20px] text-danger-text"
    >
      <InfoIcon className="h-4 w-4 text-current" />
      <span className="min-w-0">{copy}</span>
    </p>
  )
}
