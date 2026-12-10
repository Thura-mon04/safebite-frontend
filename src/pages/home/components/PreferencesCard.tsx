import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { LeafIcon } from '@/components/icons/LeafIcon'

export const PreferencesCard = () => {
  return (
    <section
      aria-labelledby="preferences-title"
      className="rounded-card border border-border bg-surface p-5 sm:px-6"
    >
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
            ရွေးထားရင် ရလဒ်မှာ သင့်လိုအပ်ချက်နဲ့ ကိုက်ညီမှုကို ပြပေးပါမယ်။
          </p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 rounded-input bg-subtle px-3 py-3">
        <span className="min-w-0 flex-1 text-[13px] leading-[20px] text-text">
          အစားအစာလိုအပ်ချက်တွေ စတင်ရွေးချယ်ပါ။
        </span>
        <Button
          asChild
          variant="secondary"
          size="lg"
          className="whitespace-nowrap rounded-input px-5 text-[15px] leading-[22px]"
        >
          <Link to="/preferences">စတင်မည်</Link>
        </Button>
      </div>
    </section>
  );
}
