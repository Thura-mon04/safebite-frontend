import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { ImageIcon } from "@/components/icons/ImageIcon";
import { ScanIcon } from "@/components/icons/ScanIcon";

/** Empty Review state on the Pantry Paper canvas, matching the Home tone. */
export const EmptyReview = () => {
  return (
    <main className="flex min-h-dvh flex-col bg-paper">
      <div className="mx-auto flex w-full max-w-180 flex-1 flex-col px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-10 sm:px-6 sm:py-10">
        <header className="flex items-center">
          <Link to="/" aria-label="SafeBite အိမ်စာမျက်နှာသို့ ပြန်သွားရန်">
            <img
              src="/logo.svg"
              alt="SafeBite"
              width={1102}
              height={304}
              className="h-10 w-auto sm:h-11"
            />
          </Link>
        </header>
        <div className="flex flex-1 items-center py-8">
          <section
            aria-labelledby="empty-review-title"
            className="w-full text-center"
          >
            <span
              aria-hidden="true"
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-pill border border-text/15 bg-surface text-primary"
            >
              <ScanIcon className="h-6 w-6" />
            </span>
            <h1
              id="empty-review-title"
              className="mt-5 text-[26px] leading-9 font-bold tracking-[-0.02em] text-text"
            >
              ပြန်စစ်ရန် ပုံမရှိသေးပါ
            </h1>
            <p className="mx-auto mt-2 max-w-[34ch] text-[16px] leading-6.5 text-text/90">
              အစားအစာ label ပုံကို အရင်ရွေးပြီး ဖတ်ထားတဲ့စာသားကို
              ပြန်စစ်နိုင်ပါတယ်။
            </p>
            <Button asChild size="lg" className="mt-6 px-6 text-[15px]">
              <Link to="/scan">
                <ImageIcon className="h-5 w-5" />
                ပုံရွေးပြီး စစ်မယ်
                <ArrowIcon />
              </Link>
            </Button>
          </section>
        </div>
      </div>
    </main>
  );
};
