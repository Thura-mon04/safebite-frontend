import { HeroPhoto } from "./HeroPhoto";

/**
 * Home hero on the warm Pantry Paper canvas.
 *
 * The composition stays editorial: a large Myanmar-first headline, one short
 * instruction, and a real label/pantry photo group. The fixed Scan action is the
 * only scan entry, so the hero deliberately has no second button.
 */
export const Hero = () => {
  return (
    <section aria-labelledby="hero-title" className="relative mt-8 sm:mt-10">
      <div className="grid items-center gap-9 md:grid-cols-[minmax(0,1fr)_300px] md:gap-6">
        <div className="relative z-10">
          <h1
            id="hero-title"
            className="text-[32px] font-bold leading-[42px] tracking-[-0.025em] text-text min-[360px]:text-[36px] min-[360px]:leading-[46px] sm:text-[36px] sm:leading-[46px] md:text-[40px] md:leading-[48px]"
          >
            <span lang="en">Label</span> ကို ဖတ်မယ်၊
            <br />
            <span className="relative inline-block bg-food-accent/60 px-1">
              ဘာတွေပါလဲ
            </span>{" "}
            သိမယ်
          </h1>

          <p className="mt-4 max-w-[35ch] text-[16px] leading-6.5 text-text/90">
            Label ပေါ်က ပါဝင်ပစ္စည်းစာရင်း ပုံတစ်ပုံကို ရိုက်ပါ သို့မဟုတ်
            ရွေးပါ။ မြန်မာလို ရှင်းပြပါမယ်။
          </p>
        </div>

        <HeroPhoto />
      </div>
    </section>
  );
};
