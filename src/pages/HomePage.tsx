import { Link } from "@tanstack/react-router";

export function HomePage() {
  return (
    <main className="min-h-dvh overflow-hidden bg-background px-4 pb-8 pt-6 sm:px-6 sm:py-10">
      <div className="mx-auto flex w-full max-w-[720px] flex-col gap-5">
        <header className="px-1 sm:px-2">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <BrandShield />
              <div>
                <p className="text-[20px] font-bold leading-[27px] text-primary">
                  SafeBite
                </p>
              </div>
            </div>
          </div>
          <h1 className=" mt-4 text-[26px] font-bold leading-[36px] text-text ">
            {getTimeGreeting()} 👋
          </h1>
          <p className="mt-1 max-w-[360px] text-[15px] leading-[24px] text-muted">
            ဒီနေ့စားမယ့်အရာကို ပိုသိထားရအောင်။
          </p>
        </header>

        <section className="relative overflow-hidden rounded-[28px] border border-[#DCEBE1] bg-[#F0F8F0] px-5 py-6 shadow-[0_12px_28px_rgba(40,122,85,0.08)] sm:px-7 sm:py-7">
          <span
            aria-hidden="true"
            className="absolute -right-20 -top-16 h-48 w-48 rounded-full border-[22px] border-white/55"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-20 -left-16 h-44 w-44 rounded-full bg-[#E2F0D8]/70"
          />
          <span aria-hidden="true" className="absolute right-[42%] top-8 h-3 w-3 rounded-pill bg-food-accent/60" />
          <span aria-hidden="true" className="absolute bottom-12 left-[43%] h-2 w-2 rounded-pill bg-primary/25" />
          <div className="relative grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_170px]">
            <div>
              <p className="text-[13px] font-semibold leading-[20px] text-primary">
                အစားအစာ label ကို စစ်မယ်
              </p>
              <h2 className="mt-1 text-[24px] font-bold leading-[34px] text-text">
                အစားအသောက်ကို
                <br className="hidden sm:block" /> စစ်ဆေးမယ်
              </h2>
              <p className="mt-2 max-w-[360px] text-[14px] leading-[22px] text-muted">
                ထုပ်ပိုးပေါ်က ပါဝင်ပစ္စည်းတွေကို ဖတ်ကြည့်ပါ။
              </p>
              <Link
                to="/scan"
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-pill bg-primary px-5 text-[15px] font-bold text-white shadow-[0_8px_16px_rgba(40,122,85,0.2)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
              >
                <ImageIcon /> ပုံရွေးပြီး စစ်မယ် <ArrowIcon />
              </Link>
            </div>
            <FoodVisual />
          </div>
        </section>

        <section className="rounded-[20px] border border-[#DCEBE1] bg-[#EDF7E9] px-4 py-4 sm:px-5">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-pill bg-white text-primary shadow-sm"
            >
              <BulbIcon />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-[14px] font-bold leading-[21px] text-primary">
                Label ဖတ်တဲ့အခါ
              </h2>
              <p className="mt-0.5 text-[13px] leading-[20px] text-muted">
                စာသားကို အပြည့်မြင်အောင် တည့်တည့်ရွေးပါ။
              </p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="preferences-title"
          className="rounded-[22px] border border-border bg-surface p-5 shadow-[0_6px_18px_rgba(38,51,44,0.04)] sm:px-6"
        >
          <div className="flex items-start justify-between gap-4">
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
                  သင့်လိုအပ်ချက်နဲ့ ကိုက်ညီအောင် ပြင်နိုင်ပါတယ်။
                </p>
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-3 rounded-[14px] bg-subtle px-3 py-3 text-[13px] leading-[20px] text-muted">
            <span className="min-w-0 flex-1">
              အစားအစာလိုအပ်ချက်တွေကို စတင်ရွေးချယ်ပါ။
            </span>
            <Link
              to="/preferences"
              className="inline-flex min-h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-pill bg-primary px-5 text-[15px] font-bold leading-[22px] text-white shadow-[0_8px_16px_rgba(40,122,85,0.18)] transition-transform hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              စတင်မည်
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

const getTimeGreeting = (): string => {
  const hour = new Date().getHours();
  return hour < 12
    ? "Good morning"
    : hour < 18
      ? "Good afternoon"
      : "Good evening";
};

function BrandShield() {
  return (
    <span
      aria-hidden="true"
      className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-soft-green text-primary"
    >
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8">
        <path
          d="M16 3 27 7v8c0 7.2-4.7 11.7-11 14C9.7 26.7 5 22.2 5 15V7l11-4Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M11 19c1.8-5.7 5.3-7.6 10-8.1-1 4.8-3.4 7.2-7.2 7.4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M11 21h8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
function ImageIcon() {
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
function ArrowIcon() {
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
function BulbIcon() {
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
        d="M9 18h6m-5 3h4M8 14.5a6 6 0 1 1 8 0c-.9.7-1 1.4-1 2.5H9c0-1.1-.1-1.8-1-2.5Z"
      />
    </svg>
  );
}
function LeafIcon() {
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
function FoodVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex h-[160px] w-[170px] items-center justify-center"
    >
      <span className="absolute h-[122px] w-[122px] rounded-pill bg-[#E0F0D6]" />
      <span className="absolute right-1 top-5 h-7 w-7 rounded-pill bg-food-accent/70 shadow-sm" />
      <span className="absolute bottom-4 left-2 h-5 w-5 rounded-pill bg-primary/55" />
      <svg viewBox="0 0 180 150" className="relative h-[140px] w-[150px]">
        <ellipse
          cx="90"
          cy="119"
          rx="56"
          ry="12"
          fill="#C4DDBB"
          opacity=".65"
        />
        <ellipse cx="90" cy="84" rx="55" ry="35" fill="#fff" />
        <ellipse cx="90" cy="82" rx="46" ry="28" fill="#F8F5EA" />
        <path
          d="M54 78c8-18 19-25 29-19 5 3 6 10 2 17-8 12-20 14-31 2Z"
          fill="#5D9D6D"
        />
        <path
          d="M91 66c7-13 19-16 26-8 7 8 2 20-9 23-10 2-19-5-17-15Z"
          fill="#E2A84E"
        />
        <circle cx="119" cy="86" r="12" fill="#D97155" />
        <circle cx="76" cy="97" r="12" fill="#E9C76B" />
        <path
          d="M103 91c10-9 22-6 24 4 2 10-8 18-18 15-9-2-12-12-6-19Z"
          fill="#7EAA69"
        />
        <path d="M57 55c-5-13 4-24 16-25 4 12-2 23-16 25Z" fill="#287A55" />
        <path
          d="M57 55c7-7 12-13 15-21"
          stroke="#EAF5EE"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
