import { FoodIcon } from "@/components/icons/FoodIcon";

interface PreferencesHeroProps {
  isEditMode: boolean;
}

/**
 * Compact Preferences hero on the Pantry Paper canvas.
 *
 * The copy stays intentionally short: one tape-style kicker, a two-line
 * Myanmar-first headline, and a single instruction. The abstract paper-card
 * stack is decorative only—it contains no invented label text, ingredient, or
 * nutrition information.
 */
export const PreferencesHero = ({ isEditMode }: PreferencesHeroProps) => {
  return (
    <section aria-labelledby="preferences-title" className="mt-8 sm:mt-10">
      <div className="grid items-center gap-7 md:grid-cols-[minmax(0,1fr)_220px] md:gap-8">
        <div className="relative z-10">
          <p className="inline-flex -rotate-1 items-center gap-2 bg-food-accent px-3 py-1 text-[12px] leading-4.5 font-semibold text-text shadow-[0_2px_8px_rgba(38,51,44,0.14)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-pill bg-text/70"
            />
            {isEditMode
              ? "သင့် profile ကို ပြင်ဆင်ရန်"
              : "သင့် profile ကို စတင်ရန်"}
          </p>

          <h1
            id="preferences-title"
            className="mt-4 text-[30px] leading-10 font-bold tracking-[-0.02em] text-text min-[360px]:text-[32px] min-[360px]:leading-11 sm:text-[36px] sm:leading-11.5"
          >
            <span className="block">သင့်အတွက်</span>
            <span className="mt-0.5 block">
              <span className="relative inline-block bg-food-accent/60 px-1">
                အရေးကြီးတာကို
              </span>{" "}
              <span className="whitespace-nowrap">ရွေးပါ</span>
            </span>
          </h1>

          <p className="mt-4 max-w-[35ch] text-[16px] leading-6.5 text-text/90">
            {isEditMode
              ? "ရွေးထားတာတွေကို ပြောင်းပြီး သိမ်းနိုင်ပါတယ်။"
              : "Scan တစ်ခုစီမှာ သတိထားရမယ့်အရာတွေကို ပြပေးမယ်။"}
          </p>
        </div>

        <PreferenceHeroArt />
      </div>
    </section>
  );
};

/**
 * Abstract paper-card stack. Purely decorative, so it has no accessible text.
 * It echoes the Home paper-and-tape language without creating a fake food label.
 */
const PreferenceHeroArt = () => {
  return (
    <div
      aria-hidden="true"
      className="relative hidden h-44 w-52 justify-self-end md:block"
    >
      <span className="absolute right-0 top-8 h-32 w-28 -rotate-6 rounded-panel bg-tomato/90" />
      <span className="absolute right-8 top-4 h-32 w-28 rotate-3 rounded-panel bg-food-accent/80" />

      <span className="absolute right-4 top-0 flex h-36 w-32 rotate-1 flex-col justify-between rounded-panel border border-text/10 bg-surface p-3.5 shadow-[0_20px_40px_-28px_rgba(38,51,44,0.55)]">
        <span className="flex h-10 w-10 items-center justify-center rounded-pill bg-soft-green text-primary">
          <FoodIcon className="h-5 w-5" />
        </span>

        <span className="space-y-2">
          <span className="block h-2 w-16 rounded-pill bg-text/15" />
          <span className="block h-2 w-12 rounded-pill bg-text/10" />
          <span className="block h-2 w-20 rounded-pill bg-text/10" />
        </span>

        <span className="flex items-center gap-1.5 rounded-pill bg-paper px-2 py-1">
          <span className="h-1.5 w-1.5 rounded-pill bg-primary" />
          <span className="block h-1.5 w-10 rounded-pill bg-text/15" />
        </span>
      </span>
    </div>
  );
};
