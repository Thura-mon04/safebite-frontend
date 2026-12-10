import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { ImageIcon } from '@/components/icons/ImageIcon'
import { LeafIcon } from '@/components/icons/LeafIcon'

export const EmptyResults = () => {
  return (
    <main className="min-h-dvh bg-background px-4 pb-8 pt-6 sm:px-6 sm:py-10">
      <div className="mx-auto flex w-full max-w-[640px] flex-col gap-6">
        <header className="flex items-center gap-3 px-1"><span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-soft-green text-[17px] font-bold text-primary">S</span><div><p className="text-[15px] font-bold leading-[22px] text-primary">SafeBite</p><p className="text-[12px] leading-[18px] text-muted">အစားအစာ label ကို နားလည်ဖို့</p></div></header>
        <section className="relative overflow-hidden rounded-[28px] border border-[#DCEBE1] bg-[#F0F8F0] px-5 py-10 text-center shadow-[0_12px_28px_rgba(40,122,85,0.07)] sm:px-8 sm:py-12">
          <span aria-hidden="true" className="absolute -right-16 -top-16 h-40 w-40 rounded-pill bg-white/60" /><span aria-hidden="true" className="absolute -bottom-20 -left-16 h-40 w-40 rounded-pill bg-[#E2F0D8]/70" />
          <div className="relative"><span className="mx-auto flex h-16 w-16 items-center justify-center rounded-pill bg-white text-primary shadow-sm"><LeafIcon /></span><h1 className="mt-5 text-[24px] font-bold leading-[34px] text-text">ရလဒ်မရှိသေးပါ</h1><p className="mx-auto mt-2 max-w-[320px] text-[14px] leading-[22px] text-muted">အစားအစာ label ပုံတစ်ပုံရွေးပြီး ပါဝင်ပစ္စည်းတွေကို စစ်ဆေးကြည့်ပါ။</p><Button asChild size="lg" className="mt-6 px-6 text-[15px]"><Link to="/scan"><ImageIcon /> ပုံရွေးပြီး စစ်မယ်</Link></Button></div>
        </section>
      </div>
    </main>
  )
}
