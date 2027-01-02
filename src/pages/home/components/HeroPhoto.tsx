/**
 * The owned snack-package example photo for Home.
 *
 * Photo sources and usage notes are recorded in docs/design/ASSETS.md. The
 * photo is deliberately marked `ဥပမာ` so it cannot be mistaken for the user's
 * scan or for a product endorsement.
 */
export const HeroPhoto = () => {
  return (
    <figure
      aria-label="အာဟာရနှင့် ပါဝင်ပစ္စည်းအညွှန်းပါ မုန့်ထုပ် ဥပမာပုံ"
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
              srcSet="/images/snack-package-example-480.webp 480w, /images/snack-package-example-800.webp 800w"
              sizes="(max-width: 400px) 85vw, 330px"
            />
            <img
              src="/images/702420873117358781.jpeg"
              alt="အာဟာရနှင့် ပါဝင်ပစ္စည်းစာရင်းပါသော မုန့်ထုပ်နောက်ဘက် ဥပမာပုံ"
              width={736}
              height={910}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/5] w-full scale-[1.04] object-cover"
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
    </figure>
  );
};
