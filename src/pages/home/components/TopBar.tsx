import { Link } from "@tanstack/react-router";
import { History, X } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Home header on the Pantry Paper canvas. The full SafeBite lockup is used as
 * one asset so the mark and wordmark keep their designed proportions. The
 * intake-history control is an icon-only ghost Button in Text color on Paper:
 * the History glyph opens the locally stored intake progress view, and an X
 * glyph returns from it, so the icon matches the action in both states with
 * no fill, no label, and no layout shift between them.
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
      <Button
        asChild
        variant="ghost"
        size="icon"
        className="text-text"
      >
        <Link
          to="/"
          search={showingProgress ? {} : { view: "progress" }}
          aria-label={showingProgress ? "ပင်မစာမျက်နှာသို့ ပြန်သွားရန်" : "သင့်စားသုံးမှုမှတ်တမ်းကို ကြည့်ရန်"}
          aria-current={showingProgress ? "page" : undefined}
        >
          {showingProgress ? (
            <X aria-hidden="true" className="size-5 shrink-0" />
          ) : (
            <History aria-hidden="true" className="size-5 shrink-0" />
          )}
        </Link>
      </Button>
    </header>
  );
};
