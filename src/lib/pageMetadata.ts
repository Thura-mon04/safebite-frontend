import { useEffect } from 'react'

export const DEFAULT_TITLE = 'SafeBite — Food Label Companion'
export const DEFAULT_DESCRIPTION =
  'SafeBite helps you understand food ingredient labels with Myanmar-first explanations.'

export const PAGE_METADATA = {
  home: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  preferences: {
    title: 'သင့်အစားအသောက် နှစ်သက်မှုများ — SafeBite',
    description:
      'သင့်အစားအသောက် နှစ်သက်မှုများကို ရွေးချယ်ပြီး SafeBite ကို စတင်အသုံးပြုပါ။',
  },
  scan: {
    title: 'Label ပုံစစ်ဆေးရန် — SafeBite',
    description:
      'အစားအစာ label ပုံတစ်ပုံရွေးပြီး ပါဝင်ပစ္စည်းများကို မြန်မာဘာသာဖြင့် နားလည်ပါ။',
  },
  review: {
    title: 'ပါဝင်ပစ္စည်း ပြန်စစ်ရန် — SafeBite',
    description:
      'ဖတ်ထားသော ပါဝင်ပစ္စည်းများကို ပြန်စစ်ပြီး မသေချာသည့်အချက်များကို ပြင်ဆင်ပါ။',
  },
  results: {
    title: 'အချက်အလက်ရလဒ် — SafeBite',
    description:
      'ပြန်စစ်ထားသော ပါဝင်ပစ္စည်းများနှင့် မသေချာသေးသည့်အချက်များကို ကြည့်ရှုပါ။',
  },
} as const

interface PageMetadata {
  title: string
  description?: string
}

/**
 * Keep the document title and description accurate across hash-routed pages.
 * The static values in index.html remain the fallback for crawlers and before
 * React mounts; this hook updates them for assistive technology and browser
 * history after client-side navigation.
 */
export const usePageMetadata = ({ title, description }: PageMetadata) => {
  useEffect(() => {
    document.title = title

    const descriptionMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    descriptionMeta?.setAttribute('content', description ?? DEFAULT_DESCRIPTION)
  }, [title, description])
}
