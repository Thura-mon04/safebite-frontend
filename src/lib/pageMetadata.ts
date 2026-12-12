import { useEffect } from 'react'

export const DEFAULT_TITLE = 'SafeBite — Food Label Companion'
export const DEFAULT_DESCRIPTION =
  'SafeBite helps you understand food ingredient labels with Myanmar-first explanations.'

// Browser theme color follows each page surface, so the browser bar matches
// the page it sits above. Home uses the Paper canvas; flow pages use
// Background; the full-screen camera uses the dark Text surface.
export const PAGE_METADATA = {
  home: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    themeColor: '#F3EADB',
  },
  preferences: {
    title: 'သင့်အစားအသောက် နှစ်သက်မှုများ — SafeBite',
    description:
      'သင့်အစားအသောက် နှစ်သက်မှုများကို ရွေးချယ်ပြီး SafeBite ကို စတင်အသုံးပြုပါ။',
    themeColor: '#F3EADB',
  },
  scan: {
    title: 'Label ပုံစစ်ဆေးရန် — SafeBite',
    description:
      'အစားအစာ label ပုံတစ်ပုံရွေးပြီး ပါဝင်ပစ္စည်းများကို မြန်မာဘာသာဖြင့် နားလည်ပါ။',
    themeColor: '#26332C',
  },
  review: {
    title: 'ပါဝင်ပစ္စည်း ပြန်စစ်ရန် — SafeBite',
    description:
      'ဖတ်ထားသော ပါဝင်ပစ္စည်းများကို ပြန်စစ်ပြီး မသေချာသည့်အချက်များကို ပြင်ဆင်ပါ။',
    themeColor: '#F3EADB',
  },
  results: {
    title: 'အချက်အလက်ရလဒ် — SafeBite',
    description:
      'ပြန်စစ်ထားသော ပါဝင်ပစ္စည်းများနှင့် မသေချာသေးသည့်အချက်များကို ကြည့်ရှုပါ။',
    themeColor: '#F3EADB',
  },
} as const

interface PageMetadata {
  title: string
  description?: string
  themeColor?: string
}

/**
 * Keep the document title and description accurate across hash-routed pages.
 * The static values in index.html remain the fallback for crawlers and before
 * React mounts; this hook updates them for assistive technology and browser
 * history after client-side navigation.
 */
export const usePageMetadata = ({
  title,
  description,
  themeColor,
}: PageMetadata) => {
  useEffect(() => {
    document.title = title

    const descriptionMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    descriptionMeta?.setAttribute('content', description ?? DEFAULT_DESCRIPTION)

    const themeColorMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]',
    )
    if (themeColorMeta && themeColor) {
      themeColorMeta.setAttribute('content', themeColor)
    }
  }, [title, description, themeColor])
}
