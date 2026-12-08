/** Compact, title-led preferences header that keeps the selection task primary. */
export function PreferencesHero() {
  return (
    <header className="rounded-panel border border-border border-t-4 border-t-food-accent/70 bg-background px-5 py-6 shadow-[0_8px_24px_rgba(38,51,44,0.05)] sm:px-7 sm:py-7">
      <div className="max-w-2xl">
        <p className="text-[13px] leading-[18px] font-semibold tracking-wide text-primary">
          <span className="text-food-accent">SafeBite</span> <span className="font-normal text-muted">· အစားအစာအချက်အလက်</span>
        </p>
        <p className="mt-2 text-[13px] leading-[18px] font-semibold text-primary">
          အဆင့် ၁
        </p>
        <h1 className="mt-2 text-[28px] leading-[36px] font-bold text-text sm:text-[32px] sm:leading-[40px]">
          သင့်အစားအသောက်နှစ်သက်မှုများ
        </h1>
        <p className="mt-4 max-w-xl text-[16px] leading-[26px] text-text">
          SafeBite အား ပိုမိုသင့်တော်သော အကြောင်းအရာရှင်းလင်းချက်များ ပေးနိုင်ရန် သင့်အစားအစာနှစ်သက်မှုများကို ရွေးချယ်ပါ။
        </p>
      </div>
    </header>
  )
}
