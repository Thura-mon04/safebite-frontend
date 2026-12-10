interface PreferencesHeroProps {
  isEditMode: boolean
}

/** Compact, title-led preferences header that keeps the selection task primary. */
export function PreferencesHero({ isEditMode }: PreferencesHeroProps) {
  return (
    <header className="relative overflow-hidden rounded-panel border border-border border-t-4 border-t-food-accent/70 bg-background px-5 py-6 shadow-[0_8px_24px_rgba(38,51,44,0.05)] sm:px-7 sm:py-7">
      <span aria-hidden="true" className="absolute -top-10 -right-8 h-28 w-28 rounded-full bg-food-accent/10" />
      <span aria-hidden="true" className="absolute top-12 right-10 h-3 w-3 rounded-full bg-primary/20" />
      <div className="relative max-w-2xl">
        <p className="text-[13px] leading-[18px] font-semibold tracking-wide text-primary">
          <span className="text-food-accent">SafeBite</span> <span className="font-normal text-muted">· အစားအစာ label ကို နားလည်ရန်</span>
        </p>
        <p className="mt-2 text-[13px] leading-[18px] font-semibold text-primary">
          {isEditMode ? 'သင့်အစားအစာအချက်အလက်ကို ပြန်ပြင်ရန်' : 'စတင်ရွေးချယ်ရန်'}
        </p>
        <h1 className="mt-2 text-[28px] leading-[36px] font-bold text-text sm:text-[32px] sm:leading-[40px]">
          သင့်အစားအသောက်နှစ်သက်မှုများ
        </h1>
        <p className="mt-4 max-w-xl text-[16px] leading-[26px] text-text">
          အစားအစာ label ကို ဖတ်တဲ့အခါ သင့်အတွက် အရေးကြီးတဲ့ အချက်တွေကို ပိုလွယ်လွယ်နားလည်နိုင်အောင် ကူညီပေးမယ်။
        </p>
      </div>
    </header>
  )
}
