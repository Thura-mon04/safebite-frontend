import { PAGE_METADATA, usePageMetadata } from "@/lib/pageMetadata";
import { TopBar } from "./components/TopBar";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { Disclaimer } from "./components/Disclaimer";

export const HomePage = () => {
  usePageMetadata(PAGE_METADATA.home);

  return (
    <main className="min-h-dvh bg-background">
      <div className="mx-auto flex w-full max-w-180 flex-col gap-7 px-4 pb-10 pt-4 sm:gap-9 sm:px-6 sm:pt-8">
        <TopBar />
        <Hero />
        <HowItWorks />
        <Disclaimer />
      </div>
    </main>
  );
};
