import { Link } from '@tanstack/react-router'

/**
 * Minimal Home placeholder (decision A2).
 * The full Home / scanner experience is built in a later task (T4.3).
 */
export function HomePage() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-8">
      <div className="w-full max-w-[640px] rounded-card border border-border bg-surface p-6 text-center sm:p-8">
        <p className="text-[13px] leading-[18px] text-muted">SafeBite</p>
        <h1 className="mt-2 text-[24px] leading-[32px]">ပင်မစာမျက်နှာ</h1>
        <p className="mt-1 text-[14px] leading-[20px] text-muted" lang="en">
          Home
        </p>
        <p className="mt-4 text-[16px] leading-[26px] text-text">
          Home အသေးစိတ်ကို နောက်အဆင့်တွင်တည်ဆောက်ပါမည်။
        </p>
        <p className="mt-1 text-[13px] leading-[18px] text-muted" lang="en">
          The full Home experience is built in a later task.
        </p>
        <Link
          to="/preferences"
          className="mt-6 inline-flex min-h-11 flex-col items-center justify-center rounded-input border border-border bg-surface px-6 py-2 hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="text-[14px] leading-[20px] font-semibold text-text">
            နှစ်သက်မှုများ ပြင်ရန်
          </span>
          <span className="text-[13px] leading-[18px] text-muted" lang="en">
            Edit preferences
          </span>
        </Link>
      </div>
    </main>
  )
}
