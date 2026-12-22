import { Link } from "@tanstack/react-router";
import { UserRound } from "lucide-react";

/**
 * Home header on the Pantry Paper canvas. The full SafeBite lockup is used as
 * one asset so the mark and wordmark keep their designed proportions. The
 * personal control opens the locally stored intake progress view.
 */
export const TopBar = ({ showingProgress = false }: { showingProgress?: boolean }) => {
  return (
    <header className="flex items-center justify-between gap-4">
      <Link
        to="/"
        search={{}}
        aria-label="SafeBite ပင်မစာမျက်နှာ"
        className="-ml-2 flex min-h-11 items-center rounded-input px-2 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <img
          src="/logo.svg"
          alt=""
          width={1102}
          height={304}
          className="h-10 w-auto sm:h-11"
        />
      </Link>
      <Link
        to="/"
        search={showingProgress ? {} : { view: "progress" }}
        aria-label={showingProgress ? "ပင်မစာမျက်နှာသို့ ပြန်သွားရန်" : "သင့်စားသုံးမှုမှတ်တမ်းကို ကြည့်ရန်"}
        aria-current={showingProgress ? "page" : undefined}
        className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-pill bg-text px-4 text-[13px] font-semibold text-white shadow-[0_6px_18px_-10px_rgba(38,51,44,0.55)] transition-colors hover:bg-text/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <UserRound aria-hidden="true" className="size-5 shrink-0 animate-personal-icon motion-reduce:animate-none" strokeWidth={2.2} />
        {!showingProgress && <span>ကိုယ်ပိုင်မှတ်တမ်း</span>}
      </Link>
    </header>
  );
};
