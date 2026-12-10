import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { ArrowIcon } from '@/components/icons/ArrowIcon'
import { ImageIcon } from '@/components/icons/ImageIcon'
import { getTimeGreeting } from '../greeting'
import { HeroIllustration } from './HeroIllustration'

export const Hero = () => {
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
