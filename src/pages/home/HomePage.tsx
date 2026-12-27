import { useEffect } from "react";
import { PAGE_METADATA, usePageMetadata } from "@/lib/pageMetadata";
import { BottomNav } from "@/components/layout/BottomNav";
import { TopBar } from "./components/TopBar";
import { OfflineBanner } from "./components/OfflineBanner";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { Disclaimer } from "./components/Disclaimer";
import { IntakeDashboard } from "./components/IntakeDashboard";
import { readCalorieTarget, readIntakePlan, readPreferencesRecord } from "@/lib/storage";
import { Route } from "@/routes/index";

export const HomePage = () => {
  usePageMetadata(PAGE_METADATA.home);
  const { view } = Route.useSearch();
  const showingProgress = view === "progress";
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [showingProgress]);
  const preferenceRecord = readPreferencesRecord();
  const preferences = preferenceRecord.status === "ok" ? preferenceRecord.record.preferences : null;
  const intakePlan = readIntakePlan();
  const calorieTarget = readCalorieTarget(intakePlan ?? "daily");

  return (
    <main className="bg-paper min-h-dvh">
      <div className="mx-auto w-full max-w-180 sm:px-6 sm:pt-8">
        <section className="relative px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-10 sm:px-0 sm:pt-6 sm:pb-12">
          <TopBar showingProgress={showingProgress} />
          <OfflineBanner />
          {!showingProgress && <Hero />}
        </section>

        <div className="flex flex-col gap-7 px-4 pt-1 pb-32 sm:gap-8 sm:px-0 sm:pt-2 sm:pb-32">
          {showingProgress ? (
            <IntakeDashboard plan={intakePlan} target={calorieTarget} preferences={preferences} />
          ) : (
            <HowItWorks />
          )}
          <Disclaimer />
        </div>
      </div>
      <BottomNav />
    </main>
  );
};
