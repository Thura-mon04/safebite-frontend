import { PAGE_METADATA, usePageMetadata } from '@/lib/pageMetadata'
import { Disclaimer } from './components/Disclaimer'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { IngredientStrip } from './components/IngredientStrip'
import { PaperGrain } from './components/PaperGrain'
import { PreferencesCard } from './components/PreferencesCard'
import { TopBar } from './components/TopBar'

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
