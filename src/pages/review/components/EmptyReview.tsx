import { Link } from "@tanstack/react-router";
import { SoftGreenPanel } from "@/components/layout/SoftGreenPanel";
import { Button } from "@/components/ui/button";
import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { ImageIcon } from "@/components/icons/ImageIcon";
import { ScanIcon } from "@/components/icons/ScanIcon";

export const EmptyReview = () => {
  return (
    <main className="flex min-h-dvh flex-col bg-background">
      <div className="mx-auto flex w-full max-w-180 flex-1 flex-col px-4 pb-8 pt-4 sm:px-6 sm:py-10">
        <header className="flex items-center">
          <Link to="/" aria-label="SafeBite အိမ်စာမျက်နှာသို့ ပြန်သွားရန်">
            <img
              src="/logo.svg"
              alt="SafeBite"
              width={144}
              height={40}
              className="h-9 w-auto sm:h-10"
            />
          </Link>
        </header>
        <div className="flex flex-1 items-center py-6">
          <section aria-labelledby="empty-review-title" className="w-full">
            <SoftGreenPanel className="px-5 py-10 text-center sm:px-8 sm:py-12">
              <span
                aria-hidden="true"
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-pill bg-surface text-primary shadow-sm"
              >
                <ScanIcon />
              </span>
              <h1
                id="empty-review-title"
                className="mt-5 text-[24px] font-bold leading-[32px] text-text"
              >
                ပြန်စစ်ရန် ပုံမရှိသေးပါ
              </h1>
              <p className="mx-auto mt-2 max-w-[34ch] text-[16px] leading-6.5 text-text/70">
                အစားအစာ label ပုံကို အရင်ရွေးပြီး ဖတ်ထားတဲ့စာသားကို ပြန်စစ်နိုင်ပါတယ်။
              </p>
              <Button asChild size="lg" className="mt-6 px-6 text-[15px]">
                <Link to="/scan">
                  <ImageIcon className="h-5 w-5" />
                  ပုံရွေးပြီး စစ်မယ်
                  <ArrowIcon />
                </Link>
              </Button>
            </SoftGreenPanel>
          </section>
        </div>
      </div>
    </main>
  );
};
