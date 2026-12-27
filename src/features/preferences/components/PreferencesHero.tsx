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
          <p className="bg-food-accent text-text inline-flex -rotate-1 items-center gap-2 px-3 py-1 text-[12px] leading-4.5 font-semibold shadow-[0_2px_8px_rgba(38,51,44,0.14)]">
            <span aria-hidden="true" className="rounded-pill bg-text/70 h-1.5 w-1.5" />
            {isEditMode ? "သင့် profile ကို ပြင်ဆင်ရန်" : "သင့် profile ကို စတင်ရန်"}
          </p>

          <h1
            id="preferences-title"
            className="text-text mt-4 text-[30px] leading-10 font-bold tracking-[-0.02em] min-[360px]:text-[32px] min-[360px]:leading-11 sm:text-[36px] sm:leading-11.5"
          >
            <span className="block">သင့်အတွက်</span>
            <span className="mt-0.5 block">
              <span className="bg-food-accent/60 relative inline-block px-1">အရေးကြီးတာကို</span>{" "}
              <span className="whitespace-nowrap">ရွေးပါ</span>
            </span>
          </h1>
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
    <div aria-hidden="true" className="relative hidden h-44 w-52 justify-self-end md:block">
      <span className="rounded-panel bg-tomato/90 absolute top-8 right-0 h-32 w-28 -rotate-6" />
      <span className="rounded-panel bg-food-accent/80 absolute top-4 right-8 h-32 w-28 rotate-3" />

      <span className="rounded-panel border-text/10 bg-surface absolute top-0 right-4 flex h-36 w-32 rotate-1 flex-col justify-between border p-3.5 shadow-[0_20px_40px_-28px_rgba(38,51,44,0.55)]">
        <span className="rounded-pill bg-soft-green text-primary flex h-10 w-10 items-center justify-center">
          <FoodIcon className="h-5 w-5" />
        </span>

        <span className="space-y-2">
          <span className="rounded-pill bg-text/15 block h-2 w-16" />
          <span className="rounded-pill bg-text/10 block h-2 w-12" />
          <span className="rounded-pill bg-text/10 block h-2 w-20" />
        </span>

        <span className="rounded-pill bg-paper flex items-center gap-1.5 px-2 py-1">
          <span className="rounded-pill bg-primary h-1.5 w-1.5" />
          <span className="rounded-pill bg-text/15 block h-1.5 w-10" />
        </span>
      </span>
    </div>
  );
};
