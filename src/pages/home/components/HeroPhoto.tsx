/**
 * Licensed editorial label/pantry example for Home.
 *
 * The source and license for all three photos are recorded in
 * docs/design/ASSETS.md. The group is deliberately marked `ဥပမာ` so it cannot
 * be mistaken for the user's scan or for a product endorsement.
 */
export const HeroPhoto = () => {
  return (
    <figure
      aria-label="တံဆိပ်တပ်ထားသော အိုးများနှင့် ကောက်နှံစားစရာ ဥပမာပုံများ"
      className="relative mx-auto w-full max-w-[330px] pl-2 md:max-w-[300px]"
    >
      <div
        aria-hidden="true"
        className="bg-tomato absolute top-10 -left-3 h-[72%] w-[84%] rounded-[34px]"
      />

      <div className="border-surface bg-surface relative rounded-[30px] border-[6px] p-1.5 shadow-[0_24px_48px_-30px_rgba(38,51,44,0.55)]">
        <div className="bg-subtle relative overflow-hidden rounded-[22px]">
          <picture className="block">
            <source
              type="image/webp"
              srcSet="/images/home-label-example-480.webp 480w, /images/home-label-example-800.webp 800w"
              sizes="(max-width: 400px) 85vw, 330px"
            />
            <img
              src="/images/home-label-example.jpg"
              alt="OATMEAL နှင့် BUCKWHEAT တံဆိပ်တပ်ထားသော ဖန်အိုးများထဲတွင် ကောက်နှံများ ထည့်ထားသည့် ဥပမာပုံ"
              width={1200}
              height={1500}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
          </picture>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-12 bottom-4"
          >
            <span className="border-primary absolute top-0 left-0 h-8 w-8 rounded-tl-[8px] border-t-[3px] border-l-[3px]" />
            <span className="border-primary absolute top-0 right-0 h-8 w-8 rounded-tr-[8px] border-t-[3px] border-r-[3px]" />
            <span className="border-primary absolute bottom-0 left-0 h-8 w-8 rounded-bl-[8px] border-b-[3px] border-l-[3px]" />
            <span className="border-primary absolute right-0 bottom-0 h-8 w-8 rounded-br-[8px] border-r-[3px] border-b-[3px]" />
          </div>

          <span className="bg-food-accent text-text absolute top-3 left-3 inline-flex -rotate-1 items-center px-3 py-1 text-[12px] leading-4 font-semibold shadow-[0_2px_8px_rgba(38,51,44,0.16)]">
            ဥပမာ
          </span>
        </div>
      </div>

      <div className="absolute -bottom-6 left-0 flex items-end">
        <span className="border-surface bg-subtle relative block h-20 w-20 overflow-hidden rounded-full border-[5px] shadow-[0_12px_24px_-16px_rgba(38,51,44,0.55)]">
          <picture className="block h-full w-full">
            <source type="image/webp" srcSet="/images/home-example-oats-400.webp" />
            <img
              src="/images/home-example-oats.jpg"
              alt="အုတ်စ်နှင့် သစ်သီးများ ထည့်ထားသော ပန်းကန်လုံး ဥပမာပုံ"
              width={800}
              height={800}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </picture>
        </span>

        <span className="border-surface bg-subtle relative -ml-3 block h-24 w-24 overflow-hidden rounded-full border-[5px] shadow-[0_12px_24px_-16px_rgba(38,51,44,0.55)]">
          <picture className="block h-full w-full">
            <source type="image/webp" srcSet="/images/home-example-almonds-400.webp" />
            <img
              src="/images/home-example-almonds.jpg"
              alt="အယ်လ်မွန်းစေ့များ ထည့်ထားသော ပန်းကန်လုံး ဥပမာပုံ"
              width={800}
              height={800}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </picture>
        </span>
      </div>
    </figure>
  );
};
