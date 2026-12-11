import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { ImageIcon } from "@/components/icons/ImageIcon";
import { getTimeGreeting } from "../greeting";
import { LabelIllustration } from "./LabelIllustration";
import { FoodDoodles } from "./FoodDoodles";

export const Hero = () => {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden rounded-panel bg-soft-green px-5 pb-6 pt-6 sm:px-8 sm:py-9"
    >
      {/* A soft white wash at the top keeps the illustration calm and airy. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[linear-gradient(180deg,var(--color-surface),transparent)]"
      />
      <FoodDoodles />

      <div className="relative grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_250px] sm:gap-8">
        <div className="order-last sm:order-first">
          <p className="inline-flex items-center gap-2 rounded-pill border border-primary/15 bg-surface/85 px-3 py-1.5 text-[13px] font-semibold leading-[18px] text-primary backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-pill bg-food-accent"
            />
            {getTimeGreeting()}
          </p>

          <h1
            id="hero-title"
            className="mt-3 text-[28px] font-bold leading-[36px] text-text min-[360px]:text-[32px] min-[360px]:leading-[40px]"
          >
            <span className="sr-only" lang="en">
              SafeBite, food label companion.{" "}
            </span>
            Label ကို ဖတ်မယ်၊
            <br />
            စားစရာကို သိမယ်
          </h1>
          <p className="mt-3 max-w-[38ch] text-[16px] leading-[26px] text-text/70">
            ပါဝင်ပစ္စည်းစာရင်း ပုံကို တင်လိုက်ရုံပါပဲ။ မြန်မာလို ရှင်းပြပေးပါမယ်။
          </p>

          <Button
            asChild
            size="lg"
            className="mt-5 w-full px-6 text-[15px] sm:w-auto"
          >
            <Link to="/scan">
              <ImageIcon className="h-5 w-5" />
              ပုံရွေးပြီး စစ်မယ်
              <ArrowIcon />
            </Link>
          </Button>

          <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-[18px] text-text/70">
            <span lang="en" className="font-en">
              JPG · JPEG · PNG
            </span>
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-pill bg-food-accent/70"
            />
            <span>ပုံတစ်ပုံ</span>
          </div>
        </div>

        <LabelIllustration />
      </div>
    </section>
  );
};
