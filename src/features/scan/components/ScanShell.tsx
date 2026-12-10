import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { BackIcon } from '@/components/icons/BackIcon'

export const ScanShell = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="min-h-dvh bg-background px-4 pb-8 pt-5 sm:px-6 sm:py-10">
      <div className="mx-auto flex w-full max-w-[640px] flex-col gap-4">
        <header className="flex items-center gap-3 px-1">
          <Button asChild variant="ghost" size="icon" className="rounded-pill bg-soft-green text-primary shadow-none hover:bg-primary hover:text-white">
            <Link to="/" aria-label="ပင်မစာမျက်နှာသို့ ပြန်သွားရန်" data-scan-back-link>
              <BackIcon />
            </Link>
          </Button>
          <div>
            <p className="text-[13px] font-semibold leading-[20px] text-primary">SafeBite</p>
            <h1 className="text-[20px] font-bold leading-[28px] text-text">အစားအစာကို စစ်ဆေးမယ်</h1>
          </div>
        </header>
        {children}
      </div>
    </main>
  )
}
