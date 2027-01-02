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
            className="text-text text-[32px] leading-10.5 font-bold tracking-tight min-[360px]:text-[36px] min-[360px]:leading-11.5 sm:text-[36px] sm:leading-11.5 md:text-[40px] md:leading-12"
          >
            ကယ်လိုရီ ဘယ်လောက်လဲ?
            <br />
            <span className="bg-food-accent/60 relative inline-block px-1">ပါဝင်ပစ္စည်းက ဘာလဲ?</span>
          </h1>

          <p className="text-text/90 mt-4 max-w-[35ch] text-[16px] leading-6.5">
            အညွှန်းပေါ်က ကယ်လိုရီနဲ့ ပါဝင်ပစ္စည်းကို မြန်မာလို သိပါ။
          </p>
        </div>

        <HeroPhoto />
      </div>
    </section>
  );
};
