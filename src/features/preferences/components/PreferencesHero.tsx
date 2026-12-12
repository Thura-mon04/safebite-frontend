interface PreferencesHeroProps {
  isEditMode: boolean;
}

/**
 * Preferences header on the Pantry Paper canvas.
 *
 * It follows the Home hero composition: a small badge on the paper, one large
 * Myanmar-first headline, and one short instruction. No mint panel and no card
 * around it, so the two screens read as one product.
 */
export const PreferencesHero = ({ isEditMode }: PreferencesHeroProps) => {
  return (
    <section aria-labelledby="preferences-title" className="mt-7">
      <p className="inline-flex items-center gap-2 rounded-pill border border-text/15 bg-surface px-3 py-1.5 text-[13px] leading-4.5 font-semibold text-primary">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-pill bg-food-accent"
        />
        {isEditMode ? "သင့်အချက်အလက်ကို ပြန်ပြင်ရန်" : "စတင်ရွေးချယ်ရန်"}
      </p>

      <h1
        id="preferences-title"
        className="mt-4 text-[30px] leading-[40px] font-bold tracking-[-0.02em] text-text min-[360px]:text-[34px] min-[360px]:leading-[44px]"
      >
        သင့်အစားအသောက် နှစ်သက်မှုများ
      </h1>

      <p className="mt-4 max-w-[38ch] text-[16px] leading-6.5 text-text/90">
        အစားအစာ label ကို ဖတ်တဲ့အခါ သင့်အတွက် အရေးကြီးတဲ့ အချက်တွေကို
        ပိုလွယ်လွယ် နားလည်နိုင်အောင် ကူညီပေးမယ်။
      </p>
    </section>
  );
};
