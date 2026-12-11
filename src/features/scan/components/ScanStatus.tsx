import type { ScanErrorKind } from '../scanState'

/**
 * Compact inline status for the current scan error.
 *
 * Uses the approved danger tokens (C-1) for system errors and pairs the color
 * with an icon + text (C-2). It intentionally stays an inline block inside the
 * preview panel: the shared Alert's card geometry and icon slot would change
 * this screen's established layout, so only the tokens and the icon rule are
 * applied here.
 */
export const ScanStatus = ({
  error,
  details = [],
  retryAfter,
}: {
  error: ScanErrorKind
  details?: string[]
  retryAfter?: string | null
}) => {
  const copy = {
    'invalid-image': 'JPG, JPEG, PNG သို့မဟုတ် WEBP ပုံကိုသာ ရွေးချယ်ပါ။',
    'file-too-large': 'ပုံဖိုင်အရွယ်အစားသည် 10 MB ထက် မကျော်ရပါ။',
    'api-config': 'Backend API လိပ်စာ မသတ်မှတ်ရသေးပါ။ VITE_API_BASE_URL ကို စစ်ဆေးပါ။',
    'validation-error': 'ပုံကို လက်ခံ၍မရပါ။ ပုံအမျိုးအစားနှင့် အရွယ်အစားကို စစ်ဆေးပါ။',
    'rate-limit': 'တစ်မိနစ်အတွင်း စမ်းသပ်မှုများလွန်းနေပါသည်။ ခဏစောင့်ပြီးမှ ပြန်စမ်းပါ။',
    'analysis-failure': 'Label ကို ယခုအချိန်တွင် မဖတ်နိုင်ပါ။ ခဏနေပြီး ပြန်စမ်းပါ။',
    'backend-config': 'Analysis service ကို ယာယီအသုံးမပြုနိုင်ပါ။ နောက်မှ ပြန်စမ်းပါ။',
<<<<<<< Updated upstream
    'network-error': 'Backend server သို့ ချိတ်ဆက်၍မရပါ။ Laravel server ဖွင့်ထားပြီး VITE_API_BASE_URL မှန်ကန်ကြောင်း စစ်ဆေးပါ။',
=======
    'network-error': 'Backend သို့ ချိတ်ဆက်၍မရပါ။ အင်တာနက်နှင့် API လိပ်စာကို စစ်ဆေးပါ။',
>>>>>>> Stashed changes
    'corrupt-image': 'ဒီပုံကို ဖတ်လို့မရပါ။ အခြားပုံတစ်ပုံကို ရွေးချယ်ပါ။',
    'unreadable-label': 'Label စာသားကို မဖတ်နိုင်ပါ။ ပြန်စမ်းပါ သို့မဟုတ် စာသားကို ကိုယ်တိုင်ထည့်ပါ။',
    'partial-extraction': 'အချက်အလက်အချို့သာ ဖတ်နိုင်ပါသည်။ ဆက်မလုပ်မီ စစ်ဆေးပါ။',
    'service-error': 'ခဏတာ ပြဿနာဖြစ်နေပါသည်။ ထပ်စမ်းကြည့်ပါ။',
  }[error]

  return (
    <div
      role="alert"
      className="mt-3 flex items-start gap-2 rounded-input border border-danger-border bg-danger-surface px-3 py-2 text-[13px] leading-[20px] text-danger-text"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="mt-0.5 h-4 w-4 shrink-0"
      >
        <circle cx="10" cy="10" r="7.25" />
        <path strokeLinecap="round" d="M10 6.5v4M10 13.5h.01" />
      </svg>
<<<<<<< Updated upstream
      <div className="min-w-0">
        <p>{copy}</p>
        {retryAfter && error === 'rate-limit' && (
          <p className="mt-1">ပြန်စမ်းနိုင်မည့်အချိန်: {/^\d+$/.test(retryAfter) ? `${retryAfter} စက္ကန့်အကြာ` : retryAfter}</p>
=======
      <span className="min-w-0">
        {copy}
        {retryAfter && error === 'rate-limit' && (
          <span className="mt-1 block">ပြန်စမ်းနိုင်မည့်အချိန်: {retryAfter}</span>
>>>>>>> Stashed changes
        )}
        {details.length > 0 && (
          <ul className="mt-1 list-inside list-disc space-y-0.5">
            {details.map((detail, index) => <li key={`${detail}-${index}`}>{detail}</li>)}
          </ul>
        )}
<<<<<<< Updated upstream
      </div>
    </div>
=======
      </span>
    </p>
>>>>>>> Stashed changes
  )
}
