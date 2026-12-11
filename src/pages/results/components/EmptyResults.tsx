import { Link } from "@tanstack/react-router";
import { SoftGreenPanel } from "@/components/layout/SoftGreenPanel";
import { Button } from "@/components/ui/button";
import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { ImageIcon } from "@/components/icons/ImageIcon";
import { LeafIcon } from "@/components/icons/LeafIcon";

export const EmptyResults = () => {
  return (
    <main className="flex min-h-dvh flex-col bg-background">
      <div className="mx-auto flex w-full max-w-180 flex-1 flex-col px-4 pb-8 pt-4 sm:px-6 sm:py-10">
        <header className="flex items-center">
          <img
            src="/logo.svg"
            alt="SafeBite"
            width={144}
            height={40}
            className="h-9 w-auto sm:h-10"
          />
        </header>
        <div className="flex flex-1 items-center py-6">
          <section aria-labelledby="empty-results-title" className="w-full">
            <SoftGreenPanel className="px-5 py-10 text-center sm:px-8 sm:py-12">
              <span
                aria-hidden="true"
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-pill bg-surface text-primary shadow-sm"
              >
                <LeafIcon />
              </span>
              <h1
                id="empty-results-title"
                className="mt-5 text-[24px] font-bold leading-[32px] text-text"
              >
                ရလဒ်မရှိသေးပါ
              </h1>
              <p className="mx-auto mt-2 max-w-[34ch] text-[16px] leading-6.5 text-text/70">
                အစားအစာ label ပုံတစ်ပုံရွေးပြီး ပါဝင်ပစ္စည်းတွေကို စစ်ဆေးကြည့်ပါ။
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
