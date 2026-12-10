import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PAGE_METADATA, usePageMetadata } from "@/lib/pageMetadata";

const INGREDIENT_EXAMPLES = [
  "Monosodium glutamate",
  "Palm oil",
  "Soy lecithin",
  "Carrageenan",
  "High fructose corn syrup",
  "Sodium benzoate",
  "Gelatin",
];

const STEPS = [
  {
    no: "၁",
    title: "ပုံတင်မယ်",
    body: "ထုပ်ပိုးနောက်ဘက်က ပါဝင်ပစ္စည်းစာရင်း ပုံတစ်ပုံကို ရွေးပါ။",
  },
  {
    no: "၂",
    title: "ရလဒ်ကို ကြည့်မယ်",
    body: "SafeBite က စာသားကို ဖတ်ပြီး ပါဝင်ပစ္စည်းတစ်ခုချင်း ခွဲထုတ်ပြပါတယ်။",
  },
  {
    no: "၃",
    title: "မြန်မာလို နားလည်မယ်",
    body: "မူရင်းနာမည်အတိုင်း ပြပြီး၊ ဘာလဲဆိုတာ မြန်မာလို ရှင်းပြပေးပါတယ်။",
  },
];

export const HomePage = () => {
  usePageMetadata(PAGE_METADATA.home);

  return (
    <main className="relative min-h-dvh bg-background">
      <PaperGrain />

      <div className="relative mx-auto flex w-full max-w-[720px] flex-col gap-6 px-4 pb-10 pt-5 sm:px-6 sm:py-10">
        <TopBar />
        <Hero />
        <IngredientStrip />
        <HowItWorks />
        <PreferencesCard />
        <Disclaimer />
      </div>
    </main>
  );
}

/* ---------------------------------- Top bar --------------------------------- */

const TopBar = () => {
  return (
    <header className="flex items-center justify-between px-1">
      <img
        src="/logo.svg"
        alt="SafeBite"
        width={152}
        height={42}
        className="h-[42px] w-auto"
      />
      <Button
        asChild
        variant="outline"
        size="icon"
        className="border-border bg-surface text-text"
      >
        <Link to="/preferences" aria-label="သင့်အစားအစာ profile">
          <SlidersIcon />
        </Link>
      </Button>
    </header>
  );
}

/* ----------------------------------- Hero ----------------------------------- */

const Hero = () => {
  return (
    <section className="relative overflow-hidden rounded-panel border border-border bg-surface px-5 pb-6 pt-7 sm:px-8 sm:pb-9 sm:pt-10">
      {/* Soft background wash — token only */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[280px] w-[280px] rounded-pill bg-soft-green"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-[-90px] h-[220px] w-[220px] rounded-pill bg-subtle"
      />

      <div className="relative grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_200px]">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] leading-[18px] text-primary">
            {getTimeGreeting()}
          </p>
          <h1 className="mt-2 text-[32px] font-bold leading-[40px] text-text">
            <span className="sr-only" lang="en">
              SafeBite — food label companion.{" "}
            </span>
            Label ကို ဖတ်မယ်၊
            <br />
            စားစရာကို သိမယ်
          </h1>
          <p className="mt-3 max-w-[40ch] text-[16px] leading-[26px] text-muted">
            ထုပ်ပိုးနောက်ဘက်က ပါဝင်ပစ္စည်းစာရင်းကို ပုံတင်လိုက်ပါ။ မြန်မာလို ရှင်းပြပေးပါမယ်။
          </p>

          <Button
            asChild
            size="lg"
            className="mt-5 w-full px-6 text-[15px] sm:w-auto"
          >
            <Link to="/scan">
              <ImageIcon /> ပုံရွေးပြီး စစ်မယ် <ArrowIcon />
            </Link>
          </Button>
          <p className="mt-2 text-[13px] leading-[18px] text-muted">
            JPG · JPEG · PNG — ပုံတစ်ပုံ လုံလောက်ပါတယ်
          </p>
        </div>

        <HeroIllustration />
      </div>
    </section>
  );
}

/* --------------------------- Ingredient chip strip -------------------------- */

const IngredientStrip = () => {
  return (
    <section
      aria-labelledby="examples-title"
      className="rounded-card border border-border bg-surface px-4 py-4 sm:px-5"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id="examples-title"
          className="text-[14px] font-bold leading-[20px] text-text"
        >
          ဘာကို စစ်ပေးနိုင်မလဲ
        </h2>
        <span className="text-[12px] leading-[18px] text-muted">နမူနာ</span>
      </div>
      <ul
        className="mt-3 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="list"
      >
        {INGREDIENT_EXAMPLES.map((word) => (
          <li
            key={word}
            className="shrink-0 rounded-pill border border-border bg-subtle px-3 py-1.5 text-[13px] leading-[20px] text-text"
            lang="en"
          >
            {word}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------- Vertical three-step flow ------------------------- */

const HowItWorks = () => {
  return (
    <section aria-labelledby="steps-title">
      <h2
        id="steps-title"
        className="px-1 text-[20px] font-bold leading-[28px] text-text"
      >
        ဘယ်လိုအလုပ်လုပ်လဲ
      </h2>

      <ol className="mt-3 rounded-card border border-border bg-surface">
        {STEPS.map((step, i) => (
          <li
            key={step.no}
            className={[
              "relative grid grid-cols-[52px_minmax(0,1fr)] gap-4 px-4 py-4 sm:px-5",
              i !== STEPS.length - 1 ? "border-b border-border" : "",
            ].join(" ")}
          >
            <div className="relative flex justify-center">
              <span
                aria-hidden="true"
                className="relative z-10 flex h-10 w-10 items-center justify-center rounded-pill bg-soft-green text-[16px] font-bold leading-none text-primary"
              >
                {step.no}
              </span>
              {i !== STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-10 -ml-px h-[calc(100%+16px)] w-px bg-border"
                />
              )}
            </div>
            <div className="min-w-0 py-1">
              <h3 className="text-[16px] font-bold leading-[24px] text-text">
                {step.title}
              </h3>
              <p className="mt-1 text-[14px] leading-[22px] text-muted">
                {step.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ----------------------------- Preferences card ----------------------------- */

const PreferencesCard = () => {
  return (
    <section
      aria-labelledby="preferences-title"
      className="rounded-card border border-border bg-surface p-5 sm:px-6"
    >
      <div className="flex gap-3">
        <span
          aria-hidden="true"
          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-pill bg-soft-green text-primary"
        >
          <LeafIcon />
        </span>
        <div>
          <h2
            id="preferences-title"
            className="text-[16px] font-bold leading-[24px] text-text"
          >
            သင့်အစားအစာ profile
          </h2>
          <p className="mt-0.5 text-[13px] leading-[20px] text-muted">
            ရွေးထားရင် ရလဒ်မှာ သင့်လိုအပ်ချက်နဲ့ ကိုက်ညီမှုကို ပြပေးပါမယ်။
          </p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 rounded-input bg-subtle px-3 py-3">
        <span className="min-w-0 flex-1 text-[13px] leading-[20px] text-text">
          အစားအစာလိုအပ်ချက်တွေ စတင်ရွေးချယ်ပါ။
        </span>
        <Button
          asChild
          variant="secondary"
          size="lg"
          className="whitespace-nowrap rounded-input px-5 text-[15px] leading-[22px]"
        >
          <Link to="/preferences">စတင်မည်</Link>
        </Button>
      </div>
    </section>
  );
}

/* --------------------------------- Disclaimer ------------------------------- */

const Disclaimer = () => {
  return (
    <p className="px-1 text-[12px] leading-[20px] text-muted">
      SafeBite က label ပေါ်မှာ ဖတ်လို့ရတဲ့ အချက်အလက်ကိုသာ ပြပါတယ်။ ကျန်းမာရေးဆိုင်ရာ အတည်ပြုချက်
      ဒါမှမဟုတ် အစားအစာ လုံခြုံမှု သက်သေခံ မဟုတ်ပါ။
    </p>
  );
}

/* --------------------------- Hero illustration ------------------------------ */

const HeroIllustration = () => {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex h-[180px] w-[180px] items-center justify-center sm:h-[200px] sm:w-[200px]"
    >
      {/* Outer ring */}
      <span className="absolute inset-0 rounded-pill border border-border" />
      {/* Soft disk */}
      <span className="absolute inset-3 rounded-pill bg-soft-green" />

      <svg
        viewBox="0 0 160 160"
        className="relative h-[150px] w-[150px] sm:h-[164px] sm:w-[164px]"
      >
        {/* Shadow puddle */}
        <ellipse
          cx="80"
          cy="134"
          rx="42"
          ry="6"
          fill="#26332C"
          opacity="0.06"
        />

        {/* Apple body */}
        <path
          fill="#287A55"
          d="M80 48c-12-10-30-6-40 8-14 20-6 60 14 72 8 5 17-1 26-1s18 6 26 1c20-12 28-52 14-72-10-14-28-18-40-8Z"
        />
        {/* Leaf */}
        <path fill="#287A55" d="M78 46c0-14 9-22 24-23-1 14-10 22-24 23Z" />
        {/* Highlight sliver */}
        <path
          d="M58 70c-4 10-5 22-2 32"
          stroke="#EAF5EE"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          opacity="0.65"
        />

        {/* Scan frame — outside the apple, as if framing it */}
        <g
          fill="none"
          stroke="#26332C"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        >
          <path d="M34 60V44h16" />
          <path d="M110 44h16v16" />
          <path d="M126 100v16h-16" />
          <path d="M50 116H34v-16" />
        </g>

        {/* Scan line — static, reduced-motion safe */}
        <line
          x1="34"
          y1="80"
          x2="126"
          y2="80"
          stroke="#287A55"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.35"
        />
      </svg>
    </div>
  );
}

/* --------------------------------- Helpers ---------------------------------- */

const getTimeGreeting = (): string => {
  const hour = new Date().getHours();
  return hour < 12
    ? "မင်္ဂလာပါ — မနက်ခင်း"
    : hour < 18
      ? "မင်္ဂလာပါ — နေ့လယ်ခင်း"
      : "မင်္ဂလာပါ — ညနေခင်း";
};

/* Subtle paper grain to give the flat surface texture without a shadow */
const PaperGrain = () => {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full opacity-[0.35] mix-blend-multiply"
    >
      <filter id="sb-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.9"
          numOctaves="2"
          stitchTiles="stitch"
        />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0.149
                  0 0 0 0 0.2
                  0 0 0 0 0.173
                  0 0 0 0.05 0"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#sb-grain)" />
    </svg>
  );
}

const SlidersIcon = () => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
    >
      <path strokeLinecap="round" d="M4 7h10M18 7h2M4 17h4M12 17h8" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="10" cy="17" r="2" />
    </svg>
  );
}

const ImageIcon = () => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9" r="1.5" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m4 17 4.5-4 3 2.5 2-2 6.5 5.5"
      />
    </svg>
  );
}

const ArrowIcon = () => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-4 w-4"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m7 4 6 6-6 6" />
    </svg>
  );
}

const LeafIcon = () => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19 4C11 4 6 7 5 14c-.3 2.3 1.2 4 3.5 3.5C15.5 16.5 19 11 19 4Z"
      />
      <path strokeLinecap="round" d="M5 20c2-4 5-6 9-8" />
    </svg>
  );
}
