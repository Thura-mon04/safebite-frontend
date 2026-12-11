import { SoftGreenPanel } from "@/components/layout/SoftGreenPanel";

interface PreferencesHeroProps {
  isEditMode: boolean;
}

/** Home-style preferences header that keeps the selection task primary. */
export const PreferencesHero = ({ isEditMode }: PreferencesHeroProps) => {
  return (
    <section aria-labelledby="preferences-title">
      <SoftGreenPanel className="p-5 sm:p-7">
        <p className="inline-flex items-center gap-2 rounded-pill border border-primary/15 bg-surface/85 px-3 py-1.5 text-[13px] font-semibold leading-4.5 text-primary backdrop-blur-sm">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-pill bg-food-accent"
          />
          {isEditMode ? "သင့်အချက်အလက်ကို ပြန်ပြင်ရန်" : "စတင်ရွေးချယ်ရန်"}
        </p>
        <h1
          id="preferences-title"
          className="mt-3 text-[28px] leading-[36px] font-bold text-text min-[360px]:text-[32px] min-[360px]:leading-[40px]"
        >
          သင့်အစားအသောက်နှစ်သက်မှုများ
        </h1>
        <p className="mt-3 max-w-[38ch] text-[16px] leading-6.5 text-text/70">
          အစားအစာ label ကို ဖတ်တဲ့အခါ သင့်အတွက် အရေးကြီးတဲ့ အချက်တွေကို ပိုလွယ်လွယ်နားလည်နိုင်အောင်
          ကူညီပေးမယ်။
        </p>
      </SoftGreenPanel>
    </section>
  );
};
